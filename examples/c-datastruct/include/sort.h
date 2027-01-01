/* sort.h 三种最常考的 O(n log n) 排序 */
#ifndef SORT_H
#define SORT_H
 
#include <stdbool.h>
#include <stddef.h>
 
void quick_sort(int a[], size_t n); /* 平均最快，不稳定，最坏 O(n²) */
bool merge_sort(int a[], size_t n); /* 稳定，需要 O(n) 额外空间 */
void heap_sort(int a[], size_t n);  /* 不稳定，空间 O(1)，最坏也是 O(n log n) */
 
#endif
