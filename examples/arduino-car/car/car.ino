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
