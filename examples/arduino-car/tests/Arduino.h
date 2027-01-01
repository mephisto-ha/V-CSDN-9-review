// Arduino.h 假的 Arduino 环境，只实现用到的函数，让同一份代码能在电脑上编译
#pragma once
#include <cstdint>
#include <cstdlib>
#include <algorithm>
#include <map>
using std::max;
using std::min;
enum { LOW, HIGH, INPUT, OUTPUT };
#define constrain(x, a, b) ((x) < (a) ? (a) : (x) > (b) ? (b) : (x))
 
struct Fake { // 测试可以随意设置环境，并检查引脚
    std::map<int, int> pins, pwm;
    uint32_t now = 0;
    float distance = 200, battery = 8.0f;
};
inline Fake fake;
inline void pinMode(int, int) {}
inline void digitalWrite(int p, int v) { fake.pins[p] = v; }
inline void analogWrite(int p, int v) { fake.pwm[p] = v; }
inline int analogRead(int) { return int(fake.battery / 3 / 5 * 1023); }
inline void delayMicroseconds(int) {}
inline uint32_t millis() { return fake.now; }
inline unsigned long pulseIn(int, int, unsigned long timeout) { auto t = (unsigned long)(fake.distance * 58); return t > timeout ? 0 : t; }
struct FakeSerial { void begin(long) {} template <class T> void print(T) {} template <class T> void println(T) {} };
inline FakeSerial Serial;
