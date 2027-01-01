/* hashmap.h 字符串到整数的哈希表 */
#ifndef HASHMAP_H
#define HASHMAP_H
 
#include <stdbool.h>
#include <stddef.h>
 
typedef struct Entry Entry; /* 不公开内部结构，使用者无法依赖它，以后可以随意改 */
 
typedef struct {
    Entry **buckets;
    size_t cap;  /* 桶的数量，始终是 2 的幂 */
    size_t size; /* 元素个数 */
} HashMap;
 
bool map_init(HashMap *m);
void map_free(HashMap *m);
bool map_put(HashMap *m, const char *key, int value); /* 已存在则覆盖 */
bool map_get(const HashMap *m, const char *key, int *out);
bool map_remove(HashMap *m, const char *key);
 
#endif
