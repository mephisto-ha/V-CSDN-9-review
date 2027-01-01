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
