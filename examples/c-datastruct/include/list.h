/* list.h 单链表的对外接口
 * 头文件只写“能做什么”，不写“怎么做”。使用者只需要看这一页。 */
#ifndef LIST_H
#define LIST_H
 
#include <stdbool.h>
#include <stddef.h>
 
typedef struct Node {
    int value;
    struct Node *next;
} Node;
 
/* 带头结点：head 本身不存数据，这样插入和删除第一个元素不需要特殊处理 */
typedef struct {
    Node head;
    size_t size;
} List;
 
void list_init(List *l);
void list_free(List *l);                          /* 用完必须调用，否则内存泄漏 */
bool list_insert(List *l, size_t pos, int value); /* pos 从 0 开始，成功返回 true */
bool list_remove(List *l, size_t pos, int *out);  /* out 可以传 NULL */
void list_reverse(List *l);                       /* 原地逆置，空间 O(1) */
const Node *list_kth_from_end(const List *l, size_t k); /* 倒数第 k 个，k 从 1 开始 */
 
#endif
