window.registerStudyPage(String.raw`
<section class="page" id="ch6">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 06 · 流程指令及迴圈</div>
    <h2 class="pt">06 · 流程指令及迴圈</h2>
    <p class="lead">到目前為止，程式都是從上往下一行一行做。這章讓程式會「判斷」和「重複」，能做的事一下子多很多。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch6-1" data-toc="6-1 流程指令"><span class="sec-no">6-1</span>流程指令</h3>
    <p>任何程式都只由三種結構組成：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">SEQUENCE</span>循序</div><div class="concept-desc"><p>從上往下一行一行做（前幾章都是）。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">SELECTION</span>選擇</div><div class="concept-desc"><p>依條件決定做哪一段：<code>if</code>、<code>switch</code>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">REPETITION</span>重複</div><div class="concept-desc"><p>條件成立就一直做：<code>for</code>、<code>while</code>、<code>do-while</code>（6-2）。</p></div></div>
    </div>
    <h4>if 與 if-else</h4>
    <p>小括號裡放條件，條件成立（非 0）就做大括號裡的事；有 <code>else</code> 的話，不成立就做 else 那一段。</p>
    <div class="code-wrap" data-ex="ch6-ifelse"><div class="code-head"><span class="code-title">if / else</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score;
    <span class="tk-lb">printf</span>(<span class="tk-st">"score: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;score);
    <span class="tk-kw">if</span> (score &gt;= <span class="tk-nu">60</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"pass\n"</span>);
    } <span class="tk-kw">else</span> {
        <span class="tk-lb">printf</span>(<span class="tk-st">"fail, need %d more points\n"</span>, <span class="tk-nu">60</span> - score);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"done\n"</span>);       <span class="tk-cm">// 不在 if 裡面，一定會執行</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; score;
    <span class="tk-kw">if</span> (score &gt;= <span class="tk-nu">60</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"pass"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"fail, need "</span> &lt;&lt; <span class="tk-nu">60</span> - score &lt;&lt; <span class="tk-st">" more points"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"done"</span> &lt;&lt; <span class="tk-lb">endl</span>;     <span class="tk-cm">// 不在 if 裡面，一定會執行</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">score: <span class="run-in">58</span>
fail, need 2 more points
done</pre></div></div>
    <h4>多重選擇 else if</h4>
    <p>從上往下檢查，<b>第一個成立的就做，做完整串結束</b>，後面的不會再檢查。所以條件的順序很重要。</p>
    <div class="code-wrap" data-ex="ch6-grade"><div class="code-head"><span class="code-title">例 6-1 成績等第（多重選擇）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s;
    <span class="tk-lb">printf</span>(<span class="tk-st">"score: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;s);
    <span class="tk-kw">if</span> (s &lt; <span class="tk-nu">0</span> || s &gt; <span class="tk-nu">100</span>) {             <span class="tk-cm">// 先把不合理的輸入擋掉</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"invalid\n"</span>);
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">90</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"A\n"</span>);
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">80</span>) {               <span class="tk-cm">// 能走到這裡，代表 s &lt; 90 了</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"B\n"</span>);
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">70</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"C\n"</span>);
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">60</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"D\n"</span>);
    } <span class="tk-kw">else</span> {
        <span class="tk-lb">printf</span>(<span class="tk-st">"E\n"</span>);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> s;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; s;
    <span class="tk-kw">if</span> (s &lt; <span class="tk-nu">0</span> || s &gt; <span class="tk-nu">100</span>) {             <span class="tk-cm">// 先把不合理的輸入擋掉</span>
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"invalid"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">90</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"A"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">80</span>) {               <span class="tk-cm">// 能走到這裡，代表 s &lt; 90 了</span>
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"B"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">70</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"C"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> <span class="tk-kw">if</span> (s &gt;= <span class="tk-nu">60</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"D"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"E"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">score: <span class="run-in">83</span>
B</pre></div></div>
    <h4>switch</h4>
    <p>當你要依「某個整數或字元等於哪個值」來分路時，<code>switch</code> 比一長串 <code>else if</code> 清楚：</p>
    <div class="code-wrap" data-ex="ch6-switch"><div class="code-head"><span class="code-title">switch：依數值分路</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> day;
    <span class="tk-lb">printf</span>(<span class="tk-st">"day (1-7): "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;day);
    <span class="tk-kw">switch</span> (day) {
        <span class="tk-kw">case</span> <span class="tk-nu">1</span>: <span class="tk-kw">case</span> <span class="tk-nu">2</span>: <span class="tk-kw">case</span> <span class="tk-nu">3</span>: <span class="tk-kw">case</span> <span class="tk-nu">4</span>: <span class="tk-kw">case</span> <span class="tk-nu">5</span>:     <span class="tk-cm">// 多個 case 共用同一段</span>
            <span class="tk-lb">printf</span>(<span class="tk-st">"school day\n"</span>);
            <span class="tk-kw">break</span>;                                  <span class="tk-cm">// 做完就跳出 switch</span>
        <span class="tk-kw">case</span> <span class="tk-nu">6</span>:
        <span class="tk-kw">case</span> <span class="tk-nu">7</span>:
            <span class="tk-lb">printf</span>(<span class="tk-st">"weekend\n"</span>);
            <span class="tk-kw">break</span>;
        <span class="tk-kw">default</span>:                                    <span class="tk-cm">// 上面都不符合</span>
            <span class="tk-lb">printf</span>(<span class="tk-st">"no such day\n"</span>);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> day;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"day (1-7): "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; day;
    <span class="tk-kw">switch</span> (day) {
        <span class="tk-kw">case</span> <span class="tk-nu">1</span>: <span class="tk-kw">case</span> <span class="tk-nu">2</span>: <span class="tk-kw">case</span> <span class="tk-nu">3</span>: <span class="tk-kw">case</span> <span class="tk-nu">4</span>: <span class="tk-kw">case</span> <span class="tk-nu">5</span>:     <span class="tk-cm">// 多個 case 共用同一段</span>
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"school day"</span> &lt;&lt; <span class="tk-lb">endl</span>;
            <span class="tk-kw">break</span>;                                  <span class="tk-cm">// 做完就跳出 switch</span>
        <span class="tk-kw">case</span> <span class="tk-nu">6</span>:
        <span class="tk-kw">case</span> <span class="tk-nu">7</span>:
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"weekend"</span> &lt;&lt; <span class="tk-lb">endl</span>;
            <span class="tk-kw">break</span>;
        <span class="tk-kw">default</span>:                                    <span class="tk-cm">// 上面都不符合</span>
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"no such day"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">day (1-7): <span class="run-in">6</span>
weekend</pre></div></div>
    <div class="note warn"><span class="note-lab">switch 三個規則</span>
      <p>1. 每個 <code>case</code> 後面通常要加 <code>break</code>，不然會一路「掉下去」把下面的 case 也做掉。</p>
      <p>2. <code>case</code> 後面只能是整數或字元常數，不能寫 <code>case score &gt;= 90:</code> 這種範圍。</p>
      <p>3. <code>default</code> 處理「上面都不是」的情況，可以省略，但建議寫。</p></div>
    <h4>常見陷阱</h4>
    <div class="code-wrap" data-ex="ch6-trap"><div class="code-head"><span class="code-title">陷阱：把 == 寫成 =</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">5</span>;
    <span class="tk-kw">if</span> (x = <span class="tk-nu">0</span>) {                <span class="tk-cm">// 錯！這是把 0 存進 x，值是 0，當成「假」</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"x is zero\n"</span>);
    } <span class="tk-kw">else</span> {
        <span class="tk-lb">printf</span>(<span class="tk-st">"x is not zero, x = %d\n"</span>, x);   <span class="tk-cm">// x 已經被改成 0 了</span>
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">5</span>;
    <span class="tk-kw">if</span> (x = <span class="tk-nu">0</span>) {                <span class="tk-cm">// 錯！這是把 0 存進 x，值是 0，當成「假」</span>
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x is zero"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    } <span class="tk-kw">else</span> {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"x is not zero, x = "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// x 已經被改成 0 了</span>
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">x is not zero, x = 0</pre></div></div>
    <p>上面這段編譯器只會給「警告」，不會擋下來，所以一定要注意 Build messages 裡的 warning。另外兩個常見錯誤：</p>
    <ul>
      <li><code>if (x &gt; 0);</code>　小括號後面多了分號，等於「如果成立就什麼都不做」，下面的大括號每次都會執行。</li>
      <li>省略大括號：<code>if</code> 沒加大括號時，只有<b>緊接的那一行</b>屬於它。習慣永遠加大括號最安全。</li>
    </ul>

    <h3 id="ch6-2" data-toc="6-2 迴圈指令"><span class="sec-no">6-2</span>迴圈指令</h3>
    <h4>for：知道要跑幾圈</h4>
    <p><code>for (起點; 條件; 更新)</code>：先做一次「起點」，然後每圈「檢查條件 → 做大括號 → 做更新」，條件不成立就離開。</p>
    <div class="code-wrap" data-ex="ch6-for"><div class="code-head"><span class="code-title">for 迴圈</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-cm">// (起點; 條件; 每圈結束後做什麼)</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">5</span>; i++) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">10</span>; i &gt; <span class="tk-nu">0</span>; i -= <span class="tk-nu">3</span>) {   <span class="tk-cm">// 倒數，每次減 3</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-cm">// (起點; 條件; 每圈結束後做什麼)</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">5</span>; i++) {
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">10</span>; i &gt; <span class="tk-nu">0</span>; i -= <span class="tk-nu">3</span>) {   <span class="tk-cm">// 倒數，每次減 3</span>
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1 2 3 4 5 
10 7 4 1 </pre></div></div>
    <div class="lab" id="lab-loop">
      <div class="lab-top">
        <h4>實驗室 · 一圈一圈追蹤迴圈</h4>
        <div class="presets">
          <button type="button" data-preset="sum" class="on">1 加到 n</button>
          <button type="button" data-preset="fact">n 階乘</button>
          <button type="button" data-preset="odd">印出奇數</button>
        </div>
      </div>
      <div class="ctl">
        <label>n = <input type="range" id="loopN" min="1" max="10" value="5"> <b id="loopNv">5</b></label>
        <button type="button" class="btn pri" id="loopStep">走一圈</button>
        <button type="button" class="btn" id="loopAll">跑完</button>
        <button type="button" class="btn" id="loopReset">重來</button>
      </div>
      <div class="lab-code"></div>
      <div class="kpi-grid"></div>
      <div class="trace"><table><thead></thead><tbody></tbody></table></div>
      <p class="lab-caption">注意最後一列：i 已經超過 n，條件不成立才離開迴圈。所以迴圈結束後 i 的值是 n + 1（印奇數時是第一個超過 n 的奇數）。</p>
    </div>
    <h4>while：不知道要跑幾圈</h4>
    <p>只有條件，條件成立就一直做。適合「做到某個狀況出現為止」。</p>
    <div class="code-wrap" data-ex="ch6-while"><div class="code-head"><span class="code-title">while：不知道要跑幾圈時</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> money = <span class="tk-nu">1000</span>;
    <span class="tk-kw">int</span> year = <span class="tk-nu">0</span>;
    <span class="tk-kw">while</span> (money &lt; <span class="tk-nu">2000</span>) {          <span class="tk-cm">// 條件成立就繼續</span>
        money = money * <span class="tk-nu">110</span> / <span class="tk-nu">100</span>;  <span class="tk-cm">// 每年多 10%</span>
        year++;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"after %d years: %d\n"</span>, year, money);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> money = <span class="tk-nu">1000</span>;
    <span class="tk-kw">int</span> year = <span class="tk-nu">0</span>;
    <span class="tk-kw">while</span> (money &lt; <span class="tk-nu">2000</span>) {          <span class="tk-cm">// 條件成立就繼續</span>
        money = money * <span class="tk-nu">110</span> / <span class="tk-nu">100</span>;  <span class="tk-cm">// 每年多 10%</span>
        year++;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"after "</span> &lt;&lt; year &lt;&lt; <span class="tk-st">" years: "</span> &lt;&lt; money &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">after 8 years: 2142</pre></div></div>
    <h4>do-while：至少做一次</h4>
    <p>先做再檢查，所以大括號裡至少會做一次。最常用在「輸入不合法就再問一次」。注意結尾的 <code>while (...)</code> 後面<b>要加分號</b>。</p>
    <div class="code-wrap" data-ex="ch6-dowhile"><div class="code-head"><span class="code-title">do-while：至少做一次（檢查輸入）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-kw">do</span> {
        <span class="tk-lb">printf</span>(<span class="tk-st">"choose 1-5: "</span>);
        <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    } <span class="tk-kw">while</span> (n &lt; <span class="tk-nu">1</span> || n &gt; <span class="tk-nu">5</span>);       <span class="tk-cm">// 不合法就再問一次</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"you chose %d\n"</span>, n);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-kw">do</span> {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"choose 1-5: "</span>;
        <span class="tk-lb">cin</span> &gt;&gt; n;
    } <span class="tk-kw">while</span> (n &lt; <span class="tk-nu">1</span> || n &gt; <span class="tk-nu">5</span>);       <span class="tk-cm">// 不合法就再問一次</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"you chose "</span> &lt;&lt; n &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">choose 1-5: <span class="run-in">9</span>
choose 1-5: <span class="run-in">0</span>
choose 1-5: <span class="run-in">3</span>
you chose 3</pre></div></div>
    <div class="tw"><table>
      <thead><tr><th></th><th>for</th><th>while</th><th>do-while</th></tr></thead>
      <tbody>
        <tr><td>什麼時候檢查條件</td><td>每圈開始前</td><td>每圈開始前</td><td>每圈結束後</td></tr>
        <tr><td>最少執行幾次</td><td>0 次</td><td>0 次</td><td><b>1 次</b></td></tr>
        <tr><td>適合</td><td>次數固定</td><td>次數不固定</td><td>至少要做一次</td></tr>
      </tbody>
    </table></div>
    <h4>break 與 continue</h4>
    <p><code>break</code>：立刻離開整個迴圈。<code>continue</code>：跳過這一圈剩下的部分，直接進入下一圈。</p>
    <div class="code-wrap" data-ex="ch6-break"><div class="code-head"><span class="code-title">break 與 continue</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">10</span>; i++) {
        <span class="tk-kw">if</span> (i % <span class="tk-nu">3</span> == <span class="tk-nu">0</span>) {
            <span class="tk-kw">continue</span>;       <span class="tk-cm">// 跳過這一圈剩下的部分，直接下一圈</span>
        }
        <span class="tk-kw">if</span> (i &gt; <span class="tk-nu">8</span>) {
            <span class="tk-kw">break</span>;          <span class="tk-cm">// 整個迴圈結束</span>
        }
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">10</span>; i++) {
        <span class="tk-kw">if</span> (i % <span class="tk-nu">3</span> == <span class="tk-nu">0</span>) {
            <span class="tk-kw">continue</span>;       <span class="tk-cm">// 跳過這一圈剩下的部分，直接下一圈</span>
        }
        <span class="tk-kw">if</span> (i &gt; <span class="tk-nu">8</span>) {
            <span class="tk-kw">break</span>;          <span class="tk-cm">// 整個迴圈結束</span>
        }
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1 2 4 5 7 8 </pre></div></div>
    <p>「一直讀到某個特別的值才停」是很常見的寫法，那個特別的值叫<b>哨兵值</b>：</p>
    <div class="code-wrap" data-ex="ch6-sentinel"><div class="code-head"><span class="code-title">輸入 0 才停：總和與平均</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x, sum = <span class="tk-nu">0</span>, count = <span class="tk-nu">0</span>;
    <span class="tk-kw">while</span> (<span class="tk-nu">1</span>) {                         <span class="tk-cm">// 1 永遠是真：一直做，直到 break</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"score (0 to stop): "</span>);
        <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;x);
        <span class="tk-kw">if</span> (x == <span class="tk-nu">0</span>) <span class="tk-kw">break</span>;
        sum += x;
        count++;
    }
    <span class="tk-kw">if</span> (count &gt; <span class="tk-nu">0</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"count = %d, sum = %d, avg = %.2f\n"</span>, count, sum, (<span class="tk-kw">double</span>)sum / count);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x, sum = <span class="tk-nu">0</span>, count = <span class="tk-nu">0</span>;
    <span class="tk-kw">while</span> (<span class="tk-kw">true</span>) {                      <span class="tk-cm">// 永遠是真：一直做，直到 break</span>
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"score (0 to stop): "</span>;
        <span class="tk-lb">cin</span> &gt;&gt; x;
        <span class="tk-kw">if</span> (x == <span class="tk-nu">0</span>) <span class="tk-kw">break</span>;
        sum += x;
        count++;
    }
    <span class="tk-kw">if</span> (count &gt; <span class="tk-nu">0</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"count = "</span> &lt;&lt; count &lt;&lt; <span class="tk-st">", sum = "</span> &lt;&lt; sum &lt;&lt; <span class="tk-st">", avg = "</span> &lt;&lt; (<span class="tk-kw">double</span>)sum / count &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">score (0 to stop): <span class="run-in">80</span>
score (0 to stop): <span class="run-in">95</span>
score (0 to stop): <span class="run-in">72</span>
score (0 to stop): <span class="run-in">0</span>
count = 3, sum = 247, avg = 82.33</pre></div></div>
    <div class="note warn"><span class="note-lab">無窮迴圈</span><p>條件永遠成立、又沒有 <code>break</code>，程式就停不下來。在主控台視窗按 <code>Ctrl + C</code> 可以強制結束。最常見的原因是忘了更新變數，例如 while 裡忘了寫 <code>i++</code>。</p></div>
    <h4>巢狀迴圈</h4>
    <p>迴圈裡面再放迴圈。外圈跑一圈，內圈會跑完整一輪。畫圖案、做表格都用它。</p>
    <div class="code-wrap" data-ex="ch6-nested"><div class="code-head"><span class="code-title">巢狀迴圈：列 × 行</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> row = <span class="tk-nu">1</span>; row &lt;= <span class="tk-nu">3</span>; row++) {        <span class="tk-cm">// 外圈：決定第幾列</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> col = <span class="tk-nu">1</span>; col &lt;= <span class="tk-nu">5</span>; col++) {    <span class="tk-cm">// 內圈：這一列印 5 個</span>
            <span class="tk-lb">printf</span>(<span class="tk-st">"*"</span>);
        }
        <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);                           <span class="tk-cm">// 一列印完才換行</span>
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> row = <span class="tk-nu">1</span>; row &lt;= <span class="tk-nu">3</span>; row++) {        <span class="tk-cm">// 外圈：決定第幾列</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> col = <span class="tk-nu">1</span>; col &lt;= <span class="tk-nu">5</span>; col++) {    <span class="tk-cm">// 內圈：這一列印 5 個</span>
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*"</span>;
        }
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;                           <span class="tk-cm">// 一列印完才換行</span>
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">*****
*****
*****</pre></div></div>

    <h3 id="ch6-3" data-toc="6-3 流程指令與迴圈應用實例"><span class="sec-no">6-3</span>流程指令與迴圈應用實例</h3>
    <p>這一節的六個例子都是考試和作業最常出現的題型，完整拆解在「② 例題與實作」：</p>
    <ul>
      <li><a href="#ex6-1" data-jump="ex6-1">例 6-1 成績等第</a>（範例在上面 else if）</li>
      <li><a href="#ex6-2" data-jump="ex6-2">例 6-2 簡易計算機</a>：switch ＋ 字元</li>
      <li><a href="#ex6-3" data-jump="ex6-3">例 6-3 九九乘法表</a>：巢狀迴圈 ＋ 對齊</li>
      <li><a href="#ex6-4" data-jump="ex6-4">例 6-4 星號三角形</a>：內圈次數跟著外圈變</li>
      <li><a href="#ex6-5" data-jump="ex6-5">例 6-5 質數判斷</a>：迴圈 ＋ break ＋ 旗標</li>
      <li><a href="#ex6-6" data-jump="ex6-6">例 6-6 最大公因數</a>：while ＋ 輾轉相除</li>
    </ul>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch6-ex" data-toc="應用實例">應用實例</h3>
    <div class="ex" id="ex6-1">
      <div class="hd"><span>例 6-1 · 成績等第</span><span class="ex-meta">else if</span></div>
      <div class="bd">
        <div class="prob">90 以上 A、80～89 B、70～79 C、60～69 D、60 以下 E，超出 0～100 印 invalid。</div>
        <div class="step"><span class="step-no">STEP 1</span>先處理不合理的輸入，後面就不用擔心了。</div>
        <div class="step"><span class="step-no">STEP 2</span>從高分往下判斷。走到 <code>s &gt;= 80</code> 時，已經知道 <code>s &lt; 90</code>（否則前一個就成立了），所以不必寫成 <code>s &gt;= 80 &amp;&amp; s &lt; 90</code>。</div>
        <div class="step"><span class="step-no">STEP 3</span>如果把順序反過來，先寫 <code>s &gt;= 60</code>，那 95 分也會被判成 D。程式在「6-1 多重選擇」那段，可以複製回去把順序換掉試試。</div>
      </div>
    </div>
    <div class="ex" id="ex6-2">
      <div class="hd"><span>例 6-2 · 簡易計算機</span><span class="ex-meta">switch</span></div>
      <div class="bd">
        <div class="prob">輸入像 <code>12 / 5</code> 這樣的算式，依運算符號算出結果，除數為 0 要提醒。</div>
        <div class="step"><span class="step-no">STEP 1</span>運算符號是一個字元，用 <code>char op</code> 存，<code>case '+':</code> 要用單引號。</div>
        <div class="step"><span class="step-no">STEP 2</span>除法要先檢查 <code>b == 0</code>。一個 case 裡可以放 if。
          <div class="code-wrap" data-ex="ch6-calc"><div class="code-head"><span class="code-title">例 6-2 簡易計算機（switch）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> a, b;
    <span class="tk-kw">char</span> op;
    <span class="tk-lb">printf</span>(<span class="tk-st">"expression (e.g. 3 + 4): "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%lf %c %lf"</span>, &amp;a, &amp;op, &amp;b);
    <span class="tk-kw">switch</span> (op) {
        <span class="tk-kw">case</span> <span class="tk-st">'+'</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"= %.2f\n"</span>, a + b); <span class="tk-kw">break</span>;
        <span class="tk-kw">case</span> <span class="tk-st">'-'</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"= %.2f\n"</span>, a - b); <span class="tk-kw">break</span>;
        <span class="tk-kw">case</span> <span class="tk-st">'*'</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"= %.2f\n"</span>, a * b); <span class="tk-kw">break</span>;
        <span class="tk-kw">case</span> <span class="tk-st">'/'</span>:
            <span class="tk-kw">if</span> (b == <span class="tk-nu">0</span>) <span class="tk-lb">printf</span>(<span class="tk-st">"cannot divide by 0\n"</span>);
            <span class="tk-kw">else</span> <span class="tk-lb">printf</span>(<span class="tk-st">"= %.2f\n"</span>, a / b);
            <span class="tk-kw">break</span>;
        <span class="tk-kw">default</span>:  <span class="tk-lb">printf</span>(<span class="tk-st">"unknown operator %c\n"</span>, op);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">double</span> a, b;
    <span class="tk-kw">char</span> op;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"expression (e.g. 3 + 4): "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; a &gt;&gt; op &gt;&gt; b;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">fixed</span> &lt;&lt; <span class="tk-lb">setprecision</span>(<span class="tk-nu">2</span>);
    <span class="tk-kw">switch</span> (op) {
        <span class="tk-kw">case</span> <span class="tk-st">'+'</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"= "</span> &lt;&lt; a + b &lt;&lt; <span class="tk-lb">endl</span>; <span class="tk-kw">break</span>;
        <span class="tk-kw">case</span> <span class="tk-st">'-'</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"= "</span> &lt;&lt; a - b &lt;&lt; <span class="tk-lb">endl</span>; <span class="tk-kw">break</span>;
        <span class="tk-kw">case</span> <span class="tk-st">'*'</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"= "</span> &lt;&lt; a * b &lt;&lt; <span class="tk-lb">endl</span>; <span class="tk-kw">break</span>;
        <span class="tk-kw">case</span> <span class="tk-st">'/'</span>:
            <span class="tk-kw">if</span> (b == <span class="tk-nu">0</span>) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"cannot divide by 0"</span> &lt;&lt; <span class="tk-lb">endl</span>;
            <span class="tk-kw">else</span> <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"= "</span> &lt;&lt; a / b &lt;&lt; <span class="tk-lb">endl</span>;
            <span class="tk-kw">break</span>;
        <span class="tk-kw">default</span>:  <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"unknown operator "</span> &lt;&lt; op &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">expression (e.g. 3 + 4): <span class="run-in">12 / 5</span>
= 2.40</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex6-3">
      <div class="hd"><span>例 6-3 · 九九乘法表</span><span class="ex-meta">巢狀 for</span></div>
      <div class="bd">
        <div class="prob">印出 9 × 9 的乘法表，數字要對齊。</div>
        <div class="step"><span class="step-no">STEP 1</span>外圈 i 是第幾列（1～9），內圈 j 是第幾行（1～9），每格印 i × j。</div>
        <div class="step"><span class="step-no">STEP 2</span>最大是 81（兩位數），每格固定 3 格寬，就會留一格空白並對齊。<span class="only-c">用 <code>%3d</code>。</span><span class="only-cpp">用 <code>setw(3)</code>，而且每次輸出前都要寫一次。</span>
          <div class="code-wrap" data-ex="ch6-99"><div class="code-head"><span class="code-title">例 6-3 九九乘法表</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">9</span>; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">1</span>; j &lt;= <span class="tk-nu">9</span>; j++) {
            <span class="tk-lb">printf</span>(<span class="tk-st">"%3d"</span>, i * j);       <span class="tk-cm">// 每個數占 3 格，才會對齊</span>
        }
        <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-pp">#include &lt;iomanip&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= <span class="tk-nu">9</span>; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">1</span>; j &lt;= <span class="tk-nu">9</span>; j++) {
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">setw</span>(<span class="tk-nu">3</span>) &lt;&lt; i * j;   <span class="tk-cm">// 每個數占 3 格，才會對齊</span>
        }
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">  1  2  3  4  5  6  7  8  9
  2  4  6  8 10 12 14 16 18
  3  6  9 12 15 18 21 24 27
  4  8 12 16 20 24 28 32 36
  5 10 15 20 25 30 35 40 45
  6 12 18 24 30 36 42 48 54
  7 14 21 28 35 42 49 56 63
  8 16 24 32 40 48 56 64 72
  9 18 27 36 45 54 63 72 81</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex6-4">
      <div class="hd"><span>例 6-4 · 星號三角形</span><span class="ex-meta">巢狀 for</span></div>
      <div class="bd">
        <div class="prob">輸入高度 n，印出直角三角形：第 1 列 1 顆，第 2 列 2 顆……</div>
        <div class="step"><span class="step-no">STEP 1</span>找規律：第 i 列有 i 顆。所以內圈的條件是 <code>j &lt;= i</code>，跟著外圈變。</div>
        <div class="step"><span class="step-no">STEP 2</span>這類題目的訣竅都一樣：先列出「第 i 列有幾個空白、幾個星號」，再寫成內圈的條件。
          <div class="code-wrap" data-ex="ch6-tri"><div class="code-head"><span class="code-title">例 6-4 星號三角形</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">printf</span>(<span class="tk-st">"height: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i++) {          <span class="tk-cm">// 第 i 列</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">1</span>; j &lt;= i; j++) {      <span class="tk-cm">// 印 i 個星號</span>
            <span class="tk-lb">printf</span>(<span class="tk-st">"*"</span>);
        }
        <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"height: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i++) {          <span class="tk-cm">// 第 i 列</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">1</span>; j &lt;= i; j++) {      <span class="tk-cm">// 印 i 個星號</span>
            <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*"</span>;
        }
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">height: <span class="run-in">5</span>
*
**
***
****
*****</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex6-5">
      <div class="hd"><span>例 6-5 · 質數判斷</span><span class="ex-meta">for ＋ break</span></div>
      <div class="bd">
        <div class="prob">輸入正整數 n，判斷是不是質數（只有 1 和自己兩個因數）。</div>
        <div class="step"><span class="step-no">STEP 1</span>用一個變數當<b>旗標</b>，先假設是質數，從 2 開始試除，只要有一個能整除就把旗標改掉。</div>
        <div class="step"><span class="step-no">STEP 2</span>不用試到 n−1：如果 n 有因數，一定有一個 ≤ √n，所以條件寫 <code>d * d &lt;= n</code>。找到一個因數就 <code>break</code>。</div>
        <div class="step"><span class="step-no">STEP 3</span>91 看起來像質數，其實是 7 × 13：
          <div class="code-wrap" data-ex="ch6-prime"><div class="code-head"><span class="code-title">例 6-5 質數判斷</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">printf</span>(<span class="tk-st">"n: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-kw">int</span> isPrime = (n &gt;= <span class="tk-nu">2</span>);                 <span class="tk-cm">// 先假設是質數（1 和以下不是）</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> d = <span class="tk-nu">2</span>; d * d &lt;= n; d++) {      <span class="tk-cm">// 只要試到根號 n</span>
        <span class="tk-kw">if</span> (n % d == <span class="tk-nu">0</span>) {                   <span class="tk-cm">// 找到因數</span>
            <span class="tk-lb">printf</span>(<span class="tk-st">"%d = %d x %d\n"</span>, n, d, n / d);
            isPrime = <span class="tk-nu">0</span>;
            <span class="tk-kw">break</span>;                          <span class="tk-cm">// 不用再找了</span>
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %s\n"</span>, n, isPrime ? <span class="tk-st">"is prime"</span> : <span class="tk-st">"is not prime"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"n: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-kw">bool</span> isPrime = (n &gt;= <span class="tk-nu">2</span>);                <span class="tk-cm">// 先假設是質數（1 和以下不是）</span>
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> d = <span class="tk-nu">2</span>; d * d &lt;= n; d++) {      <span class="tk-cm">// 只要試到根號 n</span>
        <span class="tk-kw">if</span> (n % d == <span class="tk-nu">0</span>) {                   <span class="tk-cm">// 找到因數</span>
            <span class="tk-lb">cout</span> &lt;&lt; n &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; d &lt;&lt; <span class="tk-st">" x "</span> &lt;&lt; n / d &lt;&lt; <span class="tk-lb">endl</span>;
            isPrime = <span class="tk-kw">false</span>;
            <span class="tk-kw">break</span>;                          <span class="tk-cm">// 不用再找了</span>
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; n &lt;&lt; (isPrime ? <span class="tk-st">" is prime"</span> : <span class="tk-st">" is not prime"</span>) &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">n: <span class="run-in">91</span>
91 = 7 x 13
91 is not prime</pre></div></div></div>
      </div>
    </div>
    <div class="ex" id="ex6-6">
      <div class="hd"><span>例 6-6 · 最大公因數（輾轉相除法）</span><span class="ex-meta">while</span></div>
      <div class="bd">
        <div class="prob">輸入兩個正整數，求最大公因數。</div>
        <div class="step"><span class="step-no">STEP 1</span>輾轉相除法：用 x 除以 y 取餘數 r；然後 y 變成新的 x，r 變成新的 y；一直做到 y 是 0，這時的 x 就是答案。</div>
        <div class="step"><span class="step-no">STEP 2</span>不知道要除幾次，所以用 <code>while (y != 0)</code>。程式把每一步都印出來，可以和手算對照。
          <div class="code-wrap" data-ex="ch6-gcd"><div class="code-head"><span class="code-title">例 6-6 最大公因數（輾轉相除法）</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a, b;
    <span class="tk-lb">printf</span>(<span class="tk-st">"two positive integers: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d %d"</span>, &amp;a, &amp;b);
    <span class="tk-kw">int</span> x = a, y = b;
    <span class="tk-kw">while</span> (y != <span class="tk-nu">0</span>) {
        <span class="tk-kw">int</span> r = x % y;              <span class="tk-cm">// 大的除以小的，取餘數</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d %% %d = %d\n"</span>, x, y, r);
        x = y;                      <span class="tk-cm">// 除數變成被除數</span>
        y = r;                      <span class="tk-cm">// 餘數變成除數</span>
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"gcd(%d, %d) = %d\n"</span>, a, b, x);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> a, b;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"two positive integers: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; a &gt;&gt; b;
    <span class="tk-kw">int</span> x = a, y = b;
    <span class="tk-kw">while</span> (y != <span class="tk-nu">0</span>) {
        <span class="tk-kw">int</span> r = x % y;              <span class="tk-cm">// 大的除以小的，取餘數</span>
        <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-st">" % "</span> &lt;&lt; y &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; r &lt;&lt; <span class="tk-lb">endl</span>;
        x = y;                      <span class="tk-cm">// 除數變成被除數</span>
        y = r;                      <span class="tk-cm">// 餘數變成除數</span>
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"gcd("</span> &lt;&lt; a &lt;&lt; <span class="tk-st">", "</span> &lt;&lt; b &lt;&lt; <span class="tk-st">") = "</span> &lt;&lt; x &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">two positive integers: <span class="run-in">84 36</span>
84 % 36 = 12
36 % 12 = 0
gcd(84, 36) = 12</pre></div></div></div>
      </div>
    </div>

    <h3 id="ch6-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 6-1</span>輸入 n，算出 1 + 3 + 5 + … 所有不超過 n 的奇數總和。輸入 10 應該得到 25。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch6-ans-odd"><div class="code-head"><span class="code-title">練習 6-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n, sum = <span class="tk-nu">0</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"n: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i += <span class="tk-nu">2</span>) {   <span class="tk-cm">// 1, 3, 5, ...</span>
        sum += i;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"1 + 3 + ... (&lt;= %d) = %d\n"</span>, n, sum);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n, sum = <span class="tk-nu">0</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"n: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i += <span class="tk-nu">2</span>) {   <span class="tk-cm">// 1, 3, 5, ...</span>
        sum += i;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"1 + 3 + ... (&lt;= "</span> &lt;&lt; n &lt;&lt; <span class="tk-st">") = "</span> &lt;&lt; sum &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">n: <span class="run-in">10</span>
1 + 3 + ... (&lt;= 10) = 25</pre></div></div></details>
    <p class="task"><span class="task-no">練習 6-2</span>先輸入要比較幾個數，再輸入這些數，找出最大的。（還沒學陣列，所以邊讀邊比。）</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch6-ans-max"><div class="code-head"><span class="code-title">練習 6-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n, x, max = <span class="tk-nu">0</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"how many: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-lb">printf</span>(<span class="tk-st">"numbers: "</span>);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;x);
        <span class="tk-kw">if</span> (i == <span class="tk-nu">0</span> || x &gt; max) {    <span class="tk-cm">// 第一個數先當最大，之後遇到更大的就換</span>
            max = x;
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"max = %d\n"</span>, max);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n, x, max = <span class="tk-nu">0</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"how many: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"numbers: "</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; n; i++) {
        <span class="tk-lb">cin</span> &gt;&gt; x;
        <span class="tk-kw">if</span> (i == <span class="tk-nu">0</span> || x &gt; max) {    <span class="tk-cm">// 第一個數先當最大，之後遇到更大的就換</span>
            max = x;
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"max = "</span> &lt;&lt; max &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">how many: <span class="run-in">5</span>
numbers: <span class="run-in">12 -3 47 8 30</span>
max = 47</pre></div></div></details>
    <p class="task"><span class="task-no">練習 6-3</span>輸入高度 n，印出置中的金字塔（第 i 列前面有 n−i 個空白、2i−1 顆星）。</p>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch6-ans-pyr"><div class="code-head"><span class="code-title">練習 6-3 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">printf</span>(<span class="tk-st">"height: "</span>);
    <span class="tk-lb">scanf</span>(<span class="tk-st">"%d"</span>, &amp;n);
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> s = <span class="tk-nu">1</span>; s &lt;= n - i; s++) <span class="tk-lb">printf</span>(<span class="tk-st">" "</span>);       <span class="tk-cm">// 前面的空白</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">1</span>; j &lt;= <span class="tk-nu">2</span> * i - <span class="tk-nu">1</span>; j++) <span class="tk-lb">printf</span>(<span class="tk-st">"*"</span>);   <span class="tk-cm">// 第 i 列有 2i-1 個</span>
        <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"height: "</span>;
    <span class="tk-lb">cin</span> &gt;&gt; n;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> s = <span class="tk-nu">1</span>; s &lt;= n - i; s++) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">" "</span>;       <span class="tk-cm">// 前面的空白</span>
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">1</span>; j &lt;= <span class="tk-nu">2</span> * i - <span class="tk-nu">1</span>; j++) <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*"</span>;   <span class="tk-cm">// 第 i 列有 2i-1 個</span>
        <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    }
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面（<span class="run-in">銅色</span>是用鍵盤打的）</div><pre class="run-out">height: <span class="run-in">4</span>
   *
  ***
 *****
*******</pre></div></div></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch6-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q6-for"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">10</span>; i += <span class="tk-nu">3</span>) {
        <span class="tk-lb">printf</span>(<span class="tk-st">"%d "</span>, i);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">10</span>; i += <span class="tk-nu">3</span>) {
        <span class="tk-lb">cout</span> &lt;&lt; i &lt;&lt; <span class="tk-st">" "</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · for 迴圈</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>0 3 6</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>0 3 6 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>3 6 9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>0 3 6 9 12</span></button>
      </div>
      <div class="fb">i 依序是 0、3、6、9，都小於 10 所以都印出；下一個是 12，條件不成立就離開。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q6-switch"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> k = <span class="tk-nu">2</span>;
    <span class="tk-kw">switch</span> (k) {
        <span class="tk-kw">case</span> <span class="tk-nu">1</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"A"</span>);
        <span class="tk-kw">case</span> <span class="tk-nu">2</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"B"</span>);
        <span class="tk-kw">case</span> <span class="tk-nu">3</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"C"</span>);
            <span class="tk-kw">break</span>;
        <span class="tk-kw">default</span>: <span class="tk-lb">printf</span>(<span class="tk-st">"D"</span>);
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> k = <span class="tk-nu">2</span>;
    <span class="tk-kw">switch</span> (k) {
        <span class="tk-kw">case</span> <span class="tk-nu">1</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"A"</span>;
        <span class="tk-kw">case</span> <span class="tk-nu">2</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"B"</span>;
        <span class="tk-kw">case</span> <span class="tk-nu">3</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"C"</span>;
            <span class="tk-kw">break</span>;
        <span class="tk-kw">default</span>: <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"D"</span>;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 02 · switch 少了 break</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>B</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>BC</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>BCD</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>ABC</span></button>
      </div>
      <div class="fb">從 case 2 進入，印 B；沒有 break 就繼續往下做 case 3 印 C；遇到 break 才離開，所以 D 不會印。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q6-do"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">10</span>, count = <span class="tk-nu">0</span>;
    <span class="tk-kw">do</span> {
        count++;
        x++;
    } <span class="tk-kw">while</span> (x &lt; <span class="tk-nu">5</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d %d\n"</span>, x, count);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> x = <span class="tk-nu">10</span>, count = <span class="tk-nu">0</span>;
    <span class="tk-kw">do</span> {
        count++;
        x++;
    } <span class="tk-kw">while</span> (x &lt; <span class="tk-nu">5</span>);
    <span class="tk-lb">cout</span> &lt;&lt; x &lt;&lt; <span class="tk-st">" "</span> &lt;&lt; count &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 03 · do-while</div>
      <p>輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>10 0</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>5 5</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>11 1</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>無窮迴圈</span></button>
      </div>
      <div class="fb">do-while 先做再檢查：先做一次（count = 1，x = 11），再檢查 11 &lt; 5 不成立，離開。</div>
    </div><!--/quiz-->
    <div class="quiz"><div class="code-wrap" data-ex="q6-nested"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> c = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">4</span>; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">0</span>; j &lt; i; j++) {
            c++;
        }
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, c);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> c = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">0</span>; i &lt; <span class="tk-nu">4</span>; i++) {
        <span class="tk-kw">for</span> (<span class="tk-kw">int</span> j = <span class="tk-nu">0</span>; j &lt; i; j++) {
            c++;
        }
    }
    <span class="tk-lb">cout</span> &lt;&lt; c &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 04 · 巢狀迴圈</div>
      <p>c 最後是多少？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>16</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>10</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>4</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">D</span><span>6</span></button>
      </div>
      <div class="fb">內圈跑 i 次：i = 0 跑 0 次、1 跑 1 次、2 跑 2 次、3 跑 3 次，合計 0 + 1 + 2 + 3 = 6。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · 找錯</div>
      <p><code>int i = 0; while (i &lt; 5) { printf("%d", i); }</code>（C++ 版本把 printf 換成 cout）會發生什麼事？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>印出 01234</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>編譯錯誤</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>一直印 0，停不下來</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>什麼都不印</span></button>
      </div>
      <div class="fb">迴圈裡沒有 i++，i 永遠是 0，條件永遠成立，變成無窮迴圈。按 Ctrl + C 結束。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch6">我讀完本章了</button><a href="game.html#ch6" target="_blank" rel="noopener">到遊戲練習第 6 章</a><a href="#ch7" data-go="ch7">下一章：陣列及指標</a></div>
  </div>
</section>
`.trim());
