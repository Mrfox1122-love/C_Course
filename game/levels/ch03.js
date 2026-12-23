/* 第 3 章：關卡 */
window.CHAPTERS.push(
{
  id: 3, name: '變數倉庫', title: '變數與常數', sec: '3-1 ～ 3-4', icon: '📦', color: '#34d399',
  intro: '變數是有名字的盒子。= 是「把右邊存進左邊」，不是數學的等於。',
  items: [
    { t: 'out', sec: '3-2', q: '想把 a 和 b 交換。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a = 5, b = 9;
    a = b;
    b = a;
    printf("%d %d\n", a, b);
    return 0;
}`, a: '9 9',
      ex: 'a = b 之後 a 變 9，原本的 5 就被蓋掉了；b = a 只是把 9 存回 b。交換要多一個暫存變數。' },
    { t: 'fill', sec: '3-2', q: '用暫存變數 t 正確交換 a 和 b，讓輸出變成 9 5。',
      code: C`#include <stdio.h>
int main()
{
    int a = 5, b = 9, t;
    t = ⟦0⟧;
    a = ⟦1⟧;
    b = ⟦2⟧;
    printf("%d %d\n", a, b);
    return 0;
}`, blanks: [{ opts: ['a', 'b', 't'], a: 0 }, { opts: ['a', 'b', 't'], a: 1 }, { opts: ['a', 'b', 't'], a: 2 }], expect: '9 5',
      ex: '先把 a 的值存進 t，再讓 a = b，最後把 t（原本的 a）給 b。就像兩杯飲料交換要一個空杯。' },
    { t: 'out', sec: '3-2', q: '一行一行追蹤 x 的值。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int x = 3;
    x = x + 2;
    x = x * 2;
    printf("x = %d\n", x);
    return 0;
}`, a: 'x = 10',
      ex: 'x 從 3 → 3 + 2 = 5 → 5 * 2 = 10。先算右邊，再存回左邊。' },
    { t: 'mc', sec: '3-2', q: '下列哪一個是合法的變數名稱？',
      opts: ['1player', 'my score', 'total_score', 'int'], a: 2, mono: true,
      ex: '只能用英文字母、數字、底線，不能數字開頭、不能有空白，也不能用 int 這種保留字。' },
    { t: 'bug', sec: '3-3', q: '執行後打完數字，程式就當掉了。哪一行有問題？',
      code: C`#include <stdio.h>
int main()
{
    int age;
    scanf("%d", age);
    printf("age = %d\n", age);
    return 0;
}`, line: 4, fix: C`    scanf("%d", &age);`, input: '16',
      ex: 'scanf 要知道「盒子在哪裡」，所以變數前面要加 &（取位址）。printf 只要值，不用 &。' },
    { t: 'out', sec: '3-3', q: '執行時從鍵盤輸入 7 8 再按 Enter。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\n", a, b, a + b);
    return 0;
}`, input: '7 8', a: '7 + 8 = 15',
      ex: 'scanf 依序把 7 放進 a、8 放進 b。printf 的三個 %d 依序換成 a、b、a + b。' },
    { t: 'bug', sec: '3-2', q: '編譯器說有錯。哪一行錯了？',
      code: C`#include <stdio.h>
int main()
{
    const int MAX = 10;
    MAX = 20;
    printf("%d\n", MAX);
    return 0;
}`, line: 4, fix: C`    // 常數不能改，把這行刪掉`,
      ex: 'const 宣告的是常數，給了初值之後就不能再改。想要能改就宣告成一般變數。' },
    { t: 'order', sec: '3-4', code: true, q: '排出「輸入長和寬，算長方形面積」的程式。',
      lines: ['#include <stdio.h>', 'int main()', '{', '    int w, h, area;', '    scanf("%d %d", &w, &h);', '    area = w * h;', '    printf("area = %d\\n", area);', '    return 0;', '}'],
      ex: '演算法的順序：宣告 → 輸入 → 計算 → 輸出。順序錯了，例如先算再輸入，就會算到還沒放東西的盒子。' },
    { t: 'bug', sec: '3-2', q: '想用 #define 定義圓周率，但編譯不過。哪一行有問題？',
      code: C`#include <stdio.h>
#define PI 3.14;
int main()
{
    double r = 2.0;
    printf("%.2f\n", PI * r * r);
    return 0;
}`, line: 1, fix: C`#define PI 3.14`,
      ex: '#define 是前置處理指令，結尾不加分號。它會把 PI 整段換成 3.14; 塞進算式裡，所以算式就壞了。' },
    { t: 'mc', sec: '3-2', q: 'int score = 85; 這一行同時做了哪兩件事？',
      opts: ['宣告和初始化', '輸入和輸出', '編譯和連結', '宣告和註解'], a: 0,
      ex: '宣告 score 這個盒子，並在同一行放進初值 85，這叫初始化。' }
  ],
  rush: { title: '名稱合不合法', desc: '這個變數名稱合法嗎？', opts: ['合法 ✓', '不合法 ✗'], items: [
    { q: 'total_score', a: 0, mono: true }, { q: '1player', a: 1, mono: true },
    { q: 'my score', a: 1, mono: true }, { q: '_count', a: 0, mono: true },
    { q: 'int', a: 1, mono: true }, { q: 'Score2', a: 0, mono: true },
    { q: 'total-score', a: 1, mono: true }, { q: 'float', a: 1, mono: true },
    { q: 'x', a: 0, mono: true }, { q: 'return', a: 1, mono: true },
    { q: 'MAX_SIZE', a: 0, mono: true }, { q: '2nd', a: 1, mono: true },
    { q: 'age_16', a: 0, mono: true }, { q: 'a.b', a: 1, mono: true },
    { q: 'while', a: 1, mono: true }, { q: 'sumOfAll', a: 0, mono: true },
    { q: 'num#1', a: 1, mono: true }, { q: 'i', a: 0, mono: true },
    { q: 'double', a: 1, mono: true }, { q: 'player_1', a: 0, mono: true }
  ]}
}
);
