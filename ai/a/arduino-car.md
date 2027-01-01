# Arduino 避障小车

- 课号：cpp.22、hw.25
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-cpp.22
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

超声波测距、电机驱动、低电量保护，加一个会减速、后退、转弯的状态机。同一份代码能在电脑上编译测试。

## 一、怎么运行

```bash
g++ -std=c++17 -Wall -Itests -Icar tests/test.cpp car/*.cpp -o car_test && ./car_test
arduino-cli compile -b arduino:avr:uno car
arduino-cli upload -b arduino:avr:uno -p /dev/ttyACM0 car
```

验证情况：行为测试在电脑上通过，覆盖减速、后退、换向、错误读数和低电量。没有在真实小车上运行。

## 二、项目架构

```
Sonar 距离 ─┐
            ├─> Pilot 决定两个轮子的速度 ─> Motor ─> TB6612 ─> 电机
电池电压  ──┘        （不碰引脚，可在电脑上测）
```

| 现在 | 条件 | 变成 |
| --- | --- | --- |
| 巡航 | 40 厘米内 | 减速 |
| 巡航或减速 | 18 厘米内 | 后退 |
| 后退 | 过了 0.4 秒 | 转弯，每次换方向 |
| 转弯 | 转够 0.35 秒，并且前方超过 30 厘米 | 巡航 |
| 任何状态 | 电压低于 6.4 伏 | 停车，不再恢复 |

电源要分开：电机由电池直接供给驱动芯片，单片机走稳压，两边的地必须接在一起。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `car/car.ino` | 读传感器、决策、驱动电机 |
| `car/config.h` | 接线和参数 |
| `car/Pilot.h` | 驾驶决策的接口和状态 |
| `car/Pilot.cpp` | 状态转换 |
| `car/Motor.h` | 一个电机 |
| `car/Motor.cpp` | 方向和调速 |
| `car/Sonar.h` | 超声波接口 |
| `car/Sonar.cpp` | 测距和滤波 |
| `tests/test.cpp` | 在电脑上开这辆车 |
| `tests/Arduino.h` | 假的 Arduino 环境 |

## 四、为什么这样分

- 三次读数取中间值，偶尔一次错误读数不会让车突然刹住

- 停和走用不同的距离，避免在边界上来回抖动

- 低电量后锁定停车。电机一停，电压会回升，如果自动恢复，车就会一抖一抖

- 驱动芯片的使能脚在初始化完成后才打开，上电瞬间不会窜出去

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| 电机一转，单片机就重启 | 电机启动电流大，把电压拉低了 | 电机和单片机是否分开供电，电源旁有没有大电容 |
| 距离一直是 400 或 0 | 没有回波，或接线错误 | TRIG 和 ECHO 有没有接反，模块是不是 5 V 供电 |
| 轮子只响不转 | 占空比太低，克服不了摩擦 | 从 180 往上试，低速时先给一下大的再降下来 |
| 一个轮子反着转 | 电机线接反 | 对调那个电机的两根线，不用改代码 |
| avrdude: stk500_recv() programmer is not responding | 上传失败 | 端口和板子型号选对没有，0 和 1 号引脚有没有接东西 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加上舵机，转弯前先左右看，选更空的一边

2. 两个轮子快慢不一，走不直：加编码器或用参数修正

3. 换成 ESP32，用手机网页遥控，要求 Pilot 不改

## 七、交给 AI 的提示词

```
车在墙角会反复左右转，出不来。先看 Pilot.cpp，写一条能重现这个问题的测试，再提出两种改法并比较，等我选择后再改。
```

## car/car.ino

读传感器、决策、驱动电机

````
// car.ino 组装：读传感器 → 决策 → 驱动电机
#include <Arduino.h>
#include "Motor.h"
#include "Pilot.h"
#include "Sonar.h"
#include "config.h"

Motor left(cfg::L_PWM, cfg::L_IN1, cfg::L_IN2), right(cfg::R_PWM, cfg::R_IN1, cfg::R_IN2);
Sonar sonar(cfg::TRIG, cfg::ECHO);
Pilot pilot;
uint32_t nextRead = 0, nextLog = 0;

void setup() {
    Serial.begin(115200);
    pinMode(cfg::STANDBY, OUTPUT);
    digitalWrite(cfg::STANDBY, LOW); // 初始化完成之前，驱动芯片保持关闭，防止上电瞬间窜车
    left.begin();
    right.begin();
    sonar.begin();
    digitalWrite(cfg::STANDBY, HIGH);
}

void loop() {
    uint32_t now = millis();
    if ((int32_t)(now - nextRead) < 0) return;
    nextRead = now + 60; // 两次测距至少隔 60 毫秒，否则会收到上一次的回波

    uint16_t cm = sonar.read();
    float volts = analogRead(cfg::BATTERY) * 5.0f / 1023 * cfg::DIVIDER;
    Wheels w = pilot.update(cm, volts, now);
    left.set(w.left);
    right.set(w.right);

    if ((int32_t)(now - nextLog) >= 0) { // 打印要限速，串口发满后会拖慢整个循环
        nextLog = now + 500;
        Serial.print(cm); Serial.print(" cm  ");
        Serial.print(volts); Serial.print(" V  state ");
        Serial.println((int)pilot.state());
    }
}
````

## car/config.h

接线和参数

````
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
````

## car/Pilot.h

驾驶决策的接口和状态

````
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
````

## car/Pilot.cpp

状态转换

````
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
````

## car/Motor.h

一个电机

````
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
````

## car/Motor.cpp

方向和调速

````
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
````

## car/Sonar.h

超声波接口

````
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
````

## car/Sonar.cpp

测距和滤波

````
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
````

## tests/test.cpp

在电脑上开这辆车

````
// test.cpp 在电脑上开这辆车。运行：
//   g++ -std=c++17 -Wall -Itests -Icar tests/test.cpp car/*.cpp -o car_test && ./car_test
#include <cassert>
#include <cstdio>
#include "../car/car.ino"

static void run(uint32_t ms) { for (uint32_t end = fake.now + ms; fake.now < end; fake.now++) loop(); }
static int speed(uint8_t pwm, uint8_t in1, uint8_t in2) { return fake.pwm[pwm] * (fake.pins[in1] - fake.pins[in2]); }
static int L() { return speed(cfg::L_PWM, cfg::L_IN1, cfg::L_IN2); }
static int R() { return speed(cfg::R_PWM, cfg::R_IN1, cfg::R_IN2); }

int main() {
    setup();
    assert(fake.pins[cfg::STANDBY] == HIGH);
    run(500);
    assert(L() == cfg::CRUISE && R() == cfg::CRUISE);   // 前方空旷，全速
    fake.distance = 35; run(300);
    assert(L() == cfg::CREEP);                          // 接近障碍，减速
    fake.distance = 10; run(200);
    assert(L() < 0 && R() < 0);                         // 太近，后退
    run(500);
    assert(L() == -R());                                // 原地转弯
    int first = L();
    run(3000);
    assert(L() == first);                               // 前方一直堵着，就继续转，不会往前撞
    fake.distance = 200; run(300);
    assert(L() == cfg::CRUISE);
    fake.distance = 10; run(800);
    assert(L() == -first);                              // 下一次换个方向转
    fake.distance = 200; run(1000);

    for (int i = 0; i < 20; i++) { fake.distance = i % 5 ? 200 : 3; run(60); assert(L() == cfg::CRUISE); } // 偶尔的错误读数不影响
    fake.distance = 999; run(300);
    assert(L() == cfg::CRUISE);                         // 没有回波当作很远
    fake.battery = 6.0f; run(200);
    assert(L() == 0 && R() == 0);
    fake.battery = 8.0f; run(500);
    assert(L() == 0);                                   // 电压回升也不自己动
    puts("全部通过");
}
````

## tests/Arduino.h

假的 Arduino 环境

````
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
````
