window.registerStudyPage(String.raw`
<section class="page" id="ch4">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 04 · 資料型態</div>
    <h2 class="pt">04 · 資料型態</h2>
    <p class="lead">盒子有大有小，有的裝整數、有的裝小數、有的裝字元。選錯型態，答案就會莫名其妙地錯。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch4-1" data-toc="4-1 資料型態"><span class="sec-no">4-1</span>資料型態</h3>
    <p>電腦裡所有資料都是 0 和 1。一個 0 或 1 叫一個<b>位元</b>（bit），8 個位元叫一個<b>位元組</b>（byte）。型態決定盒子有幾個位元組，也就決定能裝多大的數。</p>
    <div class="tw"><table>
      <thead><tr><th>型態</th><th>用途</th><th>大小</th><th>範圍</th><th class="only-c">printf / scanf</th></tr></thead>
      <tbody>
        <tr><td><code>char</code></td><td>一個字元</td><td>1 byte</td><td>-128 ～ 127</td><td class="only-c"><code>%c</code></td></tr>
        <tr><td><code>short</code></td><td>小整數</td><td>2 bytes</td><td>-32768 ～ 32767</td><td class="only-c"><code>%hd</code></td></tr>
        <tr><td><b><code>int</code></b></td><td><b>一般整數（最常用）</b></td><td>4 bytes</td><td>約 -21 億 ～ 21 億</td><td class="only-c"><code>%d</code></td></tr>
        <tr><td><code>long long</code></td><td>很大的整數</td><td>8 bytes</td><td>約 ±9.2 × 10<sup>18</sup></td><td class="only-c"><code>%lld</code></td></tr>
        <tr><td><code>unsigned int</code></td><td>不會是負數的整數</td><td>4 bytes</td><td>0 ～ 約 42 億</td><td class="only-c"><code>%u</code></td></tr>
        <tr><td><code>float</code></td><td>單精度小數</td><td>4 bytes</td><td>約 7 位有效數字</td><td class="only-c"><code>%f</code> / <code>%f</code></td></tr>
        <tr><td><b><code>double</code></b></td><td><b>倍精度小數（最常用）</b></td><td>8 bytes</td><td>約 15 位有效數字</td><td class="only-c"><code>%f</code> / <code>%lf</code></td></tr>
        <tr><td><code>bool</code></td><td>真或假</td><td>1 byte</td><td><code>true</code>（1）或 <code>false</code>（0）</td><td class="only-c"><code>%d</code></td></tr>
      </tbody>
    </table></div>
    <p>大小是 Code::Blocks（gcc）上常見的值。用 <code>sizeof</code> 可以問編譯器某個型態到底幾個位元組：</p>
    <div class="code-wrap" data-ex="ch4-sizeof"><div class="code-head"><span class="code-title">用 sizeof 看各型態占幾個位元組</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-cm">// sizeof 的結果轉成 int 再用 %d 印，在各版本編譯器都能正常顯示</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"char      : %d byte\n"</span>,  (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(<span class="tk-kw">char</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"short     : %d bytes\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(<span class="tk-kw">short</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"int       : %d bytes\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(<span class="tk-kw">int</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"long long : %d bytes\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(<span class="tk-kw">long</span> <span class="tk-kw">long</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"float     : %d bytes\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(<span class="tk-kw">float</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"double    : %d bytes\n"</span>, (<span class="tk-kw">int</span>)<span class="tk-kw">sizeof</span>(<span class="tk-kw">double</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"char      : "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(<span class="tk-kw">char</span>) &lt;&lt; <span class="tk-st">" byte"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"short     : "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(<span class="tk-kw">short</span>) &lt;&lt; <span class="tk-st">" bytes"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"int       : "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(<span class="tk-kw">int</span>) &lt;&lt; <span class="tk-st">" bytes"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"long long : "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(<span class="tk-kw">long</span> <span class="tk-kw">long</span>) &lt;&lt; <span class="tk-st">" bytes"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"float     : "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(<span class="tk-kw">float</span>) &lt;&lt; <span class="tk-st">" bytes"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"double    : "</span> &lt;&lt; <span class="tk-kw">sizeof</span>(<span class="tk-kw">double</span>) &lt;&lt; <span class="tk-st">" bytes"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">char      : 1 byte
short     : 2 bytes
int       : 4 bytes
long long : 8 bytes
float     : 4 bytes
double    : 8 bytes</pre></div></div>
    <div class="note"><span class="note-lab">為什麼整數範圍是這樣</span><p>有正負號的型態，最左邊那個位元拿來表示正負（0 正、1 負），剩下的位元表示大小。所以 8 位元的 <code>char</code> 是 -2<sup>7</sup> ～ 2<sup>7</sup>−1，也就是 -128 ～ 127。加上 <code>unsigned</code> 就全部拿來表示大小，變成 0 ～ 2<sup>8</sup>−1 = 255。</p></div>
    <h4>字元 char</h4>
    <p>字元用<b>單引號</b>：<code>'A'</code>。電腦其實存的是它的 <b>ASCII 碼</b>（一個數字），所以字元可以加減。三個一定要記的碼：<code>'0'</code> = 48、<code>'A'</code> = 65、<code>'a'</code> = 97，大小寫差 32。</p>
    <div class="code-wrap" data-ex="ch4-char"><div class="code-head"><span class="code-title">字元其實是數字</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> c = <span class="tk-st">'A'</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%c = %d\n"</span>, c, c);      <span class="tk-cm">// 同一個值，用 %c 印是字元，用 %d 印是 ASCII 碼</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%c = %d\n"</span>, <span class="tk-st">'a'</span>, <span class="tk-st">'a'</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%c = %d\n"</span>, <span class="tk-st">'0'</span>, <span class="tk-st">'0'</span>);  <span class="tk-cm">// 字元 '0' 的碼是 48，不是 0</span>
    <span class="tk-kw">char</span> next = c + <span class="tk-nu">1</span>;              <span class="tk-cm">// 字元可以做加減</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"next = %c\n"</span>, next);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> c = <span class="tk-st">'A'</span>;
    <span class="tk-lb">cout</span> &lt;&lt; c &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; (<span class="tk-kw">int</span>)c &lt;&lt; <span class="tk-lb">endl</span>;       <span class="tk-cm">// 轉成 int 才會印出 ASCII 碼</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">'a'</span> &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; (<span class="tk-kw">int</span>)<span class="tk-st">'a'</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">'0'</span> &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; (<span class="tk-kw">int</span>)<span class="tk-st">'0'</span> &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 字元 '0' 的碼是 48，不是 0</span>
    <span class="tk-kw">char</span> next = c + <span class="tk-nu">1</span>;                          <span class="tk-cm">// 字元可以做加減</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"next = "</span> &lt;&lt; next &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">A = 65
a = 97
0 = 48
next = B</pre></div></div>
    <h4>布林 bool</h4>
    <p class="only-c">C 語言原本沒有 bool，要 <code>#include &lt;stdbool.h&gt;</code> 才能用 <code>bool</code>、<code>true</code>、<code>false</code>。</p>
    <p class="only-cpp">C++ 內建 <code>bool</code>、<code>true</code>、<code>false</code>。</p>
    <p>不管哪一種，真就是 1、假就是 0。反過來，任何不是 0 的數都會被當成「真」。</p>
    <div class="code-wrap" data-ex="ch4-bool"><div class="code-head"><span class="code-title">布林值：真與假</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>
<span class="tk-pp">#include &lt;stdbool.h&gt;        // C 要引入這個才有 bool、true、false</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">bool</span> isPass = <span class="tk-kw">true</span>;
    <span class="tk-kw">bool</span> isLate = <span class="tk-kw">false</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"isPass = %d\n"</span>, isPass);    <span class="tk-cm">// 印出來是 1</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"isLate = %d\n"</span>, isLate);    <span class="tk-cm">// 印出來是 0</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"5 &gt; 3 is %d\n"</span>, <span class="tk-nu">5</span> &gt; <span class="tk-nu">3</span>);     <span class="tk-cm">// 比較的結果也是 1 或 0</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">bool</span> isPass = <span class="tk-kw">true</span>;         <span class="tk-cm">// C++ 直接就有 bool</span>
    <span class="tk-kw">bool</span> isLate = <span class="tk-kw">false</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"isPass = "</span> &lt;&lt; isPass &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 印出來是 1</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"isLate = "</span> &lt;&lt; isLate &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 印出來是 0</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"5 &gt; 3 is "</span> &lt;&lt; (<span class="tk-nu">5</span> &gt; <span class="tk-nu">3</span>) &lt;&lt; <span class="tk-lb">endl</span>; <span class="tk-cm">// 比較的結果也是 1 或 0</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">isPass = 1
isLate = 0
5 &gt; 3 is 1</pre></div></div>
    <h4>溢位</h4>
    <p>把超過範圍的值放進盒子，不會報錯，而是會像里程表一樣「繞一圈」，這叫<b>溢位</b>（overflow）。用下面的實驗室試試。</p>
    <div class="lab" id="lab-bits">
      <div class="lab-top">
        <h4>實驗室 · 數字在記憶體裡長什麼樣</h4>
        <div class="presets">
          <button type="button" data-preset="char:127">char 放 127</button>
          <button type="button" data-preset="char:128">char 放 128</button>
          <button type="button" data-preset="unsigned char:256">unsigned char 放 256</button>
          <button type="button" data-preset="char:-1">char 放 -1</button>
        </div>
      </div>
      <div class="ctl">
        <label>型態 <select id="bitsType"><option>char</option><option>unsigned char</option><option>short</option><option>int</option></select></label>
        <label>想存的值 <input type="number" id="bitsVal" value="65"></label>
      </div>
      <div class="bits"></div>
      <div class="kpi-grid"></div>
      <div class="spec-line"></div>
      <p class="lab-caption">黑色格子是 1。有正負號的型態，最左邊（銅色框）是正負號位元。試試把 char 從 127 加到 128，正負號位元變成 1，數值就從最大變成最小。</p>
    </div>
    <div class="code-wrap" data-ex="ch4-overflow"><div class="code-head"><span class="code-title">溢位：盒子裝不下會怎樣</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">unsigned</span> <span class="tk-kw">char</span> u = <span class="tk-nu">255</span>;      <span class="tk-cm">// 0 ~ 255，已經是最大值</span>
    u = u + <span class="tk-nu">1</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"unsigned char: 255 + 1 = %d\n"</span>, u);

    <span class="tk-kw">short</span> s = <span class="tk-nu">32767</span>;            <span class="tk-cm">// -32768 ~ 32767，已經是最大值</span>
    s = s + <span class="tk-nu">1</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"short: 32767 + 1 = %d\n"</span>, s);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">unsigned</span> <span class="tk-kw">char</span> u = <span class="tk-nu">255</span>;      <span class="tk-cm">// 0 ~ 255，已經是最大值</span>
    u = u + <span class="tk-nu">1</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"unsigned char: 255 + 1 = "</span> &lt;&lt; (<span class="tk-kw">int</span>)u &lt;&lt; <span class="tk-lb">endl</span>;

    <span class="tk-kw">short</span> s = <span class="tk-nu">32767</span>;            <span class="tk-cm">// -32768 ~ 32767，已經是最大值</span>
    s = s + <span class="tk-nu">1</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"short: 32767 + 1 = "</span> &lt;&lt; s &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">unsigned char: 255 + 1 = 0
short: 32767 + 1 = -32768</pre></div></div>
    <div class="note warn"><span class="note-lab">int 也會溢位</span><p><code>int</code> 超過約 21 億也會出問題，而且這種情況在 C/C++ 標準裡屬於「結果沒有保證」。算階乘、算大數字的乘法時要特別小心，需要時改用 <code>long long</code>。</p></div>
    <h4>小數的誤差</h4>
    <p>很多小數（例如 0.1）用二進位存不完整，只能存一個非常接近的值。<code>float</code> 的誤差比 <code>double</code> 大，所以<b>小數一律用 double</b>。也因為有誤差，<b>不要用 <code>==</code> 判斷兩個小數是否相等</b>。</p>
    <div class="code-wrap" data-ex="ch4-float"><div class="code-head"><span class="code-title">小數不是完全精準的</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">float</span> f = <span class="tk-nu">0.1f</span>;
    <span class="tk-kw">double</span> d = <span class="tk-nu">0.1</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"float  0.1 = %.10f\n"</span>, f);
    <span class="tk-lb">printf</span>(<span class="tk-st">"double 0.1 = %.10f\n"</span>, d);
    <span class="tk-lb">printf</span>(<span class="tk-st">"0.1 + 0.2 == 0.3 ? %d\n"</span>, <span class="tk-nu">0.1</span> + <span class="tk-nu">0.2</span> == <span class="tk-nu">0.3</span>);   <span class="tk-cm">// 竟然是 0（假）</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">float</span> f = <span class="tk-nu">0.1f</span>;
    <span class="tk-kw">double</span> d = <span class="tk-nu">0.1</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">10</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"float  0.1 = "</span> &lt;&lt; f &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"double 0.1 = "</span> &lt;&lt; d &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"0.1 + 0.2 == 0.3 ? "</span> &lt;&lt; (<span class="tk-nu">0.1</span> + <span class="tk-nu">0.2</span> == <span class="tk-nu">0.3</span>) &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 竟然是 0（假）</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">float  0.1 = 0.1000000015
double 0.1 = 0.1000000000
0.1 + 0.2 == 0.3 ? 0</pre></div></div>

    <h3 id="ch4-2" data-toc="4-2 資料型態轉換"><span class="sec-no">4-2</span>資料型態轉換</h3>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">IMPLICIT</span>自動轉換</div>
        <div class="concept-desc"><p>不同型態一起運算時，小的會自動升級成大的：<code>int</code> + <code>double</code> → 結果是 <code>double</code>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">INT / INT</span>整數除法</div>
        <div class="concept-desc"><p><b>兩邊都是整數，結果就是整數</b>，小數部分直接丟掉：<code>7 / 2</code> 是 3，不是 3.5。這是全書最常考的陷阱。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">ASSIGN</span>存進較小的盒子</div>
        <div class="concept-desc"><p>小數存進 <code>int</code>：小數部分直接<b>捨去</b>（不是四捨五入），<code>3.99</code> 變 <code>3</code>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">CAST</span>強制轉換</div>
        <div class="concept-desc"><p>在值前面加上 <code>(型態)</code>，例如 <code>(double)a</code>，自己決定要轉成什麼。<span class="only-cpp">C++ 另外有比較正式的寫法 <code>static_cast&lt;double&gt;(a)</code>，效果一樣。</span></p></div></div>
    </div>
    <div class="code-wrap" data-ex="ch4-conv"><div class="code-head"><span class="code-title">自動轉換與強制轉換</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">7</span>, b = <span class="tk-nu">2</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"a / b          = %d\n"</span>, a / b);             <span class="tk-cm">// 整數 / 整數 = 整數，小數直接丟掉</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"a / 2.0        = %.2f\n"</span>, a / <span class="tk-nu">2.0</span>);         <span class="tk-cm">// 有一邊是小數，結果就是小數</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"(double)a / b  = %.2f\n"</span>, (<span class="tk-kw">double</span>)a / b);   <span class="tk-cm">// 先把 a 轉成 double 再除</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"(double)(a / b)= %.2f\n"</span>, (<span class="tk-kw">double</span>)(a / b)); <span class="tk-cm">// 先整數除完才轉，太晚了</span>

    <span class="tk-kw">int</span> n = <span class="tk-nu">3.99</span>;               <span class="tk-cm">// 小數存進整數：小數部分直接捨去，不是四捨五入</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"int n = 3.99  -&gt; %d\n"</span>, n);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">7</span>, b = <span class="tk-nu">2</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a / b          = "</span> &lt;&lt; a / b &lt;&lt; <span class="tk-lb">endl</span>;               <span class="tk-cm">// 整數 / 整數 = 整數，小數直接丟掉</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a / 2.0        = "</span> &lt;&lt; a / <span class="tk-nu">2.0</span> &lt;&lt; <span class="tk-lb">endl</span>;             <span class="tk-cm">// 有一邊是小數，結果就是小數</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"(double)a / b  = "</span> &lt;&lt; (<span class="tk-kw">double</span>)a / b &lt;&lt; <span class="tk-lb">endl</span>;       <span class="tk-cm">// 先把 a 轉成 double 再除</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"(double)(a / b)= "</span> &lt;&lt; (<span class="tk-kw">double</span>)(a / b) &lt;&lt; <span class="tk-lb">endl</span>;     <span class="tk-cm">// 先整數除完才轉，太晚了</span>

    <span class="tk-kw">int</span> n = <span class="tk-nu">3.99</span>;               <span class="tk-cm">// 小數存進整數：小數部分直接捨去，不是四捨五入</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"int n = 3.99  -&gt; "</span> &lt;&lt; n &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-cm">// C++ 也可以寫 static_cast&lt;double&gt;(a) / b，意思和 (double)a / b 一樣</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">a / b          = 3
a / 2.0        = 3.50
(double)a / b  = 3.50
(double)(a / b)= 3.00
int n = 3.99  -&gt; 3</pre></div></div>
    <div class="note warn"><span class="note-lab">轉換的時機</span><p><code>(double)a / b</code> 是先把 a 變小數再除，得到 3.5；<code>(double)(a / b)</code> 是先整數除完得到 3，再把 3 變成 3.00，已經來不及了。</p></div>

    <h3 id="ch4-3" data-toc="4-3 資料型態應用實例"><span class="sec-no">4-3</span>資料型態應用實例</h3>
    <p>三個例子都在處理「型態選錯就會出錯」的情況，完整拆解在「② 例題與實作」：</p>
    <ul>
      <li><a href="#ex4-1" data-jump="ex4-1">例 4-1 三科平均</a>：整數除法的陷阱</li>
      <li><a href="#ex4-2" data-jump="ex4-2">例 4-2 小寫轉大寫</a>：字元就是數字</li>
      <li><a href="#ex4-3" data-jump="ex4-3">例 4-3 四捨五入</a>：利用「轉 int 會捨去」</li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch4-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex4-1">
      <div class="hd"><span>例 4-1 · 三科平均</span><span class="ex-meta">4-2 整數除法</span></div>
      <div class="bd">
        <div class="prob">輸入三科成績（整數），算出平均，要有小數。</div>
        <div class="step"><span class="step-no">STEP 1</span>總和 80 + 75 + 92 = 247。直接寫 <code>sum / 3</code>：兩邊都是 int，結果是 82，小數 .33 不見了。</div>
        <div class="step"><span class="step-no">STEP 2</span>讓其中一邊變成小數就好：<code>sum / 3.0</code> 或 <code>(double)sum / 3</code>，結果 82.33。
          <div class="code-wrap" data-ex="ch4-avg"><div class="code-head"><span class="code-title">例 4-1 三科平均（注意整數除法）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s1, s2, s3;
    <span class="tk-lb">printf</span>(<span class="tk-st">"three scores: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d %d %d"</span>, &amp;s1, &amp;s2, &amp;s3);
    <span class="tk-kw">int</span> sum = s1 + s2 + s3;
    <span class="tk-lb">printf</span>(<span class="tk-st">"wrong avg = %d\n"</span>, sum / <span class="tk-nu">3</span>);             <span class="tk-cm">// 整數除法，小數不見了</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"right avg = %.2f\n"</span>, sum / <span class="tk-nu">3.0</span>);         <span class="tk-cm">// 寫 3.0 讓它變成小數除法</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s1, s2, s3;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"three scores: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; s1 &gt;&gt; s2 &gt;&gt; s3;
    <span class="tk-kw">int</span> sum = s1 + s2 + s3;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"wrong avg = "</span> &lt;&lt; sum / <span class="tk-nu">3</span> &lt;&lt; <span class="tk-lb">endl</span>;        <span class="tk-cm">// 整數除法，小數不見了</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"right avg = "</span> &lt;&lt; sum / <span class="tk-nu">3.0</span> &lt;&lt; <span class="tk-lb">endl</span>;      <span class="tk-cm">// 寫 3.0 讓它變成小數除法</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">three scores: <span class="run-in">80 75 92</span>
wrong avg = 82
right avg = 82.33</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex4-2">
      <div class="hd"><span>例 4-2 · 小寫轉大寫</span><span class="ex-meta">4-1 字元</span></div>
      <div class="bd">
        <div class="prob">輸入一個小寫英文字母，輸出它的大寫，並印出兩者的 ASCII 碼。</div>
        <div class="step"><span class="step-no">STEP 1</span>'a' 是 97、'A' 是 65，相差 32。所有字母都一樣差 32，所以大寫 = 小寫 − 32。</div>
        <div class="step"><span class="step-no">STEP 2</span>也可以寫成 <code>c - 'a' + 'A'</code>，不用記 32 這個數字，意思一樣。
          <div class="code-wrap" data-ex="ch4-case"><div class="code-head"><span class="code-title">例 4-2 小寫轉大寫</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> c;
    <span class="tk-lb">printf</span>(<span class="tk-st">"a lowercase letter: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">" %c"</span>, &amp;c);           <span class="tk-cm">// %c 前面空一格，可以跳過前面的空白和換行</span>
    <span class="tk-kw">char</span> up = c - <span class="tk-nu">32</span>;           <span class="tk-cm">// 'a'(97) - 'A'(65) = 32</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"%c -&gt; %c (ASCII %d -&gt; %d)\n"</span>, c, up, c, up);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> c;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a lowercase letter: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; c;
    <span class="tk-kw">char</span> up = c - <span class="tk-nu">32</span>;           <span class="tk-cm">// 'a'(97) - 'A'(65) = 32</span>
    <span class="tk-lb">cout</span> &lt;&lt; c &lt;&lt; <span class="tk-st">" -&gt; "</span> &lt;&lt; up &lt;&lt; <span class="tk-st">" (ASCII "</span> &lt;&lt; (<span class="tk-kw">int</span>)c &lt;&lt; <span class="tk-st">" -&gt; "</span> &lt;&lt; (<span class="tk-kw">int</span>)up &lt;&lt; <span class="tk-st">")"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">a lowercase letter: <span class="run-in">g</span>
g -&gt; G (ASCII 103 -&gt; 71)</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex4-3">
      <div class="hd"><span>例 4-3 · 四捨五入到整數</span><span class="ex-meta">4-2 強制轉換</span></div>
      <div class="bd">
        <div class="prob">輸入兩個正的小數，分別輸出「直接轉 int」和「四捨五入」的結果。</div>
        <div class="step"><span class="step-no">STEP 1</span>轉成 int 會捨去小數：3.6 → 3。</div>
        <div class="step"><span class="step-no">STEP 2</span>先加 0.5 再捨去，剛好就是四捨五入：3.6 + 0.5 = 4.1 → 4；2.4 + 0.5 = 2.9 → 2。（這招只適用正數。）
          <div class="code-wrap" data-ex="ch4-round"><div class="code-head"><span class="code-title">例 4-3 四捨五入到整數</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> x, y;
    <span class="tk-lb">printf</span>(<span class="tk-st">"two numbers: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%lf %lf"</span>, &amp;x, &amp;y);
    <span class="tk-lb">printf</span>(<span class="tk-st">"(int)x = %d, rounded = %d\n"</span>, (<span class="tk-kw">int</span>)x, (<span class="tk-kw">int</span>)(x + <span class="tk-nu">0.5</span>));
    <span class="tk-lb">printf</span>(<span class="tk-st">"(int)y = %d, rounded = %d\n"</span>, (<span class="tk-kw">int</span>)y, (<span class="tk-kw">int</span>)(y + <span class="tk-nu">0.5</span>));
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> x, y;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"two numbers: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; x &gt;&gt; y;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"(int)x = "</span> &lt;&lt; (<span class="tk-kw">int</span>)x &lt;&lt; <span class="tk-st">", rounded = "</span> &lt;&lt; (<span class="tk-kw">int</span>)(x + <span class="tk-nu">0.5</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"(int)y = "</span> &lt;&lt; (<span class="tk-kw">int</span>)y &lt;&lt; <span class="tk-st">", rounded = "</span> &lt;&lt; (<span class="tk-kw">int</span>)(y + <span class="tk-nu">0.5</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">two numbers: <span class="run-in">3.6 2.4</span>
(int)x = 3, rounded = 4
(int)y = 2, rounded = 2</pre></div></div></div>
      </div>
    </div>

    <h3 id="ch4-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 4-1</span>輸入體重（公斤）和身高（公分），算出 BMI = 體重 ÷ 身高（公尺）²，取到小數 1 位。輸入 <code>60 170</code> 應該得到 20.8。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch4-ans-bmi"><div class="code-head"><span class="code-title">練習 4-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> kg, cm;
    <span class="tk-lb">printf</span>(<span class="tk-st">"weight(kg) height(cm): "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%lf %lf"</span>, &amp;kg, &amp;cm);
    <span class="tk-kw">double</span> m = cm / <span class="tk-nu">100</span>;            <span class="tk-cm">// 公分換成公尺</span>
    <span class="tk-kw">double</span> bmi = kg / (m * m);
    <span class="tk-lb">printf</span>(<span class="tk-st">"BMI = %.1f\n"</span>, bmi);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> kg, cm;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"weight(kg) height(cm): "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; kg &gt;&gt; cm;
    <span class="tk-kw">double</span> m = cm / <span class="tk-nu">100</span>;            <span class="tk-cm">// 公分換成公尺</span>
    <span class="tk-kw">double</span> bmi = kg / (m * m);
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">1</span>) &lt;&lt; <span class="tk-st">"BMI = "</span> &lt;&lt; bmi &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">weight(kg) height(cm): <span class="run-in">60 170</span>
BMI = 20.8</pre></div></div></details>
    <p class="task"><span class="task-no">練習 4-2</span>輸入一個數字字元（例如 <code>7</code>），用字元的方式讀進來，再把它變成真正的整數，印出它乘以 3 的結果。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch4-ans-digit"><div class="code-head"><span class="code-title">練習 4-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> ch;
    <span class="tk-lb">printf</span>(<span class="tk-st">"a digit character: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">" %c"</span>, &amp;ch);
    <span class="tk-kw">int</span> n = ch - <span class="tk-st">'0'</span>;           <span class="tk-cm">// '7'(55) - '0'(48) = 7</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"'%c' as number = %d, times 3 = %d\n"</span>, ch, n, n * <span class="tk-nu">3</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> ch;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"a digit character: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; ch;
    <span class="tk-kw">int</span> n = ch - <span class="tk-st">'0'</span>;           <span class="tk-cm">// '7'(55) - '0'(48) = 7</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"'"</span> &lt;&lt; ch &lt;&lt; <span class="tk-st">"' as number = "</span> &lt;&lt; n &lt;&lt; <span class="tk-st">", times 3 = "</span> &lt;&lt; n * <span class="tk-nu">3</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">a digit character: <span class="run-in">7</span>
'7' as number = 7, times 3 = 21</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch4-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q4-div"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">9</span>, b = <span class="tk-nu">4</span>;
    <span class="tk-kw">double</span> c = a / b;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%.2f\n"</span>, c);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a = <span class="tk-nu">9</span>, b = <span class="tk-nu">4</span>;
    <span class="tk-kw">double</span> c = a / b;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>) &lt;&lt; c &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 整數除法</div>
      <p>c 是 double，輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>2.25</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>2.00</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>2</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>2.30</span></button>
      </div>
      <div class="fb">右邊 <code>a / b</code> 先算，兩個都是 int，得到 2；存進 double 才變成 2.0。c 是 double 救不回已經丟掉的小數。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q4-char"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> c = <span class="tk-st">'B'</span> + <span class="tk-nu">3</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%c\n"</span>, c);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">char</span> c = <span class="tk-st">'B'</span> + <span class="tk-nu">3</span>;
    <span class="tk-lb">cout</span> &lt;&lt; c &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · 字元運算</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>B3</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>69</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>E</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>D</span></button>
      </div>
      <div class="fb">'B' 是 66，加 3 是 69，也就是 'E'。因為用字元的方式輸出，印出的是 E 而不是 69。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 03 · 範圍</div>
      <p>8 位元、有正負號的 char，可以表示的範圍是？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>0 ～ 255</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>-128 ～ 127</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>-127 ～ 128</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>-255 ～ 255</span></button>
      </div>
      <div class="fb">n 位元有號整數的範圍是 -2<sup>n-1</sup> ～ 2<sup>n-1</sup>−1，n = 8 時是 -128 ～ 127。0 ～ 255 是 unsigned char。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 04 · 選型態</div>
      <p>要存「全班的平均身高（公分，要有小數）」，最適合的型態是？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>int</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>char</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>double</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>bool</span></button>
      </div>
      <div class="fb">有小數就用 double。float 也能存，但精確度比較差，沒有特別理由就用 double。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · 轉換</div>
      <p>int a = 5, b = 2; 下列哪一個運算的結果是 2.5？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>a / b</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>(double)(a / b)</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>(double)a / b</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>(int)2.5</span></button>
      </div>
      <div class="fb">C 先把 a 轉成 5.0 再除，得到 2.5。B 是先整數除得到 2 才轉，結果是 2.0。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch4">我讀完本章了</button><a href="game.html#ch4" target="_blank" rel="noopener">到遊戲練習第 4 章</a><a href="#ch5" data-go="ch5">下一章：運算式與運算子</a></div>
  </div>
</section>
`.trim());
