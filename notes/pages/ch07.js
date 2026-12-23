window.registerStudyPage(String.raw`
<section class="page" id="ch7">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 07 · 陣列及指標</div>
    <h2 class="pt">07 · 陣列及指標</h2>
    <p class="lead">要存 40 位同學的成績，不可能宣告 40 個變數。陣列讓你一次要一整排格子；指標則是記住「格子在哪裡」。這兩個概念在 C 裡關係非常密切。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch7-1" data-toc="7-1 陣列"><span class="sec-no">7-1</span>陣列</h3>
    <p>陣列是<b>同一種型別、連續排在一起</b>的一排格子，用一個名字加上<b>索引</b>（第幾格）來存取。</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">DECLARE</span><code>int a[5];</code></div><div class="concept-desc"><p>要 5 個 int 的格子。大小必須是常數，宣告之後不能改。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">INDEX</span><code>a[0]</code>～<code>a[4]</code></div><div class="concept-desc"><p>索引<b>從 0 開始</b>，最後一格是「大小 − 1」。這是新手最常錯的地方。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">LOOP</span><code>for (i = 0; i &lt; n; i++)</code></div><div class="concept-desc"><p>陣列幾乎都配 for 迴圈使用，條件寫 <code>i &lt; n</code>，不是 <code>i &lt;= n</code>。</p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch7-decl"><div class="code-head"><span class="code-title">宣告陣列、用索引存取</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">10</span>, <span class="tk-nu">20</span>, <span class="tk-nu">30</span>, <span class="tk-nu">40</span>, <span class="tk-nu">50</span>};   <span class="tk-cm">// 5 個 int 排在一起</span>
    <span class="tk-kw">int</span> n = <span class="tk-kw">sizeof</span>(a) / <span class="tk-kw">sizeof</span>(a[<span class="tk-nu">0</span>]);  <span class="tk-cm">// 全部 bytes ÷ 一格 bytes = 格數</span>

    <span class="tk-lb">printf</span>(<span class="tk-st">"a[0] = %d\n"</span>, a[<span class="tk-nu">0</span>]);       <span class="tk-cm">// 第一格的索引是 0</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a[4] = %d\n"</span>, a[<span class="tk-nu">4</span>]);       <span class="tk-cm">// 最後一格是 n - 1</span>
    a[<span class="tk-nu">2</span>] = <span class="tk-nu">99</span>;                         <span class="tk-cm">// 和一般變數一樣可以改</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"n = %d\n"</span>, n);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, a[i]);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">10</span>, <span class="tk-nu">20</span>, <span class="tk-nu">30</span>, <span class="tk-nu">40</span>, <span class="tk-nu">50</span>};   <span class="tk-cm">// 5 個 int 排在一起</span>
    <span class="tk-kw">int</span> n = <span class="tk-kw">sizeof</span>(a) / <span class="tk-kw">sizeof</span>(a[<span class="tk-nu">0</span>]);  <span class="tk-cm">// 全部 bytes ÷ 一格 bytes = 格數</span>

    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a[0] = "</span> &lt;&lt; a[<span class="tk-nu">0</span>] &lt;&lt; <span class="tk-lb">endl</span>; <span class="tk-cm">// 第一格的索引是 0</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a[4] = "</span> &lt;&lt; a[<span class="tk-nu">4</span>] &lt;&lt; <span class="tk-lb">endl</span>; <span class="tk-cm">// 最後一格是 n - 1</span>
    a[<span class="tk-nu">2</span>] = <span class="tk-nu">99</span>;                         <span class="tk-cm">// 和一般變數一樣可以改</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"n = "</span> &lt;&lt; n &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; a[i] &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">a[0] = 10
a[4] = 50
n = 5
10 20 99 40 50 </pre></div></div>
    <h4>初始化</h4>
    <div class="code-wrap" data-ex="ch7-init"><div class="code-head"><span class="code-title">初始化的幾種寫法</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>};        <span class="tk-cm">// 沒給的格子自動補 0</span>
    <span class="tk-kw">int</span> b[<span class="tk-nu">5</span>] = {<span class="tk-nu">0</span>};           <span class="tk-cm">// 全部歸零的常用寫法</span>
    <span class="tk-kw">int</span> c[] = {<span class="tk-nu">7</span>, <span class="tk-nu">8</span>, <span class="tk-nu">9</span>};      <span class="tk-cm">// 不寫大小，編譯器自己數：3 格</span>
    <span class="tk-kw">int</span> i;

    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, a[i]);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, b[i]);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"c has %d elements\n"</span>, (<span class="tk-kw">int</span>)(<span class="tk-kw">sizeof</span>(c) / <span class="tk-kw">sizeof</span>(c[<span class="tk-nu">0</span>])));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>};        <span class="tk-cm">// 沒給的格子自動補 0</span>
    <span class="tk-kw">int</span> b[<span class="tk-nu">5</span>] = {<span class="tk-nu">0</span>};           <span class="tk-cm">// 全部歸零的常用寫法</span>
    <span class="tk-kw">int</span> c[] = {<span class="tk-nu">7</span>, <span class="tk-nu">8</span>, <span class="tk-nu">9</span>};      <span class="tk-cm">// 不寫大小，編譯器自己數：3 格</span>
    <span class="tk-kw">int</span> i;

    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) <span class="tk-lb">cout</span> &lt;&lt; a[i] &lt;&lt; <span class="tk-st">" "</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) <span class="tk-lb">cout</span> &lt;&lt; b[i] &lt;&lt; <span class="tk-st">" "</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"c has "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(c) / <span class="tk-kw">sizeof</span>(c[<span class="tk-nu">0</span>]) &lt;&lt; <span class="tk-st">" elements"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1 2 0 0 0 
0 0 0 0 0 
c has 3 elements</pre></div></div>
    <div class="note"><span class="note-lab">沒初始化的陣列</span><p>只寫 <code>int a[5];</code> 而沒給值，裡面是<b>不確定的值</b>（之前留在記憶體的東西），不一定是 0。要歸零就寫 <code>int a[5] = {0};</code>。</p></div>
    <h4>用迴圈輸入資料</h4>
    <div class="code-wrap" data-ex="ch7-scores"><div class="code-head"><span class="code-title">用迴圈輸入、加總</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#define N 5</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score[N], sum = <span class="tk-nu">0</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"Enter %d scores: "</span>, N);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; N; i++) {
        <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;score[i]);       <span class="tk-cm">// 每一格都要加 &amp;</span>
        sum += score[i];
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"sum = %d, average = %.1f\n"</span>, sum, (<span class="tk-kw">double</span>)sum / N);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;
<span class="tk-kw">const</span> <span class="tk-kw">int</span> N = <span class="tk-nu">5</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score[N], sum = <span class="tk-nu">0</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Enter "</span> &lt;&lt; N &lt;&lt; <span class="tk-st">" scores: "</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; N; i++) {
        <span class="tk-lb">cin</span> &gt;&gt; score[i];
        sum += score[i];
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"sum = "</span> &lt;&lt; sum &lt;&lt; <span class="tk-st">", average = "</span> &lt;&lt; (<span class="tk-kw">double</span>)sum / N &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">Enter 5 scores: <span class="run-in">80 72 95 60 88</span>
sum = 395, average = 79.0</pre></div></div>
    <p class="only-c">注意 <code>scanf("%d", &amp;score[i])</code>：每一格是一個 int 變數，和以前一樣要加 <code>&amp;</code>。</p>
    <h4>越界：最危險的錯誤</h4>
    <div class="code-wrap" data-ex="ch7-oob"><div class="code-head"><span class="code-title">越界：編譯器不會擋你</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">3</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>, <span class="tk-nu">3</span>};
    <span class="tk-kw">int</span> i;
    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt;= <span class="tk-nu">3</span>; i++) {     <span class="tk-cm">// 錯：i = 3 時已經超出 a[0]～a[2]</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, a[i]);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">3</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>, <span class="tk-nu">3</span>};
    <span class="tk-kw">int</span> i;
    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt;= <span class="tk-nu">3</span>; i++) {     <span class="tk-cm">// 錯：i = 3 時已經超出 a[0]～a[2]</span>
        <span class="tk-lb">cout</span> &lt;&lt; a[i] &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行結果</div><p class="run-note">印出 1、2、3 之後，第 4 個數字是記憶體裡剛好在那裡的東西，每台電腦、每次執行都可能不一樣，甚至讓程式當掉。</p></div></div>
    <p>C 和 C++ <b>不會檢查</b>你的索引有沒有超出範圍，編譯能過、執行也可能「看起來正常」，所以特別難抓。看到迴圈條件寫 <code>&lt;=</code> 時要多看一眼。</p>
    <h4>二維陣列</h4>
    <p><code>int s[3][4]</code> 是 3 列、每列 4 格，像一張表格。<code>s[r][c]</code> 是第 r 列第 c 行，兩個索引都從 0 開始。走訪時用兩層迴圈。</p>
    <div class="code-wrap" data-ex="ch7-2d"><div class="code-head"><span class="code-title">二維陣列：3 位同學 × 4 科</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s[<span class="tk-nu">3</span>][<span class="tk-nu">4</span>] = {
        {<span class="tk-nu">80</span>, <span class="tk-nu">75</span>, <span class="tk-nu">90</span>, <span class="tk-nu">66</span>},      <span class="tk-cm">// 第 0 列：第 1 位同學</span>
        {<span class="tk-nu">92</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>, <span class="tk-nu">95</span>},
        {<span class="tk-nu">60</span>, <span class="tk-nu">71</span>, <span class="tk-nu">58</span>, <span class="tk-nu">83</span>}
    };
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> r = <span class="tk-nu">0</span>; r &lt; <span class="tk-nu">3</span>; r++) {          <span class="tk-cm">// 外圈：哪一列</span>
        <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> c = <span class="tk-nu">0</span>; c &lt; <span class="tk-nu">4</span>; c++) {      <span class="tk-cm">// 內圈：哪一行</span>
            <span class="tk-lb">printf</span>(<span class="tk-st">"%4d"</span>, s[r][c]);
            sum += s[r][c];
        }
        <span class="tk-lb">printf</span>(<span class="tk-st">"  | total %d\n"</span>, sum);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s[<span class="tk-nu">3</span>][<span class="tk-nu">4</span>] = {
        {<span class="tk-nu">80</span>, <span class="tk-nu">75</span>, <span class="tk-nu">90</span>, <span class="tk-nu">66</span>},      <span class="tk-cm">// 第 0 列：第 1 位同學</span>
        {<span class="tk-nu">92</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>, <span class="tk-nu">95</span>},
        {<span class="tk-nu">60</span>, <span class="tk-nu">71</span>, <span class="tk-nu">58</span>, <span class="tk-nu">83</span>}
    };
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> r = <span class="tk-nu">0</span>; r &lt; <span class="tk-nu">3</span>; r++) {          <span class="tk-cm">// 外圈：哪一列</span>
        <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> c = <span class="tk-nu">0</span>; c &lt; <span class="tk-nu">4</span>; c++) {      <span class="tk-cm">// 內圈：哪一行</span>
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">4</span>) &lt;&lt; s[r][c];
            sum += s[r][c];
        }
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"  | total "</span> &lt;&lt; sum &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">  80  75  90  66  | total 311
  92  88  79  95  | total 354
  60  71  58  83  | total 272</pre></div></div>
    <h4>字元陣列與字串</h4>
    <p>C 沒有專門的字串型別，字串就是<b>字元陣列，最後多一格 <code>'\0'</code></b>（數值 0 的字元）表示結束。所以 <code>"Hello"</code> 占 6 格。</p>
    <div class="code-wrap" data-ex="ch7-str"><div class="code-head"><span class="code-title">字串：結尾藏著 '\0'</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[] = <span class="tk-st">"Hello"</span>;              <span class="tk-cm">// 其實存了 H e l l o \0 共 6 格</span>
    <span class="tk-kw">int</span> len = <span class="tk-nu">0</span>;

    <span class="tk-kw">while</span> (s[len] != <span class="tk-st">'\0'</span>) {         <span class="tk-cm">// 一直數到結束符號</span>
        len++;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s\n"</span>, s);
    <span class="tk-lb">printf</span>(<span class="tk-st">"size = %d, length = %d\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(s), len);
    s[<span class="tk-nu">0</span>] = <span class="tk-st">'J'</span>;                      <span class="tk-cm">// 字元陣列可以逐格修改</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s\n"</span>, s);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[] = <span class="tk-st">"Hello"</span>;              <span class="tk-cm">// C 風格字串，C++ 一樣能用</span>
    <span class="tk-lb">string</span> t = <span class="tk-st">"Hello"</span>;              <span class="tk-cm">// C++ 的 string 型別，長度自己管</span>
    <span class="tk-kw">int</span> len = <span class="tk-nu">0</span>;

    <span class="tk-kw">while</span> (s[len] != <span class="tk-st">'\0'</span>) {         <span class="tk-cm">// 一直數到結束符號</span>
        len++;
    }
    <span class="tk-lb">cout</span> &lt;&lt; s &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"size = "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(s) &lt;&lt; <span class="tk-st">", length = "</span> &lt;&lt; t.length() &lt;&lt; <span class="tk-lb">endl</span>;
    t[<span class="tk-nu">0</span>] = <span class="tk-st">'J'</span>;                      <span class="tk-cm">// string 也能逐格修改</span>
    <span class="tk-lb">cout</span> &lt;&lt; t &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Hello
size = 6, length = 5
Jello</pre></div></div>
    <p class="only-cpp">C++ 兩種都能用：C 風格的 <code>char s[]</code>，以及 <code>&lt;string&gt;</code> 裡的 <code>string</code> 型別。<code>string</code> 不用擔心大小和 <code>'\0'</code>，用 <code>.length()</code> 取長度，平常寫 C++ 建議用它。</p>
    <div class="code-wrap" data-ex="ch7-strin"><div class="code-head"><span class="code-title">讀入一個英文名字</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;string.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> name[<span class="tk-nu">20</span>];                   <span class="tk-cm">// 最多 19 個字元 + '\0'</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"Your name: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%19s"</span>, name);             <span class="tk-cm">// 陣列名字本身就是位址，不用加 &amp;</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"Hi, %s (%d letters)\n"</span>, name, (<span class="tk-kw">int</span>)<span class="tk-lb">strlen</span>(name));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">string</span> name;                     <span class="tk-cm">// 不用先決定大小</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Your name: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; name;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Hi, "</span> &lt;&lt; name &lt;&lt; <span class="tk-st">" ("</span> &lt;&lt; name.length() &lt;&lt; <span class="tk-st">" letters)"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">Your name: <span class="run-in">Amy</span>
Hi, Amy (3 letters)</pre></div></div>
    <p class="only-c">陣列的名字本身就代表第 0 格的位址，所以 <code>scanf("%s", name)</code> <b>不加 &amp;</b>。<code>%19s</code> 限制最多讀 19 個字元，留一格給 <code>'\0'</code>，避免越界。<code>%s</code> 遇到空白就停，所以只能讀一個單字。</p>
    <p class="only-cpp"><code>cin &gt;&gt; name</code> 遇到空白就停，只讀一個單字。要讀整行（含空白）用 <code>getline(cin, name);</code>。</p>

    <h3 id="ch7-2" data-toc="7-2 指標"><span class="sec-no">7-2</span>指標</h3>
    <p>每個變數都放在記憶體的某個位置，這個位置的編號叫<b>位址</b>。<b>指標</b>就是專門用來存位址的變數。</p>
    <div class="tw"><table>
      <thead><tr><th>寫法</th><th>意思</th><th>讀法</th></tr></thead>
      <tbody>
        <tr><td><code>int *p;</code></td><td>宣告 p 是「指向 int 的指標」</td><td>p 是 int 指標</td></tr>
        <tr><td><code>&amp;x</code></td><td>取出 x 的位址</td><td>x 的位址</td></tr>
        <tr><td><code>p = &amp;x;</code></td><td>讓 p 存 x 的位址</td><td>p 指向 x</td></tr>
        <tr><td><code>*p</code></td><td>到 p 存的位址去拿（或改）值</td><td>p 指到的值</td></tr>
      </tbody>
    </table></div>
    <div class="code-wrap" data-ex="ch7-ptr"><div class="code-head"><span class="code-title">指標：存「位址」的變數</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">5</span>;
    <span class="tk-kw">int</span> *p = &amp;x;                 <span class="tk-cm">// p 存的是 x 的位址；讀作「p 指向 x」</span>

    <span class="tk-lb">printf</span>(<span class="tk-st">"x = %d, *p = %d\n"</span>, x, *p);   <span class="tk-cm">// *p：到 p 指的地方拿值</span>
    *p = <span class="tk-nu">8</span>;                               <span class="tk-cm">// 透過 p 改 x</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x = %d\n"</span>, x);
    <span class="tk-lb">printf</span>(<span class="tk-st">"p == &amp;x ? %d\n"</span>, p == &amp;x);    <span class="tk-cm">// 1 代表成立</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">5</span>;
    <span class="tk-kw">int</span> *p = &amp;x;                 <span class="tk-cm">// p 存的是 x 的位址；讀作「p 指向 x」</span>

    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x = "</span> &lt;&lt; x &lt;&lt; <span class="tk-st">", *p = "</span> &lt;&lt; *p &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// *p：到 p 指的地方拿值</span>
    *p = <span class="tk-nu">8</span>;                                           <span class="tk-cm">// 透過 p 改 x</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x = "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"p == &amp;x ? "</span> &lt;&lt; (p == &amp;x) &lt;&lt; <span class="tk-lb">endl</span>;        <span class="tk-cm">// 1 代表成立</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">x = 5, *p = 5
x = 8
p == &amp;x ? 1</pre></div></div>
    <div class="note warn"><span class="note-lab">兩個 * 不一樣</span><p>宣告時的 <code>int *p</code> 只是說「p 是指標」；用的時候的 <code>*p</code> 才是「拿 p 指到的值」。至於 <code>a * b</code> 是乘法，三者看前後文分辨。</p></div>
    <p>位址實際長什麼樣子？可以印出來看，但每次執行都可能不同：</p>
    <div class="code-wrap" data-ex="ch7-addr"><div class="code-head"><span class="code-title">印出位址看看</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">3</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>, <span class="tk-nu">3</span>};
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">3</span>; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"&amp;a[%d] = %p\n"</span>, i, (<span class="tk-kw">void</span> *)&amp;a[i]);   <span class="tk-cm">// %p 印位址</span>
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">3</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>, <span class="tk-nu">3</span>};
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">3</span>; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"&amp;a["</span> &lt;&lt; i &lt;&lt; <span class="tk-st">"] = "</span> &lt;&lt; &amp;a[i] &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行結果</div><p class="run-note">會印出三個像 0x7ffd2a3c 這樣的十六進位位址，每個相差 4（一個 int 是 4 bytes），實際數字每次執行都不一樣。</p></div></div>
    <h4>指標與陣列</h4>
    <p>陣列名字 <code>a</code> 就是 <code>&amp;a[0]</code>。指標加 1 會跳到<b>下一格</b>（位址加上一格的大小），所以 <code>*(p + i)</code>、<code>p[i]</code>、<code>a[i]</code> 都是同一個東西。</p>
    <div class="code-wrap" data-ex="ch7-ptrarr"><div class="code-head"><span class="code-title">指標與陣列：同一件事三種寫法</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">4</span>] = {<span class="tk-nu">3</span>, <span class="tk-nu">6</span>, <span class="tk-nu">9</span>, <span class="tk-nu">12</span>};
    <span class="tk-kw">int</span> *p = a;                  <span class="tk-cm">// 陣列名字 = 第 0 格的位址，等於 &amp;a[0]</span>

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">4</span>; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d %d\n"</span>, a[i], *(p + i), p[i]);
    }
    p = p + <span class="tk-nu">2</span>;                   <span class="tk-cm">// 往後移 2 格（不是 2 bytes）</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"*p = %d\n"</span>, *p);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">4</span>] = {<span class="tk-nu">3</span>, <span class="tk-nu">6</span>, <span class="tk-nu">9</span>, <span class="tk-nu">12</span>};
    <span class="tk-kw">int</span> *p = a;                  <span class="tk-cm">// 陣列名字 = 第 0 格的位址，等於 &amp;a[0]</span>

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">4</span>; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; a[i] &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; *(p + i) &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; p[i] &lt;&lt; <span class="tk-lb">endl</span>;
    }
    p = p + <span class="tk-nu">2</span>;                   <span class="tk-cm">// 往後移 2 格（不是 2 bytes）</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*p = "</span> &lt;&lt; *p &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">3 3 3
6 6 6
9 9 9
12 12 12
*p = 9</pre></div></div>
    <div class="lab" id="lab-mem">
      <div class="lab-top">
        <h4>實驗室 · 指標在陣列裡移動</h4>
      </div>
      <p class="lab-caption">上面是 <code>int a[5]</code> 在記憶體裡的樣子（位址是示意，起點設成 0x1000）。按按鈕移動 p 或透過 p 改值。</p>
      <div class="mem"></div>
      <div class="ctl">
        <button type="button" class="btn" data-act="dec">p--</button>
        <button type="button" class="btn" data-act="inc">p++</button>
        <button type="button" class="btn pri" data-act="add">*p = *p + 1</button>
        <button type="button" class="btn" data-act="dbl">*p = *p * 2</button>
        <button type="button" class="btn" data-act="reset">重來</button>
      </div>
      <div class="kpi-grid"></div>
      <div class="spec-line"></div>
    </div>
    <div class="code-wrap" data-ex="ch7-ptrwalk"><div class="code-head"><span class="code-title">移動指標走訪陣列</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">4</span>, <span class="tk-nu">8</span>, <span class="tk-nu">15</span>, <span class="tk-nu">16</span>, <span class="tk-nu">23</span>};
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
    <span class="tk-kw">int</span> *p;

    <span class="tk-kw">for</span> (p = a; p &lt; a + <span class="tk-nu">5</span>; p++) {     <span class="tk-cm">// a + 5 是「最後一格的下一格」</span>
        sum += *p;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"sum = %d\n"</span>, sum);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">4</span>, <span class="tk-nu">8</span>, <span class="tk-nu">15</span>, <span class="tk-nu">16</span>, <span class="tk-nu">23</span>};
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
    <span class="tk-kw">int</span> *p;

    <span class="tk-kw">for</span> (p = a; p &lt; a + <span class="tk-nu">5</span>; p++) {     <span class="tk-cm">// a + 5 是「最後一格的下一格」</span>
        sum += *p;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"sum = "</span> &lt;&lt; sum &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">sum = 66</pre></div></div>
    <h4>空指標</h4>
    <p>還沒有東西可指的時候，讓指標等於 <span class="only-c"><code>NULL</code></span><span class="only-cpp"><code>nullptr</code>（舊寫法 <code>NULL</code> 也能用）</span>。用 <code>*p</code> 之前先檢查，可以避免程式當掉。</p>
    <div class="code-wrap" data-ex="ch7-null"><div class="code-head"><span class="code-title">空指標：先檢查再用</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> *p = <span class="tk-lb">NULL</span>;               <span class="tk-cm">// 還沒指向任何東西</span>
    <span class="tk-kw">int</span> x = <span class="tk-nu">42</span>;

    <span class="tk-kw">if</span> (p == <span class="tk-lb">NULL</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"p points to nothing\n"</span>);
    }
    p = &amp;x;
    <span class="tk-kw">if</span> (p != <span class="tk-lb">NULL</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"*p = %d\n"</span>, *p);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> *p = <span class="tk-kw">nullptr</span>;            <span class="tk-cm">// C++11 起建議用 nullptr</span>
    <span class="tk-kw">int</span> x = <span class="tk-nu">42</span>;

    <span class="tk-kw">if</span> (p == <span class="tk-kw">nullptr</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"p points to nothing"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    p = &amp;x;
    <span class="tk-kw">if</span> (p != <span class="tk-kw">nullptr</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*p = "</span> &lt;&lt; *p &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">p points to nothing
*p = 42</pre></div></div>
    <div class="only-cpp">
      <h4>C++ 的參考</h4>
      <p>C++ 多了<b>參考</b>（reference）：<code>int &amp;r = x;</code> 讓 r 變成 x 的另一個名字。它比指標好用：不用寫 <code>*</code>、不會是空的、宣告時就要綁定，之後不能改綁別人。第 8 章寫函式時會大量用到。</p>
    </div>
    <div class="only-c">
      <h4>C 只有指標</h4>
      <p>C 要「透過另一個名字改變數」只能用指標。切換到 C++ 版本可以看到 C++ 多出來的「參考」寫法，第 8 章函式會再對照一次。</p>
    </div>
    <div class="code-wrap" data-ex="ch7-ref"><div class="code-head"><span class="code-title">另一個名字：C 用指標，C++ 還能用參考</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score = <span class="tk-nu">70</span>;
    <span class="tk-kw">int</span> *p = &amp;score;     <span class="tk-cm">// C 只有指標：要用 *p 才能碰到 score</span>

    *p += <span class="tk-nu">10</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"score = %d\n"</span>, score);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score = <span class="tk-nu">70</span>;
    <span class="tk-kw">int</span> &amp;r = score;      <span class="tk-cm">// r 是 score 的「別名」，宣告時就要綁定</span>

    r += <span class="tk-nu">10</span>;             <span class="tk-cm">// 不用寫 *，直接當成 score 用</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score = "</span> &lt;&lt; score &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">score = 80</pre></div></div>

    <h3 id="ch7-3" data-toc="7-3 陣列與指標應用實例"><span class="sec-no">7-3</span>陣列與指標應用實例</h3>
    <p>這幾題是陣列最常考的基本功，完整拆解在「② 例題與實作」：</p>
    <ul>
      <li><a href="#ex7-1" data-jump="ex7-1">例 7-1 最大、最小、平均</a></li>
      <li><a href="#ex7-2" data-jump="ex7-2">例 7-2 循序搜尋</a></li>
      <li><a href="#ex7-3" data-jump="ex7-3">例 7-3 氣泡排序</a></li>
      <li><a href="#ex7-4" data-jump="ex7-4">例 7-4 用兩個指標反轉陣列</a></li>
      <li><a href="#ex7-5" data-jump="ex7-5">例 7-5 數出字串裡的母音和空白</a></li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch7-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex7-1">
      <div class="hd"><span>例 7-1 · 最大、最小、平均</span><span class="ex-meta">走訪</span></div>
      <div class="bd">
        <div class="prob">8 個成績，找出最高分、最低分和平均。</div>
        <div class="step"><span class="step-no">STEP 1</span>max 和 min 的起始值設成<b>第一個元素</b> <code>a[0]</code>，不要設 0。如果成績都是負數（例如溫度），設 0 會找錯。</div>
        <div class="step"><span class="step-no">STEP 2</span>一趟走完，順便比大小和加總。平均要轉成 double 再除。
          <div class="code-wrap" data-ex="ch7-maxmin"><div class="code-head"><span class="code-title">例 7-1 最大、最小、平均</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">8</span>] = {<span class="tk-nu">67</span>, <span class="tk-nu">82</span>, <span class="tk-nu">45</span>, <span class="tk-nu">91</span>, <span class="tk-nu">73</span>, <span class="tk-nu">58</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>};
    <span class="tk-kw">int</span> n = <span class="tk-nu">8</span>, max = a[<span class="tk-nu">0</span>], min = a[<span class="tk-nu">0</span>], sum = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-kw">if</span> (a[i] &gt; max) max = a[i];
        <span class="tk-kw">if</span> (a[i] &lt; min) min = a[i];
        sum += a[i];
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"max = %d, min = %d, average = %.2f\n"</span>, max, min, (<span class="tk-kw">double</span>)sum / n);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">8</span>] = {<span class="tk-nu">67</span>, <span class="tk-nu">82</span>, <span class="tk-nu">45</span>, <span class="tk-nu">91</span>, <span class="tk-nu">73</span>, <span class="tk-nu">58</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>};
    <span class="tk-kw">int</span> n = <span class="tk-nu">8</span>, max = a[<span class="tk-nu">0</span>], min = a[<span class="tk-nu">0</span>], sum = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-kw">if</span> (a[i] &gt; max) max = a[i];
        <span class="tk-kw">if</span> (a[i] &lt; min) min = a[i];
        sum += a[i];
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"max = "</span> &lt;&lt; max &lt;&lt; <span class="tk-st">", min = "</span> &lt;&lt; min
         &lt;&lt; <span class="tk-st">", average = "</span> &lt;&lt; (<span class="tk-kw">double</span>)sum / n &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">max = 91, min = 45, average = 72.88</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex7-2">
      <div class="hd"><span>例 7-2 · 循序搜尋</span><span class="ex-meta">break</span></div>
      <div class="bd">
        <div class="prob">輸入一個數，從頭找到尾，回報在第幾格；找不到就說 not found。</div>
        <div class="step"><span class="step-no">STEP 1</span>先把 pos 設成 −1，代表「還沒找到」，因為合法的索引不會是負的。</div>
        <div class="step"><span class="step-no">STEP 2</span>找到就記下位置並 break；迴圈結束後看 pos 判斷有沒有找到。
          <div class="code-wrap" data-ex="ch7-search"><div class="code-head"><span class="code-title">例 7-2 循序搜尋</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">8</span>] = {<span class="tk-nu">67</span>, <span class="tk-nu">82</span>, <span class="tk-nu">45</span>, <span class="tk-nu">91</span>, <span class="tk-nu">73</span>, <span class="tk-nu">58</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>};
    <span class="tk-kw">int</span> target, pos = -<span class="tk-nu">1</span>;                <span class="tk-cm">// -1 代表「還沒找到」</span>

    <span class="tk-lb">printf</span>(<span class="tk-st">"find: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;target);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">8</span>; i++) {
        <span class="tk-kw">if</span> (a[i] == target) {
            pos = i;
            <span class="tk-kw">break</span>;
        }
    }
    <span class="tk-kw">if</span> (pos &gt;= <span class="tk-nu">0</span>) <span class="tk-lb">printf</span>(<span class="tk-st">"found at a[%d]\n"</span>, pos);
    <span class="tk-kw">else</span>          <span class="tk-lb">printf</span>(<span class="tk-st">"not found\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">8</span>] = {<span class="tk-nu">67</span>, <span class="tk-nu">82</span>, <span class="tk-nu">45</span>, <span class="tk-nu">91</span>, <span class="tk-nu">73</span>, <span class="tk-nu">58</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>};
    <span class="tk-kw">int</span> target, pos = -<span class="tk-nu">1</span>;                <span class="tk-cm">// -1 代表「還沒找到」</span>

    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"find: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; target;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">8</span>; i++) {
        <span class="tk-kw">if</span> (a[i] == target) {
            pos = i;
            <span class="tk-kw">break</span>;
        }
    }
    <span class="tk-kw">if</span> (pos &gt;= <span class="tk-nu">0</span>) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"found at a["</span> &lt;&lt; pos &lt;&lt; <span class="tk-st">"]"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">else</span>          <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"not found"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">find: <span class="run-in">73</span>
found at a[4]</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex7-3">
      <div class="hd"><span>例 7-3 · 氣泡排序</span><span class="ex-meta">巢狀迴圈 ＋ 交換</span></div>
      <div class="bd">
        <div class="prob">把 5 1 4 2 8 由小排到大。</div>
        <div class="step"><span class="step-no">STEP 1</span>相鄰兩個比，前面比較大就交換。一輪走完，<b>最大的一定被推到最後面</b>，像氣泡浮上來。</div>
        <div class="step"><span class="step-no">STEP 2</span>n 個數最多要 n − 1 輪；第 i 輪後面已經有 i 個排好，所以內圈只要比到 <code>n - 1 - i</code>。</div>
        <div class="step"><span class="step-no">STEP 3</span>交換要用暫存變數 t（第 3 章的 swap）。看每一輪的結果：
          <div class="code-wrap" data-ex="ch7-bubble"><div class="code-head"><span class="code-title">例 7-3 氣泡排序（印出每一輪）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">5</span>, <span class="tk-nu">1</span>, <span class="tk-nu">4</span>, <span class="tk-nu">2</span>, <span class="tk-nu">8</span>};
    <span class="tk-kw">int</span> n = <span class="tk-nu">5</span>, i, j, t;

    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt; n - <span class="tk-nu">1</span>; i++) {            <span class="tk-cm">// 第 i 輪</span>
        <span class="tk-kw">for</span> (j = <span class="tk-nu">0</span>; j &lt; n - <span class="tk-nu">1</span> - i; j++) {    <span class="tk-cm">// 每輪少比一次：最大的已經沉到後面</span>
            <span class="tk-kw">if</span> (a[j] &gt; a[j + <span class="tk-nu">1</span>]) {           <span class="tk-cm">// 前面比較大就交換</span>
                t = a[j]; a[j] = a[j + <span class="tk-nu">1</span>]; a[j + <span class="tk-nu">1</span>] = t;
            }
        }
        <span class="tk-lb">printf</span>(<span class="tk-st">"pass %d:"</span>, i + <span class="tk-nu">1</span>);
        <span class="tk-kw">for</span> (j = <span class="tk-nu">0</span>; j &lt; n; j++) <span class="tk-lb">printf</span>(<span class="tk-st">" %d"</span>, a[j]);
        <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">5</span>, <span class="tk-nu">1</span>, <span class="tk-nu">4</span>, <span class="tk-nu">2</span>, <span class="tk-nu">8</span>};
    <span class="tk-kw">int</span> n = <span class="tk-nu">5</span>, i, j, t;

    <span class="tk-kw">for</span> (i = <span class="tk-nu">0</span>; i &lt; n - <span class="tk-nu">1</span>; i++) {            <span class="tk-cm">// 第 i 輪</span>
        <span class="tk-kw">for</span> (j = <span class="tk-nu">0</span>; j &lt; n - <span class="tk-nu">1</span> - i; j++) {    <span class="tk-cm">// 每輪少比一次：最大的已經沉到後面</span>
            <span class="tk-kw">if</span> (a[j] &gt; a[j + <span class="tk-nu">1</span>]) {           <span class="tk-cm">// 前面比較大就交換</span>
                t = a[j]; a[j] = a[j + <span class="tk-nu">1</span>]; a[j + <span class="tk-nu">1</span>] = t;
            }
        }
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"pass "</span> &lt;&lt; i + <span class="tk-nu">1</span> &lt;&lt; <span class="tk-st">":"</span>;
        <span class="tk-kw">for</span> (j = <span class="tk-nu">0</span>; j &lt; n; j++) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; a[j];
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">pass 1: 1 4 2 5 8
pass 2: 1 2 4 5 8
pass 3: 1 2 4 5 8
pass 4: 1 2 4 5 8</pre></div></div></div>
        <div class="step"><span class="step-no">STEP 4</span>第 2 輪之後其實已經排好了，後面兩輪是白做的。進階寫法會加一個旗標，一輪都沒交換就提早結束。</div>
      </div>
    </div>
    <div class="ex" id="ex7-4">
      <div class="hd"><span>例 7-4 · 陣列反轉</span><span class="ex-meta">指標</span></div>
      <div class="bd">
        <div class="prob">把 1 2 3 4 5 6 原地變成 6 5 4 3 2 1，不能另開陣列。</div>
        <div class="step"><span class="step-no">STEP 1</span>left 指頭、right 指尾，交換兩個指到的值，然後兩個往中間靠。</div>
        <div class="step"><span class="step-no">STEP 2</span><code>left &lt; right</code> 不成立時代表碰頭了，停止。指標可以互相比大小，比的是位址前後。
          <div class="code-wrap" data-ex="ch7-reverse"><div class="code-head"><span class="code-title">例 7-4 陣列反轉（用兩個指標）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">6</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>, <span class="tk-nu">3</span>, <span class="tk-nu">4</span>, <span class="tk-nu">5</span>, <span class="tk-nu">6</span>};
    <span class="tk-kw">int</span> *left = a, *right = a + <span class="tk-nu">5</span>;     <span class="tk-cm">// 一個從頭、一個從尾</span>
    <span class="tk-kw">int</span> t;

    <span class="tk-kw">while</span> (left &lt; right) {
        t = *left; *left = *right; *right = t;
        left++;
        right--;
    }
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">6</span>; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, a[i]);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">6</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>, <span class="tk-nu">3</span>, <span class="tk-nu">4</span>, <span class="tk-nu">5</span>, <span class="tk-nu">6</span>};
    <span class="tk-kw">int</span> *left = a, *right = a + <span class="tk-nu">5</span>;     <span class="tk-cm">// 一個從頭、一個從尾</span>
    <span class="tk-kw">int</span> t;

    <span class="tk-kw">while</span> (left &lt; right) {
        t = *left; *left = *right; *right = t;
        left++;
        right--;
    }
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">6</span>; i++) <span class="tk-lb">cout</span> &lt;&lt; a[i] &lt;&lt; <span class="tk-st">" "</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">6 5 4 3 2 1 </pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex7-5">
      <div class="hd"><span>例 7-5 · 數出字串裡的母音和空白</span><span class="ex-meta">字串走訪</span></div>
      <div class="bd">
        <div class="prob">計算 "programming is fun" 有幾個母音（a e i o u）、幾個空白。</div>
        <div class="step"><span class="step-no">STEP 1</span><span class="only-c">C 字串不知道自己多長，就一路走到 <code>'\0'</code> 為止：條件寫 <code>s[i] != '\0'</code>。</span><span class="only-cpp">string 用 <code>s.length()</code> 取得長度；它的型別是無號整數，和 int 比較前轉成 int 可以避免警告。</span></div>
        <div class="step"><span class="step-no">STEP 2</span>字元比較用單引號：<code>ch == 'a'</code>。
          <div class="code-wrap" data-ex="ch7-vowel"><div class="code-head"><span class="code-title">例 7-5 數出字串裡的母音和空白</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[] = <span class="tk-st">"programming is fun"</span>;
    <span class="tk-kw">int</span> vowels = <span class="tk-nu">0</span>, spaces = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; s[i] != <span class="tk-st">'\0'</span>; i++) {
        <span class="tk-kw">char</span> ch = s[i];
        <span class="tk-kw">if</span> (ch == <span class="tk-st">'a'</span> || ch == <span class="tk-st">'e'</span> || ch == <span class="tk-st">'i'</span> || ch == <span class="tk-st">'o'</span> || ch == <span class="tk-st">'u'</span>) vowels++;
        <span class="tk-kw">else</span> <span class="tk-kw">if</span> (ch == <span class="tk-st">' '</span>) spaces++;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"vowels = %d, spaces = %d\n"</span>, vowels, spaces);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">string</span> s = <span class="tk-st">"programming is fun"</span>;
    <span class="tk-kw">int</span> vowels = <span class="tk-nu">0</span>, spaces = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; (<span class="tk-kw">int</span>)s.length(); i++) {
        <span class="tk-kw">char</span> ch = s[i];
        <span class="tk-kw">if</span> (ch == <span class="tk-st">'a'</span> || ch == <span class="tk-st">'e'</span> || ch == <span class="tk-st">'i'</span> || ch == <span class="tk-st">'o'</span> || ch == <span class="tk-st">'u'</span>) vowels++;
        <span class="tk-kw">else</span> <span class="tk-kw">if</span> (ch == <span class="tk-st">' '</span>) spaces++;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"vowels = "</span> &lt;&lt; vowels &lt;&lt; <span class="tk-st">", spaces = "</span> &lt;&lt; spaces &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">vowels = 5, spaces = 2</pre></div></div></div>
      </div>
    </div>

    <h3 id="ch7-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 7-1</span>輸入 5 個整數，倒過來印出。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch7-ans-rev"><div class="code-head"><span class="code-title">練習 7-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>];
    <span class="tk-lb">printf</span>(<span class="tk-st">"Enter 5 numbers: "</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;a[i]);
    <span class="tk-lb">printf</span>(<span class="tk-st">"reversed:"</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">4</span>; i &gt;= <span class="tk-nu">0</span>; i--) <span class="tk-lb">printf</span>(<span class="tk-st">" %d"</span>, a[i]);   <span class="tk-cm">// 從最後一格往回</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>];
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Enter 5 numbers: "</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) <span class="tk-lb">cin</span> &gt;&gt; a[i];
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"reversed:"</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">4</span>; i &gt;= <span class="tk-nu">0</span>; i--) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; a[i];   <span class="tk-cm">// 從最後一格往回</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">Enter 5 numbers: <span class="run-in">3 9 4 7 1</span>
reversed: 1 7 4 9 3</pre></div></div></details>
    <p class="task"><span class="task-no">練習 7-2</span>用例 7-1 的 8 個成績，算出有幾個人高於平均。提示：要走兩趟。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch7-ans-above"><div class="code-head"><span class="code-title">練習 7-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">8</span>] = {<span class="tk-nu">67</span>, <span class="tk-nu">82</span>, <span class="tk-nu">45</span>, <span class="tk-nu">91</span>, <span class="tk-nu">73</span>, <span class="tk-nu">58</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>};
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>, count = <span class="tk-nu">0</span>;
    <span class="tk-kw">double</span> avg;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">8</span>; i++) sum += a[i];      <span class="tk-cm">// 第一趟：先算平均</span>
    avg = (<span class="tk-kw">double</span>)sum / <span class="tk-nu">8</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">8</span>; i++) {                 <span class="tk-cm">// 第二趟：再拿每個去比</span>
        <span class="tk-kw">if</span> (a[i] &gt; avg) count++;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"average = %.3f, above average: %d\n"</span>, avg, count);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">8</span>] = {<span class="tk-nu">67</span>, <span class="tk-nu">82</span>, <span class="tk-nu">45</span>, <span class="tk-nu">91</span>, <span class="tk-nu">73</span>, <span class="tk-nu">58</span>, <span class="tk-nu">88</span>, <span class="tk-nu">79</span>};
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>, count = <span class="tk-nu">0</span>;
    <span class="tk-kw">double</span> avg;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">8</span>; i++) sum += a[i];      <span class="tk-cm">// 第一趟：先算平均</span>
    avg = (<span class="tk-kw">double</span>)sum / <span class="tk-nu">8</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">8</span>; i++) {                 <span class="tk-cm">// 第二趟：再拿每個去比</span>
        <span class="tk-kw">if</span> (a[i] &gt; avg) count++;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">3</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"average = "</span> &lt;&lt; avg &lt;&lt; <span class="tk-st">", above average: "</span> &lt;&lt; count &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">average = 72.875, above average: 5</pre></div></div></details>
    <p class="task"><span class="task-no">練習 7-3</span>輸入一個英文單字，把小寫字母都改成大寫再印出（不准用現成函式，用 ASCII 的關係）。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch7-ans-upper"><div class="code-head"><span class="code-title">練習 7-3 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[<span class="tk-nu">20</span>];
    <span class="tk-lb">printf</span>(<span class="tk-st">"word: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%19s"</span>, s);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; s[i] != <span class="tk-st">'\0'</span>; i++) {
        <span class="tk-kw">if</span> (s[i] &gt;= <span class="tk-st">'a'</span> &amp;&amp; s[i] &lt;= <span class="tk-st">'z'</span>) {
            s[i] = s[i] - <span class="tk-st">'a'</span> + <span class="tk-st">'A'</span>;      <span class="tk-cm">// 小寫和大寫在 ASCII 差 32</span>
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s\n"</span>, s);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">string</span> s;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"word: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; s;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; (<span class="tk-kw">int</span>)s.length(); i++) {
        <span class="tk-kw">if</span> (s[i] &gt;= <span class="tk-st">'a'</span> &amp;&amp; s[i] &lt;= <span class="tk-st">'z'</span>) {
            s[i] = s[i] - <span class="tk-st">'a'</span> + <span class="tk-st">'A'</span>;      <span class="tk-cm">// 小寫和大寫在 ASCII 差 32</span>
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; s &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">word: <span class="run-in">hello</span>
HELLO</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch7-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q7-idx"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">2</span>, <span class="tk-nu">4</span>};
    a[<span class="tk-nu">3</span>] = a[<span class="tk-nu">1</span>] + a[<span class="tk-nu">0</span>];
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, a[<span class="tk-nu">2</span>], a[<span class="tk-nu">3</span>]);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">2</span>, <span class="tk-nu">4</span>};
    a[<span class="tk-nu">3</span>] = a[<span class="tk-nu">1</span>] + a[<span class="tk-nu">0</span>];
    <span class="tk-lb">cout</span> &lt;&lt; a[<span class="tk-nu">2</span>] &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; a[<span class="tk-nu">3</span>] &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 初始化與索引</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>0 6</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>4 6</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>0 0</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>不確定的值</span></button>
      </div>
      <div class="fb">只給兩個值，其他格自動補 0，所以 a[2] 是 0。a[1] + a[0] = 4 + 2 = 6。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q7-ptr"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">3</span>, y = <span class="tk-nu">10</span>;
    <span class="tk-kw">int</span> *p = &amp;x;
    *p = *p * <span class="tk-nu">2</span>;
    p = &amp;y;
    *p = *p + <span class="tk-nu">1</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, x, y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">3</span>, y = <span class="tk-nu">10</span>;
    <span class="tk-kw">int</span> *p = &amp;x;
    *p = *p * <span class="tk-nu">2</span>;
    p = &amp;y;
    *p = *p + <span class="tk-nu">1</span>;
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · 指標改值</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>3 10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>6 10</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>6 11</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>3 11</span></button>
      </div>
      <div class="fb">一開始 p 指向 x，把 x 改成 6；接著 p 改指向 y，把 y 改成 11。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q7-arith"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">3</span>, <span class="tk-nu">5</span>, <span class="tk-nu">7</span>, <span class="tk-nu">9</span>};
    <span class="tk-kw">int</span> *p = a + <span class="tk-nu">1</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, *(p + <span class="tk-nu">2</span>) + p[<span class="tk-nu">0</span>]);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">1</span>, <span class="tk-nu">3</span>, <span class="tk-nu">5</span>, <span class="tk-nu">7</span>, <span class="tk-nu">9</span>};
    <span class="tk-kw">int</span> *p = a + <span class="tk-nu">1</span>;
    <span class="tk-lb">cout</span> &lt;&lt; *(p + <span class="tk-nu">2</span>) + p[<span class="tk-nu">0</span>] &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 03 · 指標加法</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>6</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>8</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>12</span></button>
      </div>
      <div class="fb">p 指向 a[1]，所以 p[0] 是 3；p + 2 指向 a[3]，值是 7。3 + 7 = 10。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q7-str"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;string.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[<span class="tk-nu">10</span>] = <span class="tk-st">"abc"</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(s), (<span class="tk-kw">int</span>)<span class="tk-lb">strlen</span>(s));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;cstring&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[<span class="tk-nu">10</span>] = <span class="tk-st">"abc"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-kw">sizeof</span>(s) &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; <span class="tk-lb">strlen</span>(s) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 04 · sizeof 和 strlen</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>4 3</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>10 3</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>10 4</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>3 3</span></button>
      </div>
      <div class="fb">sizeof 看的是陣列宣告的大小 10；strlen 數到 '\0' 為止，只有 3 個字元。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · 觀念</div>
      <p><code>int a[10];</code> 合法的索引範圍是？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>1 到 10</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>0 到 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>0 到 10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>沒有限制，編譯器會自動擴充</span></button>
      </div>
      <div class="fb">索引從 0 開始，10 格就是 0～9。用到 a[10] 就越界了，而且編譯器不會提醒你。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch7">我讀完本章了</button><a href="game.html#ch7" target="_blank" rel="noopener">到遊戲練習第 7 章</a><a href="#ch8" data-go="ch8">下一章：公用函式及函式</a></div>
  </div>
</section>
`.trim());
