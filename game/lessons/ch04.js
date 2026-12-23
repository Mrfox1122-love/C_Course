/* 第 4 章：教學 */
window.LEARN[4] = [
  { t:'read', h:'型態決定盒子多大、裝什麼',
    p:['<table><tr><th>型態</th><th>裝什麼</th><th>大小</th><th>printf</th></tr><tr><td><code>char</code></td><td>一個字元</td><td>1 byte</td><td><code>%c</code></td></tr><tr><td><code>int</code></td><td>整數（約正負 21 億）</td><td>4 bytes</td><td><code>%d</code></td></tr><tr><td><code>long long</code></td><td>很大的整數</td><td>8 bytes</td><td><code>%lld</code></td></tr><tr><td><code>float</code></td><td>小數，約 7 位有效數字</td><td>4 bytes</td><td><code>%f</code></td></tr><tr><td><code>double</code></td><td>小數，約 15 位有效數字</td><td>8 bytes</td><td><code>%f</code></td></tr></table>',
       '大小是 Code::Blocks（gcc）上的值。要存小數就用 double；用 scanf 讀 double 時格式要寫 <code>%lf</code>。80 億超過 int 的範圍，要用 long long。'] },
  { t:'lab', lab:'types', h:'把同一個數放進不同的盒子',
    p:['輸入一個數，看它放進 int、double、float、char 之後變成什麼。試試 3.99、-2.5、65、97。'] },
  { t:'read', h:'整數除法的陷阱',
    p:['兩邊都是整數的除法，結果也是整數，小數部分直接丟掉（不是四捨五入）。'],
    code:C`7 / 2      // 3
7 / 2.0    // 3.5，只要有一邊是小數，結果就是小數
7.0 / 2    // 3.5`,
    after:['想讓兩個 int 相除得到小數，可以用<b>強制轉型</b>：<code>(double)a / b</code>。'] },
  { t:'trace', h:'差一個轉型，差很多',
    p:['兩行都存進 double，結果卻不一樣。'],
    code:C`#include <stdio.h>
int main()
{
    int a = 7, b = 2;
    double r1 = a / b;
    double r2 = (double)a / b;
    printf("%.1f %.1f\n", r1, r2);
    return 0;
}`,
    steps:[
      { l:4, v:{ a:'7', b:'2' }, n:'兩個整數。' },
      { l:5, v:{ a:'7', b:'2', r1:'3.0' }, n:'a / b 兩邊都是 int，先算出 <b>3</b>（小數丟掉），存進 double 才變成 3.0。來不及了！' },
      { l:6, v:{ a:'7', b:'2', r1:'3.0', r2:'3.5' }, n:'(double)a 先把 7 變成 7.0，7.0 / 2 才是 3.5。' },
      { l:7, v:{ a:'7', b:'2', r1:'3.0', r2:'3.5' }, o:'3.0 3.5\n', n:'<code>%.1f</code> 表示印到小數點後 1 位。' },
      { l:8, v:{ a:'7', b:'2', r1:'3.0', r2:'3.5' }, o:'3.0 3.5\n', n:'程式結束。' }
    ] },
  { t:'read', h:'轉成 int 是無條件捨去',
    p:['<code>(int)3.99</code> 是 3，不是 4。小數轉整數時，小數部分直接丟掉。',
       '想四捨五入，可以先加 0.5：<code>(int)(3.99 + 0.5)</code> 是 4（正數才適用）。'] },
  { t:'trace', h:'字元其實是數字',
    p:['每個字元都對應一個 ASCII 碼：<code>\'A\'</code> 是 65、<code>\'a\'</code> 是 97、<code>\'0\'</code> 是 48。大小寫字母剛好差 32。'],
    code:C`#include <stdio.h>
int main()
{
    char c = 'A';
    printf("%c %d\n", c, c);
    c = c + 1;
    printf("%c\n", c);
    return 0;
}`,
    steps:[
      { l:4, v:{ c:"'A' (65)" }, n:'c 裡面存的其實是數字 65。' },
      { l:5, v:{ c:"'A' (65)" }, o:'A 65\n', n:'同一個 c，用 %c 印出字元 A，用 %d 印出 65。' },
      { l:6, v:{ c:"'B' (66)" }, o:'A 65\n', n:'65 + 1 = 66，就是 B。' },
      { l:7, v:{ c:"'B' (66)" }, o:'A 65\nB\n', n:'印出 B。' }
    ] },
  { t:'read', h:'sizeof：盒子有幾個 byte',
    p:['<code>sizeof</code> 回傳一個型態或變數佔幾個 byte。'],
    code:C`printf("%d\n", (int)sizeof(char));    // 1
printf("%d\n", (int)sizeof(int));     // 4
printf("%d\n", (int)sizeof(double));  // 8`,
    after:['前面加 <code>(int)</code> 是因為 sizeof 的結果型態不是 int，轉一下才能安全地用 %d 印。'] },
  { t:'check', q:'要記錄全班的平均分數（例如 78.5），最適合用哪個型態？',
    opts:['int', 'char', 'double', 'long long'], a:2, mono:true,
    why:'有小數就用 double。int 和 long long 都只能存整數，char 只能存一個字元。' }
];
