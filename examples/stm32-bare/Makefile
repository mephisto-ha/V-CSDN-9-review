# make        编译固件，显示占用空间
# make test   在电脑上测试逻辑
# make sim    在 QEMU 模拟器里运行，不需要开发板
# make flash  用 ST-Link 烧录到真实的板子
CC     := arm-none-eabi-gcc
CFLAGS := -mcpu=cortex-m3 -mthumb -std=c11 -Os -g -Wall -Wextra -ffreestanding -ffunction-sections
LD     := -nostartfiles -nostdlib -Wl,--gc-sections -T src/link.ld -lgcc
 
fw.elf: $(wildcard src/*.c src/*.h) src/link.ld
	$(CC) $(CFLAGS) src/*.c $(LD) -o $@
	arm-none-eabi-size $@
 
test:
	cc -std=c11 -Wall -Wextra -fsanitize=address,undefined tests/test_host.c src/command.c -o test_host && ./test_host
 
sim: fw.elf
	qemu-system-arm -M stm32vldiscovery -kernel $< -nographic
 
flash: fw.elf
	openocd -f interface/stlink.cfg -f target/stm32f1x.cfg -c "program $< verify reset exit"
 
clean:
	rm -f fw.elf test_host
 
.PHONY: test sim flash clean
