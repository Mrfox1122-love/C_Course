/* 第 3 章：教學 */
window.LEARN[3] = [
  { t:'read', h:'變數是有名字的盒子',
    p:['程式要記住資料，就要準備盒子。宣告變數就是「準備一個盒子，貼上名字，說好裝什麼」。'],
    code:C`int score = 85;`,
    after:['<div class="vboxes"><div class="vbox"><small>int</small><b>85</b><span>score</span></div></div>',
       '這一行做了兩件事：<b>宣告</b>一個叫 score 的整數變數，並且<b>放進初值</b> 85。',
       '<code>=</code> 不是數學的「等於」，而是「把右邊的值存進左邊」。所以 <code>x = x + 1;</code> 是合法的：把 x 加 1 再存回 x。'] },
  { t:'trace', h:'追蹤變數的值',
    p:['一行一行看盒子裡的值怎麼變。注意 b 在第 6 行之後有沒有跟著變。'],
    code:C`#include <stdio.h>
int main()
{
    int a = 5;
    int b = a + 3;
    a = 10;
    printf("%d %d\n", a, b);
    return 0;
}`,
    steps:[
      { l:4, v:{ a:'5' }, n:'準備盒子 a，放進 5。' },
      { l:5, v:{ a:'5', b:'8' }, n:'先算右邊：a + 3 = 8，再存進 b。' },
      { l:6, v:{ a:'10', b:'8' }, n:'a 換成 10。b <b>不會</b>跟著變，它存的是當時算好的 8。' },
      { l:7, v:{ a:'10', b:'8' }, o:'10 8\n', n:'<code>%d</code> 會依序換成後面 a 和 b 的值。' },
      { l:8, v:{ a:'10', b:'8' }, o:'10 8\n', n:'程式結束。' }
    ] },
  { t:'read', h:'變數名稱的規則',
    p:['<ul><li>只能用英文字母、數字和底線 <code>_</code>。</li><li>不能用數字開頭：<code>2nd</code> 不行，<code>no2</code> 可以。</li><li>不能有空白：<code>my score</code> 不行，<code>my_score</code> 可以。</li><li>不能用關鍵字，例如 <code>int</code>、<code>return</code>。</li><li>大小寫不同：<code>Score</code> 和 <code>score</code> 是兩個變數。</li></ul>',
       '名字取得有意義，例如 <code>total</code>、<code>avg</code>，比 <code>a</code>、<code>b</code> 好讀很多。'] },
  { t:'check', q:'哪一個是合法的變數名稱？', opts:['2nd', 'my score', 'int', 'total_2'], a:3, mono:true,
    why:'total_2 只用了字母、數字和底線，而且不是數字開頭。2nd 數字開頭、my score 有空白、int 是關鍵字。' },
  { t:'trace', h:'交換兩個變數',
    p:['想把 a 和 b 的值交換，不能直接 <code>a = b; b = a;</code>，因為 a 原本的值會被蓋掉。就像交換兩杯飲料，要先拿一個空杯 t 暫放。'],
    code:C`#include <stdio.h>
int main()
{
    int a = 5, b = 9, t;
    t = a;
    a = b;
    b = t;
    printf("%d %d\n", a, b);
    return 0;
}`,
    steps:[
      { l:4, v:{ a:'5', b:'9', t:'?' }, n:'t 沒給初值，裡面是不確定的值，用 ? 表示。' },
      { l:5, v:{ a:'5', b:'9', t:'5' }, n:'先把 a 的 5 暫放到 t。' },
      { l:6, v:{ a:'9', b:'9', t:'5' }, n:'a 拿到 b 的 9。原本的 5 還好有存在 t 裡。' },
      { l:7, v:{ a:'9', b:'5', t:'5' }, n:'b 拿回 t 裡的 5。交換完成。' },
      { l:8, v:{ a:'9', b:'5', t:'5' }, o:'9 5\n', n:'印出 9 5。' }
    ] },
  { t:'lab', lab:'printf', h:'printf 格式實驗室',
    p:['<code>%d</code> 印整數、<code>%f</code> 印小數、<code>%c</code> 印字元。中間加數字可以控制寬度和小數位數。改改看下面的 n 和 x，看每一種格式印出什麼。方括號是為了讓你看清楚寬度，空白用 · 表示。'] },
  { t:'read', h:'scanf：從鍵盤讀進來',
    p:['<code>printf</code> 是輸出，<code>scanf</code> 是輸入。'],
    code:C`int age;
scanf("%d", &age);`,
    after:['<code>&amp;age</code> 的 <code>&amp;</code> 是「取位址」。scanf 要知道盒子<b>放在哪裡</b>，才能把數字放進去，所以要給它 age 的位址。忘了 <code>&amp;</code> 是最常見的錯誤，程式常常會當掉。',
       '一次讀兩個數：<code>scanf("%d %d", &amp;a, &amp;b);</code>，輸入時用空白或 Enter 隔開。'] },
  { t:'trace', h:'輸入、計算、輸出',
    p:['假設執行時從鍵盤輸入 <code>7 8</code> 再按 Enter。'],
    code:C`#include <stdio.h>
int main()
{
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\n", a, b, a + b);
    return 0;
}`,
    input:'7 8',
    steps:[
      { l:4, v:{ a:'?', b:'?' }, n:'宣告 a、b，還沒有值。' },
      { l:5, v:{ a:'7', b:'8' }, i:'7 8', n:'程式停下來等輸入。輸入 7 8 按 Enter，scanf 把 7 存進 a、8 存進 b。' },
      { l:6, v:{ a:'7', b:'8' }, i:'7 8', o:'7 + 8 = 15\n', n:'三個 %d 依序換成 a、b、a + b。' },
      { l:7, v:{ a:'7', b:'8' }, i:'7 8', o:'7 + 8 = 15\n', n:'程式結束。' }
    ] },
  { t:'read', h:'常數：不能改的值',
    p:['有些值不該被改，例如圓周率。有兩種寫法：'],
    code:C`const int MAX = 10;     // 之後寫 MAX = 20; 編譯器會報錯
#define PI 3.14159      // 沒有 = 也沒有分號`,
    after:['<code>#define</code> 是前置處理指令，編譯前會把程式裡所有的 PI 直接換成 3.14159。所以如果寫成 <code>#define PI 3.14;</code>，分號也會一起被換進去，造成錯誤。',
       '常數名稱習慣用全大寫，一看就知道它不會變。'] },
  { t:'check', q:'哪一行會讓編譯器報錯？',
    code:C`const int MAX = 10;
int n = MAX + 1;
MAX = 20;
printf("%d\n", n);`,
    opts:['第 1 行', '第 2 行', '第 3 行', '第 4 行'], a:2,
    why:'MAX 宣告成 const，之後不能再改值。第 2 行只是「讀」MAX，沒有問題。' }
];
