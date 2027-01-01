/* hashmap.c 链地址法哈希表，装填因子超过 0.75 时扩容 */
#include "hashmap.h"
 
#include <stdlib.h>
#include <string.h>
 
struct Entry {
    char *key;
    int value;
    Entry *next; /* 同一个桶里的冲突元素串成链表 */
};
 
/* FNV-1a 哈希：逐字节异或再乘质数，简单且分布均匀 */
static size_t hash(const char *s) {
    size_t h = 1469598103934665603u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 1099511628211u;
    return h;
}
 
bool map_init(HashMap *m) {
    m->cap = 8;
    m->size = 0;
    m->buckets = calloc(m->cap, sizeof *m->buckets); /* calloc 会清零，所有桶初始为 NULL */
    return m->buckets != NULL;
}
 
void map_free(HashMap *m) {
    for (size_t i = 0; i < m->cap; i++)
        for (Entry *e = m->buckets[i], *next; e; e = next) {
            next = e->next;
            free(e->key);
            free(e);
        }
    free(m->buckets);
}
 
/* 返回指向“指向目标的指针”的指针。
 * 这样删除时不用区分目标是不是桶里的第一个。 */
static Entry **find(const HashMap *m, const char *key) {
    Entry **p = &m->buckets[hash(key) & (m->cap - 1)]; /* cap 是 2 的幂，与运算等价于取余 */
    while (*p && strcmp((*p)->key, key) != 0) p = &(*p)->next;
    return p;
}
 
/* 扩容时桶号会变，所以每个元素都要重新安放。
 * 单次是 O(n)，但平均到每次插入仍是 O(1)，这叫均摊分析。 */
static bool grow(HashMap *m) {
    HashMap big = {calloc(m->cap * 2, sizeof(Entry *)), m->cap * 2, m->size};
    if (!big.buckets) return false;
    for (size_t i = 0; i < m->cap; i++)
        for (Entry *e = m->buckets[i], *next; e; e = next) {
            next = e->next;
            size_t j = hash(e->key) & (big.cap - 1);
            e->next = big.buckets[j];
            big.buckets[j] = e;
        }
    free(m->buckets);
    *m = big;
    return true;
}
 
bool map_put(HashMap *m, const char *key, int value) {
    Entry **p = find(m, key);
    if (*p) {
        (*p)->value = value;
        return true;
    }
    if ((m->size + 1) * 4 > m->cap * 3) { /* 用整数比较代替 0.75，避免浮点 */
        if (!grow(m)) return false;
        p = find(m, key); /* 桶变了，位置要重新找 */
    }
    Entry *e = malloc(sizeof *e);
    char *copy = malloc(strlen(key) + 1); /* 自己存一份键，调用者的字符串随时可能失效 */
    if (!e || !copy) {
        free(e);
        free(copy);
        return false;
    }
    strcpy(copy, key);
    *e = (Entry){copy, value, *p};
    *p = e;
    m->size++;
    return true;
}
 
bool map_get(const HashMap *m, const char *key, int *out) {
    Entry *e = *find(m, key);
    if (e && out) *out = e->value;
    return e != NULL;
}
 
bool map_remove(HashMap *m, const char *key) {
    Entry **p = find(m, key), *dead = *p;
    if (!dead) return false;
    *p = dead->next;
    free(dead->key);
    free(dead);
    m->size--;
    return true;
}
