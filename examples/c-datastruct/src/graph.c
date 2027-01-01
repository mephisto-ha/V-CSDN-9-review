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
