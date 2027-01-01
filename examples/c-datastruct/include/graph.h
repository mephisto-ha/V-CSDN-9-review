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
