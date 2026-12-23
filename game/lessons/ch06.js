/* 第 6 章：教學 */
window.LEARN[6] = [
  { t:'read', h:'if：讓程式做選擇',
    p:['條件成立就做 if 下面那段，不成立就做 else 那段。'],
    code:C`if (score >= 60) {
    printf("及格\n");
} else {
    printf("不及格\n");
}`,
    after:['只有一行時大括號可以省略，但初學建議都寫，比較不會出錯。'] },
  { t:'trace', h:'else if：一串選一條路',
    p:['分數 85，看程式走哪一條路。'],
    code:C`#include <stdio.h>
int main()
{
    int score = 85;
    if (score >= 90)
        printf("A\n");
    else if (score >= 80)
        printf("B\n");
    else
        printf("C\n");
    return 0;
}`,
    steps:[
      { l:4, v:{ score:'85' }, n:'score 是 85。' },
      { l:5, v:{ score:'85' }, n:'85 >= 90？不成立，跳過第 6 行。' },
      { l:7, v:{ score:'85' }, n:'85 >= 80？成立！' },
      { l:8, v:{ score:'85' }, o:'B\n', n:'印出 B。' },
      { l:11, v:{ score:'85' }, o:'B\n', n:'整串 if 只會選<b>一條路</b>，else 那段不會再做。所以判斷要從大的寫起：先 90 再 80。' }
    ] },
  { t:'read', h:'switch 和 break',
    p:['依照一個整數的值跳到對應的 case。'],
    code:C`switch (n) {
    case 1: printf("一\n"); break;
    case 2: printf("二\n"); break;
    default: printf("其他\n");
}`,
    after:['<b>break 不能忘</b>：沒有 break，執行完這個 case 會繼續往下做下一個 case，直到遇到 break 或 switch 結束。'] },
  { t:'check', q:'n 是 2，這段會印出什麼？',
    code:C`switch (n) {
    case 1: printf("A");
    case 2: printf("B");
    case 3: printf("C");
}`,
    opts:['B', 'BC', 'ABC', '什麼都不印'], a:1, mono:true,
    why:'跳到 case 2 印出 B，沒有 break，所以繼續往下印出 C。' },
  { t:'read', h:'for 迴圈的三段',
    p:['<code>for (起始; 條件; 更新)</code>：'],
    code:C`for (i = 1; i <= 5; i++)
    printf("%d ", i);       // 1 2 3 4 5`,
    after:['<ol><li>先做一次<b>起始</b>：i = 1。</li><li>檢查<b>條件</b>：成立就執行迴圈內容，不成立就離開。</li><li>做完內容後執行<b>更新</b>：i++，再回到第 2 步。</li></ol>'] },
  { t:'trace', h:'追蹤每一圈',
    p:['算 1 + 2 + 3 + 4。看 i 和 sum 每一圈怎麼變。'],
    code:C`#include <stdio.h>
int main()
{
    int i, sum = 0;
    for (i = 1; i <= 4; i++)
        sum = sum + i;
    printf("sum = %d\n", sum);
    return 0;
}`,
    steps:[
      { l:4, v:{ i:'?', sum:'0' }, n:'sum 從 0 開始。' },
      { l:5, v:{ i:'1', sum:'0' }, n:'起始 i = 1。1 <= 4 成立，進入迴圈。' },
      { l:6, v:{ i:'1', sum:'1' }, n:'sum = 0 + 1 = 1。' },
      { l:5, v:{ i:'2', sum:'1' }, n:'i++ 變成 2。2 <= 4 成立。' },
      { l:6, v:{ i:'2', sum:'3' }, n:'sum = 1 + 2 = 3。' },
      { l:5, v:{ i:'3', sum:'3' }, n:'i 變成 3，成立。' },
      { l:6, v:{ i:'3', sum:'6' }, n:'sum = 3 + 3 = 6。' },
      { l:5, v:{ i:'4', sum:'6' }, n:'i 變成 4，4 <= 4 還是成立。' },
      { l:6, v:{ i:'4', sum:'10' }, n:'sum = 6 + 4 = 10。' },
      { l:5, v:{ i:'5', sum:'10' }, n:'i 變成 5，5 <= 4 不成立，離開迴圈。注意離開後 i 是 5。' },
      { l:7, v:{ i:'5', sum:'10' }, o:'sum = 10\n', n:'印出結果。' }
    ] },
  { t:'lab', lab:'loop', h:'for 迴圈實驗室',
    p:['改起始值、條件和每次加多少，看迴圈會跑幾圈、印出哪些數。'] },
  { t:'read', h:'while 和 do-while',
    p:['<code>while</code> 先檢查條件再做；<code>do-while</code> 先做一次再檢查，所以<b>至少會做一次</b>。'],
    code:C`while (n > 0) {         // 條件不成立就一次都不做
    n--;
}
do {
    n--;
} while (n > 0);        // 這裡要有分號`,
    after:['兩個停不下來的經典錯誤：更新寫反（<code>i--</code> 寫成往錯的方向），或在 <code>while (n &gt; 0)</code> 後面多加一個分號，讓迴圈內容變成空的。',
       '<code>break</code> 直接離開迴圈；<code>continue</code> 跳過這一圈剩下的部分，進入下一圈。'] },
  { t:'trace', h:'while 倒數',
    p:['n 從 3 開始倒數。'],
    code:C`#include <stdio.h>
int main()
{
    int n = 3;
    while (n > 0) {
        printf("%d ", n);
        n--;
    }
    printf("Go!\n");
    return 0;
}`,
    steps:[
      { l:4, v:{ n:'3' }, n:'n 是 3。' },
      { l:5, v:{ n:'3' }, n:'3 > 0 成立，進入迴圈。' },
      { l:6, v:{ n:'3' }, o:'3 ', n:'印出 3 和一個空白。' },
      { l:7, v:{ n:'2' }, o:'3 ', n:'n 變成 2，回到第 5 行。' },
      { l:6, v:{ n:'2' }, o:'3 2 ', n:'2 > 0 成立，印出 2。' },
      { l:7, v:{ n:'1' }, o:'3 2 ', n:'n 變成 1。' },
      { l:6, v:{ n:'1' }, o:'3 2 1 ', n:'1 > 0 成立，印出 1。' },
      { l:7, v:{ n:'0' }, o:'3 2 1 ', n:'n 變成 0。' },
      { l:5, v:{ n:'0' }, o:'3 2 1 ', n:'0 > 0 不成立，離開迴圈。' },
      { l:9, v:{ n:'0' }, o:'3 2 1 Go!\n', n:'印出 Go!。' }
    ] },
  { t:'check', q:'這個迴圈會執行幾次？', code:C`for (i = 0; i < 5; i++)
    printf("*");`,
    opts:['4 次', '5 次', '6 次', '停不下來'], a:1,
    why:'i 依序是 0、1、2、3、4，共 5 次；i 變成 5 時 5 < 5 不成立就離開。從 0 開始用 <，次數剛好等於右邊的數字。' }
];
