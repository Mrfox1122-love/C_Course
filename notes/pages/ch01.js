window.registerStudyPage(String.raw`
<section class="page" id="ch1">
  <div class="view-head">
    <div class="view-kicker">CHAPTER 01 · 工場安全衛生及程式應用</div>
    <h2 class="pt">01 · 工場安全與程式應用</h2>
    <p class="lead">寫程式前先搞清楚兩件事：在電腦教室怎麼保護自己，還有「程式」到底是什麼。</p>
  </div>

  <div class="stage-panel" data-stage="concepts">
    <h3 id="ch1-1" data-toc="1-1 實習工場設施環境"><span class="sec-no">1-1</span>實習工場設施環境</h3>
    <p>程式設計實習通常在電腦教室上課。進教室第一天，先認得這些東西在哪裡：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">EQUIPMENT</span>上課用設備</div>
        <div class="concept-desc"><p>電腦主機、螢幕、鍵盤滑鼠、網路（教室的交換器連到學校網路）、廣播教學系統（老師畫面會推到你的螢幕）、投影機。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">POWER</span>電源</div>
        <div class="concept-desc"><p>教室的電源總開關、每排的插座與延長線。出事時要知道去哪裡斷電。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">SAFETY</span>安全設施</div>
        <div class="concept-desc"><p>滅火器放哪裡、逃生路線圖、緊急出口、緊急照明燈。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">5S</span>工場管理</div>
        <div class="concept-desc"><p>很多高職工場用 5S 管理：<b>整理</b>（不要的東西拿走）、<b>整頓</b>（要用的東西定位放好）、<b>清掃</b>、<b>清潔</b>（保持乾淨）、<b>素養</b>（養成習慣）。下課前把椅子靠好、線收好、垃圾帶走，就是 5S。</p></div></div>
    </div>

    <h3 id="ch1-2" data-toc="1-2 工業安全及衛生"><span class="sec-no">1-2</span>工業安全及衛生</h3>
    <p>電腦教室看起來很安全，但其實有「電」、有很多線、又會一坐兩三個小時。安全守則可以分成兩類：</p>
    <div class="tw"><table>
      <thead><tr><th>類別</th><th>要做到的事</th></tr></thead>
      <tbody>
        <tr><td>用電安全</td><td>手濕不碰插頭；不在電腦旁吃東西喝飲料；延長線不要串接、不要插滿高耗電器；聞到焦味或看到冒煙，立刻停止並報告老師。</td></tr>
        <tr><td>設備安全</td><td>不自己拆機殼、不亂拔網路線；線材不要橫跨走道，避免絆倒。</td></tr>
        <tr><td>姿勢與用眼</td><td>螢幕上緣約和眼睛同高或稍低，眼睛離螢幕大約一個手臂長；每 20 分鐘看遠方 20 秒左右，讓眼睛休息。</td></tr>
        <tr><td>衛生</td><td>鍵盤滑鼠是大家共用的，飯前要洗手；座位保持乾淨。</td></tr>
      </tbody>
    </table></div>

    <h3 id="ch1-3" data-toc="1-3 消防安全的認識"><span class="sec-no">1-3</span>消防安全的認識</h3>
    <p>燃燒需要三個條件：<b>可燃物、氧氣（助燃物）、溫度達到燃點</b>，合稱「燃燒三要素」。滅火就是拿掉其中一個。</p>
    <div class="tw"><table>
      <thead><tr><th>火災類別</th><th>燒的是什麼</th><th>注意</th></tr></thead>
      <tbody>
        <tr><td>A 類</td><td>普通可燃物：紙、木材、布料</td><td>可以用水</td></tr>
        <tr><td>B 類</td><td>可燃液體：汽油、油脂、酒精</td><td>不能用水，油會浮起來擴散</td></tr>
        <tr><td><b>C 類</b></td><td><b>通電中的電器設備</b>：電腦、電線、配電盤</td><td><b>先斷電；不能用水，會觸電</b></td></tr>
        <tr><td>D 類</td><td>可燃金屬：鎂、鈉、鉀</td><td>要用專用滅火劑</td></tr>
      </tbody>
    </table></div>
    <p>電腦教室最可能遇到的是 <b>C 類</b>。學校常見的乾粉滅火器（標示 ABC）可以用；二氧化碳滅火器也適合電器火災，因為不留殘渣、不導電。</p>
    <div class="note"><span class="note-lab">滅火器四步驟</span>
      <p><b>拉</b>（拉掉插銷）→ <b>瞄</b>（噴嘴對準火源<b>底部</b>）→ <b>壓</b>（用力壓下握把）→ <b>掃</b>（左右來回掃射）。</p></div>
    <p>火勢小可以試著滅火；火勢變大或濃煙出現，就不要逞強，立刻離開並撥 <b>119</b>。</p>

    <h3 id="ch1-4" data-toc="1-4 程式應用的認識"><span class="sec-no">1-4</span>程式應用的認識</h3>
    <p><b>程式（program）</b>就是一連串寫給電腦的指令，電腦會照順序一步一步做。寫程式用的語言分成三個層級：</p>
    <div class="concept-list">
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">LOW</span>機器語言</div>
        <div class="concept-desc"><p>只有 0 和 1，CPU 能直接執行，但人很難讀。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">MIDDLE</span>組合語言</div>
        <div class="concept-desc"><p>用簡短英文代號代替 0 和 1，例如 <code>MOV</code>、<code>ADD</code>，每種 CPU 都不一樣。</p></div></div>
      <div class="concept-row"><div class="concept-term"><span class="kicker-sub">HIGH</span>高階語言</div>
        <div class="concept-desc"><p>接近人類語言和數學式，例如 C、C++、Python、Java。要先翻譯成機器語言才能執行。</p></div></div>
    </div>
    <p>翻譯的方法有兩種：</p>
    <ul>
      <li><b>編譯（compile）</b>：整份程式一次翻完，產生執行檔（Windows 上是 <code>.exe</code>）。C 和 C++ 都是這種，翻譯的工具叫<b>編譯器</b>。</li>
      <li><b>直譯（interpret）</b>：一邊翻譯一邊執行，例如 Python。</li>
    </ul>
    <p><b>C 語言</b>在 1972 年左右由 Dennis Ritchie 在貝爾實驗室發展出來，原本是為了寫 UNIX 作業系統。<b>C++</b> 由 Bjarne Stroustrup 在 1980 年代以 C 為基礎加上「類別」等功能。</p>
    <p>這兩種語言到現在還非常重要，尤其是電子科：Arduino 的程式就是 C/C++，以後學到的微控制器（例如 ARM）、FPGA 周邊程式、作業系統和遊戲引擎，也大多用 C 或 C++ 寫。</p>
    <div class="code-wrap" data-ex="ch1-preview"><div class="code-head"><span class="code-title">先偷看一下：程式長這樣</span><span class="lang-tag only-c">main.c</span><span class="lang-tag only-cpp">main.cpp</span><button type="button" class="copy-btn">複製</button></div><pre class="code only-c"><code><span class="tk-pp">#include &lt;stdio.h&gt;</span>

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">100</span>;
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i++) {
        sum = sum + i;
    }
    <span class="tk-lb">printf</span>(<span class="tk-st">"1 + 2 + ... + %d = %d\n"</span>, n, sum);
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><pre class="code only-cpp"><code><span class="tk-pp">#include &lt;iostream&gt;</span>
<span class="tk-kw">using</span> <span class="tk-kw">namespace</span> <span class="tk-lb">std</span>;

<span class="tk-kw">int</span> <span class="tk-lb">main</span>()
{
    <span class="tk-kw">int</span> n = <span class="tk-nu">100</span>;
    <span class="tk-kw">int</span> sum = <span class="tk-nu">0</span>;
    <span class="tk-kw">for</span> (<span class="tk-kw">int</span> i = <span class="tk-nu">1</span>; i &lt;= n; i++) {
        sum = sum + i;
    }
    <span class="tk-lb">cout</span> &lt;&lt; <span class="tk-st">"1 + 2 + ... + "</span> &lt;&lt; n &lt;&lt; <span class="tk-st">" = "</span> &lt;&lt; sum &lt;&lt; <span class="tk-lb">endl</span>;
    <span class="tk-kw">return</span> <span class="tk-nu">0</span>;
}</code></pre><div class="run"><div class="run-lab">執行畫面</div><pre class="run-out">1 + 2 + ... + 100 = 5050</pre></div></div>
    <p>看不懂沒關係，第 2 章就會一行一行解釋。這裡只要知道：電腦照著指令把 1 加到 100，算出結果印在螢幕上。</p>
  </div>

  <div class="stage-panel" data-stage="practice">
    <h3 id="ch1-ex" data-toc="情境例題">情境例題</h3>
    <div class="ex">
      <div class="hd"><span>例 1-1 · 電腦突然冒煙</span><span class="ex-meta">1-2、1-3</span></div>
      <div class="bd">
        <div class="prob">上課時，隔壁同學的主機後面冒出白煙，還有焦味。你應該依序怎麼做？</div>
        <div class="step"><span class="step-no">STEP 1</span>大聲告訴老師和旁邊同學，不要自己默默處理。</div>
        <div class="step"><span class="step-no">STEP 2</span>在安全的情況下<b>先切斷電源</b>（關插座開關或教室總電源）。電器火災不斷電，滅了也可能再燒起來，還可能觸電。</div>
        <div class="step"><span class="step-no">STEP 3</span>如果已經起火且火很小，用乾粉（ABC）或二氧化碳滅火器，照「拉、瞄、壓、掃」滅火；<b>絕對不用水</b>。</div>
        <div class="step"><span class="step-no">STEP 4</span>火勢擴大或煙很濃，就放棄滅火，照逃生路線離開並撥 119。</div>
      </div>
    </div>
    <div class="ex">
      <div class="hd"><span>例 1-2 · 這是哪一層的語言？</span><span class="ex-meta">1-4</span></div>
      <div class="bd">
        <div class="prob">判斷下面三段各屬於機器語言、組合語言還是高階語言：(1) <code>10110000 01100001</code>　(2) <code>MOV AL, 61h</code>　(3) <code>x = 97;</code></div>
        <div class="step"><span class="step-no">STEP 1</span>(1) 全是 0 和 1，是<b>機器語言</b>。</div>
        <div class="step"><span class="step-no">STEP 2</span>(2) 用英文縮寫 <code>MOV</code> 表示「搬移」，對應單一 CPU 指令，是<b>組合語言</b>。</div>
        <div class="step"><span class="step-no">STEP 3</span>(3) 像數學式，不管什麼 CPU 都這樣寫，是<b>高階語言</b>（這正是 C 的寫法）。有趣的是，三段做的其實是同一件事：把 97 放進某個地方。</div>
      </div>
    </div>

    <h3 id="ch1-try" data-toc="自己試試">自己試試</h3>
    <p class="task"><span class="task-no">練習 1-1</span>回想你們的電腦教室：滅火器在哪個位置？最近的逃生出口在哪？總電源開關在哪？寫下來，下次上課去確認。</p>
    <details class="ans"><summary>提示</summary><p>這題沒有標準答案，每間教室都不一樣。重點是「真的去看過」，出事時才不會慌。</p></details>
    <p class="task"><span class="task-no">練習 1-2</span>把「先偷看一下」那段程式複製到 Code::Blocks 執行一次（怎麼開專案在 <a href="#ch2-4" data-jump="ch2-4">第 2 章 2-4</a>），試著把 <code>100</code> 改成 <code>10</code>，看結果變成多少。</p>
    <details class="ans"><summary>看答案</summary><p>改成 10 之後會印出 <code>1 + 2 + ... + 10 = 55</code>。這就是程式的好處：改一個數字，整個計算重做一次。</p></details>
  </div>

  <div class="stage-panel" data-stage="check">
    <h3 id="ch1-quiz" data-toc="隨堂檢核">隨堂檢核</h3>
    <p class="quiz-score"></p>
    <div class="quiz">
      <div class="quiz-kicker">CHECK 01 · 火災分類</div>
      <p>電腦主機的電源線起火，屬於哪一類火災？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>A 類</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>B 類</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>C 類</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>D 類</span></button>
      </div>
      <div class="fb">通電中的電器設備起火是 C 類火災，要先斷電，而且不能用水。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 02 · 滅火器</div>
      <p>使用滅火器時，噴嘴應該對準哪裡？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>火焰最高的地方</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">B</span><span>火源底部</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>煙最濃的地方</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>天花板</span></button>
      </div>
      <div class="fb">火焰只是燃燒的結果，真正在燒的是底部的可燃物，所以要瞄準火源底部，再左右掃射。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 03 · 程式語言</div>
      <p>下列哪一種語言是 CPU 可以直接執行、不需要翻譯的？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">A</span><span>機器語言</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>組合語言</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>C 語言</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>C++</span></button>
      </div>
      <div class="fb">只有 0 和 1 組成的機器語言能被 CPU 直接執行。組合語言要經過組譯器，C/C++ 要經過編譯器。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 04 · 編譯與直譯</div>
      <p>關於 C 語言，下列敘述何者正確？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>C 是直譯式語言，一行一行執行</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>C 是從 C++ 簡化而來的</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">C</span><span>C 要先用編譯器翻譯成執行檔才能執行</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">D</span><span>C 屬於機器語言</span></button>
      </div>
      <div class="fb">C 是編譯式的高階語言。順序是先有 C，後來才有以 C 為基礎的 C++。</div>
    </div><!--/quiz-->
    <div class="quiz">
      <div class="quiz-kicker">CHECK 05 · 用電安全</div>
      <p>下列哪一個做法是正確的？</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt"><span class="quiz-letter">A</span><span>延長線不夠長，再串一條延長線</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">B</span><span>飲料放在鍵盤旁邊，方便邊喝邊打</span></button>
        <button type="button" class="quiz-opt"><span class="quiz-letter">C</span><span>電腦當機就自己打開機殼檢查</span></button>
        <button type="button" class="quiz-opt" data-ok><span class="quiz-letter">D</span><span>聞到焦味時立即停止使用並報告老師</span></button>
      </div>
      <div class="fb">串接延長線容易過載起火；飲料打翻會讓電路短路；機殼不要自己拆。有異狀立刻停止、報告老師才對。</div>
    </div><!--/quiz-->
    <div class="done-row"><button type="button" class="btn" data-done="ch1">我讀完本章了</button><a href="game.html#ch1" target="_blank" rel="noopener">到遊戲練習第 1 章</a><a href="#ch2" data-go="ch2">下一章：C/C++ 程式架構</a></div>
  </div>
</section>
`.trim());
