/* 第 5 章：教學 */
window.LEARN[5] = [
  { t:'read', h:'算術運算子',
    p:['<code>+</code> <code>-</code> <code>*</code> <code>/</code> 跟數學一樣，<code>%</code> 是<b>取餘數</b>：<code>17 % 5</code> 是 2。',
       '<code>%</code> 很好用：',
       '<ul><li>判斷偶數：<code>n % 2 == 0</code></li><li>取個位數：<code>n % 10</code></li><li>每 3 個換一次：<code>i % 3 == 0</code></li></ul>',
       '<code>%</code> 只能用在整數上。'] },
  { t:'lab', lab:'ops', h:'運算實驗室',
    p:['改 a 和 b，看每個運算的結果。試試負數，例如 a = -7、b = 2。'] },
  { t:'read', h:'先乘除後加減',
    p:['C 的優先順序跟數學一樣：括號最先，然後 <code>* / %</code>，再來 <code>+ -</code>。'],
    code:C`2 + 3 * 4      // 14
(2 + 3) * 4    // 20
10 - 4 % 3     // 9，先算 4 % 3 = 1`,
    after:['不確定的時候就加括號，自己和別人都看得懂。'] },
  { t:'read', h:'指定運算和 ++',
    p:['<table><tr><th>寫法</th><th>等於</th></tr><tr><td><code>x += 5;</code></td><td><code>x = x + 5;</code></td></tr><tr><td><code>x *= 2;</code></td><td><code>x = x * 2;</code></td></tr><tr><td><code>x %= 7;</code></td><td><code>x = x % 7;</code></td></tr><tr><td><code>x++;</code></td><td><code>x = x + 1;</code></td></tr></table>',
       '<code>++</code> 放前放後單獨一行時沒差。但放在算式裡就不一樣：<code>a++</code> 是<b>先用再加</b>，<code>++a</code> 是<b>先加再用</b>。'] },
  { t:'trace', h:'a++ 和 ++a',
    p:['看 b 和 c 分別拿到什麼。'],
    code:C`#include <stdio.h>
int main()
{
    int a = 5;
    int b = a++;
    int c = ++a;
    printf("%d %d %d\n", a, b, c);
    return 0;
}`,
    steps:[
      { l:4, v:{ a:'5' }, n:'a 是 5。' },
      { l:5, v:{ a:'6', b:'5' }, n:'a++：先把 a 的 5 給 b，a 才加 1 變成 6。' },
      { l:6, v:{ a:'7', b:'5', c:'7' }, n:'++a：a 先加 1 變成 7，再把 7 給 c。' },
      { l:7, v:{ a:'7', b:'5', c:'7' }, o:'7 5 7\n', n:'印出 a、b、c。' }
    ] },
  { t:'read', h:'比較和邏輯',
    p:['比較的結果只有兩種：成立是 <b>1</b>，不成立是 <b>0</b>。',
       '<table><tr><th>運算子</th><th>意思</th></tr><tr><td><code>== !=</code></td><td>等於、不等於</td></tr><tr><td><code>&gt; &lt; &gt;= &lt;=</code></td><td>大於、小於…</td></tr><tr><td><code>&amp;&amp;</code></td><td>而且（兩邊都成立）</td></tr><tr><td><code>||</code></td><td>或者（一邊成立就好）</td></tr><tr><td><code>!</code></td><td>反過來</td></tr></table>',
       '「x 在 1 到 10 之間」要寫 <code>x &gt;= 1 &amp;&amp; x &lt;= 10</code>，不能寫數學的 <code>1 &lt;= x &lt;= 10</code>。',
       '最危險的陷阱：<code>==</code> 是比較，<code>=</code> 是存值。<code>if (score = 100)</code> 會把 100 存進 score，條件永遠成立。'] },
  { t:'trace', h:'條件算出來是 1 還是 0',
    p:['x 是 7，看三個條件各算出什麼。'],
    code:C`#include <stdio.h>
int main()
{
    int x = 7;
    printf("%d\n", x > 5 && x < 10);
    printf("%d\n", x % 2 == 0);
    printf("%d\n", !(x == 7));
    return 0;
}`,
    steps:[
      { l:4, v:{ x:'7' }, n:'x 是 7。' },
      { l:5, v:{ x:'7' }, o:'1\n', n:'7 > 5 成立、7 < 10 成立，兩邊都成立，&& 的結果是 1。' },
      { l:6, v:{ x:'7' }, o:'1\n0\n', n:'7 % 2 是 1，1 == 0 不成立，結果是 0。7 不是偶數。' },
      { l:7, v:{ x:'7' }, o:'1\n0\n0\n', n:'x == 7 成立是 1，! 反過來變成 0。' }
    ] },
  { t:'read', h:'把三位數拆開',
    p:['用 <code>/</code> 和 <code>%</code> 可以拆出每一位。以 372 為例：'],
    code:C`372 / 100        // 3   百位
372 / 10 % 10    // 7   十位：先得 37，再取個位
372 % 10         // 2   個位`,
    after:['這招在作業和考試很常出現，例如判斷迴文數、算各位數字和。'] },
  { t:'check', q:'printf("%d", 10 % 3 + 2 * 3); 印出什麼？', opts:['5', '7', '9', '12'], a:1, mono:true,
    why:'先算 % 和 *：10 % 3 = 1、2 * 3 = 6，再相加得 7。' }
];
