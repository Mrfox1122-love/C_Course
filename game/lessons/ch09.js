/* 第 9 章：教學 */
window.LEARN[9] = [
  { t:'read', h:'struct：把相關的資料打包',
    p:['一個學生有名字（字串）和分數（整數），型態不同但屬於同一個人。struct 可以把它們包成一個新型態。'],
    code:C`struct Student {
    char name[20];
    int score;
};                       // 這個分號不能忘

struct Student s;        // 宣告一個 Student 變數
s.score = 90;            // 用 . 存取成員`,
    hl:[4],
    after:['定義結構最後的 <code>};</code> 常被忘記，編譯器會在<b>下一行</b>（常常是 int main）報錯，讓人找錯地方。'] },
  { t:'trace', h:'用點存取成員',
    p:['宣告時就可以用大括號給初值，順序跟定義的成員一樣。'],
    code:C`#include <stdio.h>
struct Student {
    char name[20];
    int score;
};
int main()
{
    struct Student s = {"Amy", 90};
    s.score = s.score + 5;
    printf("%s %d\n", s.name, s.score);
    return 0;
}`,
    steps:[
      { l:2, n:'定義 Student 長什麼樣子。這裡只是「設計圖」，還沒有真的變數。' },
      { l:8, v:{ 's.name':'"Amy"', 's.score':'90' }, n:'宣告變數 s，name 放 "Amy"、score 放 90。' },
      { l:9, v:{ 's.name':'"Amy"', 's.score':'95' }, n:'s.score 加 5，變成 95。' },
      { l:10, v:{ 's.name':'"Amy"', 's.score':'95' }, o:'Amy 95\n', n:'%s 印字串，%d 印整數。' }
    ] },
  { t:'read', h:'結構陣列',
    p:['全班的資料就用結構陣列：每一格都是一個 Student。結構也可以整個複製：<code>t = s;</code> 會把所有成員一起複製過去。'],
    code:C`struct Student c[3] = {{"Amy", 82}, {"Ben", 95}, {"Cat", 77}};
printf("%s\n", c[1].name);    // Ben：先選第幾格，再選成員` },
  { t:'trace', h:'找出最高分的人',
    p:['best 記住「目前最高分是第幾格」。'],
    code:C`#include <stdio.h>
struct Student {
    char name[20];
    int score;
};
int main()
{
    struct Student c[3] = {{"Amy", 82}, {"Ben", 95}, {"Cat", 77}};
    int i, best = 0;
    for (i = 1; i < 3; i++)
        if (c[i].score > c[best].score)
            best = i;
    printf("%s\n", c[best].name);
    return 0;
}`,
    steps:[
      { l:8, n:'三個學生：Amy 82、Ben 95、Cat 77。' },
      { l:9, v:{ i:'?', best:'0' }, n:'先假設第 0 格（Amy）最高。' },
      { l:10, v:{ i:'1', best:'0' }, n:'從第 1 格開始比。' },
      { l:11, v:{ i:'1', best:'0' }, n:'c[1].score 95 > c[0].score 82？成立。' },
      { l:12, v:{ i:'1', best:'1' }, n:'best 改成 1（Ben）。' },
      { l:10, v:{ i:'2', best:'1' }, n:'i = 2。' },
      { l:11, v:{ i:'2', best:'1' }, n:'77 > 95？不成立，best 不變。' },
      { l:10, v:{ i:'3', best:'1' }, n:'i = 3，3 < 3 不成立，離開迴圈。' },
      { l:13, v:{ i:'3', best:'1' }, o:'Ben\n', n:'印出 c[1].name。' }
    ] },
  { t:'read', h:'用指標存取結構：->',
    p:['如果手上拿的是結構的<b>指標</b>，存取成員要用箭頭 <code>-&gt;</code>。'],
    code:C`struct Student s = {"Amy", 90};
struct Student *p = &s;
p->score = 100;          // 等於 (*p).score = 100;
printf("%d\n", s.score);  // 100`,
    after:['記法：手上是<b>變數</b>用 <code>.</code>，手上是<b>指標</b>用 <code>-&gt;</code>。'] },
  { t:'read', h:'（選讀）C++ 的類別',
    p:['C++ 的 <b>class</b> 是加強版的 struct：除了資料，還可以把「操作這些資料的函式」包進來。把資料和函式包在一起叫做<b>封裝</b>，這是物件導向程式設計的基礎。',
       '用 class 這張設計圖做出來的變數，叫做<b>物件</b>。'] },
  { t:'check', q:'p 是指向結構的指標。要存取 x 成員，哪一個寫法對？',
    code:C`struct Point { int x; int y; };
struct Point pt = {3, 4};
struct Point *p = &pt;`,
    opts:['p.x', 'p->x', '*p.x', 'pt->x'], a:1, mono:true,
    why:'手上是指標就用 ->。*p.x 會先算 p.x 才取 *，順序不對，要寫成 (*p).x。pt 是變數，要用 pt.x。' }
];
