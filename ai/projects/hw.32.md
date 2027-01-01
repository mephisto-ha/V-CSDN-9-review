# ESP-IDF 外设工程与板级测试

如何验证板端程序的行为？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.32)

## 查阅顺序

- **EEPROM 写读**　读写实现 · L64 — <code>ESP_ERROR_CHECK(i2c_eeprom_write(eeprom_handle, block_addr, buf, LENGTH));</code>
- **串口测试方法**　pytest · 测试串行输出
- **独立示例输出**　板端输出 · L18 — <code>printf("Hello world!\n");</code>
- **对应断言**　测试文件 · L19 — <code>dut.expect('Hello world!')</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- I²C 说明 · [docs/zh_CN/api-reference/peripherals/i2c.rst](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/docs/zh_CN/api-reference/peripherals/i2c.rst) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/8f9d2f9f26.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- EEPROM · [examples/peripherals/i2c/i2c_eeprom/README.md](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/peripherals/i2c/i2c_eeprom/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/d9393a0685.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- 读写实现 · [examples/peripherals/i2c/i2c_eeprom/main/i2c_eeprom_main.c](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/peripherals/i2c/i2c_eeprom/main/i2c_eeprom_main.c#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/9c08f34ae4.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- pytest · [docs/zh_CN/contribute/esp-idf-tests-with-pytest.rst](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/docs/zh_CN/contribute/esp-idf-tests-with-pytest.rst) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/1e1346b340.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- 板端输出 · [examples/get-started/hello_world/main/hello_world_main.c](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/get-started/hello_world/main/hello_world_main.c#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/fc78d36e8e.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- 测试文件 · [examples/get-started/hello_world/pytest_hello_world.py](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/get-started/hello_world/pytest_hello_world.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/87855e2aba.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
