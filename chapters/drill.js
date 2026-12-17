window.registerStudyPage(String.raw`
<section class="page" id="drill">
  <div class="view-head">
    <div class="view-kicker">B · 綜合練習題庫</div>
    <h2 class="pt">B · 綜合練習題庫</h2>
    <p class="lead">全書混合的程式追蹤與找錯題，分三級。先自己在紙上推出答案再點選項；每題做完替自己標一下掌握程度，之後可以只看「還沒掌握」的題目。</p>
  </div>
  <div class="drill-bar">
    <div class="drill-filters"><button type="button" data-f="all" class="on">全部</button><button type="button" data-f="lv1">基礎</button><button type="button" data-f="lv2">進階</button><button type="button" data-f="lv3">挑戰</button><button type="button" data-f="todo">還沒掌握</button></div>
    <span id="drillStat"></span>
  </div>
  <p class="quiz-score"></p>
  <div class="drill-item" id="d-dr-int" data-lv="lv1">
    <div class="quiz"><div class="code-wrap" data-ex="dr-int"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">7</span>, b = <span class="tk-nu">2</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d %.1f\n"</span>, a / b, a % b, (<span class="tk-kw">double</span>)a / b);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">7</span>, b = <span class="tk-nu">2</span>;
    <span class="tk-lb">cout</span> &lt;&lt; a / b &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; a % b &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>) &lt;&lt; (<span class="tk-kw">double</span>)a / b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 1 · 基礎 · 整數除法與餘數（第 5 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>3 1 3.5</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>3.5 1 3.5</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>3 1 3.0</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>4 1 3.5</span></button>
      </div>
      <div class="fb">7 / 2 兩邊都是整數，結果 3；7 % 2 = 1；先轉成 double 再除才得到 3.5。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-incr" data-lv="lv1">
    <div class="quiz"><div class="code-wrap" data-ex="dr-incr"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> i = <span class="tk-nu">5</span>;
    <span class="tk-kw">int</span> j = i++ + <span class="tk-nu">2</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, i, j);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> i = <span class="tk-nu">5</span>;
    <span class="tk-kw">int</span> j = i++ + <span class="tk-nu">2</span>;
    <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; j &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 2 · 基礎 · 後置遞增（第 5 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>6 8</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>5 7</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>6 7</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>5 8</span></button>
      </div>
      <div class="fb">i++ 是「先用再加」：j = 5 + 2 = 7，用完之後 i 才變成 6。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-if" data-lv="lv1">
    <div class="quiz"><div class="code-wrap" data-ex="dr-if"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">15</span>;
    <span class="tk-kw">if</span> (n % <span class="tk-nu">3</span> == <span class="tk-nu">0</span>) <span class="tk-lb">printf</span>(<span class="tk-st">"A"</span>);
    <span class="tk-kw">if</span> (n % <span class="tk-nu">5</span> == <span class="tk-nu">0</span>) <span class="tk-lb">printf</span>(<span class="tk-st">"B"</span>);
    <span class="tk-kw">else</span> <span class="tk-lb">printf</span>(<span class="tk-st">"C"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">15</span>;
    <span class="tk-kw">if</span> (n % <span class="tk-nu">3</span> == <span class="tk-nu">0</span>) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"A"</span>;
    <span class="tk-kw">if</span> (n % <span class="tk-nu">5</span> == <span class="tk-nu">0</span>) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"B"</span>;
    <span class="tk-kw">else</span> <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"C"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 3 · 基礎 · 兩個獨立的 if（第 6 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>A</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>AB</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>ABC</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>AC</span></button>
      </div>
      <div class="fb">第一個 if 成立印 A；第二個 if 自己一組，15 % 5 == 0 成立印 B，else 不執行。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-loop" data-lv="lv1">
    <div class="quiz"><div class="code-wrap" data-ex="dr-loop"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt; <span class="tk-nu">10</span>; i *= <span class="tk-nu">2</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt; <span class="tk-nu">10</span>; i *= <span class="tk-nu">2</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 4 · 基礎 · for 的更新不一定是 i++（第 6 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>1 2 3 4 5 6 7 8 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>2 4 6 8</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>1 2 4 8</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>1 2 4 8 16</span></button>
      </div>
      <div class="fb">i 每次乘 2：1、2、4、8，下一個 16 不小於 10，離開。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-digits" data-lv="lv2">
    <div class="quiz"><div class="code-wrap" data-ex="dr-digits"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">1234</span>, s = <span class="tk-nu">0</span>;
    <span class="tk-kw">while</span> (n &gt; <span class="tk-nu">0</span>) {
        s += n % <span class="tk-nu">10</span>;
        n /= <span class="tk-nu">10</span>;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, s);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">1234</span>, s = <span class="tk-nu">0</span>;
    <span class="tk-kw">while</span> (n &gt; <span class="tk-nu">0</span>) {
        s += n % <span class="tk-nu">10</span>;
        n /= <span class="tk-nu">10</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; s &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 5 · 進階 · 拆位數（第 6 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>4</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>1234</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>24</span></button>
      </div>
      <div class="fb">每圈取出最後一位加起來再去掉：4 + 3 + 2 + 1 = 10。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-arr" data-lv="lv2">
    <div class="quiz"><div class="code-wrap" data-ex="dr-arr"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">3</span>] = {<span class="tk-nu">4</span>, <span class="tk-nu">1</span>, <span class="tk-nu">3</span>};
    a[a[<span class="tk-nu">1</span>]] = a[<span class="tk-nu">0</span>] + a[<span class="tk-nu">2</span>];
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d %d\n"</span>, a[<span class="tk-nu">0</span>], a[<span class="tk-nu">1</span>], a[<span class="tk-nu">2</span>]);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">3</span>] = {<span class="tk-nu">4</span>, <span class="tk-nu">1</span>, <span class="tk-nu">3</span>};
    a[a[<span class="tk-nu">1</span>]] = a[<span class="tk-nu">0</span>] + a[<span class="tk-nu">2</span>];
    <span class="tk-lb">cout</span> &lt;&lt; a[<span class="tk-nu">0</span>] &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; a[<span class="tk-nu">1</span>] &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; a[<span class="tk-nu">2</span>] &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 6 · 進階 · 索引裡還有陣列（第 7 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>7 1 3</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>4 7 3</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>4 1 7</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>4 1 3</span></button>
      </div>
      <div class="fb">a[1] 是 1，所以左邊是 a[1]；右邊 4 + 3 = 7，所以 a[1] 變成 7。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-cont" data-lv="lv2">
    <div class="quiz"><div class="code-wrap" data-ex="dr-cont"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">10</span>; i++) {
        <span class="tk-kw">if</span> (i % <span class="tk-nu">2</span> == <span class="tk-nu">0</span>) <span class="tk-kw">continue</span>;
        <span class="tk-kw">if</span> (i &gt; <span class="tk-nu">7</span>) <span class="tk-kw">break</span>;
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">10</span>; i++) {
        <span class="tk-kw">if</span> (i % <span class="tk-nu">2</span> == <span class="tk-nu">0</span>) <span class="tk-kw">continue</span>;
        <span class="tk-kw">if</span> (i &gt; <span class="tk-nu">7</span>) <span class="tk-kw">break</span>;
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 7 · 進階 · continue 與 break（第 6 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>1 3 5 7</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>1 3 5 7 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>1 3 5</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>2 4 6</span></button>
      </div>
      <div class="fb">偶數直接跳過；奇數 9 時 9 > 7 成立，break 離開，所以 9 不會印。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-str" data-lv="lv2">
    <div class="quiz"><div class="code-wrap" data-ex="dr-str"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;string.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[] = <span class="tk-st">"C++"</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-lb">strlen</span>(s), (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(s));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;cstring&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[] = <span class="tk-st">"C++"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">strlen</span>(s) &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(s) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 8 · 進階 · strlen 與 sizeof（第 7 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>3 3</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>4 4</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>3 4</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>4 3</span></button>
      </div>
      <div class="fb">"C++" 有 3 個字元，陣列還多一格放 '\0'，所以 sizeof 是 4。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-func" data-lv="lv3">
    <div class="quiz"><div class="code-wrap" data-ex="dr-func"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> f(<span class="tk-kw">int</span> *a, <span class="tk-kw">int</span> b)
{
    *a += b;
    <span class="tk-kw">return</span> *a * b;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">2</span>;
    <span class="tk-kw">int</span> y = f(&amp;x, <span class="tk-nu">3</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, x, y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> f(<span class="tk-kw">int</span> &amp;a, <span class="tk-kw">int</span> b)
{
    a += b;
    <span class="tk-kw">return</span> a * b;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">2</span>;
    <span class="tk-kw">int</span> y = f(x, <span class="tk-nu">3</span>);
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 9 · 挑戰 · 函式改到外面的變數（第 8 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>2 6</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>5 15</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>5 6</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>2 15</span></button>
      </div>
      <div class="fb">a 指到（或就是）x：x 變成 2 + 3 = 5，回傳 5 × 3 = 15。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-rec" data-lv="lv3">
    <div class="quiz"><div class="code-wrap" data-ex="dr-rec"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> g(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n &lt; <span class="tk-nu">10</span>) <span class="tk-kw">return</span> n;
    <span class="tk-kw">return</span> g(n / <span class="tk-nu">10</span>) + n % <span class="tk-nu">10</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, g(<span class="tk-nu">987</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> g(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n &lt; <span class="tk-nu">10</span>) <span class="tk-kw">return</span> n;
    <span class="tk-kw">return</span> g(n / <span class="tk-nu">10</span>) + n % <span class="tk-nu">10</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; g(<span class="tk-nu">987</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 10 · 挑戰 · 遞迴追蹤（第 8 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>987</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>24</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>18</span></button>
      </div>
      <div class="fb">g(987) = g(98) + 7 = g(9) + 8 + 7 = 9 + 8 + 7 = 24。這是各位數字和的遞迴寫法。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-pairs" data-lv="lv3">
    <div class="quiz"><div class="code-wrap" data-ex="dr-pairs"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> count = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = i + <span class="tk-nu">1</span>; j &lt; <span class="tk-nu">5</span>; j++) {
            count++;
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, count);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> count = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = i + <span class="tk-nu">1</span>; j &lt; <span class="tk-nu">5</span>; j++) {
            count++;
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; count &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 11 · 挑戰 · 巢狀迴圈次數（第 6 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>25</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>20</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>15</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">D</span><span>10</span></button>
      </div>
      <div class="fb">內圈從 i + 1 開始：4 + 3 + 2 + 1 + 0 = 10，也就是 5 個裡選 2 個的組合數。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-struct" data-lv="lv3">
    <div class="quiz"><div class="code-wrap" data-ex="dr-struct"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> { <span class="tk-kw">int</span> v; } Box;

<span class="tk-kw">void</span> addA(Box b)  { b.v += <span class="tk-nu">5</span>; }
<span class="tk-kw">void</span> addB(Box *b) { b-&gt;v += <span class="tk-nu">5</span>; }

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Box x = {<span class="tk-nu">10</span>};
    addA(x);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, x.v);
    addB(&amp;x);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, x.v);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Box { <span class="tk-kw">int</span> v; };

<span class="tk-kw">void</span> addA(Box b)  { b.v += <span class="tk-nu">5</span>; }
<span class="tk-kw">void</span> addB(Box &amp;b) { b.v += <span class="tk-nu">5</span>; }

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Box x = {<span class="tk-nu">10</span>};
    addA(x);
    <span class="tk-lb">cout</span> &lt;&lt; x.v &lt;&lt; <span class="tk-st">" "</span>;
    addB(x);
    <span class="tk-lb">cout</span> &lt;&lt; x.v &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 12 · 挑戰 · 結構傳值與傳位址（第 9 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>15 20</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>10 15</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>15 15</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>10 10</span></button>
      </div>
      <div class="fb">addA 拿到的是複本，x 不變仍是 10；addB 改的是 x 本人，變成 15。</div>
    </div><!--/quiz-->
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-bug-avg" data-lv="lv2">
    <div class="quiz"><div class="code-wrap" data-ex="dr-bug-avg"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">80</span>, b = <span class="tk-nu">75</span>, c = <span class="tk-nu">92</span>;
    <span class="tk-kw">double</span> avg = (a + b + c) / <span class="tk-nu">3</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%.2f\n"</span>, avg);       <span class="tk-cm">// 想要 82.33，結果呢？</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">80</span>, b = <span class="tk-nu">75</span>, c = <span class="tk-nu">92</span>;
    <span class="tk-kw">double</span> avg = (a + b + c) / <span class="tk-nu">3</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>) &lt;&lt; avg &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 想要 82.33，結果呢？</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">題 13 · 進階 · 找錯：平均怎麼不對（第 4、5 章）</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>82.33</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>82.00</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>82</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>編譯錯誤</span></button>
      </div>
      <div class="fb">(a + b + c) / 3 兩邊都是整數，先算出 82，再存進 double 變成 82.00。存進 double 不會讓前面的除法變成小數除法。</div>
    </div><!--/quiz-->
    <details class="ans"><summary>看修正後的程式</summary><div class="code-wrap" data-ex="dr-fix-avg"><div class="code-head"><span class="code-title">修正後</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">80</span>, b = <span class="tk-nu">75</span>, c = <span class="tk-nu">92</span>;
    <span class="tk-kw">double</span> avg = (a + b + c) / <span class="tk-nu">3.0</span>;   <span class="tk-cm">// 除以 3.0，變成小數除法</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%.2f\n"</span>, avg);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">80</span>, b = <span class="tk-nu">75</span>, c = <span class="tk-nu">92</span>;
    <span class="tk-kw">double</span> avg = (a + b + c) / <span class="tk-nu">3.0</span>;   <span class="tk-cm">// 除以 3.0，變成小數除法</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>) &lt;&lt; avg &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">82.33</pre></div></div></details>
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
  <div class="drill-item" id="d-dr-bug-sum" data-lv="lv2">
    <h4>題 14 · 進階 · 找錯：陣列加總（第 7 章）</h4>
    <p>想把 5 個數加起來，應該得到 35。這段程式有三個錯，先找出來再看答案。</p>
    <div class="code-wrap" data-ex="dr-bug-sum"><div class="code-head"><span class="code-title">題 14 · 找錯：陣列加總</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">3</span>, <span class="tk-nu">5</span>, <span class="tk-nu">7</span>, <span class="tk-nu">9</span>, <span class="tk-nu">11</span>};
    <span class="tk-kw">int</span> sum;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">5</span>; i++) {
        sum += a[i];
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, sum);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">3</span>, <span class="tk-nu">5</span>, <span class="tk-nu">7</span>, <span class="tk-nu">9</span>, <span class="tk-nu">11</span>};
    <span class="tk-kw">int</span> sum;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">5</span>; i++) {
        sum += a[i];
    }
    <span class="tk-lb">cout</span> &lt;&lt; sum &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行結果</div><p class="run-note">先不要執行：這段程式讀了不存在的格子，又用了沒有初值的變數，結果每次都可能不同。</p></div></div>
    <details class="ans"><summary>看答案</summary><p>1. <code>sum</code> 沒有初值，加上去的起點是不確定的數。2. 索引從 1 開始，漏掉 a[0]。3. <code>i &lt;= 5</code> 會讀到 a[5]，越界。</p><div class="code-wrap" data-ex="dr-fix-sum"><div class="code-head"><span class="code-title">修正後</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">3</span>, <span class="tk-nu">5</span>, <span class="tk-nu">7</span>, <span class="tk-nu">9</span>, <span class="tk-nu">11</span>};
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;                       <span class="tk-cm">// 錯 1：要先歸零</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {      <span class="tk-cm">// 錯 2、3：索引從 0 到 4</span>
        sum += a[i];
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, sum);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">5</span>] = {<span class="tk-nu">3</span>, <span class="tk-nu">5</span>, <span class="tk-nu">7</span>, <span class="tk-nu">9</span>, <span class="tk-nu">11</span>};
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;                       <span class="tk-cm">// 錯 1：要先歸零</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {      <span class="tk-cm">// 錯 2、3：索引從 0 到 4</span>
        sum += a[i];
    }
    <span class="tk-lb">cout</span> &lt;&lt; sum &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">35</pre></div></div></details>
      <div class="pcard rate"><span>掌握程度</span><button type="button" data-r="g">會了</button><button type="button" data-r="m">不太熟</button><button type="button" data-r="b">不會</button></div>
  </div>
</section>
`.trim());
