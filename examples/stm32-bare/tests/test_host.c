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
