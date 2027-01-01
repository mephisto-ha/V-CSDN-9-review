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
