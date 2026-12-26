#include "track.h"
#include <cassert>
#include <cstdio>
using namespace rook;
bool off(Drive d){return !d.left && !d.right;}
int main(){
 uint8_t frame[2*W*H]={};
 assert(detect(frame,sizeof(frame)).x==-1 && detect(frame,2).pixels==0);
 for(int y=50;y<60;y++)for(int x=20;x<30;x++)frame[2*(y*W+x)]=0xf8;
 Target t=detect(frame,sizeof(frame));
 assert(t.x==24 && t.pixels==100);
 auto d=steer(t,true,100);
 assert(!d.left && d.right);
 for(int x=0;x<160;x++){
    d=steer({x,80},true,300);
    assert(d.left==(x>=64) && d.right==(x<=95));
 }
 assert(off(steer(t,false,100)) && off(steer(t,true,301)));
 assert(off(steer({80,79},true,100)) && off(steer({80,2400},true,100)));
 Model m;
 m.train(frame,false);
 assert(detect(frame,sizeof(frame),m).pixels==0);
 m.train(frame,true);
 assert(detect(frame,sizeof(frame),m).pixels==0);
 for(int y=52;y<68;y++)for(int x=72;x<88;x++)frame[2*(y*W+x)+1]=31;
 m.train(frame,true);
 t=detect(frame,sizeof(frame),m);
 assert(t.pixels==256 && t.x==79);
 puts("Default red, learned blue, steering and stop cases passed");
}
