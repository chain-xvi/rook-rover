#include "track.h"
#include <cassert>
#include <cstdio>
using namespace rook;
bool off(Drive d){return !d.left && !d.right;}
int main() {
    uint8_t frame[2*W*H]={};
    assert(detect(frame,sizeof(frame)).x==-1);
    assert(detect(frame,3).pixels==0);
    for (int y=50;y<60;++y)
        for (int x=20;x<30;++x) frame[2*(y*W+x)]=0xf8;
    Target t=detect(frame,sizeof(frame));
    assert(t.x==24 && t.pixels==100);
    auto left=steer(t,500,true,true,80);
    assert(!left.left && left.right==105);
    auto right=steer({120,100},500,true,true,80);
    assert(right.left==105 && !right.right);
    auto center=steer({80,100},500,true,true,80);
    assert(center.left==105 && center.right==105);
    assert(off(steer(t,300,true,true,80)));
    assert(off(steer(t,1201,true,true,80)));
    assert(off(steer(t,500,false,true,80)));
    assert(off(steer(t,500,true,false,80)));
    assert(off(steer(t,500,true,true,301)));
    assert(off(steer({80,79},500,true,true,80)));
    assert(off(steer({80,4801},500,true,true,80)));
    puts("Vision, steering and stop cases passed");
}
