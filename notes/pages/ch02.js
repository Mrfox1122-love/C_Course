window.registerStudyPage(String.raw`
<section class="page" id="ch2">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 02 · C/C++ 程式架構</div>
    <h2 class="pt">02 · C/C++ 程式架構</h2>
    <p class="lead">一支程式由哪些零件組成、怎麼在 Code::Blocks 寫出來執行、出錯時怎麼找原因。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch2-1" data-toc="2-1 應用實例的解析"><span class="sec-no">2-1</span>應用實例的解析</h3>
    <p>所有人學程式的第一支程式都一樣：讓螢幕印出 Hello, World。先看完整程式，再一行一行拆開。</p>
    <div class="code-wrap" data-ex="ch2-hello"><div class="code-head"><span class="code-title">第一支程式 Hello, World</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;      // 1. 引入標準輸入輸出函式庫</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()              <span class="tk-cm">// 2. 主函式：程式從這裡開始</span>
{                       <span class="tk-cm">// 3. 區塊開始</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"Hello, World!\n"</span>);   <span class="tk-cm">// 4. 印出文字，\n 是換行</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;           <span class="tk-cm">// 5. 告訴系統：程式正常結束</span>
}                       <span class="tk-cm">// 6. 區塊結束</span></code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;     // 1. 引入輸入輸出串流函式庫</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;    <span class="tk-cm">// 2. 使用 std 命名空間，才能直接寫 cout</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()              <span class="tk-cm">// 3. 主函式：程式從這裡開始</span>
{                       <span class="tk-cm">// 4. 區塊開始</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Hello, World!"</span> &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 5. 印出文字，endl 是換行</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;           <span class="tk-cm">// 6. 告訴系統：程式正常結束</span>
}                       <span class="tk-cm">// 7. 區塊結束</span></code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Hello, World!</pre></div></div>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub only-c">#include &lt;stdio.h&gt;</span><span class="kicker-sub only-cpp">#include &lt;iostream&gt;</span>引入函式庫</div>
        <div class="concept-desc"><p class="only-c"><code>printf</code> 不是 C 語言本身的指令，而是放在「標準輸入輸出函式庫」裡的工具。<code>stdio.h</code> 是這個庫的說明書（標頭檔），要先引進來，編譯器才認得 <code>printf</code>。</p>
          <p class="only-cpp"><code>cout</code> 放在 <code>iostream</code> 這個函式庫裡，要先引進來。下一行的 <code>using namespace std;</code> 讓我們可以直接寫 <code>cout</code>，不然要寫成 <code>std::cout</code>。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">int main()</span>主函式</div>
        <div class="concept-desc"><p>每支程式都必須有、而且只能有一個 <code>main</code>。程式執行時，電腦就從 <code>main</code> 的第一行開始做。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">{ }</span>區塊</div>
        <div class="concept-desc"><p>大括號把 <code>main</code> 要做的事包起來。左右括號一定要成對。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub only-c">printf(...);</span><span class="kicker-sub only-cpp">cout &lt;&lt; ...;</span>輸出敘述</div>
        <div class="concept-desc"><p class="only-c">把雙引號裡的文字印到螢幕上。<code>\n</code> 代表換行。</p>
          <p class="only-cpp">把 <code>&lt;&lt;</code> 後面的東西「送到」螢幕。<code>endl</code> 代表換行（end line）。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">return 0;</span>結束</div>
        <div class="concept-desc"><p>回傳 0 給作業系統，意思是「我正常做完了」。</p></div></div>
    </div>

    <h3 id="ch2-2" data-toc="2-2 語言架構"><span class="sec-no">2-2</span>語言架構</h3>
    <p>任何 C/C++ 程式都由這幾種東西組成：</p>
    <div class="tw"><table>
      <thead><tr><th>組成</th><th>長相</th><th>規則</th></tr></thead>
      <tbody>
        <tr><td>前置處理指令</td><td><code>#include</code>、<code>#define</code></td><td>以 <code>#</code> 開頭，結尾<b>不加</b>分號，在真正編譯前先處理。</td></tr>
        <tr><td>函式</td><td><code>int main() { ... }</code></td><td>一段有名字的程式碼。<code>main</code> 是一定要有的那一個。</td></tr>
        <tr><td>敘述</td><td><code>x = 3;</code></td><td>一個完整的動作，<b>結尾一定要加分號</b> <code>;</code>。</td></tr>
        <tr><td>區塊</td><td><code>{ ... }</code></td><td>把多個敘述包成一組。</td></tr>
        <tr><td>註解</td><td><code>// 單行</code>　<code>/* 多行 */</code></td><td>寫給人看的說明，編譯器會跳過。</td></tr>
        <tr><td>識別字</td><td><code>score</code>、<code>main</code></td><td>自己取的名字（變數、函式）。<b>大小寫不同</b>：<code>Score</code> 和 <code>score</code> 是兩個東西。</td></tr>
        <tr><td>保留字</td><td><code>int</code>、<code>return</code>、<code>if</code></td><td>語言本身用掉的字，不能拿來當名字。</td></tr>
      </tbody>
    </table></div>
    <div class="code-wrap" data-ex="ch2-lines"><div class="code-head"><span class="code-title">多個敘述與註解</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-cm">/* 這是多行註解：
   編譯器會跳過這裡，
   寫給人看的 */</span>
<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"Line 1\n"</span>);   <span class="tk-cm">// 每個敘述用分號結尾</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"Line 2\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"Line 3 "</span>);    <span class="tk-cm">// 沒有 \n，下一個字會接在同一行</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"still line 3\n"</span>);
    <span class="tk-cm">// printf("This will not run\n");  被註解掉了，不會執行</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-cm">/* 這是多行註解：
   編譯器會跳過這裡，
   寫給人看的 */</span>
<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Line 1"</span> &lt;&lt; <span class="tk-lb">endl</span>;    <span class="tk-cm">// 每個敘述用分號結尾</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Line 2"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Line 3 "</span>;           <span class="tk-cm">// 沒有 endl，下一個字會接在同一行</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"still line 3"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-cm">// cout &lt;&lt; "This will not run" &lt;&lt; endl;  被註解掉了，不會執行</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Line 1
Line 2
Line 3 still line 3</pre></div></div>
    <p>字串裡有些字元沒辦法直接打，例如換行、雙引號，就要用反斜線 <code>\</code> 開頭的<b>跳脫字元</b>：</p>
    <div class="tw"><table>
      <thead><tr><th>寫法</th><th>意思</th><th>寫法</th><th>意思</th></tr></thead>
      <tbody>
        <tr><td><code>\n</code></td><td>換行</td><td><code>\"</code></td><td>雙引號</td></tr>
        <tr><td><code>\t</code></td><td>跳到下一個定位點</td><td><code>\\</code></td><td>反斜線本身</td></tr>
        <tr><td><code>\a</code></td><td>嗶一聲（電腦喇叭）</td><td><code>\'</code></td><td>單引號</td></tr>
      </tbody>
    </table></div>
    <div class="code-wrap" data-ex="ch2-escape"><div class="code-head"><span class="code-title">跳脫字元</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"Name\tScore\n"</span>);        <span class="tk-cm">// \t 跳到下一個定位點（像 Tab）</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"Amy\t90\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"Ben\t85\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"He said \"Hi\"\n"</span>);     <span class="tk-cm">// \" 印出雙引號</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"C:\\Users\\fox\n"</span>);     <span class="tk-cm">// \\ 印出一個反斜線</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Name\tScore\n"</span>;        <span class="tk-cm">// \t 跳到下一個定位點（像 Tab）</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Amy\t90\n"</span>;            <span class="tk-cm">// C++ 字串裡也能用 \n 換行</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Ben\t85\n"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"He said \"Hi\"\n"</span>;     <span class="tk-cm">// \" 印出雙引號</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"C:\\Users\\fox\n"</span>;     <span class="tk-cm">// \\ 印出一個反斜線</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Name	Score
Amy	90
Ben	85
He said "Hi"
C:\Users\fox</pre></div></div>
    <div class="note"><span class="note-lab">好習慣</span><p>每進一層大括號就縮排 4 格（按 Tab）。編譯器不在乎縮排，但人在乎。程式一長，沒縮排就很難看出哪個 <code>}</code> 對哪個 <code>{</code>。</p></div>

    <h3 id="ch2-3" data-toc="2-3 專案架構"><span class="sec-no">2-3</span>專案架構</h3>
    <p>你寫的程式（原始碼）不能直接執行，要經過四個步驟變成執行檔。在 Code::Blocks 按一個鍵就全部做完，但要知道它在做什麼：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">STEP 1</span>前置處理</div>
        <div class="concept-desc"><p>處理 <code>#include</code>、<code>#define</code>：把標頭檔內容貼進來、把常數名字換成數值。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">STEP 2</span>編譯</div>
        <div class="concept-desc"><p>檢查語法，把 C/C++ 翻成組合語言。<b>語法錯誤就是在這一步被抓到的。</b></p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">STEP 3</span>組譯</div>
        <div class="concept-desc"><p>翻成機器碼，得到<b>目的檔</b>（<code>.o</code>）。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">STEP 4</span>連結</div>
        <div class="concept-desc"><p>把你的目的檔和函式庫（例如 <code>printf</code> 真正的程式碼）接在一起，產生<b>執行檔</b>（<code>.exe</code>）。</p></div></div>
    </div>
    <p>所以一個專案資料夾裡常看到這些檔案：</p>
    <div class="tw"><table>
      <thead><tr><th>副檔名</th><th>是什麼</th></tr></thead>
      <tbody>
        <tr><td><code>.c</code> / <code>.cpp</code></td><td>原始碼，你寫的程式</td></tr>
        <tr><td><code>.h</code></td><td>標頭檔，放函式的宣告（說明書）</td></tr>
        <tr><td><code>.o</code></td><td>目的檔，編譯後的中間產物（在 <code>obj</code> 資料夾）</td></tr>
        <tr><td><code>.exe</code></td><td>執行檔（在 <code>bin</code> 資料夾），可以直接點兩下執行</td></tr>
        <tr><td><code>.cbp</code></td><td>Code::Blocks 的專案檔，記錄這個專案有哪些檔案、怎麼編譯</td></tr>
      </tbody>
    </table></div>

    <h3 id="ch2-4" data-toc="2-4 開發環境介面"><span class="sec-no">2-4</span>開發環境介面</h3>
    <p>課本用的開發環境是 <b>Code::Blocks</b>。它把「編輯器、編譯器、除錯器」包在一起，這種軟體叫 <b>IDE</b>（整合開發環境）。</p>
    <div class="note"><span class="note-lab">在家安裝</span><p>到 Code::Blocks 官網下載安裝檔時，要選檔名裡有 <b>mingw</b> 的版本，它才有附編譯器。沒附編譯器的版本裝好後會無法編譯。</p></div>
    <h4>建立第一個專案</h4>
    <ol>
      <li><b>File → New → Project…</b>，選 <b>Console application</b>，按 Go。</li>
      <li>語言選 <b class="only-c">C</b><b class="only-cpp">C++</b>，按 Next。</li>
      <li>Project title 輸入專案名稱（例如 <code>hello</code>），選一個存放資料夾。<b>資料夾路徑最好全英文、不要有空白</b>，除錯器才不會出問題。</li>
      <li>Compiler 保持 <b>GNU GCC Compiler</b>，按 Finish。</li>
      <li>左邊 Management 視窗展開 <b>Sources</b>，點兩下 <code class="only-c">main.c</code><code class="only-cpp">main.cpp</code>，就會看到預設的 Hello world 程式。</li>
    </ol>
    <h4>三個最常用的按鍵</h4>
    <div class="tw"><table>
      <thead><tr><th>功能</th><th>快速鍵</th><th>做什麼</th></tr></thead>
      <tbody>
        <tr><td>Build</td><td><code>Ctrl + F9</code></td><td>只編譯，產生執行檔</td></tr>
        <tr><td>Run</td><td><code>Ctrl + F10</code></td><td>執行上次編譯好的執行檔</td></tr>
        <tr><td><b>Build and run</b></td><td><b><code>F9</code></b></td><td>編譯完直接執行（最常用）</td></tr>
      </tbody>
    </table></div>
    <p>執行後會跳出黑色的主控台視窗，最下面的 <code>Process returned 0</code> 就是 <code>return 0</code> 回傳的值，接著按任意鍵關閉。</p>
    <h4>畫面上的三大區</h4>
    <ul>
      <li><b>Management</b>（左）：專案裡有哪些檔案。</li>
      <li><b>編輯區</b>（中）：寫程式的地方。</li>
      <li><b>Logs &amp; others</b>（下）：<b>Build messages</b> 分頁會列出錯誤訊息和行號，出錯時要看這裡。</li>
    </ul>
    <details class="card"><summary>中文字印出來變亂碼怎麼辦？</summary>
      <p>如果在 <code>printf</code> 或 <code>cout</code> 裡印中文，有時會出現亂碼，原因是程式檔的存檔編碼和主控台視窗的編碼不一樣。最簡單的做法是：程式要印的文字先用英文和數字，中文寫在註解裡。這份網頁的範例都是這樣寫的。</p>
      <p>課本附錄有 Code::Blocks 介面中文化的方法；中文化只會改選單文字，不影響程式。這份網頁一律寫英文選單名稱，因為中文化後的翻譯版本可能不同。</p>
    </details>
    <details class="card"><summary>舊版電腦出現 <code>for loop initial declarations are only allowed in C99</code> 怎麼辦？</summary>
      <p>這份網頁的 C 範例常用 <code>for (int i = 0; ...)</code>（C99 寫法）。如果學校教室或家裡的舊版 Dev-C++ / Code::Blocks 預設用比較舊的 C89 標準，編譯時就會跳出這行錯。</p>
      <p>兩個做法都能解決：① 把 <code>int i;</code> 拿到 <code>for</code> 前面一行宣告，再寫 <code>for (i = 0; ...)</code>；② 或在 Code::Blocks 的 <b>Settings → Compiler → Compiler flags</b> 勾選支援 C99 / C11。</p>
    </details>

    <h3 id="ch2-5" data-toc="2-5 C/C++ 專案架構"><span class="sec-no">2-5</span>C/C++ 專案架構</h3>
    <p>建立專案時選 C 或 C++，差別在於：</p>
    <ul>
      <li>主程式檔是 <code>main.c</code> 還是 <code>main.cpp</code>。<b>副檔名決定用哪一個編譯器</b>：<code>.c</code> 用 C 編譯器（gcc），<code>.cpp</code> 用 C++ 編譯器（g++）。</li>
      <li>預設程式不一樣：C 用 <code>printf</code>，C++ 用 <code>cout</code>。</li>
    </ul>
    <p>大部分 C 的寫法放到 <code>.cpp</code> 裡也能編譯，所以 C++ 專案裡用 <code>printf</code> 也可以（要 <code>#include &lt;cstdio&gt;</code>）。反過來就不行：<code>.c</code> 檔裡不能用 <code>cout</code>。</p>
    <p>程式變大之後，可以把一個專案拆成好幾個檔案：用 <b>File → New → File…</b> 加入新的 <code>.c</code>/<code>.cpp</code> 或 <code>.h</code>，勾選加入目前專案。編譯時，專案裡所有原始檔都會被編譯，最後連結成同一個執行檔（第 8 章學函式時會更有感）。</p>

    <h3 id="ch2-6" data-toc="2-6 專案除錯"><span class="sec-no">2-6</span>專案除錯</h3>
    <p>程式的錯誤（bug）分三種：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">SYNTAX ERROR</span>語法錯誤</div>
        <div class="concept-desc"><p>寫法不合規定，編譯器直接拒絕，根本產生不了執行檔。例如少了分號、括號沒配對、名字打錯。<b>最好找</b>，因為編譯器會告訴你行號。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">RUNTIME ERROR</span>執行時錯誤</div>
        <div class="concept-desc"><p>能編譯，但執行到一半當掉，例如除以 0、陣列超出範圍。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">LOGIC ERROR</span>邏輯錯誤</div>
        <div class="concept-desc"><p>能跑完，但答案不對。電腦只會照你寫的做，不會猜你想做什麼。<b>最難找</b>。</p></div></div>
    </div>
    <h4>讀懂錯誤訊息</h4>
    <div class="code-wrap" data-ex="ch2-err-semi"><div class="code-head"><span class="code-title">語法錯誤：少了分號</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"Hello\n"</span>)
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Hello"</span> &lt;&lt; <span class="tk-lb">endl</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run run-fail"><div class="run-lab">編譯結果</div><pre class="only-c">main.c:5:22: error: expected ';' before 'return'</pre><pre class="only-cpp">main.cpp:6:28: error: expected ';' before 'return'</pre><p class="run-note">這段程式故意寫錯，編譯器會擋下來。上面是 gcc / g++ 給的錯誤訊息（Code::Blocks 的 Build messages 會出現類似字句）。</p></div></div>
    <p>錯誤訊息的格式是 <code>檔名:行號:欄位: error: 說明</code>。編譯器說的是「在 <code>return</code> 前面少了分號」。新版編譯器會指到漏分號的那一行，有些舊版會指到下一行（<code>return</code> 那行），所以看到這種訊息，<b>行號那一行和它的上一行都要檢查</b>。</p>
    <div class="code-wrap" data-ex="ch2-err-undecl"><div class="code-head"><span class="code-title">語法錯誤：用了沒宣告的名字</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score = <span class="tk-nu">90</span>;
    <span class="tk-lb">printf</span>(<span class="tk-st">"%d\n"</span>, scroe);   <span class="tk-cm">// 打錯字：scroe</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> score = <span class="tk-nu">90</span>;
    <span class="tk-lb">cout</span> &lt;&lt; scroe &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 打錯字：scroe</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run run-fail"><div class="run-lab">編譯結果</div><pre class="only-c">main.c:6:20: error: 'scroe' undeclared (first use in this function); did you mean 'score'?</pre><pre class="only-cpp">main.cpp:7:13: error: 'scroe' was not declared in this scope; did you mean 'score'?</pre><p class="run-note">這段程式故意寫錯，編譯器會擋下來。上面是 gcc / g++ 給的錯誤訊息（Code::Blocks 的 Build messages 會出現類似字句）。</p></div></div>
    <p><code>was not declared</code> 或 <code>undeclared</code> 就是「沒看過這個名字」，九成是打錯字或忘了宣告。</p>
    <h4>邏輯錯誤怎麼找</h4>
    <div class="code-wrap" data-ex="ch2-logic"><div class="code-head"><span class="code-title">邏輯錯誤：能跑，但答案錯</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> width = <span class="tk-nu">4</span>, height = <span class="tk-nu">3</span>;
    <span class="tk-kw">int</span> area = width + height;          <span class="tk-cm">// 錯！面積應該是相乘</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"area = %d\n"</span>, area);        <span class="tk-cm">// 印出 7，正確應該是 12</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> width = <span class="tk-nu">4</span>, height = <span class="tk-nu">3</span>;
    <span class="tk-kw">int</span> area = width + height;          <span class="tk-cm">// 錯！面積應該是相乘</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"area = "</span> &lt;&lt; area &lt;&lt; <span class="tk-lb">endl</span>;  <span class="tk-cm">// 印出 7，正確應該是 12</span>
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">area = 7</pre></div></div>
    <p>兩種方法：</p>
    <ul>
      <li><b>印出中間值</b>：在可疑的地方暫時加一行輸出，看變數是不是你以為的值。簡單又有效。</li>
      <li><b>用除錯器</b>：在行號旁邊點一下（或按 <code>F5</code>）設<b>中斷點</b>，再用 <b>Debug → Start/Continue</b>（<code>F8</code>）執行。程式會停在中斷點，按 <code>F7</code> 一次走一行，打開 <b>Debug → Debugging windows → Watches</b> 就能看到每個變數現在的值。</li>
    </ul>
    <div class="code-wrap" data-ex="ch2-printdebug"><div class="code-head"><span class="code-title">印出中間值來找錯</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> price = <span class="tk-nu">120</span>, count = <span class="tk-nu">3</span>;
    <span class="tk-kw">int</span> total = price * count;
    <span class="tk-lb">printf</span>(<span class="tk-st">"[debug] total = %d\n"</span>, total);   <span class="tk-cm">// 暫時加的，確認中間值</span>
    <span class="tk-kw">int</span> pay = total - <span class="tk-nu">50</span>;                    <span class="tk-cm">// 打折 50 元</span>
    <span class="tk-lb">printf</span>(<span class="tk-st">"pay = %d\n"</span>, pay);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> price = <span class="tk-nu">120</span>, count = <span class="tk-nu">3</span>;
    <span class="tk-kw">int</span> total = price * count;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"[debug] total = "</span> &lt;&lt; total &lt;&lt; <span class="tk-lb">endl</span>;   <span class="tk-cm">// 暫時加的，確認中間值</span>
    <span class="tk-kw">int</span> pay = total - <span class="tk-nu">50</span>;                          <span class="tk-cm">// 打折 50 元</span>
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"pay = "</span> &lt;&lt; pay &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">[debug] total = 360
pay = 310</pre></div></div>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch2-ex" data-toc="例題">例題</h3>
    <div class="ex">
      <div class="hd"><span>例 2-1 · 找出三個錯誤</span><span class="ex-meta">2-2、2-6</span></div>
      <div class="bd">
        <div class="prob">下面這段 <span class="only-c">C</span><span class="only-cpp">C++</span> 程式有三個錯誤，找出來。
          <pre class="code only-c"><code>#include &lt;stdio.h&gt;;
int Main()
{
    printf("Hi\n")
    return 0;
}</code></pre>
          <pre class="code only-cpp"><code>#include &lt;iostream&gt;;
using namespace std;
int Main()
{
    cout &lt;&lt; "Hi" &lt;&lt; endl
    return 0;
}</code></pre></div>
        <div class="step"><span class="step-no">STEP 1</span>第 1 行：<code>#include</code> 是前置處理指令，<b>結尾不加分號</b>。（多一個分號有些編譯器只會警告，但這是錯誤的習慣。）</div>
        <div class="step"><span class="step-no">STEP 2</span><code>Main</code> 的 M 大寫了。C/C++ 大小寫有別，<code>Main</code> 不是 <code>main</code>，連結時會出現「找不到 main」的錯誤。</div>
        <div class="step"><span class="step-no">STEP 3</span>輸出那一行結尾少了分號，編譯器會報 <code>expected ';' before 'return'</code>。</div>
      </div>
    </div>
    <div class="ex">
      <div class="hd"><span>例 2-2 · 預測輸出</span><span class="ex-meta">2-2 跳脫字元</span></div>
      <div class="bd">
        <div class="prob">「跳脫字元」那段範例，印出來為什麼第一行是 <code>Name</code> 和 <code>Score</code> 中間空了好幾格？</div>
        <div class="step"><span class="step-no">STEP 1</span><code>\t</code> 不是「空一格」，而是「跳到下一個定位點」。主控台的定位點通常每 8 個字元一格。</div>
        <div class="step"><span class="step-no">STEP 2</span><code>Name</code> 佔 4 格，所以 <code>\t</code> 補了 4 個空白跳到第 9 格；<code>Amy</code> 佔 3 格，就補 5 個空白。結果三行的分數剛好對齊，這就是 <code>\t</code> 拿來排表格的原因。</div>
      </div>
    </div>

    <h3 id="ch2-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 2-1</span>寫一支程式，印出下面這個框框（中間的字可以換成你的名字縮寫）：</p>
    <pre class="code"><code>*********
*       *
*  C++  *
*       *
*********</code></pre>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch2-ans-box"><div class="code-head"><span class="code-title">練習 2-1 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"*********\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"*       *\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"*  C++  *\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"*       *\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"*********\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*********"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*       *"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*  C++  *"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*       *"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"*********"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">*********
*       *
*  C++  *
*       *
*********</pre></div></div></details>
    <p class="task"><span class="task-no">練習 2-2</span>用 <code>\t</code> 排出一張小表，而且最後一行的 Total 要帶雙引號：</p>
    <pre class="code"><code>Item    Price
Tea     30
Bread   45
"Total" 75</code></pre>
    <details class="ans"><summary>看參考答案</summary><div class="code-wrap" data-ex="ch2-ans-table"><div class="code-head"><span class="code-title">練習 2-2 參考答案</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"Item\tPrice\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"Tea\t30\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"Bread\t45\n"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"\"Total\"\t75\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Item\tPrice\n"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Tea\t30\n"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Bread\t45\n"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"\"Total\"\t75\n"</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">Item	Price
Tea	30
Bread	45
"Total"	75</pre></div></div></details>
    <p class="task"><span class="task-no">練習 2-3</span>在 Code::Blocks 故意把 Hello World 的分號刪掉，按 F9，去下方 Build messages 找錯誤訊息，看它說第幾行。再把分號補回去。</p>
    <details class="ans"><summary>會看到什麼</summary><p>會看到類似 <code>error: expected ';' before 'return'</code>。行號可能是你刪掉分號的那一行，也可能是下一行，依編譯器版本而定。這就是 2-6 說的「行號那一行和上一行都要看」。</p></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch2-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz"><div class="code-wrap" data-ex="q2-hihi"><div class="code-head"><span class="code-title">閱讀程式</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">printf</span>(<span class="tk-st">"Hi"</span>);
    <span class="tk-lb">printf</span>(<span class="tk-st">"Hi\n"</span>);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Hi"</span>;
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"Hi"</span> &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre></div>
      <div class="quiz-kicker">CHECK 01 · 換行</div>
      <p>這段程式的輸出是什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>HiHi</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>Hi Hi</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>Hi（換行）Hi</span></button>
      </div>
      <div class="fb">第一個輸出沒有換行，所以第二個 Hi 緊接在後面，中間也不會自動加空白。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 02 · 程式架構</div>
      <p>一支 C/C++ 程式從哪裡開始執行？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>檔案的第一行</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>#include 那一行</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>main 函式的第一個敘述</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>最後一個函式</span></button>
      </div>
      <div class="fb">不管 main 寫在檔案的哪個位置，程式都從 main 開始執行。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 03 · 編譯流程</div>
      <p>把目的檔和函式庫接在一起、產生 .exe 的步驟叫什麼？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>前置處理</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>編譯</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>組譯</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">D</span><span>連結</span></button>
      </div>
      <div class="fb">順序是前置處理 → 編譯 → 組譯 → 連結，連結（link）負責把各個目的檔和函式庫組成執行檔。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 04 · 錯誤種類</div>
      <p>程式可以編譯也能執行完，但算出來的平均分數不對。這是哪一種錯誤？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>語法錯誤</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>執行時錯誤</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>邏輯錯誤</span></button>
      </div>
      <div class="fb">編譯過、也沒當掉，只是結果錯，就是邏輯錯誤。要用印中間值或除錯器來找。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · Code::Blocks</div>
      <p>在 Code::Blocks 中，「編譯並執行」的快速鍵是？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>F9</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>F5</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>Ctrl + S</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>F12</span></button>
      </div>
      <div class="fb">F9 是 Build and run。F5 是設定或取消中斷點，Ctrl + S 是存檔。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 06 · 語法規則</div>
      <p>下列哪一行的寫法是錯的？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>// this is a comment</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>int return = 5;</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>int Return = 5;</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>/* a */ int x = 1;</span></button>
      </div>
      <div class="fb">return 是保留字，不能當變數名稱。Return 的 R 是大寫，對編譯器來說是不同的字，所以可以用（只是很容易搞混，不建議）。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch2">我讀完本章了</button><a href="game.html#ch2" target="_blank" rel="noopener">到遊戲練習第 2 章</a><a href="#ch3" data-go="ch3">下一章：變數與常數</a></div>
  </div>
</section>
`.trim());
