/* 第 8 章：教學 */
window.LEARN[8] = [
  { t:'read', h:'公用函式：別人寫好的工具',
    p:['C 的函式庫提供很多寫好的函式，使用前要 #include 對應的標頭檔。',
       '<table><tr><th>函式</th><th>做什麼</th><th>標頭檔</th></tr><tr><td><code>sqrt(x)</code></td><td>平方根</td><td><code>&lt;math.h&gt;</code></td></tr><tr><td><code>pow(x, y)</code></td><td>x 的 y 次方</td><td><code>&lt;math.h&gt;</code></td></tr><tr><td><code>rand()</code></td><td>亂數</td><td><code>&lt;stdlib.h&gt;</code></td></tr><tr><td><code>strlen(s)</code></td><td>字串長度</td><td><code>&lt;string.h&gt;</code></td></tr><tr><td><code>toupper(c)</code></td><td>轉大寫</td><td><code>&lt;ctype.h&gt;</code></td></tr></table>',
       '擲骰子：<code>rand() % 6 + 1</code>。rand() % 6 會得到 0 到 5，再加 1 變成 1 到 6。'] },
  { t:'read', h:'自己寫一個函式',
    p:['同樣的事要做很多次，就把它包成函式，取個名字，需要時呼叫。'],
    code:C`int add(int a, int b)     // 回傳型態 名稱(參數)
{
    return a + b;         // 把結果交回去
}`,
    after:['<ul><li><b>回傳型態</b>：算完交回什麼型態。不交回任何東西就寫 <code>void</code>。</li><li><b>參數</b>：呼叫時傳進來的值。</li><li><b>return</b>：把結果交回去，函式到這裡就結束。宣告了 int 卻忘了 return，會拿到亂七八糟的值。</li></ul>',
       '函式要寫在 main 前面；寫在後面的話，main 前面要先放一行原型宣告：<code>int add(int a, int b);</code>'] },
  { t:'trace', h:'呼叫函式時發生什麼事',
    p:['注意執行順序在函式和 main 之間跳來跳去。'],
    code:C`#include <stdio.h>
int add(int a, int b)
{
    return a + b;
}
int main()
{
    int s = add(3, 4);
    printf("%d\n", s);
    return 0;
}`,
    steps:[
      { l:6, n:'程式從 <b>main</b> 開始，不是從第 2 行。' },
      { l:8, v:{ s:'?' }, n:'要算 add(3, 4)，先跳到 add 函式。' },
      { l:2, v:{ s:'?', 'a（add）':'3', 'b（add）':'4' }, n:'3 和 4 分別<b>複製</b>給參數 a 和 b。' },
      { l:4, v:{ s:'?', 'a（add）':'3', 'b（add）':'4' }, n:'算出 a + b = 7，用 return 交回去。' },
      { l:8, v:{ s:'7' }, n:'回到 main 呼叫的地方，7 存進 s。add 的 a、b 用完就消失了。' },
      { l:9, v:{ s:'7' }, o:'7\n', n:'印出 7。' }
    ] },
  { t:'trace', h:'傳值：函式拿到的是影本',
    p:['addOne 想把 n 加 1，結果呢？'],
    code:C`#include <stdio.h>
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
}`,
    steps:[
      { l:8, v:{ n:'5' }, n:'n 是 5。' },
      { l:9, v:{ n:'5' }, n:'呼叫 addOne(n)：把 n 的<b>值</b> 5 複製一份給 x。' },
      { l:2, v:{ n:'5', 'x（addOne）':'5' }, n:'x 是 n 的影本，兩個是不同的盒子。' },
      { l:4, v:{ n:'5', 'x（addOne）':'6' }, n:'x 變成 6，但 n 完全沒被動到。' },
      { l:10, v:{ n:'5' }, o:'5\n', n:'回到 main，n 還是 5。' }
    ] },
  { t:'read', h:'傳址：給它地址，才改得到本人',
    p:['想讓函式改到 main 的變數，就把<b>位址</b>傳進去，函式用指標去改。'],
    code:C`void addOne(int *x)
{
    *x = *x + 1;      // 改 x 指到的那個盒子
}
// main 裡面：
addOne(&n);           // 傳 n 的位址，n 會從 5 變成 6`,
    after:['這就是為什麼 scanf 要寫 <code>&amp;a</code>：scanf 要改到你的變數，所以要知道它的位址。'] },
  { t:'read', h:'static 和遞迴',
    p:['<b>static 區域變數</b>只在第一次初始化，函式結束後也不會消失，下次呼叫還記得上次的值。'],
    code:C`int f(int n)              // 遞迴：函式呼叫自己
{
    if (n <= 1) return 1;     // 停止條件
    return n * f(n - 1);
}`,
    after:['f(3) = 3 × f(2) = 3 × 2 × f(1) = 3 × 2 × 1 = 6。遞迴一定要有停止條件，不然會一直呼叫下去。'] },
  { t:'check', q:'square(5) 應該回傳 25，問題出在哪？',
    code:C`int square(int n)
{
    int r = n * n;
}`,
    opts:['n * n 要寫成 n ^ 2', '少了 return r;', '參數要寫成 int *n', '函式名稱不能叫 square'], a:1,
    why:'函式宣告會回傳 int，卻沒有 return，呼叫的人拿不到 r 的值。C 的 ^ 也不是次方。' }
];
