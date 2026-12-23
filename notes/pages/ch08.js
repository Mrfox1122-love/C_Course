window.registerStudyPage(String.raw`
<section class="page" id="ch8">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 08 · 公用函式及函式</div>
    <h2 class="pt">08 · 公用函式及函式</h2>
    <p class="lead">函式是一段有名字、可以重複呼叫的程式。先學怎麼用別人寫好的（公用函式），再學自己寫。程式一長，就要靠函式把它切成好讀的小塊。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch8-1" data-toc="8-1 公用函式"><span class="sec-no">8-1</span>公用函式</h3>
    <p>編譯器附了很多寫好的函式，分放在不同的標頭檔。<code>#include</code> 對應的檔案就能用。</p>
    <div class="tw"><table>
      <thead><tr><th>用途</th><th>C 標頭檔</th><th>C++ 標頭檔</th><th>常用函式</th></tr></thead>
      <tbody>
        <tr><td>數學</td><td><code>&lt;math.h&gt;</code></td><td><code>&lt;cmath&gt;</code></td><td><code>sqrt pow fabs ceil floor</code></td></tr>
        <tr><td>亂數、雜項</td><td><code>&lt;stdlib.h&gt;</code></td><td><code>&lt;cstdlib&gt;</code></td><td><code>rand srand abs</code></td></tr>
        <tr><td>時間</td><td><code>&lt;time.h&gt;</code></td><td><code>&lt;ctime&gt;</code></td><td><code>time</code></td></tr>
        <tr><td>字元判斷</td><td><code>&lt;ctype.h&gt;</code></td><td><code>&lt;cctype&gt;</code></td><td><code>isdigit isalpha toupper tolower</code></td></tr>
        <tr><td>字串</td><td><code>&lt;string.h&gt;</code></td><td><code>&lt;string&gt;</code>（string 型別）</td><td class="only-c"><code>strlen strcpy strcat strcmp</code></td><td class="only-cpp"><code>.length() + == =</code></td></tr>
      </tbody>
    </table></div>
    <p class="only-cpp">C++ 的標頭檔規則：把 C 的 <code>xxx.h</code> 去掉 <code>.h</code>、前面加 <code>c</code>，例如 <code>math.h</code> 變成 <code>cmath</code>。</p>
    <h4>數學函式</h4>
    <div class="code-wrap" data-ex="ch8-math"><div class="code-head"><span class="code-title">數學函式庫</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;math.h&gt;          // 數學函式都在這裡</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"sqrt(2)     = %.4f\n"</span>, <span class="tk-lb">sqrt</span>(<span class="tk-nu">2.0</span>));     <span class="tk-cm">// 平方根</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"pow(2, 10)  = %.0f\n"</span>, <span class="tk-lb">pow</span>(<span class="tk-nu">2</span>, <span class="tk-nu">10</span>));    <span class="tk-cm">// 2 的 10 次方，結果是 double</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"fabs(-3.5)  = %.1f\n"</span>, <span class="tk-lb">fabs</span>(-<span class="tk-nu">3.5</span>));    <span class="tk-cm">// 絕對值</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"ceil(2.1)   = %.0f\n"</span>, <span class="tk-lb">ceil</span>(<span class="tk-nu">2.1</span>));     <span class="tk-cm">// 無條件進位</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"floor(2.9)  = %.0f\n"</span>, <span class="tk-lb">floor</span>(<span class="tk-nu">2.9</span>));    <span class="tk-cm">// 無條件捨去</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"hypotenuse  = %.1f\n"</span>, <span class="tk-lb">sqrt</span>(<span class="tk-nu">3</span> * <span class="tk-nu">3</span> + <span class="tk-nu">4</span> * <span class="tk-nu">4</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-pp">#include &lt;cmath&gt;           // C++ 寫成 cmath，內容一樣</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"sqrt(2)     = "</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">4</span>) &lt;&lt; <span class="tk-lb">sqrt</span>(<span class="tk-nu">2.0</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">0</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"pow(2, 10)  = "</span> &lt;&lt; <span class="tk-lb">pow</span>(<span class="tk-nu">2</span>, <span class="tk-nu">10</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"fabs(-3.5)  = "</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>) &lt;&lt; <span class="tk-lb">fabs</span>(-<span class="tk-nu">3.5</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">0</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"ceil(2.1)   = "</span> &lt;&lt; <span class="tk-lb">ceil</span>(<span class="tk-nu">2.1</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"floor(2.9)  = "</span> &lt;&lt; <span class="tk-lb">floor</span>(<span class="tk-nu">2.9</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"hypotenuse  = "</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>) &lt;&lt; <span class="tk-lb">sqrt</span>(<span class="tk-nu">3</span> * <span class="tk-nu">3</span> + <span class="tk-nu">4</span> * <span class="tk-nu">4</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">sqrt(2)     = 1.4142
pow(2, 10)  = 1024
fabs(-3.5)  = 3.5
ceil(2.1)   = 3
floor(2.9)  = 2
hypotenuse  = 5.0</pre></div></div>
    <div class="note"><span class="note-lab">回傳型別</span><p><code>sqrt</code>、<code>pow</code> 這些都回傳 <code>double</code>。<code>pow(2, 10)</code> 得到的是 1024.0，要當整數用要自己轉型。整數的絕對值用 <code>abs</code>（在 stdlib），小數用 <code>fabs</code>。</p></div>
    <h4>亂數</h4>
    <p><code>rand()</code> 會給一個 0 到很大的整數。要 1～6 就寫 <code>rand() % 6 + 1</code>。如果不先用 <code>srand</code> 設定種子，每次執行出來的數列都一樣。</p>
    <div class="code-wrap" data-ex="ch8-rand"><div class="code-head"><span class="code-title">亂數：擲骰子</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;stdlib.h&gt;        // rand、srand</span>
<span class="tk-pp">#include &lt;time.h&gt;          // time</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">srand</span>((<span class="tk-kw">unsigned</span>)<span class="tk-lb">time</span>(<span class="tk-lb">NULL</span>));     <span class="tk-cm">// 用現在時間當種子，每次結果才會不同</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {
        <span class="tk-kw">int</span> dice = <span class="tk-lb">rand</span>() % <span class="tk-nu">6</span> + <span class="tk-nu">1</span>;   <span class="tk-cm">// rand() % 6 得到 0～5，再加 1</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, dice);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;cstdlib&gt;         // rand、srand</span>
<span class="tk-pp">#include &lt;ctime&gt;           // time</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">srand</span>((<span class="tk-kw">unsigned</span>)<span class="tk-lb">time</span>(<span class="tk-lb">NULL</span>));     <span class="tk-cm">// 用現在時間當種子，每次結果才會不同</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">5</span>; i++) {
        <span class="tk-kw">int</span> dice = <span class="tk-lb">rand</span>() % <span class="tk-nu">6</span> + <span class="tk-nu">1</span>;   <span class="tk-cm">// rand() % 6 得到 0～5，再加 1</span>
        <span class="tk-lb">cout</span> &lt;&lt; dice &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行結果</div><p class="run-note">印出 5 個 1～6 的數字，例如 3 6 1 1 4，每次執行都不同。</p></div></div>
    <h4>字串函式</h4>
    <div class="code-wrap" data-ex="ch8-str"><div class="code-head"><span class="code-title">字串函式：C 的 string.h 與 C++ 的 string</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;string.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> a[<span class="tk-nu">20</span>] = <span class="tk-st">"Tainan"</span>;
    <span class="tk-kw">char</span> b[<span class="tk-nu">20</span>];

    <span class="tk-lb">strcpy</span>(b, a);                   <span class="tk-cm">// 複製：b = a 在 C 不能用</span>
    <span class="tk-lb">strcat</span>(b, <span class="tk-st">" City"</span>);             <span class="tk-cm">// 接在後面</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s (%d)\n"</span>, b, (<span class="tk-kw">int</span>)<span class="tk-lb">strlen</span>(b));
    <span class="tk-kw">if</span> (<span class="tk-lb">strcmp</span>(a, <span class="tk-st">"Tainan"</span>) == <span class="tk-nu">0</span>) { <span class="tk-cm">// 比較：相同時回傳 0</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"same\n"</span>);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, <span class="tk-lb">strcmp</span>(<span class="tk-st">"apple"</span>, <span class="tk-st">"banana"</span>) &lt; <span class="tk-nu">0</span>);  <span class="tk-cm">// 字典順序 a 在 b 前面</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">string</span> a = <span class="tk-st">"Tainan"</span>;
    <span class="tk-lb">string</span> b;

    b = a;                          <span class="tk-cm">// 直接指定就是複製</span>
    b = b + <span class="tk-st">" City"</span>;                <span class="tk-cm">// 用 + 接起來</span>
    <span class="tk-lb">cout</span> &lt;&lt; b &lt;&lt; <span class="tk-st">" ("</span> &lt;&lt; b.length() &lt;&lt; <span class="tk-st">")"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">if</span> (a == <span class="tk-st">"Tainan"</span>) {            <span class="tk-cm">// 直接用 == 比較</span>
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"same"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; (<span class="tk-lb">string</span>(<span class="tk-st">"apple"</span>) &lt; <span class="tk-st">"banana"</span>) &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 字典順序 a 在 b 前面</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Tainan City (11)
same
1</pre></div></div>
    <div class="note warn only-c"><span class="note-lab">C 字串不能用 = 和 ==</span><p><code>b = a;</code> 編譯不過；<code>if (a == b)</code> 比的是兩個位址，幾乎永遠不相等。複製用 <code>strcpy</code>，比較用 <code>strcmp</code>（相同時是 0，所以要寫 <code>== 0</code>）。另外 strcpy、strcat 不檢查大小，目標陣列要開夠大。</p></div>
    <p class="only-cpp">string 型別可以直接用 <code>=</code> 複製、<code>+</code> 串接、<code>==</code> <code>&lt;</code> 比較，長度也會自己調整，比 C 的字元陣列安全得多。切換到 C 版本可以看看 C 要怎麼寫。</p>
    <h4>字元函式</h4>
    <div class="code-wrap" data-ex="ch8-ctype"><div class="code-head"><span class="code-title">字元函式：判斷和轉換</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;ctype.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> s[] = <span class="tk-st">"R2D2 and C3PO"</span>;
    <span class="tk-kw">int</span> letters = <span class="tk-nu">0</span>, digits = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; s[i] != <span class="tk-st">'\0'</span>; i++) {
        <span class="tk-kw">if</span> (<span class="tk-lb">isalpha</span>(s[i])) letters++;          <span class="tk-cm">// 是不是英文字母</span>
        <span class="tk-kw">else</span> <span class="tk-kw">if</span> (<span class="tk-lb">isdigit</span>(s[i])) digits++;      <span class="tk-cm">// 是不是 0～9</span>
        s[i] = <span class="tk-lb">toupper</span>(s[i]);                  <span class="tk-cm">// 轉大寫（不是字母就不變）</span>
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%s\n"</span>, s);
    <span class="tk-lb">printf</span>(<span class="tk-st">"letters = %d, digits = %d\n"</span>, letters, digits);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;string&gt;</span>
<span class="tk-pp">#include &lt;cctype&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">string</span> s = <span class="tk-st">"R2D2 and C3PO"</span>;
    <span class="tk-kw">int</span> letters = <span class="tk-nu">0</span>, digits = <span class="tk-nu">0</span>;

    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; (<span class="tk-kw">int</span>)s.length(); i++) {
        <span class="tk-kw">if</span> (<span class="tk-lb">isalpha</span>(s[i])) letters++;          <span class="tk-cm">// 是不是英文字母</span>
        <span class="tk-kw">else</span> <span class="tk-kw">if</span> (<span class="tk-lb">isdigit</span>(s[i])) digits++;      <span class="tk-cm">// 是不是 0～9</span>
        s[i] = <span class="tk-lb">toupper</span>(s[i]);                  <span class="tk-cm">// 轉大寫（不是字母就不變）</span>
    }
    <span class="tk-lb">cout</span> &lt;&lt; s &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"letters = "</span> &lt;&lt; letters &lt;&lt; <span class="tk-st">", digits = "</span> &lt;&lt; digits &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">R2D2 AND C3PO
letters = 8, digits = 3</pre></div></div>

    <h3 id="ch8-2" data-toc="8-2 自訂函式"><span class="sec-no">8-2</span>自訂函式</h3>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">RETURN TYPE</span>回傳型別</div><div class="concept-desc"><p>函式算完交回去的值是什麼型別；不回傳就寫 <code>void</code>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">PARAMETERS</span>參數</div><div class="concept-desc"><p>呼叫時傳進來的資料，每個都要寫型別。沒有參數<span class="only-c">寫 <code>(void)</code> 或空括號</span><span class="only-cpp">寫空括號 <code>()</code></span>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">RETURN</span><code>return</code></div><div class="concept-desc"><p>把值交回去，並<b>立刻結束</b>函式。後面的程式不會執行。</p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch8-func"><div class="code-head"><span class="code-title">第一個自訂函式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> add(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b)        <span class="tk-cm">// 回傳型別 函式名稱(參數列)</span>
{
    <span class="tk-kw">int</span> s = a + b;
    <span class="tk-kw">return</span> s;                <span class="tk-cm">// 把結果交回去</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = add(<span class="tk-nu">3</span>, <span class="tk-nu">4</span>);       <span class="tk-cm">// 3 傳給 a、4 傳給 b</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, x);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, add(x, <span class="tk-nu">10</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> add(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b)        <span class="tk-cm">// 回傳型別 函式名稱(參數列)</span>
{
    <span class="tk-kw">int</span> s = a + b;
    <span class="tk-kw">return</span> s;                <span class="tk-cm">// 把結果交回去</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = add(<span class="tk-nu">3</span>, <span class="tk-nu">4</span>);       <span class="tk-cm">// 3 傳給 a、4 傳給 b</span>
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; add(x, <span class="tk-nu">10</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">7
17</pre></div></div>
    <h4>函式原型</h4>
    <p>編譯器從上往下讀。函式如果寫在 <code>main</code> 後面，就要在前面先放一行<b>原型</b>（函式的第一行加分號），不然 main 呼叫時編譯器還不認識它。</p>
    <div class="code-wrap" data-ex="ch8-proto"><div class="code-head"><span class="code-title">函式原型：先宣告，定義放後面</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">double</span> area(<span class="tk-kw">double</span> r);       <span class="tk-cm">// 原型：告訴編譯器「等一下會有這個函式」</span>
<span class="tk-kw">void</span> line(<span class="tk-kw">int</span> n);

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    line(<span class="tk-nu">20</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"area = %.2f\n"</span>, area(<span class="tk-nu">2.0</span>));
    line(<span class="tk-nu">20</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}

<span class="tk-kw">double</span> area(<span class="tk-kw">double</span> r)        <span class="tk-cm">// 定義：真正的內容</span>
{
    <span class="tk-kw">return</span> <span class="tk-nu">3.14159</span> * r * r;
}

<span class="tk-kw">void</span> line(<span class="tk-kw">int</span> n)             <span class="tk-cm">// void：不回傳任何值</span>
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"-"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">double</span> area(<span class="tk-kw">double</span> r);       <span class="tk-cm">// 原型：告訴編譯器「等一下會有這個函式」</span>
<span class="tk-kw">void</span> line(<span class="tk-kw">int</span> n);

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    line(<span class="tk-nu">20</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>) &lt;&lt; <span class="tk-st">"area = "</span> &lt;&lt; area(<span class="tk-nu">2.0</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    line(<span class="tk-nu">20</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}

<span class="tk-kw">double</span> area(<span class="tk-kw">double</span> r)        <span class="tk-cm">// 定義：真正的內容</span>
{
    <span class="tk-kw">return</span> <span class="tk-nu">3.14159</span> * r * r;
}

<span class="tk-kw">void</span> line(<span class="tk-kw">int</span> n)             <span class="tk-cm">// void：不回傳任何值</span>
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"-"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">--------------------
area = 12.57
--------------------</pre></div></div>
    <div class="code-wrap" data-ex="ch8-noproto"><div class="code-head"><span class="code-title">沒有原型又寫在 main 後面</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, twice(<span class="tk-nu">5</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}

<span class="tk-kw">int</span> twice(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">return</span> n * <span class="tk-nu">2</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; twice(<span class="tk-nu">5</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}

<span class="tk-kw">int</span> twice(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">return</span> n * <span class="tk-nu">2</span>;
}</code></pre><div class="run run-fail"><div class="run-lab">編譯結果</div><pre class="only-c">main.c:5:20: error: implicit declaration of function 'twice' [-Werror=implicit-function-declaration]</pre><pre class="only-cpp">main.cpp:6:13: error: 'twice' was not declared in this scope</pre><p class="run-note">這段程式故意寫錯，編譯器會擋下來。上面是 gcc / g++ 給的錯誤訊息（Code::Blocks 的 Build messages 會出現類似字句）。</p></div></div>
    <p class="only-c">比較舊的 C 編譯器（例如有些版本的 Code::Blocks）遇到這種情況只給警告、還是能跑，但結果可能出錯，不要依賴它。</p>
    <h4>傳值呼叫</h4>
    <p>參數傳進去的是<b>複本</b>。函式裡改參數，不會影響呼叫者的變數。</p>
    <div class="code-wrap" data-ex="ch8-byval"><div class="code-head"><span class="code-title">傳值：函式拿到的是複本</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">void</span> addTen(<span class="tk-kw">int</span> n)
{
    n = n + <span class="tk-nu">10</span>;                          <span class="tk-cm">// 改的是複本</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"inside: n = %d\n"</span>, n);
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">5</span>;
    addTen(x);
    <span class="tk-lb">printf</span>(<span class="tk-st">"outside: x = %d\n"</span>, x);      <span class="tk-cm">// x 沒變</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">void</span> addTen(<span class="tk-kw">int</span> n)
{
    n = n + <span class="tk-nu">10</span>;                          <span class="tk-cm">// 改的是複本</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"inside: n = "</span> &lt;&lt; n &lt;&lt; <span class="tk-lb">endl</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">5</span>;
    addTen(x);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"outside: x = "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// x 沒變</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">inside: n = 15
outside: x = 5</pre></div></div>
    <h4>想讓函式改到外面的變數</h4>
    <p class="only-c">C 的做法是<b>傳位址</b>（第 7 章的指標）：參數寫成指標，呼叫時傳 <code>&amp;x</code>，函式裡用 <code>*a</code> 改值。</p>
    <p class="only-cpp">C++ 可以<b>傳參考</b>（第 7 章的參考）：參數寫成 <code>int &amp;a</code>，呼叫時直接寫 <code>x</code>，函式裡的 a 就是 x 本人。切換到 C 版本可以看到用指標的寫法，教科書和考試兩種都會出現。</p>
    <div class="code-wrap" data-ex="ch8-swap"><div class="code-head"><span class="code-title">例 8-2 交換：C 傳位址，C++ 傳參考</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">void</span> swap(<span class="tk-kw">int</span> *a, <span class="tk-kw">int</span> *b)       <span class="tk-cm">// 收到的是兩個位址</span>
{
    <span class="tk-kw">int</span> t = *a;
    *a = *b;
    *b = t;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">3</span>, y = <span class="tk-nu">8</span>;
    swap(&amp;x, &amp;y);               <span class="tk-cm">// 呼叫時要傳 &amp;x、&amp;y</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"x = %d, y = %d\n"</span>, x, y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">void</span> swap(<span class="tk-kw">int</span> &amp;a, <span class="tk-kw">int</span> &amp;b)       <span class="tk-cm">// a、b 就是呼叫者的變數本人</span>
{
    <span class="tk-kw">int</span> t = a;
    a = b;
    b = t;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">3</span>, y = <span class="tk-nu">8</span>;
    swap(x, y);                 <span class="tk-cm">// 呼叫時直接寫變數</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x = "</span> &lt;&lt; x &lt;&lt; <span class="tk-st">", y = "</span> &lt;&lt; y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">x = 8, y = 3</pre></div></div>
    <div class="tw"><table>
      <thead><tr><th></th><th>傳值</th><th>傳位址（C、C++）</th><th>傳參考（C++）</th></tr></thead>
      <tbody>
        <tr><td>參數寫法</td><td><code>int a</code></td><td><code>int *a</code></td><td><code>int &amp;a</code></td></tr>
        <tr><td>呼叫寫法</td><td><code>f(x)</code></td><td><code>f(&amp;x)</code></td><td><code>f(x)</code></td></tr>
        <tr><td>函式內使用</td><td><code>a</code></td><td><code>*a</code></td><td><code>a</code></td></tr>
        <tr><td>改得到 x 嗎</td><td>不能</td><td>能</td><td>能</td></tr>
      </tbody>
    </table></div>
    <h4>變數的有效範圍</h4>
    <div class="code-wrap" data-ex="ch8-scope"><div class="code-head"><span class="code-title">區域變數、全域變數、static</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> total = <span class="tk-nu">0</span>;                  <span class="tk-cm">// 全域：寫在所有函式外面，大家都看得到</span>

<span class="tk-kw">void</span> count(<span class="tk-kw">void</span>)
{
    <span class="tk-kw">static</span> <span class="tk-kw">int</span> calls = <span class="tk-nu">0</span>;       <span class="tk-cm">// static：只初始化一次，值會留到下次</span>
    <span class="tk-kw">int</span> temp = <span class="tk-nu">0</span>;               <span class="tk-cm">// 區域：每次呼叫都重新建立</span>
    calls++;
    temp++;
    total += <span class="tk-nu">10</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"calls = %d, temp = %d, total = %d\n"</span>, calls, temp, total);
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    count();
    count();
    count();
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> total = <span class="tk-nu">0</span>;                  <span class="tk-cm">// 全域：寫在所有函式外面，大家都看得到</span>

<span class="tk-kw">void</span> count()
{
    <span class="tk-kw">static</span> <span class="tk-kw">int</span> calls = <span class="tk-nu">0</span>;       <span class="tk-cm">// static：只初始化一次，值會留到下次</span>
    <span class="tk-kw">int</span> temp = <span class="tk-nu">0</span>;               <span class="tk-cm">// 區域：每次呼叫都重新建立</span>
    calls++;
    temp++;
    total += <span class="tk-nu">10</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"calls = "</span> &lt;&lt; calls &lt;&lt; <span class="tk-st">", temp = "</span> &lt;&lt; temp &lt;&lt; <span class="tk-st">", total = "</span> &lt;&lt; total &lt;&lt; <span class="tk-lb">endl</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    count();
    count();
    count();
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">calls = 1, temp = 1, total = 10
calls = 2, temp = 1, total = 20
calls = 3, temp = 1, total = 30</pre></div></div>
    <ul>
      <li><b>區域變數</b>：寫在函式（或大括號）裡，只在裡面有效，函式結束就消失。不同函式可以用同樣的名字，互不影響。</li>
      <li><b>全域變數</b>：寫在所有函式外面，每個函式都能讀寫。方便但容易被不小心改掉，盡量少用。</li>
      <li><b>static 區域變數</b>：只在函式裡看得到，但值會保留到下一次呼叫。適合計數。</li>
    </ul>

    <h3 id="ch8-3" data-toc="8-3 函式應用實例"><span class="sec-no">8-3</span>函式應用實例</h3>
    <p>完整拆解在「② 例題與實作」。遞迴（例 8-3、8-4）比較抽象，看不懂可以先跳過，但「追蹤遞迴的輸出」是常見的題型。</p>
    <ul>
      <li><a href="#ex8-1" data-jump="ex8-1">例 8-1 質數函式</a></li>
      <li><a href="#ex8-2" data-jump="ex8-2">例 8-2 交換兩個變數</a></li>
      <li><a href="#ex8-3" data-jump="ex8-3">例 8-3 遞迴階乘</a></li>
      <li><a href="#ex8-4" data-jump="ex8-4">例 8-4 費氏數列</a></li>
      <li><a href="#ex8-5" data-jump="ex8-5">例 8-5 陣列當參數</a></li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch8-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex8-1">
      <div class="hd"><span>例 8-1 · 質數函式</span><span class="ex-meta">回傳值</span></div>
      <div class="bd">
        <div class="prob">寫一個判斷質數的函式，印出 1～50 的所有質數。</div>
        <div class="step"><span class="step-no">STEP 1</span>把第 6 章例 6-5 的判斷包成函式：輸入 n，回傳<span class="only-c"> 1（是）或 0（不是）</span><span class="only-cpp"> true 或 false</span>。</div>
        <div class="step"><span class="step-no">STEP 2</span>函式裡找到因數就直接 <code>return</code>，不需要旗標和 break。main 變得很短、很好讀。
          <div class="code-wrap" data-ex="ch8-prime"><div class="code-head"><span class="code-title">例 8-1 質數函式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> isPrime(<span class="tk-kw">int</span> n)              <span class="tk-cm">// 是質數回傳 1，不是回傳 0</span>
{
    <span class="tk-kw">if</span> (n &lt; <span class="tk-nu">2</span>) <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> d = <span class="tk-nu">2</span>; d * d &lt;= n; d++) {
        <span class="tk-kw">if</span> (n % d == <span class="tk-nu">0</span>) <span class="tk-kw">return</span> <span class="tk-nu">0</span>;   <span class="tk-cm">// 一找到因數就直接回傳，函式立刻結束</span>
    }
    <span class="tk-kw">return</span> <span class="tk-nu">1</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> count = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">50</span>; i++) {
        <span class="tk-kw">if</span> (isPrime(i)) {
            <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
            count++;
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n%d primes\n"</span>, count);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">bool</span> isPrime(<span class="tk-kw">int</span> n)             <span class="tk-cm">// C++ 有 bool：true / false</span>
{
    <span class="tk-kw">if</span> (n &lt; <span class="tk-nu">2</span>) <span class="tk-kw">return</span> <span class="tk-kw">false</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> d = <span class="tk-nu">2</span>; d * d &lt;= n; d++) {
        <span class="tk-kw">if</span> (n % d == <span class="tk-nu">0</span>) <span class="tk-kw">return</span> <span class="tk-kw">false</span>;   <span class="tk-cm">// 一找到因數就直接回傳，函式立刻結束</span>
    }
    <span class="tk-kw">return</span> <span class="tk-kw">true</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> count = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">50</span>; i++) {
        <span class="tk-kw">if</span> (isPrime(i)) {
            <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
            count++;
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span> &lt;&lt; count &lt;&lt; <span class="tk-st">" primes"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 
15 primes</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex8-2">
      <div class="hd"><span>例 8-2 · 交換兩個變數</span><span class="ex-meta">傳位址／傳參考</span></div>
      <div class="bd">
        <div class="prob">寫一個 swap 函式，讓 main 裡的 x、y 真的交換。</div>
        <div class="step"><span class="step-no">STEP 1</span>如果參數寫 <code>int a, int b</code>，交換的只是複本，x、y 不會變（可以對照上面的傳值呼叫）。</div>
        <div class="step"><span class="step-no">STEP 2</span>程式就在上面「想讓函式改到外面的變數」那段。兩種語言切換著看，比較參數和呼叫的寫法差在哪裡。</div>
      </div>
    </div>
    <div class="ex" id="ex8-3">
      <div class="hd"><span>例 8-3 · 遞迴階乘</span><span class="ex-meta">遞迴</span></div>
      <div class="bd">
        <div class="prob">用遞迴算 n!。</div>
        <div class="step"><span class="step-no">STEP 1</span>找出「大問題 = 小一點的同樣問題」：n! = n × (n − 1)!。</div>
        <div class="step"><span class="step-no">STEP 2</span>一定要有終止條件：n ≤ 1 時直接回傳 1。少了它會一直呼叫下去，程式當掉。
          <div class="code-wrap" data-ex="ch8-rec"><div class="code-head"><span class="code-title">例 8-3 遞迴：階乘</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> fact(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n &lt;= <span class="tk-nu">1</span>) <span class="tk-kw">return</span> <span class="tk-nu">1</span>;          <span class="tk-cm">// 終止條件：一定要有</span>
    <span class="tk-kw">return</span> n * fact(n - <span class="tk-nu">1</span>);        <span class="tk-cm">// 自己呼叫自己，問題變小一點</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">6</span>; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d! = %d\n"</span>, i, fact(i));
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> fact(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n &lt;= <span class="tk-nu">1</span>) <span class="tk-kw">return</span> <span class="tk-nu">1</span>;          <span class="tk-cm">// 終止條件：一定要有</span>
    <span class="tk-kw">return</span> n * fact(n - <span class="tk-nu">1</span>);        <span class="tk-cm">// 自己呼叫自己，問題變小一點</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">6</span>; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">"! = "</span> &lt;&lt; fact(i) &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1! = 1
2! = 2
3! = 6
4! = 24
5! = 120
6! = 720</pre></div></div></div>
        <div class="step"><span class="step-no">STEP 3</span>加上縮排印出每一層，可以看到先一路往下呼叫，到底之後再一層一層回傳：
          <div class="code-wrap" data-ex="ch8-rectrace"><div class="code-head"><span class="code-title">遞迴的過程</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> fact(<span class="tk-kw">int</span> n, <span class="tk-kw">int</span> depth)
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; depth; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"  "</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"fact(%d)\n"</span>, n);
    <span class="tk-kw">if</span> (n &lt;= <span class="tk-nu">1</span>) <span class="tk-kw">return</span> <span class="tk-nu">1</span>;
    <span class="tk-kw">int</span> r = n * fact(n - <span class="tk-nu">1</span>, depth + <span class="tk-nu">1</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; depth; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"  "</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"return %d\n"</span>, r);
    <span class="tk-kw">return</span> r;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    fact(<span class="tk-nu">4</span>, <span class="tk-nu">0</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> fact(<span class="tk-kw">int</span> n, <span class="tk-kw">int</span> depth)
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; depth; i++) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"  "</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"fact("</span> &lt;&lt; n &lt;&lt; <span class="tk-st">")"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">if</span> (n &lt;= <span class="tk-nu">1</span>) <span class="tk-kw">return</span> <span class="tk-nu">1</span>;
    <span class="tk-kw">int</span> r = n * fact(n - <span class="tk-nu">1</span>, depth + <span class="tk-nu">1</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; depth; i++) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"  "</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"return "</span> &lt;&lt; r &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> r;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    fact(<span class="tk-nu">4</span>, <span class="tk-nu">0</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">fact(4)
  fact(3)
    fact(2)
      fact(1)
    return 2
  return 6
return 24</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex8-4">
      <div class="hd"><span>例 8-4 · 費氏數列</span><span class="ex-meta">遞迴</span></div>
      <div class="bd">
        <div class="prob">1, 1, 2, 3, 5, 8……每一項是前兩項的和，印出前 12 項。</div>
        <div class="step"><span class="step-no">STEP 1</span>終止條件：第 1、2 項是 1。其他項 <code>fib(n) = fib(n-1) + fib(n-2)</code>。
          <div class="code-wrap" data-ex="ch8-fib"><div class="code-head"><span class="code-title">例 8-4 遞迴：費氏數列</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> fib(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n &lt;= <span class="tk-nu">2</span>) <span class="tk-kw">return</span> <span class="tk-nu">1</span>;               <span class="tk-cm">// 第 1、2 項都是 1</span>
    <span class="tk-kw">return</span> fib(n - <span class="tk-nu">1</span>) + fib(n - <span class="tk-nu">2</span>);     <span class="tk-cm">// 前兩項相加</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">12</span>; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, fib(i));
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> fib(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n &lt;= <span class="tk-nu">2</span>) <span class="tk-kw">return</span> <span class="tk-nu">1</span>;               <span class="tk-cm">// 第 1、2 項都是 1</span>
    <span class="tk-kw">return</span> fib(n - <span class="tk-nu">1</span>) + fib(n - <span class="tk-nu">2</span>);     <span class="tk-cm">// 前兩項相加</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">12</span>; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; fib(i) &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1 1 2 3 5 8 13 21 34 55 89 144 </pre></div></div></div>
        <div class="step"><span class="step-no">STEP 2</span>這個寫法很好懂，但很慢：fib(n−1) 和 fib(n−2) 會重複算很多相同的項。n 到 40 左右就要等好幾秒，用迴圈寫會快很多。</div>
      </div>
    </div>
    <div class="ex" id="ex8-5">
      <div class="hd"><span>例 8-5 · 陣列當參數</span><span class="ex-meta">陣列 ＋ 函式</span></div>
      <div class="bd">
        <div class="prob">寫兩個函式：一個算平均，一個把每個分數加分（最高 100）。</div>
        <div class="step"><span class="step-no">STEP 1</span>參數寫 <code>int a[]</code>，函式不知道陣列多長，所以<b>長度要另外傳</b>。</div>
        <div class="step"><span class="step-no">STEP 2</span>陣列傳進去的其實是第 0 格的位址（第 7 章），所以函式裡改 <code>a[i]</code> 會改到原本的陣列。這點和一般變數的傳值不同。
          <div class="code-wrap" data-ex="ch8-arr"><div class="code-head"><span class="code-title">例 8-5 把陣列傳給函式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">double</span> average(<span class="tk-kw">int</span> a[], <span class="tk-kw">int</span> n)    <span class="tk-cm">// 陣列參數要另外傳長度</span>
{
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) sum += a[i];
    <span class="tk-kw">return</span> (<span class="tk-kw">double</span>)sum / n;
}

<span class="tk-kw">void</span> curve(<span class="tk-kw">int</span> a[], <span class="tk-kw">int</span> n, <span class="tk-kw">int</span> bonus)   <span class="tk-cm">// 會改到原本的陣列</span>
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        a[i] += bonus;
        <span class="tk-kw">if</span> (a[i] &gt; <span class="tk-nu">100</span>) a[i] = <span class="tk-nu">100</span>;
    }
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s[<span class="tk-nu">6</span>] = {<span class="tk-nu">55</span>, <span class="tk-nu">72</span>, <span class="tk-nu">98</span>, <span class="tk-nu">40</span>, <span class="tk-nu">66</span>, <span class="tk-nu">81</span>};
    <span class="tk-lb">printf</span>(<span class="tk-st">"before: %.2f\n"</span>, average(s, <span class="tk-nu">6</span>));
    curve(s, <span class="tk-nu">6</span>, <span class="tk-nu">5</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"after:  %.2f\n"</span>, average(s, <span class="tk-nu">6</span>));
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">6</span>; i++) <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, s[i]);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">double</span> average(<span class="tk-kw">int</span> a[], <span class="tk-kw">int</span> n)    <span class="tk-cm">// 陣列參數要另外傳長度</span>
{
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) sum += a[i];
    <span class="tk-kw">return</span> (<span class="tk-kw">double</span>)sum / n;
}

<span class="tk-kw">void</span> curve(<span class="tk-kw">int</span> a[], <span class="tk-kw">int</span> n, <span class="tk-kw">int</span> bonus)   <span class="tk-cm">// 會改到原本的陣列</span>
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        a[i] += bonus;
        <span class="tk-kw">if</span> (a[i] &gt; <span class="tk-nu">100</span>) a[i] = <span class="tk-nu">100</span>;
    }
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s[<span class="tk-nu">6</span>] = {<span class="tk-nu">55</span>, <span class="tk-nu">72</span>, <span class="tk-nu">98</span>, <span class="tk-nu">40</span>, <span class="tk-nu">66</span>, <span class="tk-nu">81</span>};
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"before: "</span> &lt;&lt; average(s, <span class="tk-nu">6</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    curve(s, <span class="tk-nu">6</span>, <span class="tk-nu">5</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"after:  "</span> &lt;&lt; average(s, <span class="tk-nu">6</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">6</span>; i++) <span class="tk-lb">cout</span> &lt;&lt; s[i] &lt;&lt; <span class="tk-st">" "</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">before: 68.67
after:  73.17
60 77 100 45 71 86 </pre></div></div></div>
      </div>
    </div>

    <h3 id="ch8-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 8-1</span>寫 <code>max3(a, b, c)</code> 回傳三個數中最大的。提示：先寫一個 <code>max2</code>。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch8-ans-max3"><div class="code-head"><span class="code-title">練習 8-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> max2(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b)
{
    <span class="tk-kw">return</span> (a &gt; b) ? a : b;
}

<span class="tk-kw">int</span> max3(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b, <span class="tk-kw">int</span> c)
{
    <span class="tk-kw">return</span> max2(max2(a, b), c);     <span class="tk-cm">// 函式裡可以呼叫別的函式</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, max3(<span class="tk-nu">7</span>, <span class="tk-nu">19</span>, <span class="tk-nu">4</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, max3(-<span class="tk-nu">2</span>, -<span class="tk-nu">9</span>, -<span class="tk-nu">5</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> max2(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b)
{
    <span class="tk-kw">return</span> (a &gt; b) ? a : b;
}

<span class="tk-kw">int</span> max3(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b, <span class="tk-kw">int</span> c)
{
    <span class="tk-kw">return</span> max2(max2(a, b), c);     <span class="tk-cm">// 函式裡可以呼叫別的函式</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; max3(<span class="tk-nu">7</span>, <span class="tk-nu">19</span>, <span class="tk-nu">4</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; max3(-<span class="tk-nu">2</span>, -<span class="tk-nu">9</span>, -<span class="tk-nu">5</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">19
-2</pre></div></div></details>
    <p class="task"><span class="task-no">練習 8-2</span>把例 6-6 的輾轉相除法改寫成遞迴函式 <code>gcd(a, b)</code>。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch8-ans-gcd"><div class="code-head"><span class="code-title">練習 8-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> gcd(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b)
{
    <span class="tk-kw">if</span> (b == <span class="tk-nu">0</span>) <span class="tk-kw">return</span> a;          <span class="tk-cm">// 終止條件</span>
    <span class="tk-kw">return</span> gcd(b, a % b);          <span class="tk-cm">// 輾轉相除的一步</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"gcd(84, 36) = %d\n"</span>, gcd(<span class="tk-nu">84</span>, <span class="tk-nu">36</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"gcd(17, 5)  = %d\n"</span>, gcd(<span class="tk-nu">17</span>, <span class="tk-nu">5</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> gcd(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> b)
{
    <span class="tk-kw">if</span> (b == <span class="tk-nu">0</span>) <span class="tk-kw">return</span> a;          <span class="tk-cm">// 終止條件</span>
    <span class="tk-kw">return</span> gcd(b, a % b);          <span class="tk-cm">// 輾轉相除的一步</span>
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"gcd(84, 36) = "</span> &lt;&lt; gcd(<span class="tk-nu">84</span>, <span class="tk-nu">36</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"gcd(17, 5)  = "</span> &lt;&lt; gcd(<span class="tk-nu">17</span>, <span class="tk-nu">5</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">gcd(84, 36) = 12
gcd(17, 5)  = 1</pre></div></div></details>
    <p class="task"><span class="task-no">練習 8-3</span>寫一個函式，一次找出陣列的最小值和最大值，兩個結果都要帶回 main。提示：return 只能回傳一個值。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch8-ans-minmax"><div class="code-head"><span class="code-title">練習 8-3 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">void</span> minmax(<span class="tk-kw">int</span> a[], <span class="tk-kw">int</span> n, <span class="tk-kw">int</span> *mn, <span class="tk-kw">int</span> *mx)   <span class="tk-cm">// 用指標帶回兩個結果</span>
{
    *mn = a[<span class="tk-nu">0</span>];
    *mx = a[<span class="tk-nu">0</span>];
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt; n; i++) {
        <span class="tk-kw">if</span> (a[i] &lt; *mn) *mn = a[i];
        <span class="tk-kw">if</span> (a[i] &gt; *mx) *mx = a[i];
    }
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">7</span>] = {<span class="tk-nu">12</span>, -<span class="tk-nu">4</span>, <span class="tk-nu">33</span>, <span class="tk-nu">8</span>, <span class="tk-nu">0</span>, <span class="tk-nu">27</span>, <span class="tk-nu">5</span>};
    <span class="tk-kw">int</span> lo, hi;
    minmax(a, <span class="tk-nu">7</span>, &amp;lo, &amp;hi);
    <span class="tk-lb">printf</span>(<span class="tk-st">"min = %d, max = %d\n"</span>, lo, hi);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">void</span> minmax(<span class="tk-kw">int</span> a[], <span class="tk-kw">int</span> n, <span class="tk-kw">int</span> &amp;mn, <span class="tk-kw">int</span> &amp;mx)   <span class="tk-cm">// 用參考帶回兩個結果</span>
{
    mn = a[<span class="tk-nu">0</span>];
    mx = a[<span class="tk-nu">0</span>];
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt; n; i++) {
        <span class="tk-kw">if</span> (a[i] &lt; mn) mn = a[i];
        <span class="tk-kw">if</span> (a[i] &gt; mx) mx = a[i];
    }
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a[<span class="tk-nu">7</span>] = {<span class="tk-nu">12</span>, -<span class="tk-nu">4</span>, <span class="tk-nu">33</span>, <span class="tk-nu">8</span>, <span class="tk-nu">0</span>, <span class="tk-nu">27</span>, <span class="tk-nu">5</span>};
    <span class="tk-kw">int</span> lo, hi;
    minmax(a, <span class="tk-nu">7</span>, lo, hi);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"min = "</span> &lt;&lt; lo &lt;&lt; <span class="tk-st">", max = "</span> &lt;&lt; hi &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">min = -4, max = 33</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch8-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q8-val"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> f(<span class="tk-kw">int</span> x)
{
    x = x * <span class="tk-nu">3</span>;
    <span class="tk-kw">return</span> x + <span class="tk-nu">1</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">4</span>;
    <span class="tk-kw">int</span> b = f(a);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, a, b);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> f(<span class="tk-kw">int</span> x)
{
    x = x * <span class="tk-nu">3</span>;
    <span class="tk-kw">return</span> x + <span class="tk-nu">1</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">4</span>;
    <span class="tk-kw">int</span> b = f(a);
    <span class="tk-lb">cout</span> &lt;&lt; a &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; b &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 傳值</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>12 13</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>4 13</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>4 12</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>13 13</span></button>
      </div>
      <div class="fb">x 是 a 的複本，改 x 不影響 a，所以 a 還是 4。回傳 4 × 3 + 1 = 13。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q8-static"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> next(<span class="tk-kw">void</span>)
{
    <span class="tk-kw">static</span> <span class="tk-kw">int</span> n = <span class="tk-nu">10</span>;
    n += <span class="tk-nu">5</span>;
    <span class="tk-kw">return</span> n;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    next();
    next();
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, next());
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> next()
{
    <span class="tk-kw">static</span> <span class="tk-kw">int</span> n = <span class="tk-nu">10</span>;
    n += <span class="tk-nu">5</span>;
    <span class="tk-kw">return</span> n;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    next();
    next();
    <span class="tk-lb">cout</span> &lt;&lt; next() &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · static</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>15</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>20</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>25</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>30</span></button>
      </div>
      <div class="fb">static 只初始化一次，值會保留。三次呼叫依序變成 15、20、25，印出的是第三次的 25。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q8-rec"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> f(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n == <span class="tk-nu">0</span>) <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
    <span class="tk-kw">return</span> n + f(n - <span class="tk-nu">1</span>);
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, f(<span class="tk-nu">4</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> f(<span class="tk-kw">int</span> n)
{
    <span class="tk-kw">if</span> (n == <span class="tk-nu">0</span>) <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
    <span class="tk-kw">return</span> n + f(n - <span class="tk-nu">1</span>);
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; f(<span class="tk-nu">4</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 03 · 遞迴追蹤</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>4</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>24</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>無窮遞迴</span></button>
      </div>
      <div class="fb">f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + 1 + f(0) = 10。這是 1 加到 n，不是階乘。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q8-ptr"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">void</span> g(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> *b)
{
    a = a + <span class="tk-nu">1</span>;
    *b = *b + <span class="tk-nu">1</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">1</span>, y = <span class="tk-nu">1</span>;
    g(x, &amp;y);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, x, y);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">void</span> g(<span class="tk-kw">int</span> a, <span class="tk-kw">int</span> &amp;b)
{
    a = a + <span class="tk-nu">1</span>;
    b = b + <span class="tk-nu">1</span>;
}

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">1</span>, y = <span class="tk-nu">1</span>;
    g(x, y);
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; y &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 04 · 兩種參數</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>2 2</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>2 1</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>1 2</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>1 1</span></button>
      </div>
      <div class="fb">第一個參數是傳值，x 不變；第二個<span class="only-c">傳位址</span><span class="only-cpp">傳參考</span>，y 被改成 2。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · 觀念</div>
      <p>函式定義寫在 main 後面，又沒有寫原型，會怎樣？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>完全沒差</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>main 呼叫時編譯器還不認識它，會報錯或警告</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>執行時才會出錯</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>函式會被忽略</span></button>
      </div>
      <div class="fb">編譯器從上往下讀，要先看到原型或定義才能檢查呼叫對不對。C++ 一定報錯；C 依編譯器版本是錯誤或警告。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch8">我讀完本章了</button><a href="game.html#ch8" target="_blank" rel="noopener">到遊戲練習第 8 章</a><a href="#ch9" data-go="ch9">下一章：結構及類別</a></div>
  </div>
</section>
`.trim());
