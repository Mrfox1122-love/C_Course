/* 第 2 章：關卡 */
window.CHAPTERS.push(
{
  id: 2, name: '架構工廠', title: 'C 程式架構', sec: '2-1 ～ 2-6', icon: '🏭', color: '#fbbf24',
  intro: '一支 C 程式由哪些零件組成、怎麼編譯成 .exe、出錯時是哪一種錯。',
  items: [
    { t: 'order', sec: '2-1', code: true, q: '把零件拼成一支會印出 Hello, World! 的程式。',
      lines: ['#include <stdio.h>', 'int main()', '{', '    printf("Hello, World!\\n");', '    return 0;', '}'],
      ex: '#include 放最上面，程式從 main 開始，主體包在大括號裡，最後 return 0; 結束。' },
    { t: 'out', sec: '2-2', q: '這支程式會印出什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("Go");
    printf("Go\n");
    printf("Fox\n");
    return 0;
}`, a: 'GoGo\nFox',
      ex: '第一個 printf 沒有 \\n，所以第二個 Go 緊接在後面，中間也不會自動加空白。' },
    { t: 'bug', sec: '2-6', q: '按下編譯就出現 error。點出有問題的那一行。',
      code: C`#include <stdio.h>
int main()
{
    printf("Hello\n")
    return 0;
}`, line: 3, fix: C`    printf("Hello\n");`,
      ex: '敘述結尾一定要加分號。編譯器常常會把錯誤報在「下一行」，因為它讀到 return 才發現上一行沒結束。' },
    { t: 'out', sec: '2-2', q: '註解不會被執行。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("A\n");
    // printf("B\n");
    /* printf("C\n"); */
    printf("D\n");
    return 0;
}`, a: 'A\nD',
      ex: '// 是單行註解，/* */ 是多行註解，編譯器都會跳過。' },
    { t: 'order', sec: '2-3', q: '原始碼變成 .exe 要經過四個步驟，照順序排好。',
      lines: ['前置處理（處理 #include）', '編譯（翻成組合語言）', '組譯（變成目的檔 .o）', '連結（接上函式庫產生 .exe）'],
      ex: '前置處理 → 編譯 → 組譯 → 連結。在 Code::Blocks 按 Build 就是一次做完這四步。' },
    { t: 'bug', sec: '2-2', q: '這支程式編譯不過。哪一行錯了？',
      code: C`#include <stdio.h>
int main()
{
    int score = 90;
    Printf("%d\n", score);
    return 0;
}`, line: 4, fix: C`    printf("%d\n", score);`,
      ex: 'C 分大小寫：Printf 和 printf 是兩個不同的名字，函式庫裡只有小寫的 printf。' },
    { t: 'match', sec: '2-6', q: '三種錯誤，配上對應的狀況。',
      pairs: [['語法錯誤', '少了分號，編譯器直接拒絕'], ['執行時錯誤', '執行到一半除以 0 當掉'], ['邏輯錯誤', '跑得完，但平均分數算錯']],
      ex: '語法錯誤最好找（編譯器會給行號），邏輯錯誤最難找，因為電腦只會照你寫的做。' },
    { t: 'mc', sec: '2-2', q: '一支 C 程式從哪裡開始執行？',
      opts: ['檔案的第一行', '#include 那一行', 'main 函式的第一個敘述', '最後一個函式'], a: 2,
      ex: '不管 main 寫在檔案的哪個位置，程式都從 main 開始執行。' },
    { t: 'match', sec: '2-2', q: '程式的組成零件，配上它的長相。', rightMono: true,
      pairs: [['前置處理指令', '#include <stdio.h>'], ['敘述', 'x = 3;'], ['註解', '// 寫給人看的'], ['區塊', '{ ... }']],
      ex: '前置處理指令以 # 開頭、不加分號；敘述一定要分號結尾；大括號把多個敘述包成區塊。' },
    { t: 'out', sec: '2-2', q: '看清楚 \\n 出現在哪裡。輸出是什麼？',
      code: C`#include <stdio.h>
int main()
{
    printf("1\n2");
    printf("3\n");
    return 0;
}`, a: '1\n23',
      ex: '\\n 換行之後，2 和 3 之間沒有換行，所以接在一起變成 23。' }
  ],
  rush: { title: '要不要分號', desc: '這一行的結尾要不要加分號？', opts: ['要加 ;', '不用加'], items: [
    { q: '#include <stdio.h>', a: 1, mono: true },
    { q: 'int x = 3', a: 0, mono: true },
    { q: 'printf("hi\\n")', a: 0, mono: true },
    { q: '#define PI 3.14', a: 1, mono: true },
    { q: 'return 0', a: 0, mono: true },
    { q: 'int main()', a: 1, mono: true },
    { q: 'x = x + 1', a: 0, mono: true },
    { q: '// 這是註解', a: 1, mono: true },
    { q: 'scanf("%d", &n)', a: 0, mono: true },
    { q: 'int a, b, c', a: 0, mono: true },
    { q: '#include <math.h>', a: 1, mono: true },
    { q: 'for (i = 0; i < 5; i++)', a: 1, mono: true },
    { q: 'if (x > 0)', a: 1, mono: true },
    { q: 'sum += i', a: 0, mono: true },
    { q: 'double r = 2.5', a: 0, mono: true },
    { q: 'while (n > 0)', a: 1, mono: true },
    { q: 'i++', a: 0, mono: true },
    { q: 'char c = \'A\'', a: 0, mono: true }
  ]}
}
);
