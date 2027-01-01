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
