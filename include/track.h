#pragma once
#include <stdint.h>
#include <stddef.h>

namespace rook {
constexpr int W=160, H=120;
struct Target { int x, pixels; };
struct Drive { int left, right; };

// OV2640 RGB565, high byte first. Use a single red object against a neutral background.
inline Target detect(const uint8_t* buf, size_t length) {
    if (!buf || length != W*H*2) return {-1,0};
    int sum=0, count=0;
    for (int i=0; i<W*H; ++i) {
        const int c=buf[2*i]*256+buf[2*i+1];
        const int r=c>>11, g=(c>>6)&31, b=c&31;
        if (r>=14 && r>g*2 && r>b*2) {
            sum+=i%W;
            ++count;
        }
    }
    return {count ? sum/count : -1,count};
}

inline Drive steer(Target target, int mm, bool valid, bool armed, uint32_t ageMs) {
    if (!armed || !valid || ageMs>300 || mm<=300 || mm>1200 ||
        target.pixels<80 || target.pixels>4800 || target.x<0 || target.x>=W)
        return {0,0};
    if (target.x<64) return {0,105};
    if (target.x>95) return {105,0};
    return {105,105};
}
}
