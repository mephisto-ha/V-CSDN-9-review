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
