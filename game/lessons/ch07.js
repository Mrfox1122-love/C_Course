/* 第 7 章：教學 */
window.LEARN[7] = [
  { t:'read', h:'陣列：一排連在一起的盒子',
    p:['要存全班 40 個分數，不用宣告 40 個變數，用陣列一次準備 40 格。'],
    code:C`int a[5] = {3, 1, 4, 1, 5};`,
    after:['<div class="vboxes">' + [3, 1, 4, 1, 5].map((v, i) => `<div class="vbox"><small>a[${i}]</small><b>${v}</b></div>`).join('') + '</div>',
       '<ul><li>編號（索引）從 <b>0</b> 開始，5 格的陣列是 a[0] 到 a[4]。</li><li><code>a[5]</code> 已經超出範圍，C 不會幫你擋，會讀到不知道是什麼的值。</li><li>只給部分初值，例如 <code>int a[5] = {1, 2};</code>，其餘的格子自動是 0。</li></ul>'] },
  { t:'lab', lab:'array', h:'陣列和位址實驗室',
    p:['選一個索引 i，看 a[i] 在記憶體的哪裡。假設陣列從位址 1000 開始，每個 int 佔 4 個 byte。'] },
  { t:'trace', h:'用迴圈走過陣列',
    p:['陣列和 for 迴圈是好朋友：i 從 0 跑到 3，剛好走過每一格。'],
    code:C`#include <stdio.h>
int main()
{
    int a[4] = {3, 1, 4, 1};
    int i, sum = 0;
    for (i = 0; i < 4; i++)
        sum += a[i];
    printf("%d\n", sum);
    return 0;
}`,
    steps:[
      { l:4, v:{ 'a[]':'{3, 1, 4, 1}' }, n:'四格的陣列。' },
      { l:5, v:{ 'a[]':'{3, 1, 4, 1}', i:'?', sum:'0' }, n:'sum 從 0 開始。' },
      { l:6, v:{ 'a[]':'{3, 1, 4, 1}', i:'0', sum:'0' }, n:'i = 0，0 < 4 成立。' },
      { l:7, v:{ 'a[]':'{3, 1, 4, 1}', i:'0', sum:'3' }, n:'加上 a[0]，也就是 3。' },
      { l:7, v:{ 'a[]':'{3, 1, 4, 1}', i:'1', sum:'4' }, n:'i = 1，加上 a[1] = 1。' },
      { l:7, v:{ 'a[]':'{3, 1, 4, 1}', i:'2', sum:'8' }, n:'i = 2，加上 a[2] = 4。' },
      { l:7, v:{ 'a[]':'{3, 1, 4, 1}', i:'3', sum:'9' }, n:'i = 3，加上 a[3] = 1。' },
      { l:6, v:{ 'a[]':'{3, 1, 4, 1}', i:'4', sum:'9' }, n:'i = 4，4 < 4 不成立，離開。' },
      { l:8, v:{ 'a[]':'{3, 1, 4, 1}', i:'4', sum:'9' }, o:'9\n', n:'印出 9。' }
    ] },
  { t:'read', h:'字串就是字元陣列',
    p:['C 沒有專門的字串型態，字串是一個 char 陣列，最後放一個 <code>\'\\0\'</code> 當結束記號。'],
    code:C`char s[] = "Hi";     // 'H' 'i' '\0'，佔 3 個 byte`,
    after:['<div class="vboxes"><div class="vbox"><small>s[0]</small><b>\'H\'</b></div><div class="vbox"><small>s[1]</small><b>\'i\'</b></div><div class="vbox"><small>s[2]</small><b>\'\\0\'</b></div></div>',
       '<code>sizeof(s)</code> 算整個陣列的 byte 數，是 3；<code>strlen(s)</code>（要 #include &lt;string.h&gt;）只數到 \\0 之前，是 2。'] },
  { t:'read', h:'指標：存「位址」的變數',
    p:['每個變數都住在記憶體的某個位址。指標就像一張寫著地址的紙條。',
       '<table><tr><th>寫法</th><th>意思</th></tr><tr><td><code>&amp;x</code></td><td>x 的位址</td></tr><tr><td><code>int *p;</code></td><td>宣告 p 是「指向 int 的指標」</td></tr><tr><td><code>p = &amp;x;</code></td><td>讓 p 指向 x</td></tr><tr><td><code>*p</code></td><td>到 p 指的地方，拿（或改）那裡的值</td></tr></table>'] },
  { t:'trace', h:'透過指標改值',
    p:['沒有直接寫 x = 20，x 卻變了。'],
    code:C`#include <stdio.h>
int main()
{
    int x = 10;
    int *p = &x;
    *p = 20;
    printf("%d\n", x);
    return 0;
}`,
    steps:[
      { l:4, v:{ x:'10' }, n:'x 是 10。' },
      { l:5, v:{ x:'10', p:'→ x' }, n:'p 存的是 x 的位址，我們說「p 指向 x」。' },
      { l:6, v:{ x:'20', p:'→ x' }, n:'*p 就是「p 指的那個盒子」，也就是 x。把 20 放進去，x 就變成 20。' },
      { l:7, v:{ x:'20', p:'→ x' }, o:'20\n', n:'印出 20。' }
    ] },
  { t:'read', h:'指標加法',
    p:['陣列名稱 a 就是第一格的位址，所以 <code>int *p = a;</code> 讓 p 指向 a[0]。'],
    code:C`int a[4] = {10, 20, 30, 40};
int *p = a;        // p 指向 a[0]
p = p + 2;         // 往後跳 2 格，指向 a[2]
printf("%d\n", *p);   // 30`,
    after:['p + 1 不是位址加 1，而是<b>跳到下一格</b>：int 佔 4 byte，位址就加 4。所以 <code>*(p + i)</code> 和 <code>a[i]</code> 是同一格。'] },
  { t:'check', q:'印出什麼？', code:C`int a[5] = {1, 2};
printf("%d %d\n", a[1], a[3]);`,
    opts:['2 0', '1 2', '2 不確定的值', '編譯錯誤'], a:0, mono:true,
    why:'只給部分初值時，沒給到的格子自動是 0。a[1] 是 2，a[3] 是 0。' }
];
