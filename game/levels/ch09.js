/* 第 9 章：關卡 */
window.CHAPTERS.push(
{
  id: 9, name: '結構城堡', title: '結構及類別', sec: '9-1 ～ 9-3', icon: '🏰', color: '#facc15',
  intro: 'struct 把不同型態的資料打包成一個新型態。用變數存取成員寫「.」，用指標寫「->」。',
  items: [
    { t: 'order', sec: '9-1', code: true, q: '排出一支「定義學生結構、印出名字和分數」的程式。',
      lines: ['#include <stdio.h>', 'struct Student {', '    char name[20];', '    int score;', '};', 'int main()', '{', '    struct Student s = {"Amy", 90};', '    printf("%s %d\\n", s.name, s.score);', '    return 0;', '}'],
      ex: '結構要先定義（右大括號後面有分號），才能在 main 裡宣告變數。初值的順序要和成員的順序一樣。' },
    { t: 'out', sec: '9-1', q: '用 . 存取成員。輸出是什麼？',
      code: C`#include <stdio.h>
struct Student {
    char name[20];
    int score;
};
int main()
{
    struct Student s = {"Amy", 90};
    s.score += 5;
    printf("%s %d\n", s.name, s.score);
    return 0;
}`, a: 'Amy 95',
      ex: 's.score 就是 s 裡面的 score 成員，加 5 之後變 95。' },
    { t: 'out', sec: '9-1', q: '結構可以整個複製。輸出是什麼？',
      code: C`#include <stdio.h>
struct Student {
    char name[20];
    int score;
};
int main()
{
    struct Student a = {"Amy", 90};
    struct Student b = a;
    b.score = 60;
    printf("%d %d\n", a.score, b.score);
    return 0;
}`, a: '90 60',
      ex: 'b = a 是把整份資料複製一份給 b。之後改 b 不會影響 a。' },
    { t: 'out', sec: '9-1', q: '用結構指標改成員。輸出是什麼？',
      code: C`#include <stdio.h>
struct Student {
    char name[20];
    int score;
};
int main()
{
    struct Student s = {"Ben", 70};
    struct Student *p = &s;
    p->score = 100;
    printf("%s %d\n", s.name, s.score);
    return 0;
}`, a: 'Ben 100',
      ex: 'p 指向 s，p->score 就是 s.score（等於 (*p).score），所以 s 的分數被改成 100。' },
    { t: 'bug', sec: '9-1', q: '編譯器在 int main 附近報錯。真正的問題在哪一行？',
      code: C`#include <stdio.h>
struct Point {
    int x;
    int y;
}
int main()
{
    struct Point p = {3, 4};
    printf("(%d, %d)\n", p.x, p.y);
    return 0;
}`, line: 4, fix: C`};`,
      ex: '結構定義的右大括號後面一定要加分號。少了它，編譯器會把下一行一起讀進來，錯誤訊息就出現在 main 那裡。' },
    { t: 'out', sec: '9-1', q: '結構陣列：找出最高分的人。輸出是什麼？',
      code: C`#include <stdio.h>
struct Student {
    char name[20];
    int score;
};
int main()
{
    struct Student c[3] = {{"Amy", 80}, {"Ben", 95}, {"Cat", 70}};
    int i, best = 0;
    for (i = 1; i < 3; i++)
        if (c[i].score > c[best].score)
            best = i;
    printf("%s\n", c[best].name);
    return 0;
}`, a: 'Ben',
      ex: 'best 記的是「最高分在第幾格」。Ben 的 95 最高，在索引 1，所以印出 c[1].name。' },
    { t: 'fill', sec: '9-1', q: '一個用變數、一個用指標，選出正確的存取符號。',
      code: C`#include <stdio.h>
struct Point {
    int x;
    int y;
};
int main()
{
    struct Point p = {3, 4};
    struct Point *q = &p;
    printf("%d %d\n", p⟦0⟧x, q⟦1⟧y);
    return 0;
}`, blanks: [{ opts: ['.', '->'], a: 0 }, { opts: ['.', '->'], a: 1 }], expect: '3 4',
      ex: 'p 是結構變數，用 p.x；q 是結構指標，用 q->y。' },
    { t: 'match', sec: '9-1', q: '結構的寫法配上它的意思。', leftMono: true,
      pairs: [['struct Point { int x; int y; };', '定義結構長什麼樣子'], ['struct Point p;', '宣告一個結構變數'], ['p.x', '用變數存取成員'], ['q->x', '用指標存取成員']],
      ex: '先定義型態、再宣告變數，然後用 . 或 -> 存取成員。' },
    { t: 'mc', sec: '9-2', q: '（選讀）物件導向裡，把資料和操作它的函式包在一起，叫做什麼？',
      opts: ['封裝', '遞迴', '迴圈', '轉型'], a: 0,
      ex: 'C++ 的類別（class）把資料和函式包在一起，還能用 private 把資料藏起來，這叫封裝。' }
  ],
  rush: { title: '總複習快打', desc: '前面八章的題目混在一起。', gen: 'mix' }
}
);
