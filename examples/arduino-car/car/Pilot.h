// Pilot.h 驾驶决策。只输入距离、电压和时间，输出两个轮子的速度，不碰任何引脚
#pragma once
#include <stdint.h>
 
struct Wheels { int16_t left, right; };
 
class Pilot {
public:
    enum State : uint8_t { CRUISE, CREEP, BACK, TURN, HALT };
    Wheels update(uint16_t cm, float volts, uint32_t now);
    State state() const { return state_; }
 
private:
    void go(State s, uint32_t now) { state_ = s; since_ = now; }
    State state_ = CRUISE;
    uint32_t since_ = 0;
    bool right_ = false;
};
