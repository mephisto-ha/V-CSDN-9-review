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
