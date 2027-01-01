// Motor.cpp 引脚不能直接带动电机：引脚只能给约 20 mA，电机要几百 mA，所以中间必须有驱动芯片
#include "Motor.h"
#include <Arduino.h>
 
void Motor::begin() {
    pinMode(pwm_, OUTPUT);
    pinMode(in1_, OUTPUT);
    pinMode(in2_, OUTPUT);
    set(0);
}
 
void Motor::set(int16_t speed) {
    speed = constrain(speed, -255, 255);
    digitalWrite(in1_, speed > 0); // 两个方向引脚决定电流朝哪边流
    digitalWrite(in2_, speed < 0); // 都是低电平时电机自由滑行
    analogWrite(pwm_, abs(speed)); // 占空比决定平均电压，也就是速度
}
