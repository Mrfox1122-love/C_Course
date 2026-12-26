/* ===== 60 秒快打 ===== */
const GEN = {
  arith(){
    const T = [
      () => { const b = rnd(2, 9), a = rnd(b + 1, 50); return { e:`${a} / ${b}`, v:Math.trunc(a / b), d:[+(a / b).toFixed(1), a % b, Math.trunc(a / b) + 1] }; },
      () => { const b = rnd(2, 9), a = rnd(b + 1, 60); return { e:`${a} % ${b}`, v:a % b, d:[Math.trunc(a / b), b - a % b, a % b + 1] }; },
      () => { const a = rnd(1, 9), b = rnd(2, 9), c = rnd(2, 9); return { e:`${a} + ${b} * ${c}`, v:a + b * c, d:[(a + b) * c, a * b + c, a + b + c] }; },
      () => { const a = rnd(1, 9), b = rnd(1, 9), c = rnd(2, 6); return { e:`(${a} + ${b}) * ${c}`, v:(a + b) * c, d:[a + b * c, a * c + b, (a + b) * c + c] }; },
      () => { const a = rnd(1, 20), b = rnd(1, 20), op = pick(['>', '<', '==', '!=', '>=', '<=']); const v = { '>':a > b, '<':a < b, '==':a === b, '!=':a !== b, '>=':a >= b, '<=':a <= b }[op] ? 1 : 0; return { e:`${a} ${op} ${b}`, v, two:true }; },
      () => { const a = rnd(1, 40); return { e:`${a} % 2 == 0`, v:a % 2 === 0 ? 1 : 0, two:true }; },
      () => { const a = rnd(0, 3), b = rnd(0, 3), op = pick(['&&', '||']); return { e:`${a} ${op} ${b}`, v:op === '&&' ? (a && b ? 1 : 0) : (a || b ? 1 : 0), two:true }; },
      () => { const a = rnd(1, 9), b = rnd(1, 9); return { e:`!(${a} > ${b})`, v:a > b ? 0 : 1, two:true }; },
      () => { const b = rnd(2, 5), a = rnd(b + 1, 30); return { e:`${a} / ${b} * ${b}`, v:Math.trunc(a / b) * b, d:[a, Math.trunc(a / b), a - a % b + b] }; },
      () => { const x = rnd(1, 9), b = rnd(1, 9), c = rnd(2, 4); return { code:`int x = ${x};\nx += ${b};\nx *= ${c};`, ask:'x 最後是多少？', v:(x + b) * c, d:[x + b * c, (x + b) * c + c, x * c + b] }; },
      () => { const a = rnd(3, 9); return { code:`int a = ${a};\nint b = a++;`, ask:'b 是多少？', v:a, d:[a + 1, a - 1, 0] }; },
      () => { const a = rnd(3, 9); return { code:`int a = ${a};\nint b = ++a;`, ask:'b 是多少？', v:a + 1, d:[a, a + 2, 1] }; },
      () => { const n = rnd(100, 999); const k = pick([0, 1, 2]); const e = [`${n} % 10`, `${n} / 10 % 10`, `${n} / 100`][k]; const v = [n % 10, Math.trunc(n / 10) % 10, Math.trunc(n / 100)][k]; return { e, v, d:[n % 10, Math.trunc(n / 10) % 10, Math.trunc(n / 100), Math.trunc(n / 10)] }; },
      () => { const b = rnd(2, 6), a = rnd(b + 1, 20); return { e:`-${a} % ${b}`, v:-(a % b), d:[a % b, b - a % b, -Math.trunc(a / b)] }; }
    ];
    const g = pick(T)();
    return mkNum(g);
  },
  loop(){
    const T = [
      () => { const a = rnd(0, 5), b = rnd(a + 2, 12); return { c:`for (i = ${a}; i <= ${b}; i++)\n    printf("*");`, v:b - a + 1 }; },
      () => { const a = rnd(0, 5), b = rnd(a + 2, 12); return { c:`for (i = ${a}; i < ${b}; i++)\n    printf("*");`, v:b - a }; },
      () => { const a = rnd(0, 3), s = rnd(2, 4), b = rnd(a + 5, 20); return { c:`for (i = ${a}; i <= ${b}; i += ${s})\n    printf("*");`, v:Math.floor((b - a) / s) + 1 }; },
      () => { const a = rnd(0, 3), b = rnd(a + 3, 10); return { c:`for (i = ${b}; i > ${a}; i--)\n    printf("*");`, v:b - a }; },
      () => { const n = rnd(5, 70); return { c:`for (i = 1; i <= ${n}; i *= 2)\n    printf("*");`, v:Math.floor(Math.log2(n)) + 1 }; },
      () => { const a = rnd(0, 4), s = rnd(2, 3), b = rnd(a + 4, 16); return { c:`i = ${a};\nwhile (i < ${b}) {\n    printf("*");\n    i += ${s};\n}`, v:Math.ceil((b - a) / s) }; },
      () => { const a = rnd(6, 12), b = rnd(1, 5); return { c:`i = ${a};\ndo {\n    printf("*");\n    i++;\n} while (i < ${b});`, v:1 }; },
      () => { const a = rnd(6, 12), b = rnd(1, 5); return { c:`i = ${a};\nwhile (i < ${b}) {\n    printf("*");\n    i++;\n}`, v:0 }; },
      () => { const a = rnd(2, 4), b = rnd(2, 4); return { c:`for (i = 0; i < ${a}; i++)\n    for (j = 0; j < ${b}; j++)\n        printf("*");`, v:a * b }; }
    ];
    const g = pick(T)();
    return mkNum({ code:g.c, ask:'會印出幾個 * ？', v:g.v, d:[g.v + 1, Math.max(0, g.v - 1), g.v + 2] });
  },
  array(){
    const n = rnd(5, 7), a = Array.from({ length:n }, () => rnd(1, 9));
    const decl = `int a[${n}] = {${a.join(', ')}};`;
    const T = [
      () => { const k = rnd(0, n - 1); return { e:`a[${k}]`, v:a[k], d:[a[(k + 1) % n], k, a[Math.max(0, k - 1)]] }; },
      () => { const i = rnd(0, n - 1), j = rnd(0, n - 1); return { e:`a[${i}] + a[${j}]`, v:a[i] + a[j], d:[i + j, a[i] * a[j], a[i] + a[j] + 1] }; },
      () => { const k = rnd(0, n - 1); return { e:`*(a + ${k})`, v:a[k], d:[a[0] + k, a[(k + 1) % n], k] }; },
      () => ({ e:'最後一個元素的索引', v:n - 1, d:[n, n + 1, n - 2], txt:true }),
      () => { const k = rnd(1, n - 1); return { e:`a[${k}] - a[0]`, v:a[k] - a[0], d:[a[k], k, a[0] - a[k]] }; },
      () => { const k = rnd(0, n - 2); return { e:`*(a + ${k}) + 1`, v:a[k] + 1, d:[a[k + 1], a[k], a[k] + 2] }; }
    ];
    const g = pick(T)();
    return mkNum({ code:decl, ask:g.txt ? g.e + '是多少？' : `${g.e} 是多少？`, v:g.v, d:g.d });
  }
};
function mkNum(g){
  const v = g.v;
  if (g.two) return { code:g.code, q:g.e, ask:g.ask || '結果是 1 還是 0？', opts:['1', '0'], a:v ? 0 : 1, mono:true };
  const ds = []; for (const d of (g.d || []).concat([v + 1, v - 1, v + 2, v + 3])) { if (d !== v && !ds.includes(d) && ds.length < 3 && Number.isFinite(d)) ds.push(d); }
  const opts = shuffle([v].concat(ds)).map(String);
  return { code:g.code, q:g.e, ask:g.ask || '結果是多少？', opts, a:opts.indexOf(String(v)), mono:true };
}
let R = null;
function rushSource(id){
  const c = CH[id - 1], r = c.rush;
  if (r.gen === 'mix') {
    return () => { const src = pick(CH.slice(0, 8)); return rushSource(src.id)(); };
  }
  if (r.gen) return GEN[r.gen];
  let bag = [];
  return () => { if (!bag.length) bag = shuffle(r.items); const it = bag.pop(); return { q:it.q, opts:it.opts || r.opts, a:it.a, mono:it.mono }; };
}
function startRush(id){
  stopRush(); closeModal(); T = null;
  const c = CH[id - 1];
  R = { id, src:rushSource(id), score:0, streak:0, right:0, wrong:0, end:Date.now() + 60000, lock:false, lvl0:lvInfo(S.xp).lv };
  app.innerHTML = `<div class="play"><div class="phead"><button class="ib" id="quit" aria-label="離開">${ICO.back}</button><div style="font:700 17px/1.3 var(--serif)">快打：${esc(c.rush.title)}</div></div>
  <div class="rtop"><div class="timer" id="tm"><i id="tmi"></i></div><span class="mult" id="mult">×1</span><div class="score" id="sc">0</div></div>
  <div class="card rq" id="rq"></div><div class="ropts" id="ro"></div><p class="hint" style="text-align:center">${esc(c.rush.desc)}　答錯扣 3 秒，連續答對分數會加倍。</p></div>`;
  $('#quit').onclick = () => { stopRush(); showChapter(id); };
  rushQ();
  R.iv = setInterval(rushTick, 100);
}
function stopRush(){ if (R && R.iv) clearInterval(R.iv); if (R) R.dead = true; }
function rushTick(){
  if (!R || R.dead) return;
  const left = Math.max(0, R.end - Date.now());
  const tm = $('#tm'); if (!tm) return stopRush();
  $('#tmi').style.width = (left / 600) + '%';
  tm.classList.toggle('low', left < 10000);
  if (left <= 0) endRush();
}
function rushQ(){
  const q = R.q = R.src();
  $('#rq').innerHTML = q.code ? `<div class="rcode">${hl(q.code)}</div>${q.q ? `<div class="big mono" style="margin-top:12px">${esc(q.q)}</div>` : ''}<div class="ask">${esc(q.ask || '')}</div>` : `<div class="big ${q.mono ? 'mono' : ''}">${esc(q.q)}</div>${q.ask ? `<div class="ask">${esc(q.ask)}</div>` : ''}`;
  const ro = $('#ro'); ro.className = 'ropts n' + q.opts.length;
  ro.innerHTML = q.opts.map((o, i) => `<button class="opt ${q.mono || /^[%<>!=&|*.\-\w\s.()]+$/.test(o) ? 'mono' : ''}" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o)}</span></button>`).join('');
  ro.querySelectorAll('.opt').forEach(b => b.onclick = () => rushAns(+b.dataset.i, b));
  R.lock = false;
}
function rushAns(i, b){
  if (!R || R.lock || R.dead) return; R.lock = true;
  const ok = i === R.q.a, bs = [...$('#ro').querySelectorAll('.opt')];
  if (ok) {
    R.streak++; R.right++;
    const m = Math.min(1 + Math.floor(R.streak / 4), 4), g = 10 * m;
    R.score += g; b.classList.add('right'); floatXP('+' + g, b); tone([[600 + m * 100, .08]], 'triangle', .1);
  } else {
    R.streak = 0; R.wrong++; R.end -= 3000; b.classList.add('wrong'); bs[R.q.a] && bs[R.q.a].classList.add('right'); sfx.bad();
    $('#rq').classList.add('shake'); setTimeout(() => $('#rq') && $('#rq').classList.remove('shake'), 400);
  }
  $('#sc').textContent = R.score;
  $('#mult').textContent = '×' + Math.min(1 + Math.floor(R.streak / 4), 4);
  setTimeout(() => { if (R && !R.dead) rushQ(); }, ok ? 260 : 900);
}
function endRush(){
  stopRush();
  const id = R.id, c = CH[id - 1], prev = S.rush[id] || 0, rec = R.score > prev;
  if (rec) S.rush[id] = R.score;
  const gained = Math.round(R.score / 5); S.xp += gained; save();
  window.track?.('rush', { ch:id, score:R.score, right:R.right, total:R.right + R.wrong });
  const got = checkBadges();
  const lv = lvInfo(S.xp).lv;
  app.innerHTML = topBar() + `<section class="res">${rec && R.score > 0 ? '<div class="stamp">新高</div>' : ''}<h2>${rec && R.score > 0 ? '新紀錄' : '時間到'}</h2><p class="lead">${esc(c.rush.title)}</p>
  <div class="stats"><div class="stat"><b>${R.score}</b><small>分數</small></div><div class="stat"><b>${R.right} / ${R.right + R.wrong}</b><small>答對題數</small></div><div class="stat"><b>${Math.max(prev, R.score)}</b><small>最高紀錄</small></div></div>
  <p style="color:var(--ink2)">經驗值 +${gained}${lv > R.lvl0 ? `，升到 Lv ${lv}「${esc(titleOf(lv))}」` : ''}</p>
  ${got.length ? `<div class="newb">${got.map(b => `<div class="bdg"><div class="md">${b.g}</div><div><b>獲得印章：${esc(b.name)}</b><small>${esc(b.desc)}</small></div></div>`).join('')}</div>` : ''}
  <div class="row"><button class="btn" id="rAgain">再來一次</button><button class="btn ghost" id="rMap">回到章節</button></div></section>`;
  bindTop();
  $('#rAgain').onclick = () => startRush(id); $('#rMap').onclick = () => showChapter(id);
  if (rec && R.score > 0) sfx.win(); else sfx.tick();
  scrollTo(0, 0);
}
