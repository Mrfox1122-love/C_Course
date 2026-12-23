/* 第 4 章：關卡 */
window.CHAPTERS.push(
{
  id: 4, name: '型態實驗室', title: '資料型態', sec: '4-1 ～ 4-3', icon: '🧪', color: '#60a5fa',
  intro: '型態決定盒子多大、裝什麼。整數除整數，小數點會被丟掉！',
  items: [
    { t: 'match', sec: '4-1', q: '型態配上 printf 用的格式符號。', rightMono: true, leftMono: true,
      pairs: [['int', '%d'], ['double', '%f'], ['char', '%c'], ['long long', '%lld']],
      ex: 'int 用 %d、char 用 %c、double 印的時候用 %f（scanf 讀 double 要用 %lf）、long long 用 %lld。' },
    { t: 'out', sec: '4-2', q: '整數除法陷阱！輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("%d\n", 7 / 2);
    printf("%.1f\n", 7 / 2.0);
    printf("%.1f\n", (double)7 / 2);
    return 0;
}`, a: '3\n3.5\n3.5',
      ex: '整數 / 整數 結果還是整數，小數直接丟掉。只要有一邊是小數（2.0 或轉型），就會算出 3.5。' },
    { t: 'out', sec: '4-1', q: '字元其實是數字（ASCII 碼）。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    char c = 'A';
    printf("%c %d\n", c + 2, c);
    return 0;
}`, a: 'C 65',
      ex: "'A' 的 ASCII 碼是 65。c + 2 = 67，用 %c 印出來就是 'C'；用 %d 印 c 就是 65。" },
    { t: 'mc', sec: '4-1', q: '要記錄全班的平均分數（例如 78.5），最適合用哪個型態？',
      opts: ['int', 'char', 'double', 'bool'], a: 2, mono: true,
      ex: '有小數就用 double（倍精度，約 15 位有效數字），最常用。int 會把 .5 丟掉。' },
    { t: 'mc', sec: '4-1', q: '台灣人口約 2300 萬，全世界約 80 億。要存「80 億」該用哪個型態？',
      opts: ['short', 'int', 'long long', 'char'], a: 2, mono: true,
      ex: 'int 最大大約 21 億，80 億裝不下會溢位。long long 可以到約 9.2 × 10¹⁸。' },
    { t: 'out', sec: '4-2', q: '強制轉型會怎麼處理小數？',
      code: C`#include <stdio.h>
int main()
{
    double x = 3.99;
    int n = (int)x;
    printf("%d\n", n);
    return 0;
}`, a: '3',
      ex: '(int) 轉型是「直接砍掉小數」，不是四捨五入，所以 3.99 變 3。' },
    { t: 'bug', sec: '4-1', q: '平均算對了，印出來卻是奇怪的數字。哪一行有問題？',
      code: C`#include <stdio.h>
int main()
{
    double avg = (80 + 85) / 2.0;
    printf("avg = %d\n", avg);
    return 0;
}`, line: 4, fix: C`    printf("avg = %.1f\n", avg);`,
      ex: '格式符號要和型態對上：double 要用 %f（%.1f 代表小數一位），用 %d 會印出亂碼。' },
    { t: 'out', sec: '4-1', q: 'sizeof 問的是「這個型態占幾個 byte」。在 Code::Blocks（gcc）上輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("%d %d %d\n", (int)sizeof(char), (int)sizeof(int), (int)sizeof(double));
    return 0;
}`, a: '1 4 8',
      ex: 'char 1 byte、int 4 bytes、double 8 bytes。1 byte = 8 個位元。' },
    { t: 'fill', sec: '4-3', q: '兩個整數 7 和 8 的平均要印出 7.5。分母該填哪個？',
      code: C`#include <stdio.h>
int main()
{
    int a = 7, b = 8;
    double avg = (a + b) / ⟦0⟧;
    printf("%.1f\n", avg);
    return 0;
}`, blanks: [{ opts: ['2', '2.0'], a: 1 }], expect: '7.5',
      ex: '(a + b) / 2 是整數除法，得到 7，存進 double 也只是 7.0。寫 2.0 才會變成小數除法。' },
    { t: 'out', sec: '4-1', q: '大小寫字母差多少？',
      code: C`#include <stdio.h>
int main()
{
    printf("%d\n", 'a' - 'A');
    printf("%c\n", 'b' - 32);
    return 0;
}`, a: '32\nB',
      ex: "'a' 是 97、'A' 是 65，差 32。所以小寫減 32 就變大寫：'b'(98) - 32 = 66 = 'B'。" }
  ],
  rush: { title: '選型態', desc: '這個值最適合放進哪種盒子？', opts: ['int', 'double', 'char', '字串'], items: [
    { q: '42', a: 0, mono: true }, { q: '3.14', a: 1, mono: true }, { q: "'A'", a: 2, mono: true },
    { q: '"Hello"', a: 3, mono: true }, { q: '-7', a: 0, mono: true }, { q: '2.0', a: 1, mono: true },
    { q: "'9'", a: 2, mono: true }, { q: '"9"', a: 3, mono: true }, { q: '0', a: 0, mono: true },
    { q: '0.5', a: 1, mono: true }, { q: "'z'", a: 2, mono: true }, { q: '"A"', a: 3, mono: true },
    { q: '1000', a: 0, mono: true }, { q: '-2.75', a: 1, mono: true }, { q: "'#'", a: 2, mono: true },
    { q: '"程式設計"', a: 3, mono: true }, { q: '365', a: 0, mono: true }, { q: '98.6', a: 1, mono: true },
    { q: "' '", a: 2, mono: true }, { q: '"C 語言"', a: 3, mono: true }, { q: '7 / 2 的結果', a: 0 },
    { q: '7 / 2.0 的結果', a: 1 }, { q: "'A' + 1 用 %c 印", a: 2 }, { q: '(int)3.9 的結果', a: 0 }
  ]}
}
);
