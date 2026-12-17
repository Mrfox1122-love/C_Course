window.registerStudyPage(String.raw`
<section class="page" id="cheat" data-stage-labels="① 語法對照|② 常見錯誤|③ 考前速記">
  <div class="view-head">
    <div class="view-kicker">A · 速查與常見錯誤</div>
    <h2 class="pt">A · 速查與常見錯誤</h2>
    <p class="lead">寫程式卡住或考前複習時翻這一頁。左右對照兩種語言的寫法，再過一遍最常犯的錯。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="cheat-syntax" data-toc="C 與 C++ 對照">C 與 C++ 寫法對照</h3>
    <div class="tw"><table>
      <thead><tr><th>項目</th><th>C</th><th>C++</th></tr></thead>
      <tbody>
        <tr><td>輸入輸出標頭檔</td><td><code>#include &lt;stdio.h&gt;</code></td><td><code>#include &lt;iostream&gt;</code> ＋ <code>using namespace std;</code></td></tr>
        <tr><td>輸出</td><td><code>printf("x = %d\n", x);</code></td><td><code>cout &lt;&lt; "x = " &lt;&lt; x &lt;&lt; endl;</code></td></tr>
        <tr><td>輸入</td><td><code>scanf("%d", &amp;x);</code></td><td><code>cin &gt;&gt; x;</code></td></tr>
        <tr><td>小數位數</td><td><code>printf("%.2f", v);</code></td><td><code>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; v;</code></td></tr>
        <tr><td>欄寬</td><td><code>printf("%5d", n);</code></td><td><code>cout &lt;&lt; setw(5) &lt;&lt; n;</code>（<code>&lt;iomanip&gt;</code>）</td></tr>
        <tr><td>常數</td><td><code>#define PI 3.14159</code> 或 <code>const</code></td><td><code>const double PI = 3.14159;</code></td></tr>
        <tr><td>真假</td><td>int：0 是假、非 0 是真</td><td><code>bool</code>：<code>true</code> / <code>false</code></td></tr>
        <tr><td>字串</td><td><code>char s[20];</code> ＋ <code>strcpy strcmp strlen</code></td><td><code>string s;</code> ＋ <code>= == .length()</code></td></tr>
        <tr><td>數學標頭檔</td><td><code>&lt;math.h&gt;</code></td><td><code>&lt;cmath&gt;</code></td></tr>
        <tr><td>空指標</td><td><code>NULL</code></td><td><code>nullptr</code></td></tr>
        <tr><td>函式改外面的變數</td><td>傳位址：<code>void f(int *a)</code>，呼叫 <code>f(&amp;x)</code></td><td>也可傳參考：<code>void f(int &amp;a)</code>，呼叫 <code>f(x)</code></td></tr>
        <tr><td>結構變數</td><td><code>struct Student s;</code> 或 typedef</td><td><code>Student s;</code></td></tr>
        <tr><td>類別</td><td>沒有，用結構 ＋ 函式</td><td><code>class</code>、<code>private</code>、<code>public</code>、建構子</td></tr>
        <tr><td>副檔名</td><td><code>.c</code>（gcc）</td><td><code>.cpp</code>（g++）</td></tr>
      </tbody>
    </table></div>

    <h3 id="cheat-fmt" data-toc="格式符號">printf / scanf 格式符號</h3>
    <div class="tw"><table>
      <thead><tr><th>符號</th><th>型別</th><th>範例</th><th>注意</th></tr></thead>
      <tbody>
        <tr><td><code>%d</code></td><td>int</td><td><code>printf("%d", 42)</code></td><td><code>%5d</code> 占 5 格、<code>%-5d</code> 靠左、<code>%05d</code> 補 0</td></tr>
        <tr><td><code>%f</code></td><td>float / double（輸出）</td><td><code>printf("%.2f", 3.14159)</code> → 3.14</td><td>scanf 讀 double 要用 <code>%lf</code></td></tr>
        <tr><td><code>%lf</code></td><td>double（輸入）</td><td><code>scanf("%lf", &amp;d)</code></td><td>讀 float 用 <code>%f</code></td></tr>
        <tr><td><code>%c</code></td><td>char</td><td><code>printf("%c", 'A')</code></td><td>scanf 讀字元前面加空白：<code>" %c"</code> 跳過換行</td></tr>
        <tr><td><code>%s</code></td><td>字串</td><td><code>printf("%s", name)</code></td><td>scanf 不加 &amp;，遇空白就停</td></tr>
        <tr><td><code>%x</code></td><td>int（十六進位）</td><td><code>printf("%X", 255)</code> → FF</td><td>電子科常用</td></tr>
        <tr><td><code>%p</code></td><td>位址</td><td><code>printf("%p", (void *)&amp;x)</code></td><td>每次執行不同</td></tr>
        <tr><td><code>%%</code></td><td>印出 % 本身</td><td><code>printf("90%%")</code></td><td></td></tr>
      </tbody>
    </table></div>

    <h3 id="cheat-prec" data-toc="運算子優先順序">運算子優先順序（由高到低）</h3>
    <div class="tw"><table>
      <thead><tr><th>順序</th><th>運算子</th><th>說明</th></tr></thead>
      <tbody>
        <tr><td>1</td><td><code>() [] . -&gt;</code>、後置 <code>++ --</code></td><td>呼叫、索引、成員</td></tr>
        <tr><td>2</td><td><code>! ~</code>、前置 <code>++ --</code>、<code>* &amp;</code>（取值、取址）、轉型、<code>sizeof</code></td><td>單元運算，由右往左</td></tr>
        <tr><td>3</td><td><code>* / %</code></td><td>乘除餘</td></tr>
        <tr><td>4</td><td><code>+ -</code></td><td>加減</td></tr>
        <tr><td>5</td><td><code>&lt;&lt; &gt;&gt;</code></td><td>位移</td></tr>
        <tr><td>6</td><td><code>&lt; &lt;= &gt; &gt;=</code></td><td>大小比較</td></tr>
        <tr><td>7</td><td><code>== !=</code></td><td>相等比較</td></tr>
        <tr><td>8</td><td><code>&amp;</code> → <code>^</code> → <code>|</code></td><td>位元運算（比 == 還低）</td></tr>
        <tr><td>9</td><td><code>&amp;&amp;</code> → <code>||</code></td><td>邏輯運算</td></tr>
        <tr><td>10</td><td><code>? :</code></td><td>條件運算</td></tr>
        <tr><td>11</td><td><code>= += -= *= /= %=</code> 等</td><td>指定，由右往左</td></tr>
      </tbody>
    </table></div>
    <p>記不起來就加括號。特別是位元運算：<code>(x &amp; 1) == 0</code> 的括號不能省。</p>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="cheat-bugs" data-toc="常見錯誤">十五個常見錯誤</h3>
    <div class="tw"><table>
      <thead><tr><th>錯誤寫法</th><th>問題</th><th>正確寫法</th></tr></thead>
      <tbody>
        <tr><td><code>int x = 5</code></td><td>少分號，錯誤訊息的行號可能是這一行或下一行</td><td><code>int x = 5;</code></td></tr>
        <tr><td><code>scanf("%d", x);</code></td><td>少 <code>&amp;</code>，程式可能當掉</td><td><code>scanf("%d", &amp;x);</code></td></tr>
        <tr><td><code>scanf("%f", &amp;d);</code>（d 是 double）</td><td>double 要用 <code>%lf</code></td><td><code>scanf("%lf", &amp;d);</code></td></tr>
        <tr><td><code>avg = sum / n;</code></td><td>整數除法，小數被丟掉</td><td><code>avg = (double)sum / n;</code></td></tr>
        <tr><td><code>if (x = 0)</code></td><td><code>=</code> 是指定，不是比較</td><td><code>if (x == 0)</code></td></tr>
        <tr><td><code>if (x &gt; 0);</code></td><td>多了分號，if 什麼都不做</td><td>拿掉分號</td></tr>
        <tr><td><code>if (60 &lt;= s &lt;= 100)</code></td><td>會先算 60 &lt;= s 得 0 或 1，永遠成立</td><td><code>if (s &gt;= 60 &amp;&amp; s &lt;= 100)</code></td></tr>
        <tr><td>switch 的 case 沒寫 break</td><td>會一路做到下一個 case</td><td>每個 case 結尾加 <code>break;</code></td></tr>
        <tr><td><code>while (i &lt; 5) { ... }</code> 沒有 <code>i++</code></td><td>無窮迴圈</td><td>迴圈內記得更新變數</td></tr>
        <tr><td><code>int sum;</code> 直接 <code>sum += ...</code></td><td>沒初值，起點是不確定的數</td><td><code>int sum = 0;</code></td></tr>
        <tr><td><code>for (i = 0; i &lt;= n; i++) a[i]</code></td><td>多跑一圈，陣列越界</td><td><code>i &lt; n</code></td></tr>
        <tr><td><code>char s[5] = "Hello";</code></td><td>沒位置放 <code>'\0'</code></td><td><code>char s[6]</code> 或 <code>char s[]</code></td></tr>
        <tr><td><code>if (s1 == s2)</code>（C 字元陣列）</td><td>比的是位址</td><td><code>strcmp(s1, s2) == 0</code></td></tr>
        <tr><td><code>'A'</code> 和 <code>"A"</code> 混用</td><td>單引號是字元，雙引號是字串</td><td>字元比較用 <code>ch == 'A'</code></td></tr>
        <tr><td>函式寫在 main 後面卻沒原型</td><td>main 呼叫時編譯器還不認識它</td><td>在 main 前面加原型</td></tr>
      </tbody>
    </table></div>

    <h3 id="cheat-read" data-toc="看懂錯誤訊息">看懂錯誤訊息</h3>
    <div class="tw"><table>
      <thead><tr><th>訊息裡的關鍵字</th><th>通常是</th></tr></thead>
      <tbody>
        <tr><td><code>expected ';'</code></td><td>少分號，看那一行和上一行</td></tr>
        <tr><td><code>undeclared</code> / <code>was not declared</code></td><td>變數沒宣告或拼錯、大小寫不同、少了 #include</td></tr>
        <tr><td><code>expected '}'</code> / <code>at end of input</code></td><td>大括號沒配對</td></tr>
        <tr><td><code>implicit declaration of function</code></td><td>函式沒原型，或少了 #include</td></tr>
        <tr><td><code>only allowed in C99</code></td><td>較舊的 C 編譯器不支援 <code>for (int i = 0; ...)</code>，把 <code>int i;</code> 拿到前面或開啟 C99</td></tr>
        <tr><td><code>format '%d' expects ... int</code></td><td>格式符號和變數型別不合</td></tr>
        <tr><td><code>is private within this context</code></td><td>C++ 從外面碰到 private 成員</td></tr>
        <tr><td><code>warning</code></td><td>能編譯但很可疑，例如 <code>if (x = 0)</code>，一樣要看</td></tr>
      </tbody>
    </table></div>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="cheat-loops" data-toc="迴圈範本">迴圈範本</h3>
    <div class="tw"><table>
      <thead><tr><th>要做的事</th><th>寫法</th></tr></thead>
      <tbody>
        <tr><td>重複 n 次</td><td><code>for (i = 0; i &lt; n; i++)</code></td></tr>
        <tr><td>1 加到 n</td><td><code>sum = 0; for (i = 1; i &lt;= n; i++) sum += i;</code></td></tr>
        <tr><td>走訪陣列</td><td><code>for (i = 0; i &lt; n; i++) ... a[i] ...</code></td></tr>
        <tr><td>拆位數</td><td><code>while (n &gt; 0) { d = n % 10; n /= 10; }</code></td></tr>
        <tr><td>輸入到 0 為止</td><td><code>while (1) { 讀 x; if (x == 0) break; ... }</code></td></tr>
        <tr><td>輸入不合法就重問</td><td><code>do { 讀 x; } while (x &lt; 0 || x &gt; 100);</code></td></tr>
        <tr><td>找最大</td><td><code>max = a[0]; for (i = 1; i &lt; n; i++) if (a[i] &gt; max) max = a[i];</code></td></tr>
        <tr><td>交換</td><td><code>t = a; a = b; b = t;</code></td></tr>
      </tbody>
    </table></div>

    <h3 id="cheat-mem" data-toc="要背的數字">要背的數字</h3>
    <div class="tw"><table>
      <thead><tr><th>項目</th><th>值</th></tr></thead>
      <tbody>
        <tr><td>型別大小（常見 Windows / Linux 64 位元）</td><td>char 1、short 2、int 4、float 4、double 8 bytes</td></tr>
        <tr><td>int 範圍</td><td>約 −21 億到 +21 億</td></tr>
        <tr><td>ASCII</td><td><code>'0'</code> = 48、<code>'A'</code> = 65、<code>'a'</code> = 97，大小寫差 32</td></tr>
        <tr><td>數字字元轉數值</td><td><code>ch - '0'</code></td></tr>
        <tr><td>跳脫字元</td><td><code>\n</code> 換行、<code>\t</code> Tab、<code>\\</code> 反斜線、<code>\"</code> 雙引號、<code>\0</code> 字串結尾</td></tr>
        <tr><td>陣列索引</td><td>從 0 到 大小 − 1</td></tr>
        <tr><td>字串占的格數</td><td>字元數 + 1（<code>'\0'</code>）</td></tr>
      </tbody>
    </table></div>

    <h3 id="cheat-cb" data-toc="Code::Blocks 快捷鍵">Code::Blocks 快捷鍵</h3>
    <div class="tw"><table>
      <thead><tr><th>按鍵</th><th>作用</th></tr></thead>
      <tbody>
        <tr><td><code>F9</code></td><td>編譯並執行（Build and run）</td></tr>
        <tr><td><code>Ctrl + F9</code></td><td>只編譯</td></tr>
        <tr><td><code>Ctrl + F10</code></td><td>只執行</td></tr>
        <tr><td><code>F5</code></td><td>設定／取消中斷點</td></tr>
        <tr><td><code>F8</code></td><td>開始除錯</td></tr>
        <tr><td><code>F7</code></td><td>除錯時執行下一行</td></tr>
        <tr><td><code>Ctrl + C</code>（在執行視窗）</td><td>強制結束跑不停的程式</td></tr>
      </tbody>
    </table></div>
    <p>以上快捷鍵是 Code::Blocks 預設值，如果學校電腦改過設定，以選單上標示的為準。</p>
  </div>
</section>
`.trim());
