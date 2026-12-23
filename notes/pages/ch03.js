window.registerStudyPage(String.raw`
<section class="page" id="ch3">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 03 · 變數與常數</div>
    <h2 class="pt">03 · 變數與常數</h2>
    <p class="lead">程式要記住資料，就要準備「盒子」來裝。這章學怎麼準備盒子、怎麼從鍵盤拿資料、怎麼把結果漂亮地印出來。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch3-1" data-toc="3-1 程式架構與演算法"><span class="sec-no">3-1</span>程式架構與演算法</h3>
    <p>寫程式前，先想清楚「要做哪些步驟」。解決問題的一組明確步驟叫<b>演算法</b>。大部分的簡單程式都可以拆成三段，叫 <b>IPO</b>：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">INPUT</span>輸入</div><div class="concept-desc"><p>從鍵盤或檔案取得資料，例如圓的半徑。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">PROCESS</span>處理</div><div class="concept-desc"><p>計算或判斷，例如面積 = 3.14159 × 半徑 × 半徑。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">OUTPUT</span>輸出</div><div class="concept-desc"><p>把結果印到螢幕上。</p></div></div>
    </div>
    <p>一個好的演算法有五個特性：可以有<b>輸入</b>（零個或多個）、至少有一個<b>輸出</b>、每一步都很<b>明確</b>不會有兩種解讀、做有限步一定會<b>結束</b>、每一步都是真的<b>做得到</b>的。</p>
    <p>演算法可以用<b>流程圖</b>畫出來，常用符號如下，右邊是「算圓面積」的流程圖：</p>
    <div class="track-grid">
      <div class="tw"><table>
        <thead><tr><th>符號</th><th>意思</th></tr></thead>
        <tbody>
          <tr><td>橢圓（圓角框）</td><td>開始 / 結束</td></tr>
          <tr><td>平行四邊形</td><td>輸入 / 輸出</td></tr>
          <tr><td>長方形</td><td>處理（計算）</td></tr>
          <tr><td>菱形</td><td>判斷（是 / 否），第 6 章會用到</td></tr>
          <tr><td>箭頭</td><td>流程方向</td></tr>
        </tbody>
      </table></div>
      <svg viewBox="0 0 240 330" width="240" role="img" aria-label="圓面積流程圖" style="max-width:100%;color:var(--ink)">
        <g fill="none" stroke="currentColor" stroke-width="1.4">
          <ellipse cx="120" cy="25" rx="55" ry="18"/>
          <polygon points="60,75 200,75 180,115 40,115"/>
          <rect x="45" y="150" width="150" height="40"/>
          <polygon points="60,225 200,225 180,265 40,265"/>
          <ellipse cx="120" cy="305" rx="55" ry="18"/>
          <path d="M120 43 V73 M120 115 V148 M120 190 V223 M120 265 V285"/>
          <path d="M115 67 L120 74 L125 67 M115 140 L120 148 L125 140 M115 215 L120 223 L125 215 M115 278 L120 286 L125 278"/>
        </g>
        <g fill="currentColor" font-size="14" text-anchor="middle" font-family="sans-serif">
          <text x="120" y="30">開始</text>
          <text x="120" y="100">輸入半徑 r</text>
          <text x="120" y="175">area = PI × r × r</text>
          <text x="120" y="250">輸出 area</text>
          <text x="120" y="310">結束</text>
        </g>
      </svg>
    </div>
    <p>另一種寫法是<b>虛擬碼</b>：用中文條列步驟，例如「1. 讀入半徑 r　2. 算 area = PI × r × r　3. 印出 area」。想清楚了再翻成程式，會比直接打程式快很多。</p>

    <h3 id="ch3-2" data-toc="3-2 變數與常數宣告"><span class="sec-no">3-2</span>變數與常數宣告</h3>
    <p><b>變數</b>就是記憶體裡一個有名字的盒子，裡面的值可以改變。使用前一定要先<b>宣告</b>：告訴電腦盒子的名字和要裝什麼型態的資料。</p>
    <div class="code-wrap" data-ex="ch3-var"><div class="code-head"><span class="code-title">宣告、初始化、指定</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> age;            <span class="tk-cm">// 宣告：準備一個叫 age 的盒子，裡面還沒放東西</span>
    age = <span class="tk-nu">16</span>;           <span class="tk-cm">// 指定：把 16 放進去</span>
    <span class="tk-kw">int</span> score = <span class="tk-nu">85</span>;     <span class="tk-cm">// 宣告的同時給初值（初始化）</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"age = %d, score = %d\n"</span>, age, score);

    age = age + <span class="tk-nu">1</span>;      <span class="tk-cm">// 先算右邊 16 + 1，再存回 age</span>
    score = <span class="tk-nu">90</span>;         <span class="tk-cm">// 新的值會蓋掉舊的值</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"age = %d, score = %d\n"</span>, age, score);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> age;            <span class="tk-cm">// 宣告：準備一個叫 age 的盒子，裡面還沒放東西</span>
    age = <span class="tk-nu">16</span>;           <span class="tk-cm">// 指定：把 16 放進去</span>
    <span class="tk-kw">int</span> score = <span class="tk-nu">85</span>;     <span class="tk-cm">// 宣告的同時給初值（初始化）</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"age = "</span> &lt;&lt; age &lt;&lt; <span class="tk-st">", score = "</span> &lt;&lt; score &lt;&lt; <span class="tk-lb">endl</span>;

    age = age + <span class="tk-nu">1</span>;      <span class="tk-cm">// 先算右邊 16 + 1，再存回 age</span>
    score = <span class="tk-nu">90</span>;         <span class="tk-cm">// 新的值會蓋掉舊的值</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"age = "</span> &lt;&lt; age &lt;&lt; <span class="tk-st">", score = "</span> &lt;&lt; score &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">age = 16, score = 85
age = 17, score = 90</pre></div></div>
    <div class="note warn"><span class="note-lab">最重要的觀念</span>
      <p>程式裡的 <code>=</code> 是<b>指定</b>（把右邊的值存進左邊），不是數學的「等於」。所以 <code>age = age + 1;</code> 完全合理：先算右邊，再存回左邊。判斷「是否相等」要用 <code>==</code>，第 5 章會講。</p></div>
    <h4>變數命名規則</h4>
    <div class="tw"><table>
      <thead><tr><th>規則</th><th>可以</th><th>不可以</th></tr></thead>
      <tbody>
        <tr><td>只能用英文字母、數字、底線 <code>_</code></td><td><code>total_score</code></td><td><code>total-score</code>、<code>my score</code></td></tr>
        <tr><td>不能用數字開頭</td><td><code>player1</code></td><td><code>1player</code></td></tr>
        <tr><td>不能用保留字</td><td><code>integer</code></td><td><code>int</code>、<code>return</code></td></tr>
        <tr><td>大小寫視為不同</td><td colspan="2"><code>Score</code>、<code>score</code>、<code>SCORE</code> 是三個變數</td></tr>
      </tbody>
    </table></div>
    <p>名字要取得有意義：<code>price</code> 比 <code>p</code> 好懂，一個月後回來看自己的程式就知道差別。</p>
    <div class="note warn"><span class="note-lab">陷阱</span><p>只宣告、沒給值的區域變數，裡面是<b>不確定的垃圾值</b>（之前留在記憶體裡的東西），不會自動變成 0。習慣上宣告時就給初值：<code>int sum = 0;</code>。</p></div>
    <h4>常數</h4>
    <p>有些值在程式執行中不會變，例如圓周率、稅率。寫成常數有兩個好處：名字比數字好懂，要改的時候只改一個地方。</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">LITERAL</span>字面常數</div><div class="concept-desc"><p>直接寫在程式裡的值：<code>100</code>、<code>3.14</code>、<code>'A'</code>（字元用單引號）、<code>"Hi"</code>（字串用雙引號）。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">#define</span>巨集常數</div><div class="concept-desc"><p><code>#define PI 3.14159</code>：前置處理時把程式中所有 <code>PI</code> 換成 <code>3.14159</code>。<b>沒有等號、沒有分號</b>，名字習慣用全大寫。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">const</span>常數變數</div><div class="concept-desc"><p><code>const double PI = 3.14159;</code>：有型態的常數，宣告後不能修改，改了編譯器會報錯。</p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch3-const"><div class="code-head"><span class="code-title">兩種常數寫法</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#define TAX_RATE 5          // 前置處理：TAX_RATE 全部換成 5（沒有 = 也沒有分號）</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">const</span> <span class="tk-kw">int</span> PRICE = <span class="tk-nu">200</span>;  <span class="tk-cm">// const：宣告後就不能再改</span>
    <span class="tk-kw">int</span> tax = PRICE * TAX_RATE / <span class="tk-nu">100</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"price = %d, tax = %d, total = %d\n"</span>, PRICE, tax, PRICE + tax);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;
<span class="tk-pp">#define TAX_RATE 5          // 前置處理：TAX_RATE 全部換成 5（沒有 = 也沒有分號）</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">const</span> <span class="tk-kw">int</span> PRICE = <span class="tk-nu">200</span>;  <span class="tk-cm">// const：宣告後就不能再改</span>
    <span class="tk-kw">int</span> tax = PRICE * TAX_RATE / <span class="tk-nu">100</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"price = "</span> &lt;&lt; PRICE &lt;&lt; <span class="tk-st">", tax = "</span> &lt;&lt; tax &lt;&lt; <span class="tk-st">", total = "</span> &lt;&lt; PRICE + tax &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">price = 200, tax = 10, total = 210</pre></div></div>
    <div class="code-wrap" data-ex="ch3-const-err"><div class="code-head"><span class="code-title">想修改 const 常數會怎樣</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">const</span> <span class="tk-kw">int</span> PRICE = <span class="tk-nu">200</span>;
    PRICE = <span class="tk-nu">250</span>;            <span class="tk-cm">// 錯！常數不能被修改</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, PRICE);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">const</span> <span class="tk-kw">int</span> PRICE = <span class="tk-nu">200</span>;
    PRICE = <span class="tk-nu">250</span>;            <span class="tk-cm">// 錯！常數不能被修改</span>
    <span class="tk-lb">cout</span> &lt;&lt; PRICE &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run run-fail"><div class="run-lab">編譯結果</div><pre class="only-c">main.c:6:11: error: assignment of read-only variable 'PRICE'</pre><pre class="only-cpp">main.cpp:7:11: error: assignment of read-only variable 'PRICE'</pre><p class="run-note">這段程式故意寫錯，編譯器會擋下來。上面是 gcc / g++ 給的錯誤訊息（Code::Blocks 的 Build messages 會出現類似字句）。</p></div></div>

    <h3 id="ch3-3" data-toc="3-3 基本輸入與輸出"><span class="sec-no">3-3</span>基本輸入與輸出</h3>
    <div class="only-c">
      <p>C 用 <code>printf</code> 輸出、<code>scanf</code> 輸入。兩個都用<b>格式字串</b>：在字串裡用 <code>%</code> 開頭的符號標出「這裡要放一個值」，後面依序填上變數。</p>
      <div class="tw"><table>
        <thead><tr><th>格式符號</th><th>用在</th><th>例子</th></tr></thead>
        <tbody>
          <tr><td><code>%d</code></td><td>整數 int</td><td><code>printf("%d", 42);</code></td></tr>
          <tr><td><code>%f</code></td><td>小數（printf 的 float 和 double 都用它）</td><td><code>printf("%f", 3.5);</code></td></tr>
          <tr><td><code>%lf</code></td><td><b>scanf 讀 double 一定要用 %lf</b></td><td><code>scanf("%lf", &amp;x);</code></td></tr>
          <tr><td><code>%c</code></td><td>一個字元 char</td><td><code>printf("%c", 'A');</code></td></tr>
          <tr><td><code>%s</code></td><td>字串</td><td><code>printf("%s", "Hi");</code></td></tr>
          <tr><td><code>%%</code></td><td>印出 % 本身</td><td><code>printf("100%%");</code></td></tr>
        </tbody>
      </table></div>
    </div>
    <div class="only-cpp">
      <p>C++ 用 <code>cout</code> 輸出、<code>cin</code> 輸入。<code>&lt;&lt;</code> 和 <code>&gt;&gt;</code> 的方向就是資料流動的方向：<code>cout &lt;&lt; x</code> 是把 x 送去螢幕，<code>cin &gt;&gt; x</code> 是從鍵盤拿到 x。它會自己看變數的型態，不需要格式符號。</p>
      <p>要控制寬度、小數位數，要引入 <code>&lt;iomanip&gt;</code>：</p>
      <div class="tw"><table>
        <thead><tr><th>寫法</th><th>作用</th><th>有效範圍</th></tr></thead>
        <tbody>
          <tr><td><code>setw(5)</code></td><td>下一個輸出佔 5 格</td><td><b>只管下一個</b></td></tr>
          <tr><td><code>left</code> / <code>right</code></td><td>靠左 / 靠右</td><td>一直有效到改掉</td></tr>
          <tr><td><code>setfill('0')</code></td><td>空的格子用 0 補</td><td>一直有效到改掉</td></tr>
          <tr><td><code>fixed &lt;&lt; setprecision(2)</code></td><td>小數點後固定 2 位</td><td>一直有效到改掉</td></tr>
        </tbody>
      </table></div>
      <p>注意：只寫 <code>setprecision(2)</code> 不加 <code>fixed</code>，意思會變成「全部只留 2 位有效數字」，3.14159 會印成 3.1。所以小數位數一律寫 <code>fixed &lt;&lt; setprecision(n)</code>。</p>
    </div>
    <div class="code-wrap" data-ex="ch3-printf"><div class="code-head"><span class="code-title">格式化輸出</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">42</span>;
    <span class="tk-kw">double</span> pi = <span class="tk-nu">3.14159</span>;
    <span class="tk-kw">char</span> grade = <span class="tk-st">'A'</span>;

    <span class="tk-lb">printf</span>(<span class="tk-st">"[%d]\n"</span>, n);       <span class="tk-cm">// 整數</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%5d]\n"</span>, n);      <span class="tk-cm">// 寬度 5，靠右</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%-5d]\n"</span>, n);     <span class="tk-cm">// 寬度 5，靠左</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%05d]\n"</span>, n);     <span class="tk-cm">// 寬度 5，前面補 0</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%f]\n"</span>, pi);      <span class="tk-cm">// 小數，預設 6 位</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%.2f]\n"</span>, pi);    <span class="tk-cm">// 小數點後 2 位（會四捨五入）</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%8.3f]\n"</span>, pi);   <span class="tk-cm">// 總寬 8，小數 3 位</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%c]\n"</span>, grade);   <span class="tk-cm">// 字元</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"[%d%%]\n"</span>, <span class="tk-nu">95</span>);    <span class="tk-cm">// 想印 % 要寫 %%</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;              // setw、setprecision 在這裡</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">42</span>;
    <span class="tk-kw">double</span> pi = <span class="tk-nu">3.14159</span>;
    <span class="tk-kw">char</span> grade = <span class="tk-st">'A'</span>;

    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; n &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;                      <span class="tk-cm">// 整數</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">5</span>) &lt;&lt; n &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;           <span class="tk-cm">// 寬度 5，靠右</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; left &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">5</span>) &lt;&lt; n &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 寬度 5，靠左</span>
    <span class="tk-lb">cout</span> &lt;&lt; right;                                        <span class="tk-cm">// 改回靠右</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; setfill(<span class="tk-st">'0'</span>) &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">5</span>) &lt;&lt; n &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 前面補 0</span>
    <span class="tk-lb">cout</span> &lt;&lt; setfill(<span class="tk-st">' '</span>);                                 <span class="tk-cm">// 改回補空白</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">6</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; pi &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;                     <span class="tk-cm">// 小數 6 位</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>) &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; pi &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 小數 2 位（會四捨五入）</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">3</span>) &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">8</span>) &lt;&lt; pi &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 總寬 8，小數 3 位</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; grade &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;                  <span class="tk-cm">// 字元</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"["</span> &lt;&lt; <span class="tk-nu">95</span> &lt;&lt; <span class="tk-st">"%]"</span> &lt;&lt; <span class="tk-lb">endl</span>;                    <span class="tk-cm">// cout 直接印 % 就好</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">[42]
[   42]
[42   ]
[00042]
[3.141590]
[3.14]
[   3.142]
[A]
[95%]</pre></div></div>
    <p>從鍵盤讀資料：</p>
    <div class="code-wrap" data-ex="ch3-input"><div class="code-head"><span class="code-title">從鍵盤讀兩個整數</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a, b;
    <span class="tk-lb">printf</span>(<span class="tk-st">"Enter two integers: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d %d"</span>, &amp;a, &amp;b);     <span class="tk-cm">// 一定要加 &amp;，意思是「a 的位址」</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d + %d = %d\n"</span>, a, b, a + b);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d - %d = %d\n"</span>, a, b, a - b);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d * %d = %d\n"</span>, a, b, a * b);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a, b;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Enter two integers: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; a &gt;&gt; b;              <span class="tk-cm">// 依序讀進 a 和 b，不用 &amp;</span>
    <span class="tk-lb">cout</span> &lt;&lt; a &lt;&lt; <span class="tk-st">" + "</span> &lt;&lt; b &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; a + b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; a &lt;&lt; <span class="tk-st">" - "</span> &lt;&lt; b &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; a - b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; a &lt;&lt; <span class="tk-st">" * "</span> &lt;&lt; b &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; a * b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">Enter two integers: <span class="run-in">7 5</span>
7 + 5 = 12
7 - 5 = 2
7 * 5 = 35</pre></div></div>
    <div class="note only-c c"><span class="note-lab">scanf 的 &amp;</span><p><code>&amp;a</code> 是「變數 a 的位址」。scanf 要知道盒子在哪裡，才能把讀到的值放進去。忘記寫 <code>&amp;</code> 是新手第一名的錯誤，編譯可能會過，但執行時會當掉或讀不到值。第 7 章學指標時就會懂為什麼。</p></div>
    <div class="note only-cpp cpp"><span class="note-lab">cin 的方向</span><p><code>cin &gt;&gt; a &gt;&gt; b;</code> 會依序讀兩個值。輸入時兩個數字之間用空白或 Enter 隔開都可以。箭頭方向寫反（<code>cin &lt;&lt; a</code>）會編譯錯誤。</p></div>
    <div class="code-wrap" data-ex="ch3-input-d"><div class="code-head"><span class="code-title">讀小數：scanf 用 %lf</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> x, y;
    <span class="tk-lb">printf</span>(<span class="tk-st">"Enter two numbers: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%lf %lf"</span>, &amp;x, &amp;y);   <span class="tk-cm">// double 用 %lf 讀</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"sum = %.2f\n"</span>, x + y);   <span class="tk-cm">// 印的時候用 %f 就可以</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> x, y;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Enter two numbers: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; x &gt;&gt; y;              <span class="tk-cm">// cin 會自己看變數型態</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>) &lt;&lt; <span class="tk-st">"sum = "</span> &lt;&lt; x + y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">Enter two numbers: <span class="run-in">1.5 2.25</span>
sum = 3.75</pre></div></div>

    <h3 id="ch3-4" data-toc="3-4 變數與常數應用實例"><span class="sec-no">3-4</span>變數與常數應用實例</h3>
    <p>三個常見的小程式都照 IPO 的順序寫：先宣告，再輸入，再計算，最後輸出。完整拆解放在「② 例題與實作」。</p>
    <ul>
      <li><a href="#ex3-1" data-jump="ex3-1">例 3-1 圓面積與周長</a>：<code>#define</code> 常數 ＋ 小數輸入</li>
      <li><a href="#ex3-2" data-jump="ex3-2">例 3-2 攝氏轉華氏</a>：把公式翻成程式</li>
      <li><a href="#ex3-3" data-jump="ex3-3">例 3-3 交換兩個變數</a>：為什麼需要第三個盒子</li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch3-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex3-1">
      <div class="hd"><span>例 3-1 · 圓面積與周長</span><span class="ex-meta">3-2、3-3</span></div>
      <div class="bd">
        <div class="prob">輸入圓的半徑，輸出面積和周長，取到小數點後 2 位。</div>
        <div class="step"><span class="step-no">STEP 1</span>想 IPO：輸入半徑 r；處理 area = PI × r × r、周長 = 2 × PI × r；輸出兩個結果。</div>
        <div class="step"><span class="step-no">STEP 2</span>半徑可能有小數，所以變數用 <code>double</code>（第 4 章會細講）。PI 不會變，用 <code>#define</code>。</div>
        <div class="step"><span class="step-no">STEP 3</span>寫成程式並執行，輸入 5 驗算：3.14159 × 25 = 78.53975，取 2 位是 78.54。
          <div class="code-wrap" data-ex="ch3-circle"><div class="code-head"><span class="code-title">例 3-1 圓面積與周長</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#define PI 3.14159</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> r, area, len;            <span class="tk-cm">// 1. 宣告變數</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"radius = "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%lf"</span>, &amp;r);               <span class="tk-cm">// 2. 輸入</span>
    area = PI * r * r;              <span class="tk-cm">// 3. 處理</span>
    len = <span class="tk-nu">2</span> * PI * r;
    <span class="tk-lb">printf</span>(<span class="tk-st">"area = %.2f\n"</span>, area);  <span class="tk-cm">// 4. 輸出</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"perimeter = %.2f\n"</span>, len);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;
<span class="tk-pp">#define PI 3.14159</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> r, area, len;            <span class="tk-cm">// 1. 宣告變數</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"radius = "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; r;                       <span class="tk-cm">// 2. 輸入</span>
    area = PI * r * r;              <span class="tk-cm">// 3. 處理</span>
    len = <span class="tk-nu">2</span> * PI * r;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);   <span class="tk-cm">// 4. 輸出</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"area = "</span> &lt;&lt; area &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"perimeter = "</span> &lt;&lt; len &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">radius = <span class="run-in">5</span>
area = 78.54
perimeter = 31.42</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex3-2">
      <div class="hd"><span>例 3-2 · 攝氏轉華氏</span><span class="ex-meta">3-3</span></div>
      <div class="bd">
        <div class="prob">輸入攝氏溫度 C，輸出華氏溫度 F，公式 F = C × 9 / 5 + 32。</div>
        <div class="step"><span class="step-no">STEP 1</span>數學式的 × 在程式裡是 <code>*</code>，÷ 是 <code>/</code>，乘除先算再算加減，和數學一樣。</div>
        <div class="step"><span class="step-no">STEP 2</span>輸入 36.5 驗算：36.5 × 9 = 328.5，÷ 5 = 65.7，+ 32 = 97.7。
          <div class="code-wrap" data-ex="ch3-temp"><div class="code-head"><span class="code-title">例 3-2 攝氏轉華氏</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> c, f;
    <span class="tk-lb">printf</span>(<span class="tk-st">"Celsius: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%lf"</span>, &amp;c);
    f = c * <span class="tk-nu">9</span> / <span class="tk-nu">5</span> + <span class="tk-nu">32</span>;         <span class="tk-cm">// 公式 F = C x 9/5 + 32</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"Fahrenheit: %.1f\n"</span>, f);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> c, f;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Celsius: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; c;
    f = c * <span class="tk-nu">9</span> / <span class="tk-nu">5</span> + <span class="tk-nu">32</span>;         <span class="tk-cm">// 公式 F = C x 9/5 + 32</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>) &lt;&lt; <span class="tk-st">"Fahrenheit: "</span> &lt;&lt; f &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">Celsius: <span class="run-in">36.5</span>
Fahrenheit: 97.7</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex3-3">
      <div class="hd"><span>例 3-3 · 交換兩個變數</span><span class="ex-meta">3-2 指定</span></div>
      <div class="bd">
        <div class="prob">a = 3、b = 8，寫程式讓兩個變數的值互換。</div>
        <div class="step"><span class="step-no">STEP 1</span>直覺寫 <code>a = b; b = a;</code> 會出錯：第一句做完 a 已經變成 8，原本的 3 被蓋掉了，第二句 b 拿到的也是 8。</div>
        <div class="step"><span class="step-no">STEP 2</span>就像要交換兩杯飲料，需要第三個空杯子。用 <code>temp</code> 先備份 a。
          <div class="code-wrap" data-ex="ch3-swap"><div class="code-head"><span class="code-title">例 3-3 交換兩個變數</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">3</span>, b = <span class="tk-nu">8</span>, temp;
    <span class="tk-lb">printf</span>(<span class="tk-st">"before: a = %d, b = %d\n"</span>, a, b);
    temp = a;       <span class="tk-cm">// 1. 先把 a 備份到 temp</span>
    a = b;          <span class="tk-cm">// 2. a 拿到 b 的值</span>
    b = temp;       <span class="tk-cm">// 3. b 拿回備份的舊 a</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"after:  a = %d, b = %d\n"</span>, a, b);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">3</span>, b = <span class="tk-nu">8</span>, temp;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"before: a = "</span> &lt;&lt; a &lt;&lt; <span class="tk-st">", b = "</span> &lt;&lt; b &lt;&lt; <span class="tk-lb">endl</span>;
    temp = a;       <span class="tk-cm">// 1. 先把 a 備份到 temp</span>
    a = b;          <span class="tk-cm">// 2. a 拿到 b 的值</span>
    b = temp;       <span class="tk-cm">// 3. b 拿回備份的舊 a</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"after:  a = "</span> &lt;&lt; a &lt;&lt; <span class="tk-st">", b = "</span> &lt;&lt; b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">before: a = 3, b = 8
after:  a = 8, b = 3</pre></div></div></div>
      </div>
    </div>

    <h3 id="ch3-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 3-1</span>輸入長方形的寬和高（整數），輸出周長和面積。輸入 <code>6 4</code> 時應該印出周長 20、面積 24。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch3-ans-rect"><div class="code-head"><span class="code-title">練習 3-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> w, h;
    <span class="tk-lb">printf</span>(<span class="tk-st">"width height: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d %d"</span>, &amp;w, &amp;h);
    <span class="tk-lb">printf</span>(<span class="tk-st">"perimeter = %d\n"</span>, <span class="tk-nu">2</span> * (w + h));
    <span class="tk-lb">printf</span>(<span class="tk-st">"area = %d\n"</span>, w * h);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> w, h;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"width height: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; w &gt;&gt; h;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"perimeter = "</span> &lt;&lt; <span class="tk-nu">2</span> * (w + h) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"area = "</span> &lt;&lt; w * h &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">width height: <span class="run-in">6 4</span>
perimeter = 20
area = 24</pre></div></div></details>
    <p class="task"><span class="task-no">練習 3-2</span>商店打九折。輸入購買數量和單價（整數），印出原價，以及折扣後的金額（總寬 8 格、小數 1 位）。折扣率用常數定義。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch3-ans-price"><div class="code-head"><span class="code-title">練習 3-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#define DISCOUNT 0.9        // 打九折</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> count, price;
    <span class="tk-lb">printf</span>(<span class="tk-st">"count price: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d %d"</span>, &amp;count, &amp;price);
    <span class="tk-kw">double</span> pay = count * price * DISCOUNT;
    <span class="tk-lb">printf</span>(<span class="tk-st">"original = %d\n"</span>, count * price);
    <span class="tk-lb">printf</span>(<span class="tk-st">"pay = %8.1f\n"</span>, pay);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;
<span class="tk-pp">#define DISCOUNT 0.9        // 打九折</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> count, price;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"count price: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; count &gt;&gt; price;
    <span class="tk-kw">double</span> pay = count * price * DISCOUNT;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"original = "</span> &lt;&lt; count * price &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>) &lt;&lt; <span class="tk-st">"pay = "</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">8</span>) &lt;&lt; pay &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">count price: <span class="run-in">3 45</span>
original = 135
pay =    121.5</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch3-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q3-badswap"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">5</span>, b = <span class="tk-nu">9</span>;
    a = b;
    b = a;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, a, b);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">5</span>, b = <span class="tk-nu">9</span>;
    a = b;
    b = a;
    <span class="tk-lb">cout</span> &lt;&lt; a &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 指定的順序</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>9 5</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>9 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>5 5</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>5 9</span></button>
      </div>
      <div class="fb"><code>a = b</code> 之後 a 變 9，原本的 5 已經不見了；<code>b = a</code> 再把 9 存進 b。這就是交換一定要用第三個變數的原因。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q3-assign"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">10</span>;
    x = x * <span class="tk-nu">2</span>;
    x = x - <span class="tk-nu">3</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, x);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">10</span>;
    x = x * <span class="tk-nu">2</span>;
    x = x - <span class="tk-nu">3</span>;
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · 指定運算</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>20</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>17</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>-3</span></button>
      </div>
      <div class="fb">一句一句做：10 × 2 = 20 存回 x，再 20 − 3 = 17 存回 x。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 03 · 命名規則</div>
      <p>哪一個是<b>合法</b>的變數名稱？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>2nd_place</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>my-score</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>_count2</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>float</span></button>
      </div>
      <div class="fb">底線開頭可以、中間有數字也可以。A 數字開頭、B 有減號、D 是保留字，都不行。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 04 · 常數</div>
      <p>下列哪一個 #define 的寫法正確？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>#define PI = 3.14;</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>#define PI 3.14;</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>#define PI 3.14</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>define PI 3.14</span></button>
      </div>
      <div class="fb">#define 是「文字替換」，不加等號也不加分號。B 的分號會被一起換進程式裡，常常造成奇怪的錯誤。</div>
    </div><!--/quiz-->
    <div class="quiz only-c">
      <div class="quiz-kicker">CHECK 05 · 輸入</div>
      <p>要讀入一個 double 變數 x，scanf 該怎麼寫？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>scanf("%d", &amp;x);</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>scanf("%lf", x);</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>scanf("%lf", &amp;x);</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>scanf("%f", &amp;x);</span></button>
      </div>
      <div class="fb">double 用 %lf，而且一定要有 &amp;。D 的 %f 是給 float 用的，讀進 double 會得到錯誤的值。</div>
    </div><!--/quiz-->
    <div class="quiz only-cpp">
      <div class="quiz-kicker">CHECK 05 · 輸入</div>
      <p>下列哪一行可以正確讀入兩個整數 a 和 b？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>cin &lt;&lt; a &lt;&lt; b;</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>cin &gt;&gt; a, b;</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>cout &gt;&gt; a &gt;&gt; b;</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">D</span><span>cin &gt;&gt; a &gt;&gt; b;</span></button>
      </div>
      <div class="fb">cin 搭配 &gt;&gt;，每個變數前都要一個 &gt;&gt;。B 的逗號會讓 b 沒被讀到。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch3">我讀完本章了</button><a href="game.html#ch3" target="_blank" rel="noopener">到遊戲練習第 3 章</a><a href="#ch4" data-go="ch4">下一章：資料型態</a></div>
  </div>
</section>
`.trim());
