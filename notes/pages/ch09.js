window.registerStudyPage(String.raw`
<section class="page" id="ch9">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 09 · 結構及類別</div>
    <h2 class="pt">09 · 結構及類別</h2>
    <p class="lead">一位學生有姓名、學號、成績，型別都不一樣，陣列裝不下。結構讓你自己定義「學生」這種型別。C++ 再往前一步，把資料和操作它的函式包成類別。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch9-1" data-toc="9-1 結構"><span class="sec-no">9-1</span>結構</h3>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">DEFINE</span><code>struct Student { ... };</code></div><div class="concept-desc"><p>定義一種新型別，裡面每一項叫<b>成員</b>。只是設計圖，還沒有真的變數。結尾要分號。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">VARIABLE</span><span class="only-c"><code>struct Student s;</code></span><span class="only-cpp"><code>Student s;</code></span></div><div class="concept-desc"><p>用這個型別宣告變數。<span class="only-c">C 要連 <code>struct</code> 一起寫，嫌麻煩可以用 typedef。</span><span class="only-cpp">C++ 直接寫型別名字就好。</span></p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">MEMBER</span><code>s.score</code></div><div class="concept-desc"><p>用 <code>.</code> 取出成員，用法和一般變數一樣。</p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch9-struct"><div class="code-head"><span class="code-title">定義結構、使用成員</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">struct</span> Student {             <span class="tk-cm">// 定義一種新的型別：把相關的資料綁在一起</span>
    <span class="tk-kw">char</span> name[<span class="tk-nu">20</span>];
    <span class="tk-kw">int</span> id;
    <span class="tk-kw">int</span> score;
};                           <span class="tk-cm">// 注意這個分號</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">struct</span> Student s = {<span class="tk-st">"Amy"</span>, <span class="tk-nu">101</span>, <span class="tk-nu">88</span>};    <span class="tk-cm">// C 要寫 struct Student</span>

    <span class="tk-lb">printf</span>(<span class="tk-st">"%s %d %d\n"</span>, s.name, s.id, s.score);   <span class="tk-cm">// 用 . 取出成員</span>
    s.score = s.score + <span class="tk-nu">5</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"new score: %d\n"</span>, s.score);
    <span class="tk-lb">printf</span>(<span class="tk-st">"size: %d bytes\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(s));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Student {             <span class="tk-cm">// 定義一種新的型別：把相關的資料綁在一起</span>
    <span class="tk-lb">string</span> name;             <span class="tk-cm">// C++ 可以直接用 string</span>
    <span class="tk-kw">int</span> id;
    <span class="tk-kw">int</span> score;
};                           <span class="tk-cm">// 注意這個分號</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Student s = {<span class="tk-st">"Amy"</span>, <span class="tk-nu">101</span>, <span class="tk-nu">88</span>};           <span class="tk-cm">// C++ 不用再寫 struct</span>

    <span class="tk-lb">cout</span> &lt;&lt; s.name &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; s.id &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; s.score &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 用 . 取出成員</span>
    s.score = s.score + <span class="tk-nu">5</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"new score: "</span> &lt;&lt; s.score &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out only-c">Amy 101 88
new score: 93
size: 28 bytes</pre><pre class="run-out only-cpp">Amy 101 88
new score: 93</pre></div></div>
    <p class="only-c">C 的字串成員用字元陣列，初始化時可以直接給字串；但之後要改名字得用 <code>strcpy(s.name, "Ben")</code>，不能寫 <code>s.name = "Ben"</code>。</p>
    <p class="only-cpp">C++ 的字串成員用 string，之後可以直接寫 <code>s.name = "Ben";</code>。</p>
    <h4>結構陣列</h4>
    <p>一整班的資料就是「結構的陣列」：<code>cls[i].score</code> 是第 i 位同學的成績。</p>
    <div class="code-wrap" data-ex="ch9-array"><div class="code-head"><span class="code-title">結構陣列：一整班的資料</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">struct</span> Student {
    <span class="tk-kw">char</span> name[<span class="tk-nu">20</span>];
    <span class="tk-kw">int</span> score;
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">struct</span> Student cls[<span class="tk-nu">4</span>] = {
        {<span class="tk-st">"Amy"</span>, <span class="tk-nu">88</span>}, {<span class="tk-st">"Ben"</span>, <span class="tk-nu">72</span>}, {<span class="tk-st">"Cindy"</span>, <span class="tk-nu">95</span>}, {<span class="tk-st">"Dan"</span>, <span class="tk-nu">64</span>}
    };
    <span class="tk-kw">int</span> best = <span class="tk-nu">0</span>, sum = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">4</span>; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%-6s %3d\n"</span>, cls[i].name, cls[i].score);   <span class="tk-cm">// %-6s：靠左、占 6 格</span>
        sum += cls[i].score;
        <span class="tk-kw">if</span> (cls[i].score &gt; cls[best].score) best = i;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"average %.2f, top: %s\n"</span>, sum / <span class="tk-nu">4.0</span>, cls[best].name);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Student {
    <span class="tk-lb">string</span> name;
    <span class="tk-kw">int</span> score;
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Student cls[<span class="tk-nu">4</span>] = {
        {<span class="tk-st">"Amy"</span>, <span class="tk-nu">88</span>}, {<span class="tk-st">"Ben"</span>, <span class="tk-nu">72</span>}, {<span class="tk-st">"Cindy"</span>, <span class="tk-nu">95</span>}, {<span class="tk-st">"Dan"</span>, <span class="tk-nu">64</span>}
    };
    <span class="tk-kw">int</span> best = <span class="tk-nu">0</span>, sum = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">4</span>; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; left &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">6</span>) &lt;&lt; cls[i].name &lt;&lt; <span class="tk-st">" "</span>        <span class="tk-cm">// left：靠左</span>
             &lt;&lt; right &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">3</span>) &lt;&lt; cls[i].score &lt;&lt; <span class="tk-lb">endl</span>;
        sum += cls[i].score;
        <span class="tk-kw">if</span> (cls[i].score &gt; cls[best].score) best = i;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"average "</span> &lt;&lt; sum / <span class="tk-nu">4.0</span> &lt;&lt; <span class="tk-st">", top: "</span> &lt;&lt; cls[best].name &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Amy     88
Ben     72
Cindy   95
Dan     64
average 79.75, top: Cindy</pre></div></div>
    <h4>結構指標與 -&gt;</h4>
    <p>有指向結構的指標 p 時，<code>p-&gt;x</code> 就是 <code>(*p).x</code> 的簡寫。結構傳進函式、又要改它的時候最常看到。</p>
    <div class="code-wrap" data-ex="ch9-arrow"><div class="code-head"><span class="code-title">結構指標與 -&gt; 運算子</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">struct</span> Point {
    <span class="tk-kw">int</span> x, y;
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">struct</span> Point a = {<span class="tk-nu">3</span>, <span class="tk-nu">4</span>};
    <span class="tk-kw">struct</span> Point *p = &amp;a;

    (*p).x = <span class="tk-nu">10</span>;          <span class="tk-cm">// 先 *p 拿到結構，再取 x；括號不能省</span>
    p-&gt;y = <span class="tk-nu">20</span>;            <span class="tk-cm">// 同樣意思的簡寫，比較常用</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"(%d, %d)\n"</span>, a.x, a.y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Point {
    <span class="tk-kw">int</span> x, y;
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Point a = {<span class="tk-nu">3</span>, <span class="tk-nu">4</span>};
    Point *p = &amp;a;

    (*p).x = <span class="tk-nu">10</span>;          <span class="tk-cm">// 先 *p 拿到結構，再取 x；括號不能省</span>
    p-&gt;y = <span class="tk-nu">20</span>;            <span class="tk-cm">// 同樣意思的簡寫，比較常用</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"("</span> &lt;&lt; a.x &lt;&lt; <span class="tk-st">", "</span> &lt;&lt; a.y &lt;&lt; <span class="tk-st">")"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">(10, 20)</pre></div></div>
    <h4>typedef 與結構當參數</h4>
    <div class="code-wrap" data-ex="ch9-typedef"><div class="code-head"><span class="code-title">typedef 與結構當參數</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;math.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {          <span class="tk-cm">// typedef：之後直接寫 Point 就好</span>
    <span class="tk-kw">double</span> x, y;
} Point;

<span class="tk-kw">double</span> dist(Point a, Point b)          <span class="tk-cm">// 傳值：拿到複本</span>
{
    <span class="tk-kw">double</span> dx = a.x - b.x, dy = a.y - b.y;
    <span class="tk-kw">return</span> <span class="tk-lb">sqrt</span>(dx * dx + dy * dy);
}

<span class="tk-kw">void</span> moveBy(Point *p, <span class="tk-kw">double</span> dx, <span class="tk-kw">double</span> dy)   <span class="tk-cm">// 要改原本的點：傳位址</span>
{
    p-&gt;x += dx;
    p-&gt;y += dy;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Point a = {<span class="tk-nu">0</span>, <span class="tk-nu">0</span>}, b = {<span class="tk-nu">3</span>, <span class="tk-nu">4</span>};
    <span class="tk-lb">printf</span>(<span class="tk-st">"dist = %.1f\n"</span>, dist(a, b));
    moveBy(&amp;a, <span class="tk-nu">3</span>, <span class="tk-nu">0</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"a = (%.1f, %.1f), dist = %.1f\n"</span>, a.x, a.y, dist(a, b));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-pp">#include &lt;cmath&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Point {            <span class="tk-cm">// C++ 定義完就能直接用 Point，不需要 typedef</span>
    <span class="tk-kw">double</span> x, y;
};

<span class="tk-kw">double</span> dist(Point a, Point b)          <span class="tk-cm">// 傳值：拿到複本</span>
{
    <span class="tk-kw">double</span> dx = a.x - b.x, dy = a.y - b.y;
    <span class="tk-kw">return</span> <span class="tk-lb">sqrt</span>(dx * dx + dy * dy);
}

<span class="tk-kw">void</span> moveBy(Point &amp;p, <span class="tk-kw">double</span> dx, <span class="tk-kw">double</span> dy)   <span class="tk-cm">// 要改原本的點：傳參考</span>
{
    p.x += dx;
    p.y += dy;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Point a = {<span class="tk-nu">0</span>, <span class="tk-nu">0</span>}, b = {<span class="tk-nu">3</span>, <span class="tk-nu">4</span>};
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"dist = "</span> &lt;&lt; dist(a, b) &lt;&lt; <span class="tk-lb">endl</span>;
    moveBy(a, <span class="tk-nu">3</span>, <span class="tk-nu">0</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a = ("</span> &lt;&lt; a.x &lt;&lt; <span class="tk-st">", "</span> &lt;&lt; a.y &lt;&lt; <span class="tk-st">"), dist = "</span> &lt;&lt; dist(a, b) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">dist = 5.0
a = (3.0, 0.0), dist = 4.0</pre></div></div>
    <ul>
      <li>結構可以整個傳進函式、整個回傳、用 <code>=</code> 整個複製（陣列不行）。</li>
      <li>傳進函式是<b>複本</b>，要改原本的結構，<span class="only-c">傳位址並用 <code>-&gt;</code></span><span class="only-cpp">傳參考（也可以傳位址並用 <code>-&gt;</code>）</span>。</li>
      <li class="only-c"><code>typedef struct { ... } Point;</code> 讓之後可以只寫 <code>Point</code>。很多教材都這樣寫。</li>
    </ul>

    <h3 id="ch9-2" data-toc="9-2 類別（選讀）"><span class="sec-no">9-2</span>類別（選讀）</h3>
    <p>類別（class）是 C++ 才有的。C 語言版的同學可以看看 C 怎麼用「結構 ＋ 函式」做到差不多的事，切換到 C++ 再看類別的寫法，會比較容易懂兩者的差別。</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">CLASS</span>類別</div><div class="concept-desc"><p>資料（成員變數）加上操作它的函式（成員函式），包成一個型別。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">OBJECT</span>物件</div><div class="concept-desc"><p>用類別宣告出來的變數。類別是設計圖，物件是照圖做出來的東西。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">ACCESS</span><code>private</code> / <code>public</code></div><div class="concept-desc"><p>private 的成員只有自己的成員函式能碰；public 的成員外面也能用。這叫<b>封裝</b>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">CONSTRUCTOR</span>建構子</div><div class="concept-desc"><p>和類別同名、沒有回傳型別的函式，建立物件時自動執行，用來設定初值。</p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch9-class"><div class="code-head"><span class="code-title">類別：資料和操作包在一起</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-cm">/* C 沒有類別：用結構放資料，再寫一組函式去操作它 */</span>
<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">char</span> owner[<span class="tk-nu">20</span>];
    <span class="tk-kw">int</span> balance;
} Account;

<span class="tk-kw">void</span> deposit(Account *a, <span class="tk-kw">int</span> amount)
{
    <span class="tk-kw">if</span> (amount &gt; <span class="tk-nu">0</span>) a-&gt;balance += amount;
}

<span class="tk-kw">int</span> withdraw(Account *a, <span class="tk-kw">int</span> amount)       <span class="tk-cm">// 成功回傳 1</span>
{
    <span class="tk-kw">if</span> (amount &lt;= <span class="tk-nu">0</span> || amount &gt; a-&gt;balance) <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
    a-&gt;balance -= amount;
    <span class="tk-kw">return</span> <span class="tk-nu">1</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Account acc = {<span class="tk-st">"Amy"</span>, <span class="tk-nu">0</span>};
    deposit(&amp;acc, <span class="tk-nu">500</span>);
    withdraw(&amp;acc, <span class="tk-nu">200</span>);
    <span class="tk-kw">if</span> (!withdraw(&amp;acc, <span class="tk-nu">1000</span>)) <span class="tk-lb">printf</span>(<span class="tk-st">"not enough money\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s: %d\n"</span>, acc.owner, acc.balance);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">class</span> Account {
<span class="tk-kw">private</span>:                       <span class="tk-cm">// 外面碰不到，只有成員函式能改</span>
    <span class="tk-lb">string</span> owner;
    <span class="tk-kw">int</span> balance;
<span class="tk-kw">public</span>:                        <span class="tk-cm">// 外面可以呼叫的部分</span>
    Account(<span class="tk-lb">string</span> name)       <span class="tk-cm">// 建構子：建立物件時自動執行</span>
    {
        owner = name;
        balance = <span class="tk-nu">0</span>;
    }
    <span class="tk-kw">void</span> deposit(<span class="tk-kw">int</span> amount)
    {
        <span class="tk-kw">if</span> (amount &gt; <span class="tk-nu">0</span>) balance += amount;
    }
    <span class="tk-kw">bool</span> withdraw(<span class="tk-kw">int</span> amount)
    {
        <span class="tk-kw">if</span> (amount &lt;= <span class="tk-nu">0</span> || amount &gt; balance) <span class="tk-kw">return</span> <span class="tk-kw">false</span>;
        balance -= amount;
        <span class="tk-kw">return</span> <span class="tk-kw">true</span>;
    }
    <span class="tk-kw">void</span> show()
    {
        <span class="tk-lb">cout</span> &lt;&lt; owner &lt;&lt; <span class="tk-st">": "</span> &lt;&lt; balance &lt;&lt; <span class="tk-lb">endl</span>;
    }
};                             <span class="tk-cm">// 和 struct 一樣要分號</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Account acc(<span class="tk-st">"Amy"</span>);        <span class="tk-cm">// 建立物件，建構子把餘額設為 0</span>
    acc.deposit(<span class="tk-nu">500</span>);          <span class="tk-cm">// 用 . 呼叫成員函式</span>
    acc.withdraw(<span class="tk-nu">200</span>);
    <span class="tk-kw">if</span> (!acc.withdraw(<span class="tk-nu">1000</span>)) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"not enough money"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    acc.show();
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">not enough money
Amy: 300</pre></div></div>
    <div class="tw"><table>
      <thead><tr><th></th><th>C：結構 ＋ 函式</th><th>C++：類別</th></tr></thead>
      <tbody>
        <tr><td>存錢</td><td><code>deposit(&amp;acc, 500);</code></td><td><code>acc.deposit(500);</code></td></tr>
        <tr><td>設定初值</td><td>宣告時自己給 <code>{"Amy", 0}</code></td><td>建構子自動執行</td></tr>
        <tr><td>保護餘額</td><td>做不到，誰都能改 <code>acc.balance</code></td><td><code>private</code> 擋住</td></tr>
      </tbody>
    </table></div>
    <h4>private 的用處</h4>
    <div class="code-wrap" data-ex="ch9-private"><div class="code-head"><span class="code-title">private 的用處</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">char</span> owner[<span class="tk-nu">20</span>];
    <span class="tk-kw">int</span> balance;
} Account;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Account acc = {<span class="tk-st">"Amy"</span>, <span class="tk-nu">300</span>};
    acc.balance = -<span class="tk-nu">999</span>;          <span class="tk-cm">// C 的結構擋不住：任何人都能亂改</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s: %d\n"</span>, acc.owner, acc.balance);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">class</span> Account {
<span class="tk-kw">private</span>:
    <span class="tk-kw">int</span> balance;
<span class="tk-kw">public</span>:
    Account() { balance = <span class="tk-nu">300</span>; }
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Account acc;
    acc.balance = -<span class="tk-nu">999</span>;          <span class="tk-cm">// 錯：balance 是 private</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run only-c"><div class="run-lab">執行畫面</div><pre class="run-out">Amy: -999</pre><p class="run-note">編譯和執行都沒問題，餘額被改成負的，沒有任何保護。</p></div><div class="run run-fail only-cpp"><div class="run-lab">編譯結果</div><pre>main.cpp:14:9: error: 'int Account::balance' is private within this context</pre><p class="run-note">編譯器直接擋下來：balance 是 private，只能透過類別自己的 public 函式（像上面 Account 的 deposit、withdraw）去改，而那些函式會檢查金額。</p></div></div>
    <div class="note"><span class="note-lab">struct 和 class 在 C++ 的差別</span><p>C++ 的 struct 其實也能放成員函式。唯一的差別是預設權限：struct 預設 public，class 預設 private。習慣上，單純放資料用 struct，有操作和保護需求用 class。</p></div>

    <h3 id="ch9-3" data-toc="9-3 物件導向程式設計實例（選讀）"><span class="sec-no">9-3</span>物件導向程式設計實例（選讀）</h3>
    <p>物件導向的想法是：先找出問題裡有哪些「東西」，每個東西有什麼資料、能做什麼事，再寫成類別。三個例子在「② 例題與實作」：</p>
    <ul>
      <li><a href="#ex9-1" data-jump="ex9-1">例 9-1 依分數排序學生</a>（結構，兩種語言都適用）</li>
      <li><a href="#ex9-2" data-jump="ex9-2">例 9-2 長方形類別</a></li>
      <li><a href="#ex9-3" data-jump="ex9-3">例 9-3 計數器物件</a></li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch9-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex9-1">
      <div class="hd"><span>例 9-1 · 依分數排序學生</span><span class="ex-meta">結構陣列 ＋ 排序</span></div>
      <div class="bd">
        <div class="prob">5 位同學的姓名和成績，由高到低排出名次。</div>
        <div class="step"><span class="step-no">STEP 1</span>如果姓名和成績分開放兩個陣列，交換成績時還要記得交換姓名，很容易漏。用結構就能整筆一起換。</div>
        <div class="step"><span class="step-no">STEP 2</span>沿用第 7 章的氣泡排序，比較 <code>.score</code>，交換整個結構。由高到低，所以條件改成 <code>&lt;</code>。
          <div class="code-wrap" data-ex="ch9-sort"><div class="code-head"><span class="code-title">例 9-1 依分數排序學生</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">char</span> name[<span class="tk-nu">20</span>];
    <span class="tk-kw">int</span> score;
} Student;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Student s[<span class="tk-nu">5</span>] = {{<span class="tk-st">"Amy"</span>, <span class="tk-nu">88</span>}, {<span class="tk-st">"Ben"</span>, <span class="tk-nu">72</span>}, {<span class="tk-st">"Cindy"</span>, <span class="tk-nu">95</span>}, {<span class="tk-st">"Dan"</span>, <span class="tk-nu">64</span>}, {<span class="tk-st">"Eva"</span>, <span class="tk-nu">81</span>}};
    <span class="tk-kw">int</span> n = <span class="tk-nu">5</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n - <span class="tk-nu">1</span>; i++) {             <span class="tk-cm">// 第 7 章的氣泡排序</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">0</span>; j &lt; n - <span class="tk-nu">1</span> - i; j++) {
            <span class="tk-kw">if</span> (s[j].score &lt; s[j + <span class="tk-nu">1</span>].score) {    <span class="tk-cm">// 由高到低：前面比較小就換</span>
                Student t = s[j];                 <span class="tk-cm">// 整個結構可以一次指定</span>
                s[j] = s[j + <span class="tk-nu">1</span>];
                s[j + <span class="tk-nu">1</span>] = t;
            }
        }
    }
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d. %-6s %d\n"</span>, i + <span class="tk-nu">1</span>, s[i].name, s[i].score);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Student {
    <span class="tk-lb">string</span> name;
    <span class="tk-kw">int</span> score;
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Student s[<span class="tk-nu">5</span>] = {{<span class="tk-st">"Amy"</span>, <span class="tk-nu">88</span>}, {<span class="tk-st">"Ben"</span>, <span class="tk-nu">72</span>}, {<span class="tk-st">"Cindy"</span>, <span class="tk-nu">95</span>}, {<span class="tk-st">"Dan"</span>, <span class="tk-nu">64</span>}, {<span class="tk-st">"Eva"</span>, <span class="tk-nu">81</span>}};
    <span class="tk-kw">int</span> n = <span class="tk-nu">5</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n - <span class="tk-nu">1</span>; i++) {             <span class="tk-cm">// 第 7 章的氣泡排序</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">0</span>; j &lt; n - <span class="tk-nu">1</span> - i; j++) {
            <span class="tk-kw">if</span> (s[j].score &lt; s[j + <span class="tk-nu">1</span>].score) {    <span class="tk-cm">// 由高到低：前面比較小就換</span>
                Student t = s[j];                 <span class="tk-cm">// 整個結構可以一次指定</span>
                s[j] = s[j + <span class="tk-nu">1</span>];
                s[j + <span class="tk-nu">1</span>] = t;
            }
        }
    }
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; i + <span class="tk-nu">1</span> &lt;&lt; <span class="tk-st">". "</span> &lt;&lt; left &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">6</span>) &lt;&lt; s[i].name &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; s[i].score &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1. Cindy  95
2. Amy    88
3. Eva    81
4. Ben    72
5. Dan    64</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex9-2">
      <div class="hd"><span>例 9-2 · 長方形類別</span><span class="ex-meta">建構子</span></div>
      <div class="bd">
        <div class="prob">長方形有寬和高，能算面積和周長；寬高不能是負的。</div>
        <div class="step"><span class="step-no">STEP 1</span>資料：w、h（private）。能做的事：area()、perimeter()（public）。</div>
        <div class="step"><span class="step-no">STEP 2</span>在建構子裡檢查負數，之後就不可能出現不合理的長方形。<span class="only-c">C 版本用一個 makeRect 函式代替建構子，但沒辦法強迫別人一定要用它。</span>
          <div class="code-wrap" data-ex="ch9-rect"><div class="code-head"><span class="code-title">例 9-2 長方形：建構子與成員函式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">int</span> w, h;
} Rect;

Rect makeRect(<span class="tk-kw">int</span> w, <span class="tk-kw">int</span> h)          <span class="tk-cm">// 代替建構子：負數一律改成 0</span>
{
    Rect r;
    r.w = (w &gt; <span class="tk-nu">0</span>) ? w : <span class="tk-nu">0</span>;
    r.h = (h &gt; <span class="tk-nu">0</span>) ? h : <span class="tk-nu">0</span>;
    <span class="tk-kw">return</span> r;
}

<span class="tk-kw">int</span> area(Rect r)      { <span class="tk-kw">return</span> r.w * r.h; }
<span class="tk-kw">int</span> perimeter(Rect r) { <span class="tk-kw">return</span> <span class="tk-nu">2</span> * (r.w + r.h); }

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Rect a = makeRect(<span class="tk-nu">4</span>, <span class="tk-nu">3</span>), b = makeRect(<span class="tk-nu">5</span>, -<span class="tk-nu">2</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"a: area %d, perimeter %d\n"</span>, area(a), perimeter(a));
    <span class="tk-lb">printf</span>(<span class="tk-st">"b: area %d, perimeter %d\n"</span>, area(b), perimeter(b));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">class</span> Rect {
<span class="tk-kw">private</span>:
    <span class="tk-kw">int</span> w, h;
<span class="tk-kw">public</span>:
    Rect(<span class="tk-kw">int</span> width, <span class="tk-kw">int</span> height)      <span class="tk-cm">// 建構子：負數一律改成 0</span>
    {
        w = (width &gt; <span class="tk-nu">0</span>) ? width : <span class="tk-nu">0</span>;
        h = (height &gt; <span class="tk-nu">0</span>) ? height : <span class="tk-nu">0</span>;
    }
    <span class="tk-kw">int</span> area()      { <span class="tk-kw">return</span> w * h; }
    <span class="tk-kw">int</span> perimeter() { <span class="tk-kw">return</span> <span class="tk-nu">2</span> * (w + h); }
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Rect a(<span class="tk-nu">4</span>, <span class="tk-nu">3</span>), b(<span class="tk-nu">5</span>, -<span class="tk-nu">2</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a: area "</span> &lt;&lt; a.area() &lt;&lt; <span class="tk-st">", perimeter "</span> &lt;&lt; a.perimeter() &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"b: area "</span> &lt;&lt; b.area() &lt;&lt; <span class="tk-st">", perimeter "</span> &lt;&lt; b.perimeter() &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">a: area 12, perimeter 14
b: area 0, perimeter 10</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex9-3">
      <div class="hd"><span>例 9-3 · 計數器物件</span><span class="ex-meta">封裝</span></div>
      <div class="bd">
        <div class="prob">做一個按鈕計數器，數到上限後再按一下就歸零（像電子科常見的計數電路）。</div>
        <div class="step"><span class="step-no">STEP 1</span>count 只能透過 press() 改，外面只能用 value() 讀，所以 count 永遠不會超過上限。
          <div class="code-wrap" data-ex="ch9-counter"><div class="code-head"><span class="code-title">例 9-3 計數器物件</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">int</span> count, limit;
} Counter;

<span class="tk-kw">void</span> press(Counter *c)
{
    c-&gt;count++;
    <span class="tk-kw">if</span> (c-&gt;count &gt; c-&gt;limit) c-&gt;count = <span class="tk-nu">0</span>;   <span class="tk-cm">// 超過上限歸零</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Counter c = {<span class="tk-nu">0</span>, <span class="tk-nu">3</span>};
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">6</span>; i++) {
        press(&amp;c);
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, c.count);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">class</span> Counter {
<span class="tk-kw">private</span>:
    <span class="tk-kw">int</span> count, limit;
<span class="tk-kw">public</span>:
    Counter(<span class="tk-kw">int</span> limitMax) { count = <span class="tk-nu">0</span>; limit = limitMax; }
    <span class="tk-kw">void</span> press()
    {
        count++;
        <span class="tk-kw">if</span> (count &gt; limit) count = <span class="tk-nu">0</span>;        <span class="tk-cm">// 超過上限歸零</span>
    }
    <span class="tk-kw">int</span> value() { <span class="tk-kw">return</span> count; }
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Counter c(<span class="tk-nu">3</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">6</span>; i++) {
        c.press();
        <span class="tk-lb">cout</span> &lt;&lt; c.value() &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1 2 3 0 1 2 </pre></div></div></div>
      </div>
    </div>

    <h3 id="ch9-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 9-1</span>定義「時間」結構（時、分），寫一個函式把時間往後加幾分鐘，超過 24 點要從 0 點算起。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch9-ans-time"><div class="code-head"><span class="code-title">練習 9-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">int</span> h, m;
} Time;

Time addMinutes(Time t, <span class="tk-kw">int</span> mins)
{
    <span class="tk-kw">int</span> total = t.h * <span class="tk-nu">60</span> + t.m + mins;     <span class="tk-cm">// 先全部換成分鐘</span>
    t.h = (total / <span class="tk-nu">60</span>) % <span class="tk-nu">24</span>;
    t.m = total % <span class="tk-nu">60</span>;
    <span class="tk-kw">return</span> t;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Time t = {<span class="tk-nu">22</span>, <span class="tk-nu">45</span>};
    Time u = addMinutes(t, <span class="tk-nu">100</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%02d:%02d -&gt; %02d:%02d\n"</span>, t.h, t.m, u.h, u.m);   <span class="tk-cm">// %02d：不足兩位補 0</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Time {
    <span class="tk-kw">int</span> h, m;
};

Time addMinutes(Time t, <span class="tk-kw">int</span> mins)
{
    <span class="tk-kw">int</span> total = t.h * <span class="tk-nu">60</span> + t.m + mins;     <span class="tk-cm">// 先全部換成分鐘</span>
    t.h = (total / <span class="tk-nu">60</span>) % <span class="tk-nu">24</span>;
    t.m = total % <span class="tk-nu">60</span>;
    <span class="tk-kw">return</span> t;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Time t = {<span class="tk-nu">22</span>, <span class="tk-nu">45</span>};
    Time u = addMinutes(t, <span class="tk-nu">100</span>);
    <span class="tk-lb">cout</span> &lt;&lt; setfill(<span class="tk-st">'0'</span>)                    <span class="tk-cm">// 不足兩位補 0</span>
         &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; t.h &lt;&lt; <span class="tk-st">":"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; t.m &lt;&lt; <span class="tk-st">" -&gt; "</span>
         &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; u.h &lt;&lt; <span class="tk-st">":"</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">2</span>) &lt;&lt; u.m &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">22:45 -&gt; 00:25</pre></div></div></details>
    <p class="task"><span class="task-no">練習 9-2</span>用結構陣列存 5 位同學，列出不及格的人，最後印出幾人及格。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch9-ans-pass"><div class="code-head"><span class="code-title">練習 9-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> {
    <span class="tk-kw">char</span> name[<span class="tk-nu">20</span>];
    <span class="tk-kw">int</span> score;
} Student;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Student cls[<span class="tk-nu">5</span>] = {{<span class="tk-st">"Amy"</span>, <span class="tk-nu">88</span>}, {<span class="tk-st">"Ben"</span>, <span class="tk-nu">52</span>}, {<span class="tk-st">"Cindy"</span>, <span class="tk-nu">95</span>}, {<span class="tk-st">"Dan"</span>, <span class="tk-nu">59</span>}, {<span class="tk-st">"Eva"</span>, <span class="tk-nu">61</span>}};
    <span class="tk-kw">int</span> fail = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {
        <span class="tk-kw">if</span> (cls[i].score &lt; <span class="tk-nu">60</span>) {
            <span class="tk-lb">printf</span>(<span class="tk-st">"%s needs help (%d)\n"</span>, cls[i].name, cls[i].score);
            fail++;
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d of 5 passed\n"</span>, <span class="tk-nu">5</span> - fail);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Student {
    <span class="tk-lb">string</span> name;
    <span class="tk-kw">int</span> score;
};

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Student cls[<span class="tk-nu">5</span>] = {{<span class="tk-st">"Amy"</span>, <span class="tk-nu">88</span>}, {<span class="tk-st">"Ben"</span>, <span class="tk-nu">52</span>}, {<span class="tk-st">"Cindy"</span>, <span class="tk-nu">95</span>}, {<span class="tk-st">"Dan"</span>, <span class="tk-nu">59</span>}, {<span class="tk-st">"Eva"</span>, <span class="tk-nu">61</span>}};
    <span class="tk-kw">int</span> fail = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {
        <span class="tk-kw">if</span> (cls[i].score &lt; <span class="tk-nu">60</span>) {
            <span class="tk-lb">cout</span> &lt;&lt; cls[i].name &lt;&lt; <span class="tk-st">" needs help ("</span> &lt;&lt; cls[i].score &lt;&lt; <span class="tk-st">")"</span> &lt;&lt; <span class="tk-lb">endl</span>;
            fail++;
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-nu">5</span> - fail &lt;&lt; <span class="tk-st">" of 5 passed"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Ben needs help (52)
Dan needs help (59)
3 of 5 passed</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch9-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q9-copy"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> { <span class="tk-kw">int</span> a, b; } Pair;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Pair p = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>};
    Pair q = p;
    q.a = <span class="tk-nu">9</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, p.a, q.a);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Pair { <span class="tk-kw">int</span> a, b; };

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Pair p = {<span class="tk-nu">1</span>, <span class="tk-nu">2</span>};
    Pair q = p;
    q.a = <span class="tk-nu">9</span>;
    <span class="tk-lb">cout</span> &lt;&lt; p.a &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; q.a &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 結構複製</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>9 9</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>1 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>1 1</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>編譯錯誤</span></button>
      </div>
      <div class="fb">q = p 是把整個結構複製一份，之後改 q 不會影響 p。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q9-arrow"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">typedef</span> <span class="tk-kw">struct</span> { <span class="tk-kw">int</span> x, y; } Point;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Point pts[<span class="tk-nu">3</span>] = {{<span class="tk-nu">1</span>, <span class="tk-nu">2</span>}, {<span class="tk-nu">3</span>, <span class="tk-nu">4</span>}, {<span class="tk-nu">5</span>, <span class="tk-nu">6</span>}};
    Point *p = pts + <span class="tk-nu">1</span>;
    p-&gt;x = p-&gt;x + p-&gt;y;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, pts[<span class="tk-nu">1</span>].x + pts[<span class="tk-nu">2</span>].y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">struct</span> Point { <span class="tk-kw">int</span> x, y; };

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    Point pts[<span class="tk-nu">3</span>] = {{<span class="tk-nu">1</span>, <span class="tk-nu">2</span>}, {<span class="tk-nu">3</span>, <span class="tk-nu">4</span>}, {<span class="tk-nu">5</span>, <span class="tk-nu">6</span>}};
    Point *p = pts + <span class="tk-nu">1</span>;
    p-&gt;x = p-&gt;x + p-&gt;y;
    <span class="tk-lb">cout</span> &lt;&lt; pts[<span class="tk-nu">1</span>].x + pts[<span class="tk-nu">2</span>].y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · 結構指標</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>11</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>13</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>15</span></button>
      </div>
      <div class="fb">p 指向 pts[1]，把它的 x 改成 3 + 4 = 7。pts[2].y 是 6，合計 13。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 03 · 語法</div>
      <p>p 是指向結構的指標，下面哪一個和 <code>p-&gt;age</code> 意思相同？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>*p.age</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>(*p).age</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>&amp;p.age</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>p.age</span></button>
      </div>
      <div class="fb">. 的優先順序比 * 高，*p.age 會被當成 *(p.age)，所以一定要加括號。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 04 · 類別觀念（C++）</div>
      <p>關於建構子，哪一句正確？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>要寫回傳型別 void</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>要在 main 裡手動呼叫</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>名字和類別相同，建立物件時自動執行</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>只能放在 private 區</span></button>
      </div>
      <div class="fb">建構子沒有回傳型別，名字和類別一樣，宣告物件時自動執行。通常放在 public，否則外面無法建立物件。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch9">我讀完本章了</button><a href="game.html#ch9" target="_blank" rel="noopener">到遊戲練習第 9 章</a><a href="#cheat" data-go="cheat">接著看：速查與常見錯誤</a></div>
  </div>
</section>
`.trim());
