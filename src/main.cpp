#include <Arduino.h>
#include <esp_camera.h>
#include "track.h"

constexpr int LEFT=38, RIGHT=40, ARM=42, L_CH=4, R_CH=5;
constexpr int L_ZERO=1500, R_ZERO=1500, L_STEP=80, R_STEP=-80;
bool ready=false, seenOpen=false;
rook::Model model;

void wheels(rook::Drive d){
    ledcWrite(L_CH,((L_ZERO+d.left*L_STEP)*65536UL+10000)/20000);
    ledcWrite(R_CH,((R_ZERO+d.right*R_STEP)*65536UL+10000)/20000);
}

bool startCamera() {
    camera_config_t c={};
    c.pin_pwdn=-1; c.pin_reset=-1;
    c.pin_xclk=15; c.pin_sccb_sda=4; c.pin_sccb_scl=5;
    c.pin_d0=11; c.pin_d1=9; c.pin_d2=8; c.pin_d3=10;
    c.pin_d4=12; c.pin_d5=18; c.pin_d6=17; c.pin_d7=16;
    c.pin_vsync=6; c.pin_href=7; c.pin_pclk=13;
    c.xclk_freq_hz=20000000;
    c.ledc_timer=LEDC_TIMER_0; c.ledc_channel=LEDC_CHANNEL_0;
    c.pixel_format=PIXFORMAT_RGB565;
    c.frame_size=FRAMESIZE_QQVGA;
    c.fb_location=CAMERA_FB_IN_PSRAM;
    c.fb_count=1; c.grab_mode=CAMERA_GRAB_WHEN_EMPTY;
    return esp_camera_init(&c)==ESP_OK;
}

void setup(){
    Serial.begin(115200);
    pinMode(ARM,INPUT_PULLUP);
    if(!psramFound() || !startCamera()) {
        Serial.println("Check camera and PSRAM. Drive disabled.");
        return;
    }
    if(!ledcSetup(L_CH,50,16) || !ledcSetup(R_CH,50,16)) return;
    wheels({0,0});
    ledcAttachPin(LEFT,L_CH);
    ledcAttachPin(RIGHT,R_CH);
    ready=true;
    Serial.println("Open arm jumper. Optional b=background, t=target, r=reset.");
}

void loop(){
    if(!ready){delay(250);return;}
    wheels({0,0});
    const bool open=digitalRead(ARM)==HIGH;
    if(open)seenOpen=true;
    auto old=esp_camera_fb_get();
    if(!old)return;
    esp_camera_fb_return(old);
    const uint32_t start=millis();
    auto frame=esp_camera_fb_get();
    if(!frame)return;
    while(Serial.available()){
        int c=Serial.read();
        if(!open || digitalRead(ARM)!=HIGH || frame->len!=rook::W*rook::H*2)continue;
        if(c=='b'||c=='t')model.train(frame->buf,c=='t');
        if(c=='r')model=rook::Model{};
    }
    auto target=rook::detect(frame->buf,frame->len,model);
    esp_camera_fb_return(frame);
    bool armed=seenOpen && !open && digitalRead(ARM)==LOW;
    auto d=rook::steer(target,armed,millis()-start);
    if(d.left || d.right){
        wheels(d);
        for(int i=0;i<12 && digitalRead(ARM)==LOW;i++)delay(5);
        wheels({0,0});
    }
    Serial.printf("x=%d pixels=%d samples=%d armed=%d L=%d R=%d\n",
                  target.x,target.pixels,model.hasGoal+model.hasBackground,armed,d.left,d.right);
}
