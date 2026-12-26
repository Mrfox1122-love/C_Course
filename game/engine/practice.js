/* ===== 闖關 ===== */
let L = null;
function startLesson(id){
  stopRush(); closeModal(); T = null;
  let items;
  if (id === 'boss') {
    const all = CH.flatMap(c => c.items.map((it, i) => ({ ...it, _ch:c.id, _k:c.id + '-' + i })));
    const per = shuffle(CH).map(c => pick(all.filter(x => x._ch === c.id && x.t !== 'order')));
    const rest = shuffle(all.filter(x => !per.includes(x))).slice(0, BOSS.count - per.length);
    items = shuffle(per.concat(rest));
  } else items = CH[id - 1].items.map((it, i) => ({ ...it, _ch:id, _k:id + '-' + i }));
  L = { id, items, queue:items.slice(), total:items.length, done:0, hearts:3, mistakes:0, combo:0, best:0, xp:0, t0:Date.now(), lvl0:lvInfo(S.xp).lv };
  app.innerHTML = `<div class="play"><div class="phead"><button class="ib" id="quit" aria-label="離開">${ICO.back}</button>
  <div class="pbar" role="progressbar" aria-label="進度"><i id="pb"></i></div><div class="hearts" id="hearts"></div><div class="combo" id="combo"></div></div>
  <div id="stage"></div></div><div class="foot" id="foot"><div class="in"><div class="msg" id="fmsg"></div><button class="btn" id="fbtn" disabled>檢查</button></div></div>`;
  $('#quit').onclick = () => confirmQuit();
  hud(); next();
}
function confirmQuit(){
  modal(`<h2>要離開練習嗎？</h2><p class="sub">這一輪的進度不會保存，已經拿到的經驗值會留著。</p><div class="row"><button class="btn" id="stay">繼續練習</button><button class="btn ghost" id="leave">離開</button></div>`);
  $('#stay').onclick = closeModal;
  $('#leave').onclick = () => { S.xp += L.xp; save(); const id = L.id; L = null; id === 'boss' ? showMap() : showChapter(id); };
}
function hud(){
  $('#pb').style.width = (L.done / L.total * 100) + '%';
  $('#hearts').innerHTML = '機會' + [0, 1, 2].map(i => `<i class="${i < L.hearts ? '' : 'lost'}"></i>`).join('');
  $('#hearts').setAttribute('aria-label', `還有 ${L.hearts} 次機會`);
  $('#combo').textContent = L.combo >= 2 ? `連對 ${L.combo}` : '';
}
let ctl = null;
function next(){
  if (!L) return;
  if (L.hearts <= 0) return endLesson(false);
  if (!L.queue.length) return endLesson(true);
  const it = L.cur = L.queue.shift();
  const [kn] = KINDS[it.t];
  const where = L.id === 'boss' ? `第 ${it._ch} 章 · ${it.sec}` : `課本 ${it.sec}`;
  $('#stage').innerHTML = `<div class="card"><div class="kind"><span class="k">${kn}</span><span>${esc(where)}</span>${it._retry ? '<span>再試一次</span>' : ''}</div><p class="q">${esc(it.q)}</p><div id="body"></div></div>`;
  const foot = $('#foot'); foot.className = 'foot';
  $('#fmsg').innerHTML = '';
  const fb = $('#fbtn'); fb.textContent = '檢查'; fb.className = 'btn'; fb.disabled = true;
  ctl = TYPES[it.t](it, $('#body'), () => { fb.disabled = !ctl.ready(); });
  fb.onclick = () => { if (fb.dataset.mode === 'next') { fb.dataset.mode = ''; next(); } else if (ctl.ready()) { const r = ctl.check(); resolve(r.ok, r.show, r.note); } };
  fb.dataset.mode = '';
  if (it.t === 'match') fb.classList.add('hide');
  scrollTo({ top:0, behavior:'smooth' });
}
function resolve(ok, show, note, noRequeue){
  const it = L.cur, fb = $('#fbtn');
  fb.classList.remove('hide');
  if (ok) {
    L.done++; L.combo++; L.best = Math.max(L.best, L.combo);
    S.maxCombo = Math.max(S.maxCombo, L.combo); S.cnt[it.t] = (S.cnt[it.t] || 0) + 1;
    const g = 10 + Math.min(L.combo - 1, 5) * 2; L.xp += g; floatXP('+' + g + ' XP', fb); sfx.ok();
  } else {
    L.hearts--; L.mistakes++; L.combo = 0; sfx.bad();
    $('#stage .card').classList.add('shake');
    if (!noRequeue) { L.queue.push({ ...it, _retry:true }); } else L.done++;
  }
  hud(); save();
  const praise = pick(['答對了', '正確', '沒錯', '對了']);
  const title = ok ? (L.combo >= 3 ? `${praise}，連對 ${L.combo} 題` : praise) : (L.hearts <= 0 ? '機會用完了' : '不對，看一下說明');
  $('#foot').className = 'foot ' + (ok ? 'ok' : 'bad');
  $('#fmsg').innerHTML = `<h3>${title}</h3>${!ok && show ? `<div class="ex"><b>正確答案：</b>${show}</div>` : ''}${note ? `<p class="ex"><b>${esc(note)}</b></p>` : ''}<p class="ex">${esc(it.ex)}</p>`;
  fb.disabled = false; fb.textContent = '繼續'; fb.dataset.mode = 'next'; fb.className = 'btn ' + (ok ? 'okb' : 'badb');
  fb.focus({ preventScroll:true });
  const got = checkBadges(); got.forEach((b, i) => setTimeout(() => toastBadge(b), 400 + i * 600));
}

function endLesson(win){
  const boss = L.id === 'boss';
  const secs = Math.round((Date.now() - L.t0) / 1000);
  let stars = 0, gained = L.xp;
  if (win) {
    stars = L.mistakes === 0 ? 3 : L.mistakes <= 2 ? 2 : 1;
    gained += boss ? 100 : 30 + stars * 10;
    if (boss) { S.boss.beat = true; }
    else { const p = S.ch[L.id] || { stars:0, plays:0 }; p.stars = Math.max(p.stars, stars); p.plays = (p.plays || 0) + 1; S.ch[L.id] = p; }
  }
  S.xp += gained; save();
  window.track?.('practice', { ch:boss ? 0 : L.id, win, stars, miss:L.mistakes });
  const lv = lvInfo(S.xp).lv, up = lv > L.lvl0;
  const got = checkBadges();
  const nextId = !boss && L.id < 9 && unlocked(L.id + 1) ? L.id + 1 : null;
  const stampTxt = win ? (boss ? '結業' : stars === 3 ? '滿分' : '過關') : '再試';
  const head = win ? (boss ? '期末總複習通過' : stars === 3 ? '零失誤過關' : '練習過關') : '機會用完了';
  const sub = win ? (boss ? '九章的觀念你都掌握了。' : `第${NUM[L.id]}章的練習通過了。${stars < 3 ? '零失誤可以拿到三顆星。' : ''}`) : '答錯的題目都有說明，回頭看一下教學，再試一次。';
  app.innerHTML = topBar() + `<section class="res"><div class="stamp ${win ? '' : 'fail'}">${stampTxt}</div><h2>${head}</h2><p class="lead">${esc(sub)}</p>
  ${win ? `<div class="bigstars">${starRow(stars)}</div>` : ''}
  <div class="stats"><div class="stat"><b>+${gained}</b><small>經驗值</small></div><div class="stat"><b>${L.best}</b><small>最多連對</small></div><div class="stat"><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><small>花費時間</small></div></div>
  ${up ? `<p><b>升到 Lv ${lv}「${esc(titleOf(lv))}」</b></p>` : ''}
  ${got.length ? `<div class="newb">${got.map(b => `<div class="bdg"><div class="md">${b.g}</div><div><b>獲得印章：${esc(b.name)}</b><small>${esc(b.desc)}</small></div></div>`).join('')}</div>` : ''}
  <div class="row">${win && nextId ? `<button class="btn" id="rNext">下一章：${esc(CH[nextId - 1].title)}</button>` : ''}${!win && !boss ? `<button class="btn" id="rLearn">回去複習</button>` : ''}<button class="btn ${(win && nextId) || (!win && !boss) ? 'ghost' : ''}" id="rAgain">${win ? '再練一次' : '再試一次'}</button><button class="btn ghost" id="rMap">${boss ? '回到目錄' : '回到章節'}</button></div></section>`;
  bindTop();
  const id = L.id; L = null;
  $('#rAgain').onclick = () => startLesson(id);
  $('#rMap').onclick = () => boss ? showMap() : showChapter(id);
  if ($('#rNext')) $('#rNext').onclick = () => showChapter(nextId);
  if ($('#rLearn')) $('#rLearn').onclick = () => startLearn(id);
  if (win) sfx.win(); else sfx.lose();
  scrollTo(0, 0);
}
