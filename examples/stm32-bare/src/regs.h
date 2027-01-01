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
