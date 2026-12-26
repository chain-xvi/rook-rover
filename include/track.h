#pragma once
#include <stdint.h>
#include <stddef.h>

namespace rook {
constexpr int W=160,H=120;
struct Target { int x,pixels; };
struct Drive { int left,right; };

struct Color {
    int r,g,b;
    int distance(Color c) const {
        int x=r-c.r, y=g-c.g, z=b-c.b;
        return x*x+y*y+z*z;
    }
};
inline Color pixel(const uint8_t* buf, int i){
    const int c=buf[i*2]*256+buf[i*2+1];
    return {c>>11,(c>>6)&31,c&31};
}
// Optional nearest-prototype classifier trained on two centre patches.
// Reject colours far from the target even when the background is farther.
struct Model {
    Color goal{},background{};
    bool hasGoal=false,hasBackground=false;
    void train(const uint8_t* buf,bool positive){
        Color avg={};
        for(int y=52;y<68;y++) for(int x=72;x<88;x++){
            Color c=pixel(buf,y*W+x);
            avg.r+=c.r;avg.g+=c.g;avg.b+=c.b;
        }
        avg.r/=256;avg.g/=256;avg.b/=256;
        if(positive){goal=avg;hasGoal=true;}
        else {background=avg;hasBackground=true;}
    }
    bool matches(Color c) const {
        if(!hasGoal && !hasBackground) return c.r>=14 && c.r>c.g*2 && c.r>c.b*2;
        if(!hasGoal || !hasBackground || goal.distance(background)<100) return false;
        int d=c.distance(goal);
        return d<=64 && d<c.distance(background);
    }
};
inline Target detect(const uint8_t* buf,size_t len,const Model& model=Model()){
    if(!buf || len!=W*H*2)return {-1,0};
    int sum=0,count=0;
    for(int i=0;i<W*H;i++) if(model.matches(pixel(buf,i))){sum+=i%W;count++;}
    return {count?sum/count:-1,count};
}
inline Drive steer(Target target,bool armed,uint32_t ageMs){
    if(!armed || ageMs>300 || target.pixels<80 || target.pixels>=2400 ||
        target.x<0 || target.x>=W)return {0,0};
    return {target.x>=64,target.x<=95};
}
}
