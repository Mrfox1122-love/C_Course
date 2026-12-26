/* ===== 先學：教學播放器 ===== */
const LEARN = window.LEARN;
let T = null;
const para = x => /^\s*<(ul|ol|table|div)/.test(x) ? x : `<p>${x}</p>`;
function startLearn(id, from = 0){
  stopRush(); closeModal();
  const steps = LEARN[id];
  S.learn[id] = S.learn[id] || { at:0, max:0, done:false };
  T = { id, i:Math.min(from, steps.length - 1), tp:{}, ok:{}, ans:{} };
  const c = CH[id - 1];
  app.innerHTML = `<div class="learn"><header class="lhead"><button class="ib" id="lq" aria-label="離開教學">${ICO.back}</button>
  <div class="lt"><small>第${NUM[id]}章　先學</small><b>${esc(c.title)}</b></div><div class="segs" id="segs"></div><span class="lcount" id="lc"></span><a class="btn ghost sm notes" href="notes.html#ch${id}" target="_blank" rel="noopener" title="在新分頁打開講義的這一章">講義</a></header>
  <main class="lbody" id="lb"></main>
  <footer class="lfoot"><div class="in"><button class="btn ghost" id="lPrev">上一步</button><span class="sp" id="lHint"></span><button class="btn" id="lNext">下一步</button></div></footer></div>`;
  $('#lq').onclick = () => { save(); T = null; showChapter(id); };
  $('#lPrev').onclick = () => { if (T.i > 0) { T.i--; renderStep(); } };
  $('#lNext').onclick = () => { if ($('#lNext').disabled) return; if (T.i < steps.length - 1) { T.i++; renderStep(); } else finishLearn(); };
  renderStep();
}
function stepReady(){
  const s = LEARN[T.id][T.i], rec = S.learn[T.id];
  if (rec.done || S.teacher || T.i < rec.max) return true;
  if (s.t === 'trace') return !!T.ok[T.i];
  if (s.t === 'check') return !!T.ans[T.i];
  return true;
}
function renderFoot(){
  const steps = LEARN[T.id], s = steps[T.i], ready = stepReady(), last = T.i === steps.length - 1;
  const nb = $('#lNext'); nb.disabled = !ready; nb.textContent = last ? '學完了' : '下一步';
  $('#lPrev').disabled = T.i === 0;
  $('#lHint').textContent = ready ? '' : s.t === 'trace' ? '把程式一行一行跑完，就能繼續' : '先回答這一題';
}
function renderStep(){
  const id = T.id, steps = LEARN[id], s = steps[T.i], rec = S.learn[id];
  rec.at = T.i; rec.max = Math.max(rec.max || 0, T.i); save();
  $('#segs').innerHTML = steps.map((_, k) => `<button data-k="${k}" class="${k === T.i ? 'cur' : k <= rec.max || rec.done ? 'on' : ''}" ${k <= rec.max || rec.done || S.teacher ? '' : 'disabled'} aria-label="第 ${k + 1} 步"><i></i></button>`).join('');
  $('#segs').querySelectorAll('button').forEach(b => b.onclick = () => { if (b.disabled) return; T.i = +b.dataset.k; renderStep(); });
  $('#lc').textContent = `${T.i + 1} / ${steps.length}`;
  const lb = $('#lb');
  if (s.t === 'read') {
    lb.innerHTML = `<article class="lesson"><h2>${s.h}</h2>${(s.p || []).map(para).join('')}${s.code ? codeBlock(s.code, '', s.hl) : ''}${(s.after || []).map(para).join('')}</article>`;
  } else if (s.t === 'trace') renderTrace(s, lb);
  else if (s.t === 'check') renderCheck(s, lb);
  else if (s.t === 'lab') { lb.innerHTML = `<section class="lab"><p class="tag">實驗室</p><h2>${s.h}</h2>${(s.p || []).map(para).join('')}<div id="labx"></div></section>`; LABS[s.lab]($('#labx')); }
  renderFoot();
  scrollTo(0, 0);
}
function renderTrace(s, lb){
  const hasV = s.steps.some(x => x.v), hasO = s.steps.some(x => x.o || x.i);
  lb.innerHTML = `<div class="tr"><div class="prose"><p class="tag">一步步執行</p><h2>${s.h}</h2>${(s.p || []).map(para).join('')}<div class="callout" id="co" aria-live="polite"></div></div>
  <div class="bench"><div id="tcode"></div>
  ${hasV ? '<div class="panel"><p class="plabel">變數</p><div class="vars" id="tv"></div></div>' : ''}
  ${hasO ? `<div><p class="plabel">螢幕${s.input ? `（鍵盤輸入 ${esc(s.input)}）` : ''}</p><div class="screen" id="ts"></div></div>` : ''}
  <div class="tctl"><button class="btn ghost" id="tPrev">上一行</button><button class="btn" id="tNext">執行下一行</button></div></div></div>`;
  $('#tPrev').onclick = () => traceGo(-1);
  $('#tNext').onclick = () => traceGo(1);
  updateTrace();
}
function traceGo(d){
  const s = LEARN[T.id][T.i], n = s.steps.length;
  let p = T.tp[T.i] || 0;
  if (d > 0 && p === n - 1) p = 0; else p = Math.max(0, Math.min(n - 1, p + d));
  T.tp[T.i] = p; sfx.tick(); updateTrace();
}
function updateTrace(){
  const s = LEARN[T.id][T.i], p = T.tp[T.i] || 0, st = s.steps[p], prev = p ? s.steps[p - 1] : null;
  if (p === s.steps.length - 1 && !T.ok[T.i]) { T.ok[T.i] = true; renderFoot(); }
  $('#tcode').innerHTML = codeBlock(s.code, '', [], st.l);
  $('#co').innerHTML = `<small>第 ${p + 1} / ${s.steps.length} 步，執行第 ${st.l} 行</small>${st.n || ''}`;
  if ($('#tv')) {
    const v = st.v || {}, pv = (prev && prev.v) || {}, ks = Object.keys(v);
    $('#tv').innerHTML = ks.length ? ks.map(k => `<span class="var ${prev && pv[k] !== v[k] ? 'chg' : ''}"><span>${esc(k)}</span><b>${esc(v[k])}</b></span>`).join('') : '<span class="none">這一行還沒有變數</span>';
  }
  if ($('#ts')) $('#ts').innerHTML = (st.i ? `<span class="in">${esc(st.i)}</span>\n` : '') + esc(st.o || '') + '<span class="cur"></span>';
  const last = p === s.steps.length - 1;
  $('#tNext').textContent = last ? '從頭再跑一次' : '執行下一行';
  $('#tNext').className = 'btn' + (last ? ' ghost' : '');
  $('#tPrev').disabled = p === 0;
  const at = $('#tcode .ln.at'); if (at && at.scrollIntoView && innerWidth < 860) at.scrollIntoView({ block:'nearest', behavior:'smooth' });
}
function renderCheck(s, lb){
  lb.innerHTML = `<section class="quiz"><p class="tag">小測驗</p><h2>${esc(s.q)}</h2>${s.code ? codeBlock(s.code) : ''}
  <div class="opts">${s.opts.map((o, k) => `<button class="opt ${s.mono ? 'mono' : ''}" data-k="${k}"><span class="key">${k + 1}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="why" aria-live="polite"></div></section>`;
  const bs = [...lb.querySelectorAll('.opt')];
  const show = (k, first) => {
    const ok = k === s.a;
    bs.forEach(b => { const j = +b.dataset.k; b.classList.toggle('right', j === s.a && (ok || T.ans[T.i] === 'shown')); b.classList.toggle('wrong', j === k && !ok); });
    $('#why').innerHTML = `<div class="why ${ok ? 'ok' : 'bad'}"><b>${ok ? '答對了' : '不對，正確答案是「' + esc(s.opts[s.a]) + '」'}</b>${esc(s.why)}</div>`;
    if (first) { if (ok) { sfx.ok(); S.xp += 5; floatXP('+5', bs[k]); save(); } else sfx.bad(); }
  };
  bs.forEach(b => b.onclick = () => {
    if (T.ans[T.i]) return;
    const k = +b.dataset.k; T.ans[T.i] = k === s.a ? 'ok' : 'shown'; show(k, true); renderFoot();
  });
  if (T.ans[T.i]) { bs.forEach(b => { const j = +b.dataset.k; if (j === s.a) b.classList.add('right'); }); $('#why').innerHTML = `<div class="why ok"><b>正確答案是「${esc(s.opts[s.a])}」</b>${esc(s.why)}</div>`; }
}
function finishLearn(){
  const id = T.id, rec = S.learn[id], first = !rec.done;
  rec.done = true; rec.at = 0;
  if (first) S.xp += 40;
  save(); T = null;
  window.track?.('learn', { ch:id });
  const got = checkBadges();
  const c = CH[id - 1];
  app.innerHTML = topBar() + `<section class="res"><div class="stamp">學完</div><h2>第${NUM[id]}章 學完了</h2><p class="lead">${esc(c.title)}的觀念都看過一遍了。接著做練習，把剛學的用出來。</p>
  ${first ? '<p style="color:var(--ink2)">經驗值 +40</p>' : ''}
  ${got.length ? `<div class="newb">${got.map(b => `<div class="bdg"><div class="md">${b.g}</div><div><b>獲得印章：${esc(b.name)}</b><small>${esc(b.desc)}</small></div></div>`).join('')}</div>` : ''}
  <div class="row"><button class="btn" id="rPrac">開始練習</button><button class="btn ghost" id="rCh">回到章節</button></div></section>`;
  bindTop();
  $('#rPrac').onclick = () => startLesson(id);
  $('#rCh').onclick = () => showChapter(id);
  sfx.win(); scrollTo(0, 0);
}
