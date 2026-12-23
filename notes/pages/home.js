window.registerStudyPage(String.raw`
<section class="page" id="home">
  <div class="view-head">
    <div class="view-kicker">程式設計實習 · C / C++</div>
    <h2 class="pt">從零開始學寫程式</h2>
    <p class="lead">照著課本九章的順序，一章一章往下走。左邊可以切換 <b>C 語言</b> 或 <b>C++</b>，全站的範例程式會一起換。</p>
  </div>

  <h3 id="home-flow">每一章都分三段來讀</h3>
  <div class="flow-grid">
    <div class="flow"><div class="flow-k">STAGE 01</div><h4>核心觀念</h4><p>先看懂這章在講什麼：名詞、規則、最小的範例程式。</p></div>
    <div class="flow"><div class="flow-k">STAGE 02</div><h4>例題與實作</h4><p>一步一步拆解例題，再自己動手寫練習題，寫完才看參考答案。</p></div>
    <div class="flow"><div class="flow-k">STAGE 03</div><h4>隨堂檢核</h4><p>做幾題選擇題確認真的懂了，錯了會告訴你為什麼。</p></div>
  </div>

  <h3 id="home-index">章節目錄</h3>
  <div class="track-grid">
    <div class="track">
      <div class="track-h">基礎：寫出第一支程式</div>
      <a href="#ch1" data-go="ch1"><span>01 工場安全衛生及程式應用</span><small>1-1 ～ 1-4</small></a>
      <a href="#ch2" data-go="ch2"><span>02 C/C++ 程式架構</span><small>2-1 ～ 2-6</small></a>
      <a href="#ch3" data-go="ch3"><span>03 變數與常數</span><small>3-1 ～ 3-4</small></a>
      <a href="#ch4" data-go="ch4"><span>04 資料型態</span><small>4-1 ～ 4-3</small></a>
      <a href="#ch5" data-go="ch5"><span>05 運算式與運算子</span><small>5-1 ～ 5-3</small></a>
    </div>
    <div class="track b">
      <div class="track-h">進階：控制與結構</div>
      <a href="#ch6" data-go="ch6"><span>06 流程指令及迴圈</span><small>6-1 ～ 6-3</small></a>
      <a href="#ch7" data-go="ch7"><span>07 陣列及指標</span><small>7-1 ～ 7-3</small></a>
      <a href="#ch8" data-go="ch8"><span>08 公用函式及函式</span><small>8-1 ～ 8-3</small></a>
      <a href="#ch9" data-go="ch9"><span>09 結構及類別</span><small>9-1 ～ 9-3</small></a>
    </div>
  </div>
  <div class="util-strip">
    <a href="#cheat" data-go="cheat">速查與常見錯誤<small>C 和 C++ 寫法對照、格式符號、運算子順序、新手最常犯的錯</small></a>
    <a href="#drill" data-go="drill">綜合練習題庫<small>看程式寫輸出、找錯誤，可以標記自己會不會</small></a>
  </div>

  <h3 id="home-cvscpp">C 和 C++ 差在哪？</h3>
  <p>C++ 是從 C 長出來的語言，C 能寫的東西 C++ 幾乎都能照寫。高一上學期兩種都會碰到，下學期會進一步用 C++。最常看到的差別只有這幾個：</p>
  <div class="tw"><table>
    <thead><tr><th>要做的事</th><th>C 語言</th><th>C++</th></tr></thead>
    <tbody>
      <tr><td>檔名</td><td><code>main.c</code></td><td><code>main.cpp</code></td></tr>
      <tr><td>引入輸入輸出</td><td><code>#include &lt;stdio.h&gt;</code></td><td><code>#include &lt;iostream&gt;</code></td></tr>
      <tr><td>印到螢幕</td><td><code>printf("%d\n", x);</code></td><td><code>cout &lt;&lt; x &lt;&lt; endl;</code></td></tr>
      <tr><td>從鍵盤讀</td><td><code>scanf("%d", &amp;x);</code></td><td><code>cin &gt;&gt; x;</code></td></tr>
      <tr><td>真假值</td><td><code>#include &lt;stdbool.h&gt;</code> 後用 <code>bool</code></td><td>直接用 <code>bool</code></td></tr>
      <tr><td>字串</td><td>字元陣列 <code>char s[20]</code></td><td>也可用 <code>string s</code></td></tr>
      <tr><td>把資料和動作包在一起</td><td><code>struct</code> ＋ 函式</td><td><code>class</code>（物件導向）</td></tr>
    </tbody>
  </table></div>

  <details class="card">
    <summary>怎麼用這份網頁</summary>
    <ul>
      <li>每個範例都可以按「複製」，貼到 Code::Blocks 自己跑一次。<b>自己打一遍比只看有用很多。</b></li>
      <li>「螢幕輸出」是這段程式真的編譯、執行後得到的結果，不是手寫的。</li>
      <li>有「鍵盤輸入」的範例，執行時要自己打那些數字再按 Enter。</li>
      <li>讀完一章可以按頁底的「我讀完本章了」，左邊目錄會記住進度（存在這台電腦的瀏覽器裡）。</li>
      <li>手機也能看，左上角「目錄」可以叫出章節列表。</li>
    </ul>
    <p>章節順序對照五南《程式設計實習（全）》的目錄，說明文字和範例程式都是重新寫的，不是課本原文。</p>
  </details>
</section>
`.trim());
