#include <Arduino.h>
#include <Wire.h>
#include <esp_camera.h>
#include <Adafruit_VL53L0X.h>
#include "track.h"

// Freenove ESP32-S3 WROOM camera board. The camera uses timer 0 and SCCB port 1.
constexpr int LEFT=38, RIGHT=40, SLEEP_PIN=47, ARM=42;
constexpr int L_CH=4, R_CH=5;
Adafruit_VL53L0X tof;
bool ready=false, seenOpen=false;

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

void setup() {
    pinMode(SLEEP_PIN,OUTPUT);
    digitalWrite(SLEEP_PIN,LOW);
    pinMode(ARM,INPUT_PULLUP);
    for (int pin : {39,41,LEFT,RIGHT}) {
        pinMode(pin,OUTPUT);
        digitalWrite(pin,LOW);
    }
    Serial.begin(115200);
    if (!psramFound() || !startCamera()) {
        Serial.println("Check PSRAM and camera. Drive disabled.");
        return;
    }
    if (!Wire.begin(1,2) || !tof.begin(0x29,false,&Wire)) {
        Serial.println("Check VL53L0X. Drive disabled.");
        return;
    }
    if (!ledcSetup(L_CH,1000,8) || !ledcSetup(R_CH,1000,8)) return;
    ledcAttachPin(LEFT,L_CH);
    ledcAttachPin(RIGHT,R_CH);
    ready=true;
    Serial.println("Leave arm jumper open until readings look good.");
}

void loop() {
    if (!ready) { delay(250); return; }
    // Never drive while waiting on a sensor. Discard any queued frame.
    if (digitalRead(ARM)==HIGH) seenOpen=true;
    auto old=esp_camera_fb_get();
    if (!old) return;
    esp_camera_fb_return(old);
    uint32_t start=millis();
    auto frame=esp_camera_fb_get();
    if (!frame) return;
    auto target=rook::detect(frame->buf,frame->len);
    esp_camera_fb_return(frame);
    VL53L0X_RangingMeasurementData_t sample={};
    bool valid=tof.rangingTest(&sample,false)==0 && sample.RangeStatus==0;
    bool armed=seenOpen && digitalRead(ARM)==LOW;
    int mm=sample.RangeMilliMeter;
    auto drive=rook::steer(target,mm,valid,armed,millis()-start);
    if (drive.left || drive.right) {
        ledcWrite(L_CH,drive.left);
        ledcWrite(R_CH,drive.right);
        digitalWrite(SLEEP_PIN,HIGH);
        for (int i=0; i<12 && digitalRead(ARM)==LOW; ++i) delay(5);
        digitalWrite(SLEEP_PIN,LOW);
        ledcWrite(L_CH,0);
        ledcWrite(R_CH,0);
    }
    Serial.printf("x=%d red=%d mm=%d valid=%d armed=%d L=%d R=%d\n",
                  target.x,target.pixels,mm,valid,armed,drive.left,drive.right);
}
