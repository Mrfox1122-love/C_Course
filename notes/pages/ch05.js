window.registerStudyPage(String.raw`
<section class="page" id="ch5">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 05 · 運算式與運算子</div>
    <h2 class="pt">05 · 運算式與運算子</h2>
    <p class="lead">加減乘除只是開始。取餘數、比大小、「而且 / 或者」、對 0 和 1 直接動手的位元運算，都是之後寫判斷和控制硬體的基本功。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch5-1" data-toc="5-1 運算式"><span class="sec-no">5-1</span>運算式</h3>
    <p><b>運算式</b>是由<b>運算元</b>（被運算的值，例如變數、常數）和<b>運算子</b>（做什麼運算的符號）組成的式子。例如 <code>price * 3</code>：<code>price</code> 和 <code>3</code> 是運算元，<code>*</code> 是運算子。</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">VALUE</span>每個運算式都有值</div><div class="concept-desc"><p><code>3 + 4</code> 的值是 7，<code>5 &gt; 3</code> 的值是 1（真）。連 <code>x = 5</code> 這個指定式本身的值也是 5。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">STATEMENT</span>運算式 ＋ 分號 ＝ 敘述</div><div class="concept-desc"><p><code>x = x + 1</code> 是運算式，後面加上 <code>;</code> 變成一個可以執行的敘述。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">ARITY</span>運算元個數</div><div class="concept-desc"><p>只要一個運算元的叫<b>一元</b>運算子（<code>-x</code>、<code>!x</code>、<code>x++</code>），兩個的叫<b>二元</b>（<code>a + b</code>），三個的只有 <code>? :</code>，叫<b>三元</b>。</p></div></div>
    </div>

    <h3 id="ch5-2" data-toc="5-2 運算子"><span class="sec-no">5-2</span>運算子</h3>
    <h4>算術運算子 + − * / %</h4>
    <p><code>%</code> 是<b>取餘數</b>，只能用在整數。它超級好用：判斷奇偶（<code>n % 2</code>）、判斷倍數（<code>n % 3 == 0</code>）、取出個位數（<code>n % 10</code>）。</p>
    <div class="code-wrap" data-ex="ch5-arith"><div class="code-head"><span class="code-title">算術運算子</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">17</span>, b = <span class="tk-nu">5</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"a + b = %d\n"</span>, a + b);
    <span class="tk-lb">printf</span>(<span class="tk-st">"a - b = %d\n"</span>, a - b);
    <span class="tk-lb">printf</span>(<span class="tk-st">"a * b = %d\n"</span>, a * b);
    <span class="tk-lb">printf</span>(<span class="tk-st">"a / b = %d\n"</span>, a / b);      <span class="tk-cm">// 商：17 / 5 = 3</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a %% b = %d\n"</span>, a % b);     <span class="tk-cm">// 餘數：17 = 5 x 3 + 2</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"-17 %% 5 = %d\n"</span>, -<span class="tk-nu">17</span> % <span class="tk-nu">5</span>); <span class="tk-cm">// 餘數的正負號跟被除數一樣</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">17</span>, b = <span class="tk-nu">5</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a + b = "</span> &lt;&lt; a + b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a - b = "</span> &lt;&lt; a - b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a * b = "</span> &lt;&lt; a * b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a / b = "</span> &lt;&lt; a / b &lt;&lt; <span class="tk-lb">endl</span>;      <span class="tk-cm">// 商：17 / 5 = 3</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a % b = "</span> &lt;&lt; a % b &lt;&lt; <span class="tk-lb">endl</span>;      <span class="tk-cm">// 餘數：17 = 5 x 3 + 2</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"-17 % 5 = "</span> &lt;&lt; -<span class="tk-nu">17</span> % <span class="tk-nu">5</span> &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 餘數的正負號跟被除數一樣</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">a + b = 22
a - b = 12
a * b = 85
a / b = 3
a % b = 2
-17 % 5 = -2</pre></div></div>
    <h4>指定與複合指定</h4>
    <p><code>x += 5</code> 是 <code>x = x + 5</code> 的簡寫。<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>%=</code> 都一樣。</p>
    <div class="code-wrap" data-ex="ch5-compound"><div class="code-head"><span class="code-title">複合指定運算子</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">10</span>;
    x += <span class="tk-nu">5</span>;     <span class="tk-cm">// x = x + 5  -&gt; 15</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x += 5  -&gt; %d\n"</span>, x);
    x -= <span class="tk-nu">3</span>;     <span class="tk-cm">// x = x - 3  -&gt; 12</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x -= 3  -&gt; %d\n"</span>, x);
    x *= <span class="tk-nu">2</span>;     <span class="tk-cm">// x = x * 2  -&gt; 24</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x *= 2  -&gt; %d\n"</span>, x);
    x /= <span class="tk-nu">5</span>;     <span class="tk-cm">// x = x / 5  -&gt; 4（整數除法）</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x /= 5  -&gt; %d\n"</span>, x);
    x %= <span class="tk-nu">3</span>;     <span class="tk-cm">// x = x % 3  -&gt; 1</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x %%= 3  -&gt; %d\n"</span>, x);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">10</span>;
    x += <span class="tk-nu">5</span>;     <span class="tk-cm">// x = x + 5  -&gt; 15</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x += 5  -&gt; "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    x -= <span class="tk-nu">3</span>;     <span class="tk-cm">// x = x - 3  -&gt; 12</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x -= 3  -&gt; "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    x *= <span class="tk-nu">2</span>;     <span class="tk-cm">// x = x * 2  -&gt; 24</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x *= 2  -&gt; "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    x /= <span class="tk-nu">5</span>;     <span class="tk-cm">// x = x / 5  -&gt; 4（整數除法）</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x /= 5  -&gt; "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    x %= <span class="tk-nu">3</span>;     <span class="tk-cm">// x = x % 3  -&gt; 1</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x %= 3  -&gt; "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">x += 5  -&gt; 15
x -= 3  -&gt; 12
x *= 2  -&gt; 24
x /= 5  -&gt; 4
x %= 3  -&gt; 1</pre></div></div>
    <h4>遞增 ++、遞減 −−</h4>
    <p><code>x++</code> 和 <code>++x</code> 都是「x 加 1」。單獨一行寫的時候兩個完全一樣；差別只在<b>它同時被拿去用的時候</b>：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">b = a++</span>後置</div><div class="concept-desc"><p>先<b>用</b>（把 a 的舊值給 b），再<b>加</b>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">b = ++a</span>前置</div><div class="concept-desc"><p>先<b>加</b>，再<b>用</b>（把新值給 b）。</p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch5-incdec"><div class="code-head"><span class="code-title">前置與後置 ++</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">5</span>, b, c;
    b = a++;    <span class="tk-cm">// 後置：先把 a 的舊值(5)給 b，a 再加 1</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"after b = a++ : a = %d, b = %d\n"</span>, a, b);
    c = ++a;    <span class="tk-cm">// 前置：a 先加 1 變 7，再把新值給 c</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"after c = ++a : a = %d, c = %d\n"</span>, a, c);
    a--;        <span class="tk-cm">// 單獨一行時，a++ 和 ++a 效果一樣</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"after a--     : a = %d\n"</span>, a);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">5</span>, b, c;
    b = a++;    <span class="tk-cm">// 後置：先把 a 的舊值(5)給 b，a 再加 1</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"after b = a++ : a = "</span> &lt;&lt; a &lt;&lt; <span class="tk-st">", b = "</span> &lt;&lt; b &lt;&lt; <span class="tk-lb">endl</span>;
    c = ++a;    <span class="tk-cm">// 前置：a 先加 1 變 7，再把新值給 c</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"after c = ++a : a = "</span> &lt;&lt; a &lt;&lt; <span class="tk-st">", c = "</span> &lt;&lt; c &lt;&lt; <span class="tk-lb">endl</span>;
    a--;        <span class="tk-cm">// 單獨一行時，a++ 和 ++a 效果一樣</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"after a--     : a = "</span> &lt;&lt; a &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">after b = a++ : a = 6, b = 5
after c = ++a : a = 7, c = 7
after a--     : a = 6</pre></div></div>
    <div class="note warn"><span class="note-lab">不要這樣寫</span><p><code>i = i++;</code> 或 <code>a = b++ + b++;</code> 這種在同一個式子裡對同一個變數改兩次的寫法，C/C++ 標準沒有規定結果，不同編譯器會得到不同答案。考試可能會出，但自己寫程式時絕對不要用。</p></div>
    <h4>關係運算子與邏輯運算子</h4>
    <div class="tw"><table>
      <thead><tr><th>運算子</th><th>意思</th><th>運算子</th><th>意思</th></tr></thead>
      <tbody>
        <tr><td><code>&gt;</code>　<code>&lt;</code></td><td>大於、小於</td><td><code>&amp;&amp;</code></td><td>而且（兩邊都真才真）</td></tr>
        <tr><td><code>&gt;=</code>　<code>&lt;=</code></td><td>大於等於、小於等於</td><td><code>||</code></td><td>或者（有一邊真就真）</td></tr>
        <tr><td><code>==</code></td><td><b>等於</b>（兩個等號）</td><td><code>!</code></td><td>反過來</td></tr>
        <tr><td><code>!=</code></td><td>不等於</td><td></td><td></td></tr>
      </tbody>
    </table></div>
    <p>結果都是 1（真）或 0（假）。注意數學的「60 ≤ score &lt; 80」在程式裡<b>一定要拆成</b> <code>score &gt;= 60 &amp;&amp; score &lt; 80</code>。</p>
    <div class="code-wrap" data-ex="ch5-rel"><div class="code-head"><span class="code-title">關係與邏輯運算子</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score = <span class="tk-nu">75</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"score &gt;= 60          : %d\n"</span>, score &gt;= <span class="tk-nu">60</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"score == 100         : %d\n"</span>, score == <span class="tk-nu">100</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"score != 100         : %d\n"</span>, score != <span class="tk-nu">100</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"60 &lt;= score &lt; 80 ?   : %d\n"</span>, score &gt;= <span class="tk-nu">60</span> &amp;&amp; score &lt; <span class="tk-nu">80</span>);   <span class="tk-cm">// 而且</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"score &lt; 0 or &gt; 100 ? : %d\n"</span>, score &lt; <span class="tk-nu">0</span> || score &gt; <span class="tk-nu">100</span>);    <span class="tk-cm">// 或者</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"!(score &gt;= 60)       : %d\n"</span>, !(score &gt;= <span class="tk-nu">60</span>));              <span class="tk-cm">// 相反</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score = <span class="tk-nu">75</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score &gt;= 60          : "</span> &lt;&lt; (score &gt;= <span class="tk-nu">60</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score == 100         : "</span> &lt;&lt; (score == <span class="tk-nu">100</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score != 100         : "</span> &lt;&lt; (score != <span class="tk-nu">100</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"60 &lt;= score &lt; 80 ?   : "</span> &lt;&lt; (score &gt;= <span class="tk-nu">60</span> &amp;&amp; score &lt; <span class="tk-nu">80</span>) &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 而且</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score &lt; 0 or &gt; 100 ? : "</span> &lt;&lt; (score &lt; <span class="tk-nu">0</span> || score &gt; <span class="tk-nu">100</span>) &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 或者</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"!(score &gt;= 60)       : "</span> &lt;&lt; !(score &gt;= <span class="tk-nu">60</span>) &lt;&lt; <span class="tk-lb">endl</span>;               <span class="tk-cm">// 相反</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">score &gt;= 60          : 1
score == 100         : 0
score != 100         : 1
60 &lt;= score &lt; 80 ?   : 1
score &lt; 0 or &gt; 100 ? : 0
!(score &gt;= 60)       : 0</pre></div></div>
    <p><b>短路求值</b>：<code>&amp;&amp;</code> 左邊已經是假，或 <code>||</code> 左邊已經是真，結果就確定了，右邊<b>不會執行</b>。這可以拿來保護危險的運算：</p>
    <div class="code-wrap" data-ex="ch5-short"><div class="code-head"><span class="code-title">短路求值</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">0</span>, n = <span class="tk-nu">0</span>;
    <span class="tk-cm">// x != 0 已經是假，&amp;&amp; 整體一定是假，右邊 n++ 根本不會做</span>
    <span class="tk-kw">int</span> r1 = (x != <span class="tk-nu">0</span>) &amp;&amp; (n++ &gt; <span class="tk-nu">0</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"r1 = %d, n = %d\n"</span>, r1, n);
    <span class="tk-cm">// x == 0 已經是真，|| 整體一定是真，右邊也不會做</span>
    <span class="tk-kw">int</span> r2 = (x == <span class="tk-nu">0</span>) || (n++ &gt; <span class="tk-nu">0</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"r2 = %d, n = %d\n"</span>, r2, n);
    <span class="tk-cm">// 好用的地方：先確認除數不是 0，才去做除法</span>
    <span class="tk-kw">int</span> b = <span class="tk-nu">0</span>;
    <span class="tk-kw">int</span> ok = (b != <span class="tk-nu">0</span>) &amp;&amp; (<span class="tk-nu">10</span> / b &gt; <span class="tk-nu">1</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"ok = %d (no crash)\n"</span>, ok);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">0</span>, n = <span class="tk-nu">0</span>;
    <span class="tk-cm">// x != 0 已經是假，&amp;&amp; 整體一定是假，右邊 n++ 根本不會做</span>
    <span class="tk-kw">int</span> r1 = (x != <span class="tk-nu">0</span>) &amp;&amp; (n++ &gt; <span class="tk-nu">0</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"r1 = "</span> &lt;&lt; r1 &lt;&lt; <span class="tk-st">", n = "</span> &lt;&lt; n &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-cm">// x == 0 已經是真，|| 整體一定是真，右邊也不會做</span>
    <span class="tk-kw">int</span> r2 = (x == <span class="tk-nu">0</span>) || (n++ &gt; <span class="tk-nu">0</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"r2 = "</span> &lt;&lt; r2 &lt;&lt; <span class="tk-st">", n = "</span> &lt;&lt; n &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-cm">// 好用的地方：先確認除數不是 0，才去做除法</span>
    <span class="tk-kw">int</span> b = <span class="tk-nu">0</span>;
    <span class="tk-kw">int</span> ok = (b != <span class="tk-nu">0</span>) &amp;&amp; (<span class="tk-nu">10</span> / b &gt; <span class="tk-nu">1</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"ok = "</span> &lt;&lt; ok &lt;&lt; <span class="tk-st">" (no crash)"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">r1 = 0, n = 0
r2 = 1, n = 0
ok = 0 (no crash)</pre></div></div>
    <h4>位元運算子 &amp; | ^ ~ &lt;&lt; &gt;&gt;</h4>
    <p>把數字寫成二進位，<b>每一位分開</b>做運算。控制 LED、讀按鈕、設定晶片暫存器都靠它，電子科之後學 Arduino 和微控制器會一直用到。</p>
    <div class="tw"><table>
      <thead><tr><th>運算子</th><th>名稱</th><th>規則</th><th>常見用途</th></tr></thead>
      <tbody>
        <tr><td><code>&amp;</code></td><td>AND</td><td>兩位都是 1 才是 1</td><td>讀某一位、把某些位清成 0</td></tr>
        <tr><td><code>|</code></td><td>OR</td><td>有一位是 1 就是 1</td><td>把某些位設成 1</td></tr>
        <tr><td><code>^</code></td><td>XOR</td><td>兩位不同才是 1</td><td>讓某些位反相</td></tr>
        <tr><td><code>~</code></td><td>NOT</td><td>每一位都反過來</td><td>做遮罩</td></tr>
        <tr><td><code>&lt;&lt; n</code></td><td>左移</td><td>全部往左移 n 位，右邊補 0</td><td>乘以 2<sup>n</sup>、做出「第 n 位」的遮罩</td></tr>
        <tr><td><code>&gt;&gt; n</code></td><td>右移</td><td>全部往右移 n 位</td><td>除以 2<sup>n</sup></td></tr>
      </tbody>
    </table></div>
    <div class="code-wrap" data-ex="ch5-bit"><div class="code-head"><span class="code-title">位元運算子（電子科必備）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">12</span>;     <span class="tk-cm">// 二進位 0000 1100</span>
    <span class="tk-kw">int</span> b = <span class="tk-nu">10</span>;     <span class="tk-cm">// 二進位 0000 1010</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a &amp; b  = %d\n"</span>, a &amp; b);    <span class="tk-cm">// 0000 1000 = 8   兩個都是 1 才是 1</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a | b  = %d\n"</span>, a | b);    <span class="tk-cm">// 0000 1110 = 14  有一個是 1 就是 1</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a ^ b  = %d\n"</span>, a ^ b);    <span class="tk-cm">// 0000 0110 = 6   兩個不同才是 1</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a &lt;&lt; 2 = %d\n"</span>, a &lt;&lt; <span class="tk-nu">2</span>);   <span class="tk-cm">// 0011 0000 = 48  左移 2 位 = 乘 4</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a &gt;&gt; 1 = %d\n"</span>, a &gt;&gt; <span class="tk-nu">1</span>);   <span class="tk-cm">// 0000 0110 = 6   右移 1 位 = 除 2</span>
    <span class="tk-kw">unsigned</span> <span class="tk-kw">char</span> na = ~a;             <span class="tk-cm">// 1111 0011 = 243 每一位相反（只看 8 位元）</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"~a     = %d\n"</span>, na);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">12</span>;     <span class="tk-cm">// 二進位 0000 1100</span>
    <span class="tk-kw">int</span> b = <span class="tk-nu">10</span>;     <span class="tk-cm">// 二進位 0000 1010</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a &amp; b  = "</span> &lt;&lt; (a &amp; b) &lt;&lt; <span class="tk-lb">endl</span>;    <span class="tk-cm">// 0000 1000 = 8   兩個都是 1 才是 1</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a | b  = "</span> &lt;&lt; (a | b) &lt;&lt; <span class="tk-lb">endl</span>;    <span class="tk-cm">// 0000 1110 = 14  有一個是 1 就是 1</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a ^ b  = "</span> &lt;&lt; (a ^ b) &lt;&lt; <span class="tk-lb">endl</span>;    <span class="tk-cm">// 0000 0110 = 6   兩個不同才是 1</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a &lt;&lt; 2 = "</span> &lt;&lt; (a &lt;&lt; <span class="tk-nu">2</span>) &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 0011 0000 = 48  左移 2 位 = 乘 4</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a &gt;&gt; 1 = "</span> &lt;&lt; (a &gt;&gt; <span class="tk-nu">1</span>) &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 0000 0110 = 6   右移 1 位 = 除 2</span>
    <span class="tk-kw">unsigned</span> <span class="tk-kw">char</span> na = ~a;                     <span class="tk-cm">// 1111 0011 = 243 每一位相反（只看 8 位元）</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"~a     = "</span> &lt;&lt; (<span class="tk-kw">int</span>)na &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">a &amp; b  = 8
a | b  = 14
a ^ b  = 6
a &lt;&lt; 2 = 48
a &gt;&gt; 1 = 6
~a     = 243</pre></div></div>
    <div class="note warn"><span class="note-lab">別搞混</span><p><code>&amp;</code> 和 <code>&amp;&amp;</code>、<code>|</code> 和 <code>||</code> 不一樣：單個是每一位分開算，結果可能是任何數；兩個是邏輯判斷，結果只有 0 或 1。<code>6 &amp; 3</code> 是 2，<code>6 &amp;&amp; 3</code> 是 1。</p></div>
    <div class="lab" id="lab-ops">
      <div class="lab-top">
        <h4>實驗室 · 運算子試算</h4>
        <div class="presets">
          <button type="button" data-preset="17:5">17 和 5</button>
          <button type="button" data-preset="12:10">12 和 10</button>
          <button type="button" data-preset="-7:2">-7 和 2</button>
          <button type="button" data-preset="9:0">9 和 0</button>
        </div>
      </div>
      <div class="ctl">
        <label>a <input type="number" id="opsA" value="17"></label>
        <label>b <input type="number" id="opsB" value="5"></label>
      </div>
      <div class="kpi-grid"></div>
      <div class="tw"><table><thead><tr><th>運算式</th><th>結果</th><th>二進位（低 8 位）</th></tr></thead><tbody></tbody></table></div>
      <div class="spec-line"></div>
      <p class="lab-caption">改 a、b 看每個運算子的結果。試試 b = 0：程式裡整數除以 0 會讓程式當掉，所以要先判斷。</p>
    </div>
    <h4>條件運算子 ? :</h4>
    <p><code>條件 ? 值1 : 值2</code>：條件成立就得到值 1，否則得到值 2。適合「二選一」的簡單情況，複雜的判斷留給第 6 章的 <code>if</code>。</p>
    <div class="code-wrap" data-ex="ch5-cond"><div class="code-head"><span class="code-title">條件運算子 ?:</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">8</span>, b = <span class="tk-nu">13</span>;
    <span class="tk-kw">int</span> max = (a &gt; b) ? a : b;      <span class="tk-cm">// 條件成立取 a，不成立取 b</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"max = %d\n"</span>, max);
    <span class="tk-kw">int</span> score = <span class="tk-nu">58</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s\n"</span>, score &gt;= <span class="tk-nu">60</span> ? <span class="tk-st">"pass"</span> : <span class="tk-st">"fail"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">8</span>, b = <span class="tk-nu">13</span>;
    <span class="tk-kw">int</span> max = (a &gt; b) ? a : b;      <span class="tk-cm">// 條件成立取 a，不成立取 b</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"max = "</span> &lt;&lt; max &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">int</span> score = <span class="tk-nu">58</span>;
    <span class="tk-lb">cout</span> &lt;&lt; (score &gt;= <span class="tk-nu">60</span> ? <span class="tk-st">"pass"</span> : <span class="tk-st">"fail"</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">max = 13
fail</pre></div></div>
    <h4>優先順序</h4>
    <p>和數學一樣，先乘除後加減，有括號先算括號。同一級的大部分由左往右算。完整順序（由高到低）：</p>
    <div class="tw"><table>
      <thead><tr><th>順序</th><th>運算子</th></tr></thead>
      <tbody>
        <tr><td>1</td><td><code>( )</code></td></tr>
        <tr><td>2</td><td><code>++ -- ! ~ -</code>（一元）、<code>(型態)</code>、<code>sizeof</code></td></tr>
        <tr><td>3</td><td><code>* / %</code></td></tr>
        <tr><td>4</td><td><code>+ -</code></td></tr>
        <tr><td>5</td><td><code>&lt;&lt; &gt;&gt;</code></td></tr>
        <tr><td>6</td><td><code>&lt; &lt;= &gt; &gt;=</code></td></tr>
        <tr><td>7</td><td><code>== !=</code></td></tr>
        <tr><td>8</td><td><code>&amp;</code>，接著 <code>^</code>，接著 <code>|</code></td></tr>
        <tr><td>9</td><td><code>&amp;&amp;</code>，接著 <code>||</code></td></tr>
        <tr><td>10</td><td><code>? :</code></td></tr>
        <tr><td>11</td><td><code>= += -= *= /= %=</code>（由右往左）</td></tr>
      </tbody>
    </table></div>
    <p>記不住沒關係，<b>不確定就加括號</b>。括號讓別人一看就懂，也不會算錯。</p>
    <div class="code-wrap" data-ex="ch5-prec"><div class="code-head"><span class="code-title">優先順序</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"2 + 3 * 4     = %d\n"</span>, <span class="tk-nu">2</span> + <span class="tk-nu">3</span> * <span class="tk-nu">4</span>);       <span class="tk-cm">// 先乘再加：14</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"(2 + 3) * 4   = %d\n"</span>, (<span class="tk-nu">2</span> + <span class="tk-nu">3</span>) * <span class="tk-nu">4</span>);     <span class="tk-cm">// 括號優先：20</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"10 - 4 - 3    = %d\n"</span>, <span class="tk-nu">10</span> - <span class="tk-nu">4</span> - <span class="tk-nu">3</span>);      <span class="tk-cm">// 同級由左到右：3</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"20 / 2 * 5    = %d\n"</span>, <span class="tk-nu">20</span> / <span class="tk-nu">2</span> * <span class="tk-nu">5</span>);      <span class="tk-cm">// 由左到右：50，不是 2</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"7 + 8 %% 3     = %d\n"</span>, <span class="tk-nu">7</span> + <span class="tk-nu">8</span> % <span class="tk-nu">3</span>);      <span class="tk-cm">// % 和 * / 同級：7 + 2 = 9</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"1 + 2 &gt; 2     = %d\n"</span>, <span class="tk-nu">1</span> + <span class="tk-nu">2</span> &gt; <span class="tk-nu">2</span>);       <span class="tk-cm">// 先算術再比較：3 &gt; 2 為真</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"2 + 3 * 4     = "</span> &lt;&lt; <span class="tk-nu">2</span> + <span class="tk-nu">3</span> * <span class="tk-nu">4</span> &lt;&lt; <span class="tk-lb">endl</span>;     <span class="tk-cm">// 先乘再加：14</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"(2 + 3) * 4   = "</span> &lt;&lt; (<span class="tk-nu">2</span> + <span class="tk-nu">3</span>) * <span class="tk-nu">4</span> &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 括號優先：20</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"10 - 4 - 3    = "</span> &lt;&lt; <span class="tk-nu">10</span> - <span class="tk-nu">4</span> - <span class="tk-nu">3</span> &lt;&lt; <span class="tk-lb">endl</span>;    <span class="tk-cm">// 同級由左到右：3</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"20 / 2 * 5    = "</span> &lt;&lt; <span class="tk-nu">20</span> / <span class="tk-nu">2</span> * <span class="tk-nu">5</span> &lt;&lt; <span class="tk-lb">endl</span>;    <span class="tk-cm">// 由左到右：50，不是 2</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"7 + 8 % 3     = "</span> &lt;&lt; <span class="tk-nu">7</span> + <span class="tk-nu">8</span> % <span class="tk-nu">3</span> &lt;&lt; <span class="tk-lb">endl</span>;     <span class="tk-cm">// % 和 * / 同級：7 + 2 = 9</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"1 + 2 &gt; 2     = "</span> &lt;&lt; (<span class="tk-nu">1</span> + <span class="tk-nu">2</span> &gt; <span class="tk-nu">2</span>) &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 先算術再比較；cout 這裡要加括號</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">2 + 3 * 4     = 14
(2 + 3) * 4   = 20
10 - 4 - 3    = 3
20 / 2 * 5    = 50
7 + 8 % 3     = 9
1 + 2 &gt; 2     = 1</pre></div></div>
    <p class="only-cpp">C++ 小提醒：<code>&lt;&lt;</code> 也是位元左移，所以 <code>cout &lt;&lt; a &gt; b;</code> 會出錯，輸出比較或位元運算的結果時要加括號：<code>cout &lt;&lt; (a &gt; b);</code>。</p>

    <h3 id="ch5-3" data-toc="5-3 運算式與運算子應用實例"><span class="sec-no">5-3</span>運算式與運算子應用實例</h3>
    <p><code>/</code> 和 <code>%</code> 搭配起來可以「拆數字」，邏輯運算子可以把複雜的條件寫成一行，位元運算可以控制硬體。完整拆解在「② 例題與實作」：</p>
    <ul>
      <li><a href="#ex5-1" data-jump="ex5-1">例 5-1 拆出百位、十位、個位</a></li>
      <li><a href="#ex5-2" data-jump="ex5-2">例 5-2 秒數換成時分秒</a></li>
      <li><a href="#ex5-3" data-jump="ex5-3">例 5-3 閏年判斷</a></li>
      <li><a href="#ex5-4" data-jump="ex5-4">例 5-4 用位元遮罩控制 8 顆 LED</a></li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch5-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex5-1">
      <div class="hd"><span>例 5-1 · 拆出百位、十位、個位</span><span class="ex-meta">/ 和 %</span></div>
      <div class="bd">
        <div class="prob">輸入一個三位數，分別印出百位、十位、個位，以及三個位數的和。</div>
        <div class="step"><span class="step-no">STEP 1</span>個位最簡單：除以 10 的餘數，<code>472 % 10</code> = 2。</div>
        <div class="step"><span class="step-no">STEP 2</span>百位：整數除法會丟掉後面，<code>472 / 100</code> = 4。</div>
        <div class="step"><span class="step-no">STEP 3</span>十位：先除以 10 把個位丟掉得到 47，再取個位，<code>472 / 10 % 10</code> = 7。（<code>/</code> 和 <code>%</code> 同級，由左往右算。）
          <div class="code-wrap" data-ex="ch5-digits"><div class="code-head"><span class="code-title">例 5-1 拆出百位、十位、個位</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">printf</span>(<span class="tk-st">"a 3-digit number: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-kw">int</span> h = n / <span class="tk-nu">100</span>;        <span class="tk-cm">// 472 / 100 = 4</span>
    <span class="tk-kw">int</span> t = n / <span class="tk-nu">10</span> % <span class="tk-nu">10</span>;    <span class="tk-cm">// 472 / 10 = 47, 47 % 10 = 7</span>
    <span class="tk-kw">int</span> u = n % <span class="tk-nu">10</span>;         <span class="tk-cm">// 472 % 10 = 2</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"hundreds = %d, tens = %d, units = %d\n"</span>, h, t, u);
    <span class="tk-lb">printf</span>(<span class="tk-st">"digit sum = %d\n"</span>, h + t + u);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a 3-digit number: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-kw">int</span> h = n / <span class="tk-nu">100</span>;        <span class="tk-cm">// 472 / 100 = 4</span>
    <span class="tk-kw">int</span> t = n / <span class="tk-nu">10</span> % <span class="tk-nu">10</span>;    <span class="tk-cm">// 472 / 10 = 47, 47 % 10 = 7</span>
    <span class="tk-kw">int</span> u = n % <span class="tk-nu">10</span>;         <span class="tk-cm">// 472 % 10 = 2</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"hundreds = "</span> &lt;&lt; h &lt;&lt; <span class="tk-st">", tens = "</span> &lt;&lt; t &lt;&lt; <span class="tk-st">", units = "</span> &lt;&lt; u &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"digit sum = "</span> &lt;&lt; h + t + u &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">a 3-digit number: <span class="run-in">472</span>
hundreds = 4, tens = 7, units = 2
digit sum = 13</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex5-2">
      <div class="hd"><span>例 5-2 · 秒數換成時分秒</span><span class="ex-meta">/ 和 %</span></div>
      <div class="bd">
        <div class="prob">輸入總秒數，換算成幾小時幾分幾秒，並用 hh:mm:ss 的格式印出。</div>
        <div class="step"><span class="step-no">STEP 1</span>小時 = 4000 / 3600 = 1。</div>
        <div class="step"><span class="step-no">STEP 2</span>扣掉整小時剩 4000 % 3600 = 400 秒，再換成分：400 / 60 = 6。</div>
        <div class="step"><span class="step-no">STEP 3</span>秒 = 4000 % 60 = 40。驗算：1 × 3600 + 6 × 60 + 40 = 4000。
          <div class="code-wrap" data-ex="ch5-time"><div class="code-head"><span class="code-title">例 5-2 秒數換成時分秒</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> sec;
    <span class="tk-lb">printf</span>(<span class="tk-st">"seconds: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;sec);
    <span class="tk-kw">int</span> h = sec / <span class="tk-nu">3600</span>;             <span class="tk-cm">// 一小時 3600 秒</span>
    <span class="tk-kw">int</span> m = sec % <span class="tk-nu">3600</span> / <span class="tk-nu">60</span>;        <span class="tk-cm">// 扣掉整小時後剩下的，再換成分</span>
    <span class="tk-kw">int</span> s = sec % <span class="tk-nu">60</span>;               <span class="tk-cm">// 不滿一分鐘的部分</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d s = %d h %d m %d s\n"</span>, sec, h, m, s);
    <span class="tk-lb">printf</span>(<span class="tk-st">"clock: %02d:%02d:%02d\n"</span>, h, m, s);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> sec;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"seconds: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; sec;
    <span class="tk-kw">int</span> h = sec / <span class="tk-nu">3600</span>;             <span class="tk-cm">// 一小時 3600 秒</span>
    <span class="tk-kw">int</span> m = sec % <span class="tk-nu">3600</span> / <span class="tk-nu">60</span>;        <span class="tk-cm">// 扣掉整小時後剩下的，再換成分</span>
    <span class="tk-kw">int</span> s = sec % <span class="tk-nu">60</span>;               <span class="tk-cm">// 不滿一分鐘的部分</span>
    <span class="tk-lb">cout</span> &lt;&lt; sec &lt;&lt; <span class="tk-st">" s = "</span> &lt;&lt; h &lt;&lt; <span class="tk-st">" h "</span> &lt;&lt; m &lt;&lt; <span class="tk-st">" m "</span> &lt;&lt; s &lt;&lt; <span class="tk-st">" s"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; setfill(<span class="tk-st">'0'</span>) &lt;&lt; <span class="tk-st">"clock: "</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; h &lt;&lt; <span class="tk-st">":"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; m &lt;&lt; <span class="tk-st">":"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; s &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">seconds: <span class="run-in">4000</span>
4000 s = 1 h 6 m 40 s
clock: 01:06:40</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex5-3">
      <div class="hd"><span>例 5-3 · 閏年判斷</span><span class="ex-meta">&amp;&amp; || ?:</span></div>
      <div class="bd">
        <div class="prob">閏年規則：4 的倍數是閏年，但 100 的倍數不是，可是 400 的倍數又是。輸入年份判斷。</div>
        <div class="step"><span class="step-no">STEP 1</span>把規則翻成條件：「(4 的倍數 而且 不是 100 的倍數) 或者 400 的倍數」。</div>
        <div class="step"><span class="step-no">STEP 2</span><code>&amp;&amp;</code> 本來就比 <code>||</code> 優先，但還是加括號，讓人一看就懂（編譯器也會建議你加）。驗算：2024 是；1900 不是；2000 是。
          <div class="code-wrap" data-ex="ch5-leap"><div class="code-head"><span class="code-title">例 5-3 閏年判斷</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> y;
    <span class="tk-lb">printf</span>(<span class="tk-st">"year: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;y);
    <span class="tk-cm">// 4 的倍數但不是 100 的倍數，或者是 400 的倍數</span>
    <span class="tk-kw">int</span> leap = (y % <span class="tk-nu">4</span> == <span class="tk-nu">0</span> &amp;&amp; y % <span class="tk-nu">100</span> != <span class="tk-nu">0</span>) || (y % <span class="tk-nu">400</span> == <span class="tk-nu">0</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d is leap year? %d\n"</span>, y, leap);
    <span class="tk-lb">printf</span>(<span class="tk-st">"days in Feb: %d\n"</span>, leap ? <span class="tk-nu">29</span> : <span class="tk-nu">28</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> y;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"year: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; y;
    <span class="tk-cm">// 4 的倍數但不是 100 的倍數，或者是 400 的倍數</span>
    <span class="tk-kw">bool</span> leap = (y % <span class="tk-nu">4</span> == <span class="tk-nu">0</span> &amp;&amp; y % <span class="tk-nu">100</span> != <span class="tk-nu">0</span>) || (y % <span class="tk-nu">400</span> == <span class="tk-nu">0</span>);
    <span class="tk-lb">cout</span> &lt;&lt; y &lt;&lt; <span class="tk-st">" is leap year? "</span> &lt;&lt; leap &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"days in Feb: "</span> &lt;&lt; (leap ? <span class="tk-nu">29</span> : <span class="tk-nu">28</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">year: <span class="run-in">2024</span>
2024 is leap year? 1
days in Feb: 29</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex5-4">
      <div class="hd"><span>例 5-4 · 用位元遮罩控制 8 顆 LED</span><span class="ex-meta">&amp; | ^ ~ &lt;&lt;</span></div>
      <div class="bd">
        <div class="prob">一個 8 位元的變數代表 8 顆 LED，第 n 位是 1 就代表第 n 顆亮。只改其中一顆，不影響其他顆。</div>
        <div class="step"><span class="step-no">STEP 1</span><code>1 &lt;&lt; n</code> 做出「只有第 n 位是 1」的遮罩，例如 <code>1 &lt;&lt; 3</code> = 0000 1000。</div>
        <div class="step"><span class="step-no">STEP 2</span>點亮：<code>led | 遮罩</code>（OR 只會把那一位變 1）。關掉：<code>led &amp; ~遮罩</code>（AND 一個「只有那一位是 0」的數）。讀取：<code>(led &gt;&gt; n) &amp; 1</code>。反相：<code>^</code>。</div>
        <div class="step"><span class="step-no">STEP 3</span>這段程式用十六進位印出，0x09 就是 0000 1001。
          <div class="code-wrap" data-ex="ch5-mask"><div class="code-head"><span class="code-title">例 5-4 用位元遮罩控制 8 顆 LED</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">unsigned</span> <span class="tk-kw">char</span> led = <span class="tk-nu">0x00</span>;           <span class="tk-cm">// 8 顆 LED 全暗：0000 0000</span>
    led = led | (<span class="tk-nu">1</span> &lt;&lt; <span class="tk-nu">3</span>);               <span class="tk-cm">// 點亮第 3 顆：0000 1000</span>
    led = led | (<span class="tk-nu">1</span> &lt;&lt; <span class="tk-nu">0</span>);               <span class="tk-cm">// 點亮第 0 顆：0000 1001</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"led = 0x%02X\n"</span>, led);
    <span class="tk-kw">int</span> on3 = (led &gt;&gt; <span class="tk-nu">3</span>) &amp; <span class="tk-nu">1</span>;           <span class="tk-cm">// 讀第 3 顆是否亮</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"bit3 is %d\n"</span>, on3);
    led = led &amp; ~(<span class="tk-nu">1</span> &lt;&lt; <span class="tk-nu">3</span>);              <span class="tk-cm">// 關掉第 3 顆：0000 0001</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"led = 0x%02X\n"</span>, led);
    led = led ^ <span class="tk-nu">0xFF</span>;                   <span class="tk-cm">// 全部反相：1111 1110</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"led = 0x%02X\n"</span>, led);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">unsigned</span> <span class="tk-kw">char</span> led = <span class="tk-nu">0x00</span>;           <span class="tk-cm">// 8 顆 LED 全暗：0000 0000</span>
    led = led | (<span class="tk-nu">1</span> &lt;&lt; <span class="tk-nu">3</span>);               <span class="tk-cm">// 點亮第 3 顆：0000 1000</span>
    led = led | (<span class="tk-nu">1</span> &lt;&lt; <span class="tk-nu">0</span>);               <span class="tk-cm">// 點亮第 0 顆：0000 1001</span>
    <span class="tk-lb">cout</span> &lt;&lt; hex &lt;&lt; uppercase &lt;&lt; setfill(<span class="tk-st">'0'</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"led = 0x"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; (<span class="tk-kw">int</span>)led &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">int</span> on3 = (led &gt;&gt; <span class="tk-nu">3</span>) &amp; <span class="tk-nu">1</span>;           <span class="tk-cm">// 讀第 3 顆是否亮</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"bit3 is "</span> &lt;&lt; on3 &lt;&lt; <span class="tk-lb">endl</span>;
    led = led &amp; ~(<span class="tk-nu">1</span> &lt;&lt; <span class="tk-nu">3</span>);              <span class="tk-cm">// 關掉第 3 顆：0000 0001</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"led = 0x"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; (<span class="tk-kw">int</span>)led &lt;&lt; <span class="tk-lb">endl</span>;
    led = led ^ <span class="tk-nu">0xFF</span>;                   <span class="tk-cm">// 全部反相：1111 1110</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"led = 0x"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; (<span class="tk-kw">int</span>)led &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">led = 0x09
bit3 is 1
led = 0x01
led = 0xFE</pre></div></div></div>
      </div>
    </div>

    <h3 id="ch5-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 5-1</span>輸入一個三位數，把它倒過來印。輸入 385 應該印出 583。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch5-ans-rev"><div class="code-head"><span class="code-title">練習 5-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">printf</span>(<span class="tk-st">"a 3-digit number: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-kw">int</span> rev = (n % <span class="tk-nu">10</span>) * <span class="tk-nu">100</span> + (n / <span class="tk-nu">10</span> % <span class="tk-nu">10</span>) * <span class="tk-nu">10</span> + n / <span class="tk-nu">100</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"reversed = %d\n"</span>, rev);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a 3-digit number: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-kw">int</span> rev = (n % <span class="tk-nu">10</span>) * <span class="tk-nu">100</span> + (n / <span class="tk-nu">10</span> % <span class="tk-nu">10</span>) * <span class="tk-nu">10</span> + n / <span class="tk-nu">100</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"reversed = "</span> &lt;&lt; rev &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">a 3-digit number: <span class="run-in">385</span>
reversed = 583</pre></div></div></details>
    <p class="task"><span class="task-no">練習 5-2</span>輸入一個整數，印出「是否同時是 3 和 5 的倍數」、「是否是 3 或 5 的倍數」（印 1 或 0），再用 <code>?:</code> 印出 even 或 odd。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch5-ans-mult"><div class="code-head"><span class="code-title">練習 5-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">printf</span>(<span class="tk-st">"n: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-lb">printf</span>(<span class="tk-st">"multiple of 3 and 5? %d\n"</span>, n % <span class="tk-nu">3</span> == <span class="tk-nu">0</span> &amp;&amp; n % <span class="tk-nu">5</span> == <span class="tk-nu">0</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"multiple of 3 or 5?  %d\n"</span>, n % <span class="tk-nu">3</span> == <span class="tk-nu">0</span> || n % <span class="tk-nu">5</span> == <span class="tk-nu">0</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s\n"</span>, n % <span class="tk-nu">2</span> == <span class="tk-nu">0</span> ? <span class="tk-st">"even"</span> : <span class="tk-st">"odd"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"n: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"multiple of 3 and 5? "</span> &lt;&lt; (n % <span class="tk-nu">3</span> == <span class="tk-nu">0</span> &amp;&amp; n % <span class="tk-nu">5</span> == <span class="tk-nu">0</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"multiple of 3 or 5?  "</span> &lt;&lt; (n % <span class="tk-nu">3</span> == <span class="tk-nu">0</span> || n % <span class="tk-nu">5</span> == <span class="tk-nu">0</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; (n % <span class="tk-nu">2</span> == <span class="tk-nu">0</span> ? <span class="tk-st">"even"</span> : <span class="tk-st">"odd"</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">n: <span class="run-in">45</span>
multiple of 3 and 5? 1
multiple of 3 or 5?  1
odd</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch5-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q5-inc"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">3</span>;
    <span class="tk-kw">int</span> y = x++ + <span class="tk-nu">10</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, x, y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">3</span>;
    <span class="tk-kw">int</span> y = x++ + <span class="tk-nu">10</span>;
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 後置 ++</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>3 13</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>4 14</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>4 13</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>3 14</span></button>
      </div>
      <div class="fb">x++ 是先用後加：算 y 時用的是舊值 3，所以 y = 13；這行結束後 x 變成 4。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q5-prec"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> r = <span class="tk-nu">18</span> / <span class="tk-nu">3</span> * <span class="tk-nu">2</span> + <span class="tk-nu">7</span> % <span class="tk-nu">4</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, r);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> r = <span class="tk-nu">18</span> / <span class="tk-nu">3</span> * <span class="tk-nu">2</span> + <span class="tk-nu">7</span> % <span class="tk-nu">4</span>;
    <span class="tk-lb">cout</span> &lt;&lt; r &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · 優先順序</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>15</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>6</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>4</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>12</span></button>
      </div>
      <div class="fb">/ * % 同級由左往右：18 / 3 = 6，6 * 2 = 12；7 % 4 = 3；最後 12 + 3 = 15。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q5-bit"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">6</span>, b = <span class="tk-nu">3</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, a &amp; b, a | b);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">6</span>, b = <span class="tk-nu">3</span>;
    <span class="tk-lb">cout</span> &lt;&lt; (a &amp; b) &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; (a | b) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 03 · 位元運算</div>
      <p>輸出是什麼？（6 = 110，3 = 011）</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>1 1</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>2 7</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>9 18</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>5 7</span></button>
      </div>
      <div class="fb">110 &amp; 011 = 010 = 2；110 | 011 = 111 = 7。如果選 A，是把它當成 &amp;&amp; 和 || 了。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 04 · 寫出條件</div>
      <p>「x 介於 10 到 20 之間（含 10 和 20）」要怎麼寫？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>10 &lt;= x &lt;= 20</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>x &gt;= 10 || x &lt;= 20</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>x &gt;= 10 &amp;&amp; x &lt;= 20</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>x &gt;= 10 &amp; x =&lt; 20</span></button>
      </div>
      <div class="fb">A 會先算 10 &lt;= x 得到 0 或 1，再拿 0 或 1 去跟 20 比，永遠是真。B 用「或者」，任何數都成立。D 的 =&lt; 不是合法的運算子。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · 取餘數</div>
      <p>要判斷整數 n 是不是偶數，哪個條件正確？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>n / 2 == 0</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>n % 2 == 0</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>n % 2 = 0</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>n &amp; 2 == 0</span></button>
      </div>
      <div class="fb">偶數除以 2 餘 0。A 是商不是餘數；C 用了單個 =，那是指定，會編譯錯誤；D 的 == 比 &amp; 優先，意思完全不同。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch5">我讀完本章了</button><a href="game.html#ch5" target="_blank" rel="noopener">到遊戲練習第 5 章</a><a href="#ch6" data-go="ch6">下一章：流程指令及迴圈</a></div>
  </div>
</section>
`.trim());
