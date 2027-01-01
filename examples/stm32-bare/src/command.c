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
