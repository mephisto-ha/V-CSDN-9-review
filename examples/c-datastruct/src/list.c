/* list.c 单链表的实现 */
#include "list.h"
 
#include <stdlib.h>
 
void list_init(List *l) {
    l->head.next = NULL;
    l->size = 0;
}
 
void list_free(List *l) {
    Node *p = l->head.next;
    while (p) {
        Node *next = p->next; /* 先记住下一个，再释放当前，顺序反了就会访问已释放的内存 */
        free(p);
        p = next;
    }
    list_init(l);
}
 
/* 找到第 pos 个元素的前驱。插入和删除都要用，所以单独写成函数。
 * static 表示只在本文件内可见，相当于“私有”。 */
static Node *prev_of(List *l, size_t pos) {
    Node *p = &l->head;
    while (pos--) p = p->next;
    return p;
}
 
bool list_insert(List *l, size_t pos, int value) {
    if (pos > l->size) return false; /* 允许等于 size，表示插在末尾 */
    Node *n = malloc(sizeof *n);
    if (!n) return false;
    Node *prev = prev_of(l, pos);
    n->value = value;
    n->next = prev->next; /* 先接后面，再接前面。反过来写，后半条链就丢了 */
    prev->next = n;
    l->size++;
    return true;
}
 
bool list_remove(List *l, size_t pos, int *out) {
    if (pos >= l->size) return false;
    Node *prev = prev_of(l, pos), *dead = prev->next;
    if (out) *out = dead->value;
    prev->next = dead->next;
    free(dead);
    l->size--;
    return true;
}
 
/* 头插法逆置：逐个摘下结点，插到头结点后面。时间 O(n)，空间 O(1) */
void list_reverse(List *l) {
    Node *p = l->head.next;
    l->head.next = NULL;
    while (p) {
        Node *next = p->next;
        p->next = l->head.next;
        l->head.next = p;
        p = next;
    }
}
 
/* 快慢指针：快的先走 k 步，然后一起走。快的到头时，慢的正好在倒数第 k 个。
 * 只遍历一遍，是考试里的高频题。 */
const Node *list_kth_from_end(const List *l, size_t k) {
    if (k == 0 || k > l->size) return NULL;
    const Node *fast = l->head.next, *slow = l->head.next;
    while (k--) fast = fast->next;
    while (fast) {
        fast = fast->next;
        slow = slow->next;
    }
    return slow;
}
