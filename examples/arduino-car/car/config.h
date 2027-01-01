// config.h 接线和参数。换引脚、调手感只改这里
#pragma once
#include <stdint.h>
 
namespace cfg {
// TB6612 电机驱动。带 ~ 的引脚才支持 PWM，UNO 上是 3 5 6 9 10 11
constexpr uint8_t L_PWM = 5, L_IN1 = 7, L_IN2 = 8;
constexpr uint8_t R_PWM = 6, R_IN1 = 9, R_IN2 = 10;
constexpr uint8_t STANDBY = 4;
// HC-SR04 超声波
constexpr uint8_t TRIG = 12, ECHO = 11;
// 电池经过 20k 和 10k 分压接到 A0，满电 8.4 V 时引脚是 2.8 V
constexpr uint8_t BATTERY = 14; // UNO 上 A0 的编号就是 14
constexpr float DIVIDER = 3.0f;
 
constexpr uint16_t SLOW_CM = 40, STOP_CM = 18, CLEAR_CM = 30;
constexpr uint16_t BACK_MS = 400, TURN_MS = 350;
constexpr int16_t CRUISE = 180, CREEP = 110, SPIN = 150;
constexpr float LOW_VOLT = 6.4f; // 两节锂电池低于 6.4 V 就停车，过放会损坏电池
}
