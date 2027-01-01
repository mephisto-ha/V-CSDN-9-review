/* test_all.c 不用任何测试框架，assert 失败会直接指出是哪一行 */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
 
#include "graph.h"
#include "hashmap.h"
#include "list.h"
#include "sort.h"
 
static void test_list(void) {
    List l;
    list_init(&l);
    for (int i = 0; i < 5; i++) assert(list_insert(&l, l.size, i)); /* 0 1 2 3 4 */
    assert(!list_insert(&l, 99, 0));                                /* 越界要拒绝 */
    assert(list_kth_from_end(&l, 2)->value == 3);
    assert(list_kth_from_end(&l, 6) == NULL);
    list_reverse(&l); /* 4 3 2 1 0 */
    int v;
    assert(list_remove(&l, 0, &v) && v == 4);
    assert(list_remove(&l, 3, &v) && v == 0); /* 删最后一个 */
    assert(l.size == 3);
    list_free(&l);
}
 
static void test_hashmap(void) {
    HashMap m;
    char key[16];
    int v;
    assert(map_init(&m));
    for (int i = 0; i < 1000; i++) { /* 数量足够多，才会触发几次扩容 */
        snprintf(key, sizeof key, "k%d", i);
        assert(map_put(&m, key, i));
    }
    for (int i = 0; i < 1000; i++) {
        snprintf(key, sizeof key, "k%d", i);
        assert(map_get(&m, key, &v) && v == i);
    }
    assert(map_put(&m, "k7", 70) && m.size == 1000); /* 覆盖不增加数量 */
    assert(map_get(&m, "k7", &v) && v == 70);
    assert(map_remove(&m, "k7") && !map_get(&m, "k7", NULL) && !map_remove(&m, "k7"));
    map_free(&m);
}
 
static void test_graph(void) {
    Graph g;
    int d[6], order[6];
    assert(graph_init(&g, 6)); /* 顶点 5 故意不连，用来测“到不了” */
    graph_add(&g, 0, 1, 7), graph_add(&g, 0, 2, 2), graph_add(&g, 2, 1, 3);
    graph_add(&g, 1, 3, 1), graph_add(&g, 2, 3, 8), graph_add(&g, 3, 4, 2);
    assert(graph_dijkstra(&g, 0, d));
    assert(d[1] == 5 && d[2] == 2 && d[3] == 6 && d[4] == 8 && d[5] == GRAPH_INF);
    assert(graph_bfs(&g, 0, d) && d[3] == 2 && d[4] == 3);
    assert(graph_toposort(&g, order) == 6);
    graph_add(&g, 4, 0, 1); /* 加一条回边形成环 */
    assert(graph_toposort(&g, order) < 6);
    graph_free(&g);
}
 
static int cmp(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b); /* 不要写 a - b，大数相减会溢出 */
}
 
static void test_sort(void) {
    srand(1); /* 固定种子，失败时能重现 */
    for (int round = 0; round < 2000; round++) {
        size_t n = (size_t)rand() % 40;
        int src[40], want[40], got[40];
        for (size_t i = 0; i < n; i++) want[i] = src[i] = rand() % 10; /* 范围小，重复多，更容易暴露错误 */
        qsort(want, n, sizeof *want, cmp);
        memcpy(got, src, sizeof src), quick_sort(got, n), assert(!memcmp(got, want, n * sizeof *got));
        memcpy(got, src, sizeof src), assert(merge_sort(got, n)), assert(!memcmp(got, want, n * sizeof *got));
        memcpy(got, src, sizeof src), heap_sort(got, n), assert(!memcmp(got, want, n * sizeof *got));
    }
}
 
int main(void) {
    test_list();
    test_hashmap();
    test_graph();
    test_sort();
    puts("全部通过");
    return 0;
}
