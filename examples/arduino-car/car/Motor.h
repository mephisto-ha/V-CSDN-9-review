// Motor.h 一个电机：给 -255 到 255 的速度，正数前进，负数后退
#pragma once
#include <stdint.h>
 
class Motor {
public:
    Motor(uint8_t pwm, uint8_t in1, uint8_t in2) : pwm_(pwm), in1_(in1), in2_(in2) {}
    void begin();
    void set(int16_t speed);
 
private:
    uint8_t pwm_, in1_, in2_;
};
