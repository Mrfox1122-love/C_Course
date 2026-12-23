/* 第 6 章：關卡 */
window.CHAPTERS.push(
{
  id: 6, name: '迴圈迷宮', title: '流程指令及迴圈', sec: '6-1 ～ 6-3', icon: '🌀', color: '#a78bfa',
  intro: 'if、switch 做選擇，for、while、do-while 重複做事。追蹤每一圈的變數就不會迷路。',
  items: [
    { t: 'out', sec: '6-2', q: 'for 迴圈每次加 2。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int i;
    for (i = 1; i <= 5; i += 2)
        printf("%d ", i);
    printf("\n");
    return 0;
}`, a: '1 3 5',
      ex: 'i 依序是 1、3、5，下一個 7 不滿足 i <= 5 就停了。' },
    { t: 'out', sec: '6-1', q: 'switch 忘了寫 break。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int n = 2;
    switch (n) {
        case 1: printf("A");
        case 2: printf("B");
        case 3: printf("C");
        default: printf("D");
    }
    printf("\n");
    return 0;
}`, a: 'BCD',
      ex: '從 case 2 進去之後，沒有 break 就會一路「掉下去」執行 case 3 和 default。' },
    { t: 'out', sec: '6-2', q: '用 while 累加。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int i = 1, sum = 0;
    while (i <= 10) {
        sum += i;
        i += 3;
    }
    printf("%d\n", sum);
    return 0;
}`, a: '22',
      ex: 'i 依序是 1、4、7、10，加起來 1 + 4 + 7 + 10 = 22。下一個 13 就停了。' },
    { t: 'out', sec: '6-2', q: 'do-while 的條件一開始就不成立。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int n = 10;
    do {
        printf("%d\n", n);
        n++;
    } while (n < 5);
    return 0;
}`, a: '10',
      ex: 'do-while 是「先做再判斷」，所以至少會執行一次，印出 10 之後才發現 11 < 5 不成立。' },
    { t: 'out', sec: '6-2', q: '巢狀迴圈印星星。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int i, j;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= i; j++)
            printf("*");
        printf("\n");
    }
    return 0;
}`, a: '*\n**\n***',
      ex: '外圈 i 控制第幾行，內圈 j 從 1 跑到 i，所以第 i 行印 i 顆星。' },
    { t: 'bug', sec: '6-2', q: '想印 1 到 5，結果程式停不下來。哪一行有問題？',
      code: C`#include <stdio.h>
int main()
{
    int i;
    for (i = 1; i <= 5; i--)
        printf("%d\n", i);
    return 0;
}`, line: 4, fix: C`    for (i = 1; i <= 5; i++)`,
      ex: 'i-- 讓 i 越來越小，永遠 <= 5，變成無窮迴圈。要往終點前進：i++。' },
    { t: 'bug', sec: '6-2', q: '倒數程式什麼都沒印，還卡住不動。哪一行有問題？',
      code: C`#include <stdio.h>
int main()
{
    int n = 3;
    while (n > 0);
    {
        printf("%d\n", n);
        n--;
    }
    return 0;
}`, line: 4, fix: C`    while (n > 0)`,
      ex: 'while 後面多了分號，迴圈主體變成「空敘述」，n 永遠不會變，卡在無窮迴圈。' },
    { t: 'order', sec: '6-1', code: true, q: '排出成績分級：90 以上 A、80 以上 B，其他 C。注意判斷順序！',
      lines: ['#include <stdio.h>', 'int main()', '{', '    int score = 85;', '    if (score >= 90)', '        printf("A\\n");', '    else if (score >= 80)', '        printf("B\\n");', '    else', '        printf("C\\n");', '    return 0;', '}'],
      ex: '從最高的門檻開始判斷。如果先判斷 >= 80，95 分的人也會被分到 B。' },
    { t: 'fill', sec: '6-2', q: '算出 1 + 2 + … + 10，讓程式印出 55。',
      code: C`#include <stdio.h>
int main()
{
    int i, sum = 0;
    for (i = ⟦0⟧; i ⟦1⟧ 10; i⟦2⟧)
        sum += i;
    printf("%d\n", sum);
    return 0;
}`, blanks: [{ opts: ['0', '1', '10'], a: 1 }, { opts: ['<', '<=', '>'], a: 1 }, { opts: ['++', '--'], a: 0 }], expect: '55',
      ex: '從 1 開始、到 10 為止（要包含 10，所以用 <=）、每次加 1。' },
    { t: 'out', sec: '6-2', q: 'continue 跳過這一圈，break 直接離開迴圈。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int i;
    for (i = 1; i <= 10; i++) {
        if (i % 3 == 0) continue;
        if (i > 7) break;
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}`, a: '1 2 4 5 7',
      ex: '3 和 6 是 3 的倍數被 continue 跳過；到 8 時 i > 7，break 結束迴圈。' }
  ],
  rush: { title: '數迴圈圈數', desc: '這個迴圈的主體會執行幾次？', gen: 'loop' }
}
);
