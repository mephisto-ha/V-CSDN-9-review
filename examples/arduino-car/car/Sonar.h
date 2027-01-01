// Sonar.h 超声波测距，带滤波
#pragma once
#include <stdint.h>
 
class Sonar {
public:
    static constexpr uint16_t FAR = 400; // 超出量程或没有回波
    Sonar(uint8_t trig, uint8_t echo) : trig_(trig), echo_(echo) {}
    void begin();
    uint16_t read(); // 厘米，取最近三次的中间值
 
private:
    uint16_t once();
    uint8_t trig_, echo_, at_ = 0;
    uint16_t last_[3] = {FAR, FAR, FAR};
};
