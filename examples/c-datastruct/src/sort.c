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
