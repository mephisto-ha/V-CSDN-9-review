# C 语言数据结构库

- 课号：c.27、csbase.8
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-c.27
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

四个模块，头文件和实现分开，带内存检查和两千组随机测试。对应数据结构课的大部分编程题。

## 一、怎么运行

```bash
make
make clean
```

验证情况：在 GCC 下打开全部警告和内存检查，测试通过。

## 二、项目架构

C 项目的基本组织方式是**每个模块一对文件**：`.h` 是说明书，`.c` 是实现。别的文件只包含 `.h`，不关心里面怎么写。

```
tests/test_all.c ──包含──> include/*.h
                                ▲
src/list.c  src/hashmap.c  src/graph.c  src/sort.c   各自实现，互不依赖
```

从源码到程序要经过四步：预处理展开 `#include` 和宏，编译成汇编，汇编成目标文件 `.o`，最后链接成可执行文件。看懂这四步，就能分清报错发生在哪一步。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `include/list.h` | 单链表接口。先读它，了解能做什么 |
| `src/list.c` | 插入、删除、逆置、找倒数第 k 个 |
| `include/hashmap.h` | 哈希表接口，隐藏了内部结构 |
| `src/hashmap.c` | 链地址法、扩容、删除 |
| `include/graph.h` | 图的接口 |
| `src/graph.c` | 广度优先、Dijkstra、拓扑排序 |
| `include/sort.h` | 三种排序的接口和特点 |
| `src/sort.c` | 快速排序、归并排序、堆排序 |
| `tests/test_all.c` | 全部测试，看它就知道每个函数怎么用 |
| `Makefile` | 编译规则和内存检查开关 |

## 四、为什么这样分

- 模块之间互不依赖，所以可以单独拿走任何一个用到自己的作业里

- 哈希表的 `struct Entry` 只在 `.c` 里定义，使用者碰不到，以后改实现不会影响别人

- 随机测试和标准库的 `qsort` 对比结果，比自己想几个例子可靠得多

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| undefined reference to 'list_init | 链接阶段报错：声明了但没找到实现 | 编译命令里有没有包含 list.c |
| implicit declaration of function | 没有包含对应的头文件 | 文件开头的 #include |
| Segmentation fault | 访问了非法地址，多半是空指针或已释放的内存 | 用本工程的编译选项重跑，会直接指出行号 |
| heap-use-after-free | 释放之后又使用 | 释放链表时有没有先保存 next |
| LeakSanitizer 报告泄漏 | malloc 的内存没有 free | 每个 init 是否都有对应的 free |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 给链表加“判断是否有环”，先写测试再实现

2. 把 Dijkstra 改成用堆，比较一千个顶点时的耗时

3. 加一个平衡二叉树模块，沿用同样的文件组织

## 七、交给 AI 的提示词

```
逐行解释 src/hashmap.c 里的 find 函数为什么返回二级指针。然后把它改成只用一级指针的写法，对比两种写法在删除时的代码差别。
```

## include/list.h

单链表接口。先读它，了解能做什么

````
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
````

## src/list.c

插入、删除、逆置、找倒数第 k 个

````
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
````

## include/hashmap.h

哈希表接口，隐藏了内部结构

````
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
````

## src/hashmap.c

链地址法、扩容、删除

````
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
````

## include/graph.h

图的接口

````
/* graph.h 带权有向图，邻接表存储 */
#ifndef GRAPH_H
#define GRAPH_H

#include <limits.h>
#include <stdbool.h>

#define GRAPH_INF INT_MAX /* 表示到不了 */

typedef struct Edge {
    int to, weight;
    struct Edge *next;
} Edge;

typedef struct {
    int n;      /* 顶点编号 0 到 n-1 */
    Edge **adj; /* adj[u] 是从 u 出发的边组成的链表 */
} Graph;

bool graph_init(Graph *g, int n);
void graph_free(Graph *g);
bool graph_add(Graph *g, int from, int to, int weight);
bool graph_bfs(const Graph *g, int src, int dist[]);           /* dist[v] = 最少经过几条边 */
bool graph_dijkstra(const Graph *g, int src, int dist[]);      /* 权值不能为负 */
int graph_toposort(const Graph *g, int order[]);               /* 返回排出的个数，小于 n 说明有环 */

#endif
````

## src/graph.c

广度优先、Dijkstra、拓扑排序

````
/* graph.c 图的遍历、最短路和拓扑排序 */
#include "graph.h"

#include <stdlib.h>

bool graph_init(Graph *g, int n) {
    g->n = n;
    g->adj = calloc((size_t)n, sizeof *g->adj);
    return g->adj != NULL;
}

void graph_free(Graph *g) {
    for (int u = 0; u < g->n; u++)
        for (Edge *e = g->adj[u], *next; e; e = next) {
            next = e->next;
            free(e);
        }
    free(g->adj);
}

bool graph_add(Graph *g, int from, int to, int weight) {
    Edge *e = malloc(sizeof *e);
    if (!e) return false;
    *e = (Edge){to, weight, g->adj[from]};
    g->adj[from] = e;
    return true;
}

/* 广度优先：像水波一样一圈圈向外。用数组当队列，每个顶点最多入队一次，所以大小 n 就够。
 * 时间 O(V+E)。 */
bool graph_bfs(const Graph *g, int src, int dist[]) {
    int *queue = malloc((size_t)g->n * sizeof *queue), head = 0, tail = 0;
    if (!queue) return false;
    for (int i = 0; i < g->n; i++) dist[i] = GRAPH_INF;
    dist[src] = 0;
    queue[tail++] = src;
    while (head < tail) {
        int u = queue[head++];
        for (Edge *e = g->adj[u]; e; e = e->next)
            if (dist[e->to] == GRAPH_INF) { /* 第一次到达就是最短，入队时就要标记 */
                dist[e->to] = dist[u] + 1;
                queue[tail++] = e->to;
            }
    }
    free(queue);
    return true;
}

/* Dijkstra 的朴素实现，时间 O(V²)，适合顶点不多或边很密的图，也是笔试手算的过程。
 * 边稀疏时改用小顶堆，可以做到 O((V+E) log V)。 */
bool graph_dijkstra(const Graph *g, int src, int dist[]) {
    bool *done = calloc((size_t)g->n, sizeof *done);
    if (!done) return false;
    for (int i = 0; i < g->n; i++) dist[i] = GRAPH_INF;
    dist[src] = 0;
    for (int round = 0; round < g->n; round++) {
        int u = -1;
        for (int i = 0; i < g->n; i++) /* 贪心：选出还没确定的顶点里最近的一个 */
            if (!done[i] && dist[i] != GRAPH_INF && (u < 0 || dist[i] < dist[u])) u = i;
        if (u < 0) break; /* 剩下的都到不了 */
        done[u] = true;   /* 权值非负，所以它的距离不可能再变小 */
        for (Edge *e = g->adj[u]; e; e = e->next)
            if (dist[u] + e->weight < dist[e->to]) dist[e->to] = dist[u] + e->weight; /* 松弛 */
    }
    free(done);
    return true;
}

/* Kahn 算法：反复取出入度为 0 的顶点。用于课程先修、编译依赖这类问题 */
int graph_toposort(const Graph *g, int order[]) {
    int *indeg = calloc((size_t)g->n, sizeof *indeg), tail = 0;
    if (!indeg) return -1;
    for (int u = 0; u < g->n; u++)
        for (Edge *e = g->adj[u]; e; e = e->next) indeg[e->to]++;
    for (int i = 0; i < g->n; i++)
        if (indeg[i] == 0) order[tail++] = i;
    for (int head = 0; head < tail; head++) /* order 数组同时充当队列 */
        for (Edge *e = g->adj[order[head]]; e; e = e->next)
            if (--indeg[e->to] == 0) order[tail++] = e->to;
    free(indeg);
    return tail;
}
````

## include/sort.h

三种排序的接口和特点

````
/* sort.h 三种最常考的 O(n log n) 排序 */
#ifndef SORT_H
#define SORT_H

#include <stdbool.h>
#include <stddef.h>

void quick_sort(int a[], size_t n); /* 平均最快，不稳定，最坏 O(n²) */
bool merge_sort(int a[], size_t n); /* 稳定，需要 O(n) 额外空间 */
void heap_sort(int a[], size_t n);  /* 不稳定，空间 O(1)，最坏也是 O(n log n) */

#endif
````

## src/sort.c

快速排序、归并排序、堆排序

````
/* sort.c 快速排序、归并排序、堆排序 */
#include "sort.h"

#include <stdlib.h>
#include <string.h>

static void swap(int *x, int *y) {
    int t = *x;
    *x = *y;
    *y = t;
}

/* 快速排序。取中间元素做枢轴，避免在已经有序的数组上退化成 O(n²)。
 * 每次只递归较短的一半，较长的一半用循环处理，栈深度就不会超过 O(log n)。 */
void quick_sort(int a[], size_t n) {
    while (n > 1) {
        int pivot = a[n / 2];
        size_t i = 0, j = n - 1;
        for (;;) { /* Hoare 划分：两边向中间靠拢，遇到放错位置的一对就交换 */
            while (a[i] < pivot) i++;
            while (a[j] > pivot) j--;
            if (i >= j) break;
            swap(&a[i++], &a[j--]);
        }
        size_t left = i, right = n - i;
        if (left < right) {
            quick_sort(a, left);
            a += left;
            n = right;
        } else {
            quick_sort(a + left, right);
            n = left;
        }
    }
}

static void merge(int a[], int tmp[], size_t mid, size_t n) {
    size_t i = 0, j = mid, k = 0;
    while (i < mid && j < n) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++]; /* 用 <= 才能保证稳定 */
    while (i < mid) tmp[k++] = a[i++];
    while (j < n) tmp[k++] = a[j++];
    memcpy(a, tmp, n * sizeof *a);
}

static void merge_rec(int a[], int tmp[], size_t n) {
    if (n < 2) return;
    size_t mid = n / 2;
    merge_rec(a, tmp, mid);
    merge_rec(a + mid, tmp, n - mid);
    merge(a, tmp, mid, n);
}

bool merge_sort(int a[], size_t n) {
    int *tmp = malloc((n ? n : 1) * sizeof *tmp); /* 只申请一次，不要在递归里反复申请 */
    if (!tmp) return false;
    merge_rec(a, tmp, n);
    free(tmp);
    return true;
}

/* 把 a[i] 向下调整，使以 i 为根的子树满足大顶堆 */
static void sift_down(int a[], size_t i, size_t n) {
    for (size_t child; (child = 2 * i + 1) < n; i = child) {
        if (child + 1 < n && a[child + 1] > a[child]) child++; /* 选较大的孩子 */
        if (a[i] >= a[child]) return;
        swap(&a[i], &a[child]);
    }
}

void heap_sort(int a[], size_t n) {
    for (size_t i = n / 2; i-- > 0;) sift_down(a, i, n); /* 自底向上建堆，总共 O(n) */
    while (n > 1) {
        swap(&a[0], &a[--n]); /* 最大的放到末尾，堆缩小一个 */
        sift_down(a, 0, n);
    }
}
````

## tests/test_all.c

全部测试，看它就知道每个函数怎么用

````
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
````

## Makefile

编译规则和内存检查开关

````
# make        编译并运行测试
# make clean  清理
CC     ?= cc
# -Wall -Wextra 打开警告；-fsanitize 在运行时抓内存错误和未定义行为，调试阶段一定要开
CFLAGS ?= -std=c11 -Wall -Wextra -g -O1 -fsanitize=address,undefined -Iinclude
SRC    := $(wildcard src/*.c)
OBJ    := $(SRC:src/%.c=build/%.o)

test: build/test_all
	./$<

build/test_all: tests/test_all.c $(OBJ)
	$(CC) $(CFLAGS) $^ -o $@

# 模式规则：每个 .c 单独编译成 .o，改了哪个只重新编译哪个
build/%.o: src/%.c include/%.h | build
	$(CC) $(CFLAGS) -c $< -o $@

build:
	mkdir -p $@

clean:
	rm -rf build

.PHONY: test clean
````
