/* 第 8 章：關卡 */
window.CHAPTERS.push(
{
  id: 8, name: '函式工坊', title: '公用函式及函式', sec: '8-1 ～ 8-3', icon: '🛠️', color: '#e879f9',
  intro: '函式是一段有名字、可以重複呼叫的程式。傳值只給影本，傳址才改得到本人。',
  items: [
    { t: 'out', sec: '8-2', q: '函式裡面再呼叫函式。輸出是什麼？',
      code: C`#include <stdio.h>
int add(int a, int b)
{
    return a + b;
}
int main()
{
    printf("%d\n", add(3, add(1, 2)));
    return 0;
}`, a: '6',
      ex: '先算裡面的 add(1, 2) = 3，再算 add(3, 3) = 6。' },
    { t: 'out', sec: '8-2', q: '傳值呼叫。輸出是什麼？',
      code: C`#include <stdio.h>
void addOne(int x)
{
    x = x + 1;
}
int main()
{
    int n = 5;
    addOne(n);
    printf("%d\n", n);
    return 0;
}`, a: '5',
      ex: '傳值只是把 n 的「影本」交給 x。函式改的是影本，main 的 n 還是 5。' },
    { t: 'out', sec: '8-2', q: '改成傳位址。輸出是什麼？',
      code: C`#include <stdio.h>
void addOne(int *x)
{
    *x = *x + 1;
}
int main()
{
    int n = 5;
    addOne(&n);
    printf("%d\n", n);
    return 0;
}`, a: '6',
      ex: '傳的是 n 的位址，函式用 *x 直接改到 main 的 n，所以變成 6。' },
    { t: 'out', sec: '8-2', q: 'static 變數會記住上次的值。輸出是什麼？',
      code: C`#include <stdio.h>
void count(void)
{
    static int c = 0;
    c++;
    printf("%d ", c);
}
int main()
{
    count();
    count();
    count();
    printf("\n");
    return 0;
}`, a: '1 2 3',
      ex: 'static 區域變數只會初始化一次，函式結束後也不會消失，所以每次呼叫都接著上次的值加。' },
    { t: 'out', sec: '8-2', q: '遞迴：函式呼叫自己。輸出是什麼？',
      code: C`#include <stdio.h>
int f(int n)
{
    if (n <= 1)
        return 1;
    return n * f(n - 1);
}
int main()
{
    printf("%d\n", f(4));
    return 0;
}`, a: '24',
      ex: 'f(4) = 4 × f(3) = 4 × 3 × f(2) = 4 × 3 × 2 × f(1) = 24。這就是 4 階乘。' },
    { t: 'match', sec: '8-1', q: '函式要 #include 哪個標頭檔？配起來。', leftMono: true, rightMono: true,
      pairs: [['sqrt', '<math.h>'], ['rand', '<stdlib.h>'], ['strlen', '<string.h>'], ['toupper', '<ctype.h>'], ['printf', '<stdio.h>']],
      ex: '數學在 math.h、亂數在 stdlib.h、字串在 string.h、字元判斷在 ctype.h、輸入輸出在 stdio.h。' },
    { t: 'out', sec: '8-1', q: '數學函式。輸出是什麼？',
      code: C`#include <stdio.h>
#include <math.h>
int main()
{
    printf("%.0f %.0f %.0f\n", pow(2, 5), ceil(2.1), floor(2.9));
    return 0;
}`, a: '32 3 2',
      ex: 'pow(2, 5) 是 2 的 5 次方 = 32；ceil 無條件進位 → 3；floor 無條件捨去 → 2。' },
    { t: 'mc', sec: '8-1', q: 'rand() % 6 + 1 會產生什麼範圍的數？',
      opts: ['0 ～ 5', '1 ～ 6', '0 ～ 6', '1 ～ 7'], a: 1,
      ex: 'rand() % 6 的餘數是 0 ～ 5，再 + 1 就變成 1 ～ 6，剛好是骰子。' },
    { t: 'bug', sec: '8-2', q: 'square(5) 應該是 25，印出來卻不對。哪一行有問題？',
      code: C`#include <stdio.h>
int square(int n)
{
    int r = n * n;
}
int main()
{
    printf("%d\n", square(5));
    return 0;
}`, line: 3, fix: C`    return n * n;`,
      ex: '函式說好要回傳 int，卻沒有 return，呼叫的地方拿到的是不確定的值。算完要 return 交回去。' },
    { t: 'fill', sec: '8-3', q: '寫一個回傳兩數中較大值的函式，讓程式印出 9。',
      code: C`#include <stdio.h>
⟦0⟧ max(int a, int b)
{
    if (a > b)
        return ⟦1⟧;
    else
        return ⟦2⟧;
}
int main()
{
    printf("%d\n", max(4, 9));
    return 0;
}`, blanks: [{ opts: ['void', 'int', 'char'], a: 1 }, { opts: ['a', 'b'], a: 0 }, { opts: ['a', 'b'], a: 1 }], expect: '9',
      ex: '要回傳整數，回傳型別寫 int（void 代表不回傳）。a 比較大就回傳 a，否則回傳 b。' }
  ],
  rush: { title: '函式和標頭檔', desc: '這個函式住在哪個標頭檔？', opts: ['stdio.h', 'math.h', 'stdlib.h', 'string.h', 'ctype.h', 'time.h'], items: [
    { q: 'printf', a: 0, mono: true }, { q: 'scanf', a: 0, mono: true }, { q: 'sqrt', a: 1, mono: true },
    { q: 'pow', a: 1, mono: true }, { q: 'fabs', a: 1, mono: true }, { q: 'ceil', a: 1, mono: true },
    { q: 'floor', a: 1, mono: true }, { q: 'rand', a: 2, mono: true }, { q: 'srand', a: 2, mono: true },
    { q: 'abs', a: 2, mono: true }, { q: 'strlen', a: 3, mono: true }, { q: 'strcpy', a: 3, mono: true },
    { q: 'strcat', a: 3, mono: true }, { q: 'strcmp', a: 3, mono: true }, { q: 'isdigit', a: 4, mono: true },
    { q: 'isalpha', a: 4, mono: true }, { q: 'toupper', a: 4, mono: true }, { q: 'tolower', a: 4, mono: true },
    { q: 'time', a: 5, mono: true }, { q: 'getchar', a: 0, mono: true }, { q: 'puts', a: 0, mono: true }
  ]}
}
);
