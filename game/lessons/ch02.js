/* 第 2 章：教學 */
window.LEARN[2] = [
  { t:'trace', h:'一行一行看懂第一支程式',
    p:['這是最小的一支 C 程式。按「下一步」，看每一行在做什麼。'],
    code:C`#include <stdio.h>
int main()
{
    printf("Hello, C!\n");
    return 0;
}`,
    steps:[
      { l:1, n:'<code>#include</code> 把 <code>stdio.h</code> 這個工具箱借進來，<code>printf</code> 就在裡面。# 開頭的是前置處理指令，後面<b>不加分號</b>。' },
      { l:2, n:'<code>main</code> 是程式的起點。不管它寫在哪裡，電腦都從 main 開始執行。前面的 <code>int</code> 表示它最後會交回一個整數。' },
      { l:3, n:'大括號 <code>{ }</code> 圍起來的叫「區塊」，main 要做的事都寫在裡面。' },
      { l:4, o:'Hello, C!\n', n:'<code>printf</code> 把雙引號裡的字印到螢幕上。<code>\\n</code> 是換行。每個敘述結尾都要有分號 <code>;</code>。' },
      { l:5, o:'Hello, C!\n', n:'<code>return 0;</code> 告訴作業系統「程式正常結束」。' },
      { l:6, o:'Hello, C!\n', n:'區塊結束，程式跑完了。' }
    ] },
  { t:'read', h:'換行和跳脫字元',
    p:['雙引號裡有些字要用反斜線 <code>\\</code> 開頭來表示，叫做跳脫字元：',
       '<table><tr><th>寫法</th><th>意思</th></tr><tr><td><code>\\n</code></td><td>換行</td></tr><tr><td><code>\\t</code></td><td>跳到下一個定位點（Tab）</td></tr><tr><td><code>\\\\</code></td><td>印出一個反斜線</td></tr><tr><td><code>\\"</code></td><td>印出雙引號</td></tr></table>',
       '最常犯的錯是忘了 <code>\\n</code>：沒換行的話，下一個 printf 會直接接在同一行後面。'] },
  { t:'trace', h:'printf 印在哪裡？',
    p:['游標停在哪，下一個字就印在哪。注意第一個 printf 沒有 <code>\\n</code>。'],
    code:C`#include <stdio.h>
int main()
{
    printf("Hi");
    printf("Go\n");
    printf("End\n");
    return 0;
}`,
    steps:[
      { l:4, o:'Hi', n:'印出 Hi。沒有 \\n，游標停在 i 的後面。' },
      { l:5, o:'HiGo\n', n:'Go 直接接在 Hi 後面，然後換行。' },
      { l:6, o:'HiGo\nEnd\n', n:'End 印在新的一行。' },
      { l:7, o:'HiGo\nEnd\n', n:'程式結束。螢幕上是兩行。' }
    ] },
  { t:'check', q:'這兩行會印出什麼？', code:C`printf("A");
printf("B\n");`,
    opts:['A 和 B 各一行', 'AB 在同一行', 'A B（中間有空白）', '只印出 B'], a:1,
    why:'第一行沒有 \\n，所以 B 接在 A 後面，印出 AB。' },
  { t:'read', h:'註解：寫給人看的字',
    p:['註解不會被執行，用來說明程式。有兩種寫法：'],
    code:C`// 單行註解：從 // 到這一行結束
/* 多行註解：
   從 /* 開始，到 */ 結束 */
printf("A\n");   // 這行會執行
// printf("B\n"); 這行被註解掉，不會執行`,
    hl:[4] },
  { t:'read', h:'從原始碼到 .exe',
    p:['你按下 Code::Blocks 的「Build and run」（F9）時，其實做了四件事：',
       '<ol><li><b>前置處理：</b>處理 <code>#include</code>、<code>#define</code>。</li><li><b>編譯：</b>翻成組合語言。</li><li><b>組譯：</b>變成目的檔 <code>.o</code>。</li><li><b>連結：</b>接上函式庫（例如 printf 的本體），產生 <code>.exe</code>。</li></ol>'] },
  { t:'read', h:'三種錯誤',
    p:['<table><tr><th>種類</th><th>什麼時候發現</th><th>例子</th></tr><tr><td>語法錯誤</td><td>編譯時，編譯器直接拒絕</td><td>少分號、<code>Printf</code> 大小寫錯</td></tr><tr><td>執行時錯誤</td><td>跑到一半當掉</td><td>除以 0</td></tr><tr><td>邏輯錯誤</td><td>跑得完，但答案錯</td><td>平均算錯</td></tr></table>',
       '常見的語法錯誤：漏了分號；C 分大小寫，<code>Printf</code> 不等於 <code>printf</code>；用了中文全形的 <code>；</code>、<code>（）</code>、<code>“”</code>。編譯器報錯的行號常常是<b>下一行</b>，往上一行找。'] },
  { t:'check', q:'程式可以正常跑完，但算出來的平均分數是錯的。這是哪一種錯誤？',
    opts:['語法錯誤', '執行時錯誤', '邏輯錯誤', '連結錯誤'], a:2,
    why:'程式能編譯、能跑完，只是答案不對，就是邏輯錯誤。編譯器抓不到這種錯，要靠自己追蹤。' }
];
