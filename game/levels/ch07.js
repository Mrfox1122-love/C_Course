/* 第 7 章：關卡 */
window.CHAPTERS.push(
{
  id: 7, name: '陣列指標站', title: '陣列及指標', sec: '7-1 ～ 7-3', icon: '🚂', color: '#22d3ee',
  intro: '陣列是一排連在一起的盒子，編號從 0 開始。指標是專門存「位址」的變數。',
  items: [
    { t: 'out', sec: '7-1', q: '陣列加總。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a[5] = {3, 1, 4, 1, 5};
    int i, sum = 0;
    for (i = 0; i < 5; i++)
        sum += a[i];
    printf("%d %d %d\n", a[0], a[4], sum);
    return 0;
}`, a: '3 5 14',
      ex: '索引從 0 開始，5 個元素是 a[0] 到 a[4]。3 + 1 + 4 + 1 + 5 = 14。' },
    { t: 'bug', sec: '7-1', q: '想印出全部 5 個元素，結果第一個沒印到，最後還印出怪數字。哪一行有問題？',
      code: C`#include <stdio.h>
int main()
{
    int a[5] = {10, 20, 30, 40, 50};
    int i;
    for (i = 1; i <= 5; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}`, line: 5, fix: C`    for (i = 0; i < 5; i++)`,
      ex: '長度 5 的陣列，合法索引是 0 到 4。a[5] 已經超出範圍，讀到的是不屬於陣列的記憶體。' },
    { t: 'out', sec: '7-1', q: '只給一部分初值的陣列。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a[5] = {1, 2};
    printf("%d %d %d\n", a[0], a[1], a[2]);
    return 0;
}`, a: '1 2 0',
      ex: '有給初值的陣列，沒寫到的元素會自動補 0。' },
    { t: 'out', sec: '7-2', q: '透過指標改值。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int x = 10;
    int *p = &x;
    *p = 20;
    printf("%d %d\n", x, *p);
    return 0;
}`, a: '20 20',
      ex: 'p 存的是 x 的位址。*p = 20 就是「到 p 指的地方把值改成 20」，所以 x 也變了。' },
    { t: 'out', sec: '7-2', q: '指標加法。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a[4] = {10, 20, 30, 40};
    int *p = a;
    p = p + 2;
    printf("%d %d\n", *p, *(p + 1));
    return 0;
}`, a: '30 40',
      ex: '陣列名稱 a 就是第一個元素的位址。p + 2 往後跳兩個元素，指到 a[2]。' },
    { t: 'match', sec: '7-2', q: '指標符號配上它的意思。', leftMono: true,
      pairs: [['int *p;', '宣告一個指向 int 的指標'], ['&x', '取出 x 的位址'], ['*p', '到 p 指的地方拿值'], ['a[0]', '陣列的第一個元素']],
      ex: '宣告時的 * 只是說「p 是指標」；使用時的 *p 才是拿值。& 是取位址。' },
    { t: 'out', sec: '7-1', q: 'sizeof 和 strlen 不一樣。輸出是什麼？',
      code: C`#include <stdio.h>
#include <string.h>
int main()
{
    char s[20] = "Hello";
    printf("%d %d\n", (int)sizeof(s), (int)strlen(s));
    return 0;
}`, a: '20 5',
      ex: 'sizeof 問陣列整個占多大（宣告了 20 格）；strlen 算字串有幾個字（不含結尾的 \\0）。' },
    { t: 'out', sec: '7-3', q: '找最大值和它的位置。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a[6] = {7, 2, 9, 4, 9, 1};
    int i, max = a[0], pos = 0;
    for (i = 1; i < 6; i++) {
        if (a[i] > max) {
            max = a[i];
            pos = i;
        }
    }
    printf("%d %d\n", max, pos);
    return 0;
}`, a: '9 2',
      ex: '最大值 9 第一次出現在索引 2。後面的 9 不是「大於」max，所以 pos 不會被換掉。' },
    { t: 'fill', sec: '7-3', q: '完成找最小值的程式，讓它印出 1。',
      code: C`#include <stdio.h>
int main()
{
    int a[5] = {8, 3, 6, 1, 5};
    int i, min = a[0];
    for (i = 1; i < 5; i++)
        if (a[i] ⟦0⟧ min)
            min = ⟦1⟧;
    printf("%d\n", min);
    return 0;
}`, blanks: [{ opts: ['>', '<', '=='], a: 1 }, { opts: ['i', 'a[i]', 'a[0]'], a: 1 }], expect: '1',
      ex: '遇到比目前 min 還小的，就把那個元素的值 a[i] 記下來。存 i 是位置，不是值。' },
    { t: 'mc', sec: '7-1', q: 'char s[] = "Hi"; 這個陣列占幾個 byte？',
      opts: ['1', '2', '3', '4'], a: 2,
      ex: '字串結尾會自動多一個 \'\\0\' 當結束記號：H、i、\\0 共 3 個字元。' }
  ],
  rush: { title: '陣列索引', desc: '看陣列，算出答案。記得索引從 0 開始！', gen: 'array' }
}
);
