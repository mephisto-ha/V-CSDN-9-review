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
