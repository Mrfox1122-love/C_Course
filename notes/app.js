(function () {
  'use strict';
  var mainRoot = document.getElementById('main');
  if (mainRoot && window.CSTUDY_PAGES && window.CSTUDY_PAGES.length && !mainRoot.querySelector('.page')) {
    mainRoot.innerHTML = window.CSTUDY_PAGES.join('\n\n');
  }
  var doc = document.documentElement;
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('cstudy.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('cstudy.' + k, JSON.stringify(v)); } catch (e) { /* 離線檔案可能不允許 */ } }
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 語言與主題 ---------- */
  var langListeners = [];
  function setLang(l) {
    doc.setAttribute('data-lang', l);
    store.set('lang', l);
    if (typeof score === 'function') $$('.page').forEach(score);
    langListeners.forEach(function (fn) { fn(l); });
  }
  setLang(store.get('lang', 'c'));
  $$('[data-setlang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.setlang); }); });
  function setTheme(t) {
    doc.setAttribute('data-theme', t);
    store.set('theme', t);
    $('#themeBtn').textContent = t === 'dark' ? '切換淺色' : '切換深色';
  }
  setTheme(store.get('theme', doc.getAttribute('data-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')));
  $('#themeBtn').addEventListener('click', function () { setTheme(doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });

  /* ---------- 手機選單 ---------- */
  $('#menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
  $('#scrim').addEventListener('click', function () { document.body.classList.remove('nav-open'); });

  /* ---------- 三段分流 ---------- */
  var LABELS = ['① 核心觀念', '② 例題與實作', '③ 隨堂檢核'];
  var STAGES = ['concepts', 'practice', 'check'];
  $$('.page').forEach(function (pg) {
    var panels = $$('.stage-panel', pg);
    if (panels.length < 2) return;
    var labels = pg.dataset.stageLabels ? pg.dataset.stageLabels.split('|') : LABELS;
    var bar = document.createElement('div');
    bar.className = 'stage-bar';
    STAGES.forEach(function (st, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'stage-btn'; b.dataset.st = st; b.textContent = labels[i];
      bar.appendChild(b);
    });
    var all = document.createElement('button');
    all.type = 'button'; all.className = 'stage-btn all'; all.dataset.st = 'all'; all.textContent = '全部展開';
    bar.appendChild(all);
    var toc = document.createElement('div');
    toc.className = 'toc';
    var head = $('.view-head', pg);
    head.parentNode.insertBefore(bar, head.nextSibling);
    bar.parentNode.insertBefore(toc, bar.nextSibling);
    var next = document.createElement('div');
    next.className = 'stage-next';
    var lastPanel = panels[panels.length - 1];
    lastPanel.parentNode.insertBefore(next, lastPanel.nextSibling);

    pg._setStage = function (st, noScroll) {
      $$('.stage-btn', bar).forEach(function (b) { b.classList.toggle('on', b.dataset.st === st); });
      panels.forEach(function (p) { p.classList.toggle('stage-hidden', st !== 'all' && p.dataset.stage !== st); });
      var hs = $$('[data-toc]', pg).filter(function (h) { return h.offsetParent !== null || !h.closest('.stage-hidden'); })
        .filter(function (h) { return !h.closest('.stage-hidden'); });
      if (hs.length >= 2) {
        toc.style.display = '';
        toc.innerHTML = '<div class="toc-lab">本段目錄</div><ol>' + hs.map(function (h) {
          return '<li><a href="#' + h.id + '" data-jump="' + h.id + '">' + h.dataset.toc + '</a></li>';
        }).join('') + '</ol>';
      } else toc.style.display = 'none';
      var idx = STAGES.indexOf(st);
      if (idx >= 0 && idx < 2) {
        next.innerHTML = '<span class="ink2">讀完了嗎？</span><button type="button" class="btn pri">下一段：' + labels[idx + 1] + '</button>';
        $('button', next).addEventListener('click', function () { pg._setStage(STAGES[idx + 1]); window.scrollTo(0, pg.offsetTop - 10); });
      } else next.innerHTML = '';
      pg.dataset.cur = st;
      if (!noScroll) window.scrollTo(0, 0);
    };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.stage-btn');
      if (b) pg._setStage(b.dataset.st);
    });
    pg._setStage('concepts', true);
  });

  /* ---------- 路由 ---------- */
  var pages = $$('.page');
  var order = pages.map(function (p) { return p.id; });
  function show(id, anchor) {
    var pg = document.getElementById(id);
    if (!pg || !pg.classList.contains('page')) return;
    pages.forEach(function (p) { p.classList.toggle('on', p === pg); });
    $$('.nav a').forEach(function (a) { a.classList.toggle('on', a.dataset.go === id); });
    document.body.classList.remove('nav-open');
    store.set('last', id);
    $('#progBar').style.width = (100 * order.indexOf(id) / (order.length - 1)) + '%';
    if (anchor) {
      var el = document.getElementById(anchor);
      var panel = el && el.closest('.stage-panel');
      if (panel && pg._setStage && panel.classList.contains('stage-hidden')) pg._setStage(panel.dataset.stage, true);
      setTimeout(function () { el && el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
    } else window.scrollTo(0, 0);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-go],[data-jump]');
    if (!a) return;
    e.preventDefault();
    if (a.dataset.go) { show(a.dataset.go); history.replaceState(null, '', '#' + a.dataset.go); return; }
    var t = document.getElementById(a.dataset.jump);
    if (!t) return;
    var pg = t.classList.contains('page') ? t : t.closest('.page');
    show(pg.id, t === pg ? null : t.id);
    history.replaceState(null, '', '#' + t.id);
  });
  var start = (location.hash || '').slice(1);
  var startEl = start ? document.getElementById(start) : null;
  if (startEl && startEl.classList.contains('page')) {
    show(start);
  } else if (startEl && startEl.closest('.page')) {
    show(startEl.closest('.page').id, start);
  } else {
    show(store.get('last', 'home'));
  }

  /* ---------- 完成章節 ---------- */
  var done = store.get('done', {});
  function paintDone() {
    var n = 0;
    $$('[data-ck]').forEach(function (c) { var d = !!done[c.dataset.ck]; c.classList.toggle('done', d); if (d) n++; });
    $('#doneCount').textContent = n;
    $$('[data-done]').forEach(function (b) {
      var d = !!done[b.dataset.done];
      b.textContent = d ? '已完成本章（點一下取消）' : '我讀完本章了';
      b.classList.toggle('pri', !d);
    });
  }
  $$('[data-done]').forEach(function (b) {
    b.addEventListener('click', function () { done[b.dataset.done] = !done[b.dataset.done]; store.set('done', done); paintDone(); if (window.track && done[b.dataset.done]) window.track('read', { ch: +b.dataset.done.replace(/\D/g, '') }); });
  });
  paintDone();

  /* ---------- 複製程式 ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy-btn');
    if (!b) return;
    var wrap = b.closest('.code-wrap');
    var pre = $$('pre.code', wrap).filter(function (p) { return p.offsetParent !== null; })[0];
    if (!pre) return;
    var txt = pre.innerText;
    var ok = function () { b.textContent = '已複製'; setTimeout(function () { b.textContent = '複製'; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (err) { b.textContent = '請手動選取'; }
      document.body.removeChild(ta);
    }
  });

  /* ---------- 例題逐步 ---------- */
  $$('.ex').forEach(function (ex) {
    var steps = $$('.step', ex);
    if (steps.length < 2) return;
    steps.forEach(function (s, i) { if (i > 0) s.classList.add('hide'); });
    var bar = document.createElement('div');
    bar.className = 'solbar';
    bar.innerHTML = '<button type="button" class="btn nx-step">下一步</button><button type="button" class="btn all-step">全部顯示</button>';
    steps[steps.length - 1].parentNode.appendChild(bar);
    function upd() {
      var hidden = steps.filter(function (s) { return s.classList.contains('hide'); });
      $('.nx-step', bar).disabled = !hidden.length;
      $('.all-step', bar).textContent = hidden.length ? '全部顯示' : '收合';
    }
    $('.nx-step', bar).addEventListener('click', function () {
      var h = steps.filter(function (s) { return s.classList.contains('hide'); })[0];
      if (h) h.classList.remove('hide');
      upd();
    });
    $('.all-step', bar).addEventListener('click', function () {
      var anyHidden = steps.some(function (s) { return s.classList.contains('hide'); });
      steps.forEach(function (s, i) { s.classList.toggle('hide', !anyHidden && i > 0); });
      upd();
    });
    upd();
  });

  /* ---------- 小測 ---------- */
  $$('.quiz').forEach(function (q) {
    var opts = $$('.quiz-opt', q);
    var fb = $('.fb', q);
    var res = document.createElement('div');
    if (fb) fb.insertBefore(res, fb.firstChild);
    opts.forEach(function (o) {
      o.addEventListener('click', function () {
        if (q.classList.contains('answered')) return;
        q.classList.add('answered');
        var ok = o.hasAttribute('data-ok');
        o.classList.add(ok ? 'right' : 'wrong');
        opts.forEach(function (x) { if (x.hasAttribute('data-ok')) x.classList.add('right'); });
        res.innerHTML = '<span class="fb-res ' + (ok ? 'ok' : 'no') + '">' + (ok ? '答對了。' : '再想想：正確答案已標出。') + '</span>' +
          '<button type="button" class="quiz-reset">重做</button>';
        q.dataset.res = ok ? 'ok' : 'no';
        score(q.closest('.page'));
        $('.quiz-reset', res).addEventListener('click', function () {
          q.classList.remove('answered'); delete q.dataset.res;
          opts.forEach(function (x) { x.classList.remove('right', 'wrong'); });
          score(q.closest('.page'));
        });
      });
    });
  });
  function score(pg) {
    var el = pg && $('.quiz-score', pg);
    if (!el) return;
    var lang = doc.getAttribute('data-lang');
    var qs = $$('.quiz', pg).filter(function (q) { return !q.classList.contains(lang === 'c' ? 'only-cpp' : 'only-c'); });
    var ans = qs.filter(function (q) { return q.dataset.res; });
    var ok = qs.filter(function (q) { return q.dataset.res === 'ok'; });
    if (pg.id === 'drill') {
      var totalItems = $$('.drill-item', pg).length;
      var extra = totalItems - qs.length;
      el.textContent = '選擇題：已作答 ' + ans.length + ' / ' + qs.length + ' 題，答對 ' + ok.length + ' 題' +
        (extra > 0 ? '（另有 ' + extra + ' 題找錯實作題，共 ' + totalItems + ' 題）' : '');
    } else {
      el.textContent = '小測：已作答 ' + ans.length + ' / ' + qs.length + ' 題，答對 ' + ok.length + ' 題';
    }
  }
  $$('.page').forEach(score);

  /* ---------- 題庫篩選與自評 ---------- */
  var rates = store.get('rates', {});
  function drillStat() {
    var el = $('#drillStat');
    if (!el) return;
    var items = $$('.drill-item');
    var g = items.filter(function (i) { return rates[i.id] === 'g'; }).length;
    el.textContent = '已掌握 ' + g + ' / ' + items.length;
  }
  $$('.pcard.rate').forEach(function (p) {
    var id = p.closest('.drill-item').id;
    function paint() { $$('button', p).forEach(function (b) { b.classList.toggle('on', rates[id] === b.dataset.r); }); }
    $$('button', p).forEach(function (b) {
      b.addEventListener('click', function () { rates[id] = rates[id] === b.dataset.r ? null : b.dataset.r; store.set('rates', rates); paint(); drillStat(); });
    });
    paint();
  });
  $$('.drill-filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.drill-filters button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.dataset.f;
      $$('.drill-item').forEach(function (it) {
        var showItem = f === 'all' || it.dataset.lv === f || (f === 'todo' && rates[it.id] !== 'g');
        it.classList.toggle('hidden', !showItem);
      });
    });
  });
  drillStat();

  /* ---------- 實驗室 1：位元與溢位（第 4 章） ---------- */
  (function () {
    var lab = $('#lab-bits');
    if (!lab) return;
    var typeSel = $('#bitsType', lab), valIn = $('#bitsVal', lab);
    var T = {
      'char': { bits: 8, arr: Int8Array }, 'unsigned char': { bits: 8, arr: Uint8Array },
      'short': { bits: 16, arr: Int16Array }, 'int': { bits: 32, arr: Int32Array }
    };
    function clearPresets() {
      $$('[data-preset]', lab).forEach(function (x) { x.classList.remove('on'); });
    }
    function run() {
      var t = T[typeSel.value];
      var v = Math.trunc(Number(valIn.value) || 0);
      var a = new t.arr(1);
      a[0] = v;
      var stored = a[0];
      var u = t.bits === 32 ? (stored >>> 0) : (stored & ((1 << t.bits) - 1));
      var bin = u.toString(2);
      while (bin.length < t.bits) bin = '0' + bin;
      var signed = typeSel.value.indexOf('unsigned') < 0;
      var html = '';
      for (var i = 0; i < t.bits; i++) {
        if (i && i % 8 === 0) html += '<span class="bit-gap"></span>';
        html += '<span class="bit' + (bin[i] === '1' ? ' one' : '') + (signed && i === 0 ? ' sign' : '') + '">' + bin[i] + '</span>';
      }
      $('.bits', lab).innerHTML = html;
      var hex = u.toString(16).toUpperCase();
      while (hex.length < t.bits / 4) hex = '0' + hex;
      var over = stored !== v;
      var min = signed ? -Math.pow(2, t.bits - 1) : 0, max = signed ? Math.pow(2, t.bits - 1) - 1 : Math.pow(2, t.bits) - 1;
      $('.kpi-grid', lab).innerHTML =
        kpi('你想存的值', v) + kpi('變數裡真正的值', stored, over ? 'bad' : 'good') + kpi('是否溢位', over ? '溢位' : '正常', over ? 'bad' : 'good');
      $('.spec-line', lab).textContent = typeSel.value + '：' + t.bits + ' 位元，範圍 ' + min + ' ～ ' + max + '　十六進位 0x' + hex;
    }
    typeSel.addEventListener('change', function () { clearPresets(); run(); });
    valIn.addEventListener('input', function () { clearPresets(); run(); });
    $$('[data-preset]', lab).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-preset]', lab).forEach(function (x) { x.classList.toggle('on', x === b); });
        var p = b.dataset.preset.split(':');
        typeSel.value = p[0]; valIn.value = p[1]; run();
      });
    });
    run();
  })();
  function kpi(k, v, cls) { return '<div class="kpi"><div class="kpi-k">' + k + '</div><div class="kpi-v ' + (cls || '') + '">' + v + '</div></div>'; }

  /* ---------- 實驗室 2：運算子試算（第 5 章） ---------- */
  (function () {
    var lab = $('#lab-ops');
    if (!lab) return;
    var A = $('#opsA', lab), B = $('#opsB', lab);
    function bin8(x) { var s = (x & 255).toString(2); while (s.length < 8) s = '0' + s; return s; }
    function clearPresets() {
      $$('[data-preset]', lab).forEach(function (x) { x.classList.remove('on'); });
    }
    function run() {
      var a = Math.trunc(Number(A.value) || 0), b = Math.trunc(Number(B.value) || 0);
      var div = b === 0 ? '除以 0！' : String(Math.trunc(a / b));
      var mod = b === 0 ? '除以 0！' : String(a % b);
      var dd = b === 0 ? '除以 0！' : (a / b).toFixed(6);
      $('.kpi-grid', lab).innerHTML = kpi('a / b（整數除法）', div, b === 0 ? 'bad' : '') + kpi('a % b（餘數）', mod, b === 0 ? 'bad' : '') +
        kpi('(double)a / b', dd, b === 0 ? 'bad' : '');
      var rows = [
        ['a &amp; b', a & b], ['a | b', a | b], ['a ^ b', a ^ b], ['~a', ~a], ['a &lt;&lt; 1', a << 1], ['a &gt;&gt; 1', a >> 1],
        ['a &gt; b', a > b ? 1 : 0], ['a == b', a === b ? 1 : 0], ['a &amp;&amp; b', (a && b) ? 1 : 0], ['a || b', (a || b) ? 1 : 0]
      ];
      $('tbody', lab).innerHTML = rows.map(function (r) {
        return '<tr><td><code>' + r[0] + '</code></td><td>' + r[1] + '</td><td><code>' + (r[0].indexOf('&gt;') >= 0 && r[0].indexOf('&gt;&gt;') < 0 || r[0].indexOf('==') >= 0 || r[0].indexOf('&amp;&amp;') >= 0 || r[0].indexOf('||') >= 0 ? '真=1 假=0' : bin8(r[1])) + '</code></td></tr>';
      }).join('');
      $('.spec-line', lab).textContent = 'a = ' + a + '（二進位低 8 位 ' + bin8(a) + '）　b = ' + b + '（' + bin8(b) + '）';
    }
    A.addEventListener('input', function () { clearPresets(); run(); });
    B.addEventListener('input', function () { clearPresets(); run(); });
    $$('[data-preset]', lab).forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('[data-preset]', lab).forEach(function (x) { x.classList.toggle('on', x === btn); });
        var p = btn.dataset.preset.split(':'); A.value = p[0]; B.value = p[1]; run();
      });
    });
    run();
  })();

  /* ---------- 實驗室 3：迴圈追蹤（第 6 章） ---------- */
  (function () {
    var lab = $('#lab-loop');
    if (!lab) return;
    var N = $('#loopN', lab), nOut = $('#loopNv', lab);
    var kind = 'sum', rows = [], shown = 0;
    var DEF = {
      sum: { c: 'int sum = 0;\nfor (int i = 1; i <= n; i++) {\n    sum = sum + i;\n}', head: ['第幾圈', 'i', 'i <= n ?', 'sum（做完這圈）'] },
      fact: { c: 'int f = 1;\nfor (int i = 1; i <= n; i++) {\n    f = f * i;\n}', head: ['第幾圈', 'i', 'i <= n ?', 'f（做完這圈）'] },
      odd: {
        c: 'int i = 1;\nwhile (i <= n) {\n    printf("%d ", i);\n    i = i + 2;\n}',
        cpp: 'int i = 1;\nwhile (i <= n) {\n    cout << i << " ";\n    i = i + 2;\n}',
        head: ['第幾圈', 'i（進迴圈時）', 'i <= n ?', '印出來的東西']
      }
    };
    function updateCode() {
      var lang = doc.getAttribute('data-lang') === 'cpp' ? 'cpp' : 'c';
      $('.lab-code', lab).textContent = DEF[kind][lang] || DEF[kind].c;
    }
    langListeners.push(updateCode);
    function build() {
      var n = Number(N.value); nOut.textContent = n;
      rows = []; var k = 0;
      if (kind === 'sum' || kind === 'fact') {
        var acc = kind === 'sum' ? 0 : 1;
        for (var i = 1; ; i++) {
          k++;
          if (i <= n) { acc = kind === 'sum' ? acc + i : acc * i; rows.push([k, i, '是，進入', acc]); }
          else { rows.push(['結束', i, '否，離開', acc]); break; }
        }
      } else {
        var out = '';
        for (var j = 1; ; j += 2) {
          k++;
          if (j <= n) { out += j + ' '; rows.push([k, j, '是，進入', out]); }
          else { rows.push(['結束', j, '否，離開', out]); break; }
        }
      }
      shown = 0;
      updateCode();
      paint();
    }
    function paint() {
      var h = DEF[kind].head;
      $('thead', lab).innerHTML = '<tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>';
      $('tbody', lab).innerHTML = rows.slice(0, shown).map(function (r, i) {
        return '<tr' + (i === shown - 1 ? ' class="cur"' : '') + '>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>';
      }).join('');
      var last = rows[Math.max(0, shown - 1)];
      var fin = shown === rows.length;
      $('.kpi-grid', lab).innerHTML = kpi('已執行到', shown ? (typeof last[0] === 'number' ? '第 ' + last[0] + ' 圈' : '離開迴圈') : '還沒開始') +
        kpi('目前 i', shown ? last[1] : '-') + kpi(kind === 'odd' ? '目前輸出' : '目前結果', shown ? last[3] : '-', fin ? 'good' : '');
      $('#loopStep', lab).disabled = fin;
    }
    $('#loopStep', lab).addEventListener('click', function () { if (shown < rows.length) shown++; paint(); });
    $('#loopAll', lab).addEventListener('click', function () { shown = rows.length; paint(); });
    $('#loopReset', lab).addEventListener('click', function () { shown = 0; paint(); });
    N.addEventListener('input', build);
    $$('[data-preset]', lab).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-preset]', lab).forEach(function (x) { x.classList.toggle('on', x === b); });
        kind = b.dataset.preset; build();
      });
    });
    build();
  })();

  /* ---------- 實驗室 4：陣列與指標記憶體圖（第 7 章） ---------- */
  (function () {
    var lab = $('#lab-mem');
    if (!lab) return;
    var a = [10, 20, 30, 40, 50], p = 0, base = 0x1000, msg = '';
    function hex(x) { return '0x' + x.toString(16).toUpperCase(); }
    function paint() {
      var html = '';
      for (var i = 0; i < 5; i++) {
        html += '<div class="mem-cell' + (i === p ? ' ptr' : '') + '"><div class="mem-p">' + (i === p ? 'p 指到這裡' : '') + '</div>' +
          '<div class="mem-addr">' + hex(base + 4 * i) + '</div><div class="mem-val">' + a[i] + '</div><div class="mem-name">a[' + i + ']</div></div>';
      }
      $('.mem', lab).innerHTML = html;
      var inside = p >= 0 && p < 5;
      $('.kpi-grid', lab).innerHTML = kpi('p 的值（位址）', hex(base + 4 * p), inside ? '' : 'bad') +
        kpi('*p（p 指到的值）', inside ? a[p] : '越界！', inside ? '' : 'bad') + kpi('p - a（第幾格）', p, inside ? '' : 'bad');
      $('.spec-line', lab).textContent = (msg ? msg + '　' : '') + '每個 int 占 4 bytes，所以 p + 1 的位址會加 4';
    }
    var acts = {
      reset: function () { a = [10, 20, 30, 40, 50]; p = 0; msg = 'int *p = a;  // 等於 &a[0]'; },
      inc: function () { p = Math.min(p + 1, 5); msg = 'p++;  // 往後一格'; },
      dec: function () { p = Math.max(p - 1, -1); msg = 'p--;  // 往前一格'; },
      add: function () { if (p >= 0 && p < 5) { a[p] += 1; msg = '*p = *p + 1;  // 改的是 a[' + p + ']'; } else msg = '越界了，不能寫入！'; },
      dbl: function () { if (p >= 0 && p < 5) { a[p] *= 2; msg = '*p = *p * 2;'; } else msg = '越界了，不能寫入！'; }
    };
    $$('[data-act]', lab).forEach(function (b) { b.addEventListener('click', function () { acts[b.dataset.act](); paint(); }); });
    acts.reset(); paint();
  })();
})();

