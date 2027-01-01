// Pilot.cpp 状态：巡航 → 减速 → 后退 → 转弯 → 巡航，低电量时停车
#include "Pilot.h"
#include "config.h"
 
Wheels Pilot::update(uint16_t cm, float volts, uint32_t now) {
    if (volts < cfg::LOW_VOLT) go(HALT, now); // 停下后不再恢复，要换电池重启
    uint32_t spent = now - since_;            // 无符号相减，毫秒计数约 49 天归零也不受影响
 
    switch (state_) {
        case CRUISE:
        case CREEP:
            if (cm <= cfg::STOP_CM) { right_ = !right_; go(BACK, now); } // 每次换个方向转，不容易困在角落
            else if (cm <= cfg::SLOW_CM) state_ = CREEP;
            else state_ = CRUISE;
            break;
        case BACK:
            if (spent >= cfg::BACK_MS) go(TURN, now);
            break;
        case TURN: // 至少转一小会儿，并且前方确实空了才走
            if (spent >= cfg::TURN_MS && cm > cfg::CLEAR_CM) go(CRUISE, now);
            break;
        case HALT:
            break;
    }
    switch (state_) {
        case CRUISE: return {cfg::CRUISE, cfg::CRUISE};
        case CREEP:  return {cfg::CREEP, cfg::CREEP};
        case BACK:   return {-cfg::CREEP, -cfg::CREEP};
        case TURN:   return right_ ? Wheels{cfg::SPIN, -cfg::SPIN} : Wheels{-cfg::SPIN, cfg::SPIN};
        default:     return {0, 0};
    }
}
