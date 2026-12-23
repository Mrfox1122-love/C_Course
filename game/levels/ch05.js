/* 第 5 章：關卡 */
window.CHAPTERS.push(
{
  id: 5, name: '運算競技場', title: '運算式與運算子', sec: '5-1 ～ 5-3', icon: '⚔️', color: '#f97316',
  intro: '% 取餘數超好用；++ 放前放後不一樣；= 和 == 是兩回事。',
  items: [
    { t: 'out', sec: '5-2', q: '商和餘數。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("%d %d\n", 17 / 5, 17 % 5);
    return 0;
}`, a: '3 2',
      ex: '17 = 5 × 3 + 2，所以商是 3、餘數是 2。% 只能用在整數。' },
    { t: 'out', sec: '5-2', q: '前置 ++ 和後置 ++。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a = 5;
    int b = a++;
    int c = ++a;
    printf("%d %d %d\n", a, b, c);
    return 0;
}`, a: '7 5 7',
      ex: 'b = a++ 是「先給值再加」：b 拿到 5，a 變 6。c = ++a 是「先加再給」：a 變 7，c 拿到 7。' },
    { t: 'out', sec: '5-2', q: '先乘除後加減。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("%d\n", 2 + 3 * 4);
    printf("%d\n", (2 + 3) * 4);
    return 0;
}`, a: '14\n20',
      ex: '* 比 + 優先：2 + 12 = 14。有括號就先算括號：5 * 4 = 20。' },
    { t: 'fill', sec: '5-3', q: '判斷 n 是不是偶數。選出正確的運算子。',
      code: C`#include <stdio.h>
int main()
{
    int n = 8;
    if (n ⟦0⟧ 2 ⟦1⟧ 0)
        printf("even\n");
    else
        printf("odd\n");
    return 0;
}`, blanks: [{ opts: ['/', '%', '*'], a: 1 }, { opts: ['=', '==', '!='], a: 1 }], expect: 'even',
      ex: '偶數就是除以 2 餘 0：n % 2 == 0。判斷相等要用 ==，單一個 = 是指定。' },
    { t: 'mc', sec: '5-2', q: '「x 介於 1 到 10 之間（包含 1 和 10）」在 C 要怎麼寫？',
      opts: ['1 <= x <= 10', 'x >= 1 && x <= 10', 'x >= 1 || x <= 10', 'x > 1 && x < 10'], a: 1, mono: true,
      ex: 'C 不能像數學那樣連寫。要拆成兩個條件，用 &&（而且）接起來。1 <= x <= 10 編譯得過，但意思完全錯。' },
    { t: 'out', sec: '5-2', q: '關係運算的結果是 1（成立）或 0（不成立）。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("%d %d %d\n", 3 > 2, 3 == 2, !(3 > 5));
    return 0;
}`, a: '1 0 1',
      ex: '3 > 2 成立 → 1；3 == 2 不成立 → 0；3 > 5 不成立是 0，! 把它反過來變 1。' },
    { t: 'bug', sec: '5-2', q: '分數明明是 60，卻印出「滿分！」。哪一行有問題？',
      code: C`#include <stdio.h>
int main()
{
    int score = 60;
    if (score = 100)
        printf("滿分！\n");
    else
        printf("繼續加油\n");
    return 0;
}`, line: 4, fix: C`    if (score == 100)`,
      ex: 'score = 100 是把 100 存進 score，結果是 100（非 0 就算成立）。比較要用 ==。' },
    { t: 'out', sec: '5-2', q: '複合指定運算。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int x = 10;
    x += 5;
    x *= 2;
    x %= 7;
    printf("%d\n", x);
    return 0;
}`, a: '2',
      ex: 'x += 5 → 15，x *= 2 → 30，x %= 7 → 30 除以 7 餘 2。' },
    { t: 'out', sec: '5-3', q: '拆出三位數的每一位。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int n = 372;
    printf("%d %d %d\n", n / 100, n / 10 % 10, n % 10);
    return 0;
}`, a: '3 7 2',
      ex: 'n / 100 = 3（百位）；n / 10 = 37，再 % 10 = 7（十位）；n % 10 = 2（個位）。' },
    { t: 'mc', sec: '5-2', q: '5 的二進位是 101，3 是 011。printf("%d", 5 & 3); 印出什麼？',
      opts: ['1', '7', '8', '0'], a: 0,
      ex: '& 是逐位元「而且」：101 & 011 = 001，就是 1。（5 | 3 才是 111 = 7。）' }
  ],
  rush: { title: '運算心算', desc: '照 C 的規則算出答案：整數除法、餘數、真假是 1 或 0。', gen: 'arith' }
}
);
