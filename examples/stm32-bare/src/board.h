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
