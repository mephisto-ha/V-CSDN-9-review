# STM32 裸机串口

- 课号：c.28、hw.26
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-c.28
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

一千多字节的完整固件。看清楚上电之后发生了什么、寄存器怎么配、中断怎么接。没有开发板也能在模拟器里运行。

## 一、怎么运行

```bash
make            # 需要 gcc-arm-none-eabi
make test       # 在电脑上测试逻辑
make sim        # 用 QEMU 运行，输入 on、off、blink 250
make flash      # 有 ST-Link 和开发板时烧录
```

验证情况：逻辑测试通过；固件在 QEMU 里实际运行，串口命令收发正常。没有在真实板子上运行，模拟器不显示指示灯。

## 二、项目架构

上电以后依次发生：

```
芯片从 0x08000000 读出栈顶地址和复位函数地址
  → Reset_Handler：把有初值的变量从 Flash 搬到内存，其余清零
  → main → board_init：开时钟 → 配引脚 → 配串口 → 开中断
  → 主循环：取串口数据 → 解析命令 → 到时间就翻转指示灯
              ▲
  中断随时打断：收到一个字节，放进环形缓冲区，立刻返回
```

和用 HAL 库的工程相比，结构一样，只是把库替你做的事写了出来。看懂这份，再用 HAL 就知道每个函数在干什么。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `src/main.c` | 主循环，先读它 |
| `src/command.h` | 命令解析的接口 |
| `src/command.c` | 把一行文字变成命令 |
| `src/ring.h` | 中断和主循环之间的缓冲区 |
| `src/board.h` | 这块板能做什么 |
| `src/board.c` | 时钟、引脚、串口、计时 |
| `src/regs.h` | 寄存器地址 |
| `src/startup.c` | 上电后最先运行的代码 |
| `src/link.ld` | 程序和变量放在哪里 |
| `tests/test_host.c` | 在电脑上运行的测试 |
| `Makefile` | 编译、模拟、烧录 |

## 四、为什么这样分

- 配置外设永远是同样的四步：开时钟、配引脚、配外设、开中断。换成定时器、SPI 也一样

- 中断里只做最少的事，主循环再慢也不会丢数据

- 逻辑和硬件分开，解析命令的错误在电脑上就能找完

- 用时间差判断该不该闪灯，而不是延时，所以同时能响应命令

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| undefined reference to `memset' | 没有标准库，而编译器把数组清零变成了 memset 调用 | 是不是在函数里写了 = {0}，改成静态变量，或自己实现 memset |
| 程序完全没有反应 | 向量表没有放在最前面，或栈顶地址不对 | 用 arm-none-eabi-objdump -h 看 .text 的起始地址 |
| 配置了引脚却没有输出 | 没有打开对应的时钟 | RCC 的那一位有没有置 1，这是最常见的原因 |
| 串口输出乱码 | 波特率算错，多半是时钟频率和以为的不一样 | CPU_HZ 是否与实际时钟一致，两边波特率是否相同 |
| 停在 Default_Handler | 发生硬件错误或没写的中断 | 用调试器看是哪个中断，检查指针和数组越界 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 改用 PA0 上的按键控制闪烁速度，记得消抖

2. 用定时器的 PWM 做呼吸灯

3. 换成 STM32F4，列出需要修改的文件和寄存器

## 七、交给 AI 的提示词

```
这是 board.c 和参考手册里 GPIO 的 CRH 寄存器说明。请逐位解释 (0x2u << 20) 配置了什么，再告诉我如果要把 PB5 配成上拉输入，应该写哪个寄存器的哪几位。不要直接给完整代码。
```

## src/main.c

主循环，先读它

````
/* main.c 主循环：不用延时函数，所以闪灯的同时也能响应命令 */
#include "board.h"
#include "command.h"

static LineReader line; /* 静态变量由启动代码清零。写成 main 里的 = {0}，编译器会去调用 memset，而这里没有标准库 */

int main(void) {
    uint32_t last = 0;
    unsigned period = 500;
    bool lit = false;

    board_init();
    uart_print("ready\r\n");
    for (;;) {
        char c;
        while (uart_read(&c)) {
            if (!line_feed(&line, c)) continue;
            Parsed p = command_parse(line.buf);
            switch (p.kind) {
                case CMD_ON:    period = 0; led_set(lit = true);  uart_print("led on\r\n");  break;
                case CMD_OFF:   period = 0; led_set(lit = false); uart_print("led off\r\n"); break;
                case CMD_BLINK: period = p.value; uart_print("blink "); uart_print_num(p.value); uart_print(" ms\r\n"); break;
                case CMD_BAD:   uart_print("? on | off | blink 10-10000\r\n"); break;
                case CMD_NONE:  break;
            }
        }
        /* 无符号数相减，计数器绕回 0 时结果仍然正确 */
        if (period && millis() - last >= period) {
            last = millis();
            led_set(lit = !lit);
        }
    }
}
````

## src/command.h

命令解析的接口

````
/* command.h 解析一行命令。不碰硬件，所以能在电脑上测试 */
#ifndef COMMAND_H
#define COMMAND_H
#include <stdbool.h>

typedef enum { CMD_NONE, CMD_ON, CMD_OFF, CMD_BLINK, CMD_BAD } Command;
typedef struct { Command kind; unsigned value; } Parsed;

Parsed command_parse(const char *line);

/* 逐个字符喂进来，凑齐一行返回 true */
typedef struct { char buf[24]; unsigned len; bool overflow; } LineReader;
bool line_feed(LineReader *r, char c);
#endif
````

## src/command.c

把一行文字变成命令

````
/* command.c 支持三条命令：on、off、blink 毫秒数 */
#include "command.h"

static bool starts(const char *s, const char *word, const char **rest) {
    while (*word) if (*s++ != *word++) return false;
    *rest = s;
    return true;
}

Parsed command_parse(const char *s) {
    const char *r;
    if (*s == 0) return (Parsed){CMD_NONE, 0};
    if (starts(s, "on", &r) && *r == 0) return (Parsed){CMD_ON, 0};
    if (starts(s, "off", &r) && *r == 0) return (Parsed){CMD_OFF, 0};
    if (starts(s, "blink ", &r) && *r) {
        unsigned n = 0;
        for (; *r; r++) {
            if (*r < '0' || *r > '9' || n > 10000) return (Parsed){CMD_BAD, 0};
            n = n * 10 + (unsigned)(*r - '0');
        }
        if (n >= 10 && n <= 10000) return (Parsed){CMD_BLINK, n};
    }
    return (Parsed){CMD_BAD, 0};
}

bool line_feed(LineReader *r, char c) {
    if (c == '\r' || c == '\n') {
        bool ready = r->len > 0 || r->overflow;
        if (r->overflow) r->len = 0, r->buf[0] = '?', r->len = 1; /* 太长的行变成错误命令，而不是截断后误执行 */
        r->buf[r->len] = 0;
        r->len = 0;
        r->overflow = false;
        return ready;
    }
    if (r->len < sizeof r->buf - 1) r->buf[r->len++] = c;
    else r->overflow = true;
    return false;
}
````

## src/ring.h

中断和主循环之间的缓冲区

````
/* ring.h 环形缓冲区：中断里往里放，主循环里往外取
 * 只有一个生产者和一个消费者时，不关中断也是安全的，因为两边各改各的下标 */
#ifndef RING_H
#define RING_H
#include <stdbool.h>
#include <stdint.h>

#define RING_SIZE 64u /* 必须是 2 的幂，这样取余可以用按位与 */

typedef struct {
    volatile uint8_t head, tail; /* 中断和主循环都会访问，要加 volatile */
    uint8_t data[RING_SIZE];
} Ring;

static inline bool ring_put(Ring *r, uint8_t x) {
    uint8_t next = (uint8_t)((r->head + 1) & (RING_SIZE - 1));
    if (next == r->tail) return false; /* 满了就丢掉新来的，不能覆盖没读的 */
    r->data[r->head] = x;              /* 先放数据，再移动下标。反过来，主循环可能读到旧数据 */
    r->head = next;
    return true;
}

static inline bool ring_get(Ring *r, uint8_t *x) {
    if (r->tail == r->head) return false;
    *x = r->data[r->tail];
    r->tail = (uint8_t)((r->tail + 1) & (RING_SIZE - 1));
    return true;
}
#endif
````

## src/board.h

这块板能做什么

````
/* board.h 这块板能做什么。换板子只改 board.c */
#ifndef BOARD_H
#define BOARD_H
#include <stdbool.h>
#include <stdint.h>

void board_init(void);
uint32_t millis(void);
void led_set(bool on);
bool uart_read(char *c);        /* 没有数据立刻返回 false，不等待 */
void uart_print(const char *s);
void uart_print_num(uint32_t n);
#endif
````

## src/board.c

时钟、引脚、串口、计时

````
/* board.c 时钟、引脚、串口、毫秒计时 */
#include "board.h"
#include "regs.h"
#include "ring.h"

static volatile uint32_t ticks;
static Ring rx;

void SysTick_Handler(void) { ticks++; } /* 每毫秒一次，只做一件事 */

void USART1_IRQHandler(void) {
    if (USART1_SR & SR_RXNE) ring_put(&rx, (uint8_t)USART1_DR); /* 读 DR 会自动清除标志 */
}

uint32_t millis(void) { return ticks; }

void board_init(void) {
    RCC_APB2ENR |= RCC_IOPAEN | RCC_IOPCEN | RCC_USART1EN; /* 第一步永远是开时钟 */

    /* PC13 接板载指示灯：推挽输出，最高 2 MHz，配置值 0010 */
    GPIOC_CRH = (GPIOC_CRH & ~(0xFu << 20)) | (0x2u << 20);
    /* PA9 发送：复用推挽输出 1011；PA10 接收：浮空输入 0100 */
    GPIOA_CRH = (GPIOA_CRH & ~(0xFFu << 4)) | (0xBu << 4) | (0x4u << 8);

    USART1_BRR = CPU_HZ / 115200;                              /* 波特率 = 时钟 ÷ BRR */
    USART1_CR1 = (1u << 13) | (1u << 5) | (1u << 3) | (1u << 2); /* 使能、接收中断、发送、接收 */
    NVIC_ISER1 = 1u << (USART1_IRQ - 32);                       /* 内核这边也要允许这个中断 */

    SYST_RVR = CPU_HZ / 1000 - 1; /* 从这个数倒数到 0，所以要减 1 */
    SYST_CVR = 0;
    SYST_CSR = 7; /* 用处理器时钟、允许中断、启动 */
}

/* 这类小板的灯接在 3.3 V 和引脚之间，所以低电平才亮 */
void led_set(bool on) { GPIOC_BSRR = on ? 1u << (13 + 16) : 1u << 13; }

bool uart_read(char *c) { return ring_get(&rx, (uint8_t *)c); }

void uart_print(const char *s) {
    while (*s) {
        while (!(USART1_SR & SR_TXE)) {} /* 等上一个字节发走 */
        USART1_DR = (uint8_t)*s++;
    }
}

void uart_print_num(uint32_t n) {
    char b[11], *p = b + 10;
    *p = 0;
    do *--p = (char)('0' + n % 10); while (n /= 10);
    uart_print(p);
}
````

## src/regs.h

寄存器地址

````
/* regs.h 用到的寄存器地址，全部来自 STM32F1 参考手册（RM0008）
 * 单片机编程的本质就是往特定地址写数。平时用的 HAL 库，底下做的也是这件事。 */
#ifndef REGS_H
#define REGS_H
#include <stdint.h>

/* volatile 告诉编译器：这个地址的内容随时会被硬件改变，每次都要真的去读写，不许优化掉 */
#define REG(addr) (*(volatile uint32_t *)(addr))

/* 时钟控制。外设默认断电，不开时钟就去配置，写什么都没有反应，这是新手最常见的问题 */
#define RCC_APB2ENR   REG(0x40021018)
#define RCC_IOPAEN    (1u << 2)
#define RCC_IOPCEN    (1u << 4)
#define RCC_USART1EN  (1u << 14)

/* GPIO 端口 A 和 C。每个引脚用 4 位配置，0 到 7 号在 CRL，8 到 15 号在 CRH */
#define GPIOA_CRH     REG(0x40010804)
#define GPIOC_CRH     REG(0x40011004)
#define GPIOC_BSRR    REG(0x40011010) /* 低 16 位置高，高 16 位置低，一次写完不怕被中断打断 */

/* 串口 1 */
#define USART1_SR     REG(0x40013800)
#define USART1_DR     REG(0x40013804)
#define USART1_BRR    REG(0x40013808)
#define USART1_CR1    REG(0x4001380C)
#define SR_RXNE       (1u << 5) /* 收到一个字节 */
#define SR_TXE        (1u << 7) /* 可以发下一个字节 */

/* Cortex-M3 内核自带的定时器和中断控制器，所有 M3 芯片地址都相同 */
#define SYST_CSR      REG(0xE000E010)
#define SYST_RVR      REG(0xE000E014)
#define SYST_CVR      REG(0xE000E018)
#define NVIC_ISER1    REG(0xE000E104)
#define USART1_IRQ    37

#define CPU_HZ        8000000u /* 复位后默认用内部 8 MHz 时钟 */
#endif
````

## src/startup.c

上电后最先运行的代码

````
/* startup.c 上电后最先运行的代码：准备好内存，再跳到 main */
#include <stdint.h>

extern uint32_t _sidata, _sdata, _edata, _sbss, _ebss, _estack; /* 由 link.ld 给出的地址 */
int main(void);

void Reset_Handler(void) {
    /* 有初值的全局变量存在 Flash 里，要先搬到内存 */
    for (uint32_t *src = &_sidata, *dst = &_sdata; dst < &_edata;) *dst++ = *src++;
    /* 没有初值的全局变量按 C 语言规定必须是 0 */
    for (uint32_t *p = &_sbss; p < &_ebss;) *p++ = 0;
    main();
    for (;;) {} /* main 不应该返回 */
}

/* 没有处理的中断和硬件错误都停在这里。
 * 程序“死机”时用调试器暂停，如果停在这里，说明是硬件错误，不是死循环。 */
void Default_Handler(void) {
    for (;;) {}
}

/* weak：别的文件写了同名函数就用别人的，没写就用默认的 */
void SysTick_Handler(void) __attribute__((weak, alias("Default_Handler")));
void USART1_IRQHandler(void) __attribute__((weak, alias("Default_Handler")));

/* 中断向量表，必须放在 Flash 最前面。第一项是栈顶地址，第二项是复位后执行的函数 */
__attribute__((section(".isr_vector"), used)) void (*const vectors[16 + 38])(void) = {
    [0] = (void (*)(void))&_estack,
    [1] = Reset_Handler,
    [2 ... 14] = Default_Handler,
    [15] = SysTick_Handler,
    [16 ... 52] = Default_Handler,
    [16 + 37] = USART1_IRQHandler, /* 编号 37 查参考手册的中断表得到 */
};
````

## src/link.ld

程序和变量放在哪里

````
/* link.ld 告诉链接器：程序放在哪里，变量放在哪里
 * 换芯片时只要改下面两个大小，数字在数据手册第一页 */
MEMORY {
  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 64K
  RAM   (rwx) : ORIGIN = 0x20000000, LENGTH = 8K
}
_estack = ORIGIN(RAM) + LENGTH(RAM);   /* 栈从内存最高处往下长 */

SECTIONS {
  .text : { KEEP(*(.isr_vector)) *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH
  _sidata = LOADADDR(.data);
  .data : { _sdata = .; *(.data*) . = ALIGN(4); _edata = .; } > RAM AT > FLASH
  .bss  : { _sbss = .; *(.bss*) *(COMMON) . = ALIGN(4); _ebss = .; } > RAM
}
````

## tests/test_host.c

在电脑上运行的测试

````
/* test_host.c 在电脑上运行的测试，只包含不碰硬件的部分 */
#include <assert.h>
#include <stdio.h>
#include <string.h>
#include "../src/command.h"
#include "../src/ring.h"

static Parsed feed(LineReader *r, const char *s) {
    Parsed last = {CMD_NONE, 0};
    for (; *s; s++) if (line_feed(r, *s)) last = command_parse(r->buf);
    return last;
}

int main(void) {
    LineReader r = {0};
    assert(feed(&r, "on\r\n").kind == CMD_ON);
    assert(feed(&r, "of").kind == CMD_NONE && feed(&r, "f\n").kind == CMD_OFF); /* 一行分两次到达 */
    Parsed p = feed(&r, "blink 250\n");
    assert(p.kind == CMD_BLINK && p.value == 250);
    assert(feed(&r, "blink 5\n").kind == CMD_BAD && feed(&r, "blink 99999999999\n").kind == CMD_BAD);
    assert(feed(&r, "onnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn\n").kind == CMD_BAD); /* 超长也不会越界 */
    assert(feed(&r, "on\n").kind == CMD_ON);                                       /* 之后仍然正常 */

    Ring q = {0};
    uint8_t x;
    assert(!ring_get(&q, &x));
    for (int round = 0; round < 5; round++) { /* 反复绕圈，检查下标回绕 */
        for (unsigned i = 0; i < RING_SIZE - 1; i++) assert(ring_put(&q, (uint8_t)i));
        assert(!ring_put(&q, 1));             /* 留一个空位区分空和满 */
        for (unsigned i = 0; i < RING_SIZE - 1; i++) assert(ring_get(&q, &x) && x == i);
    }
    puts("全部通过");
}
````

## Makefile

编译、模拟、烧录

````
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
````
