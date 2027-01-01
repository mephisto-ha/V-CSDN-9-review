// Sonar.cpp
#include "Sonar.h"
#include <Arduino.h>
 
void Sonar::begin() {
    pinMode(trig_, OUTPUT);
    pinMode(echo_, INPUT);
    digitalWrite(trig_, LOW);
}
 
uint16_t Sonar::once() {
    digitalWrite(trig_, HIGH); // 10 微秒的高电平，模块收到后发出 8 个超声波脉冲
    delayMicroseconds(10);
    digitalWrite(trig_, LOW);
    // 回波引脚高电平的时间就是声音来回的时间。必须给超时，否则没有回波时会卡住整整 1 秒
    unsigned long us = pulseIn(echo_, HIGH, 25000UL);
    return us ? us / 58 : FAR; // 声速 340 m/s，来回，所以每厘米约 58 微秒
}
 
uint16_t Sonar::read() {
    last_[at_] = once();
    at_ = (at_ + 1) % 3;
    uint16_t a = last_[0], b = last_[1], c = last_[2];
    return max(min(a, b), min(max(a, b), c)); // 三个数的中间值，能去掉偶尔的错误读数
}
