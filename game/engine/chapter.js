/* ===== 章節頁 ===== */
function showChapter(id){
  stopRush(); closeModal(); T = null; VIEW = () => showChapter(id);
  const c = CH[id - 1], st = starsOf(id), best = S.rush[id] || 0, steps = LEARN[id], lr = S.learn[id] || {}, at = lr.at || 0;
  const lDone = learnt(id), pOk = canPractice(id);
  const stage = (n, cls, h, p, meta, btn) => `<li class="stage ${cls}"><span class="n">${n}</span><div><h3>${h}</h3><p>${p}</p>${meta ? `<div class="meta">${meta}</div>` : ''}</div>${btn}</li>`;
  const nTrace = steps.filter(s => s.t === 'trace').length, nLab = steps.filter(s => s.t === 'lab').length, nChk = steps.filter(s => s.t === 'check').length;
  const what = [nTrace && `${nTrace} 段一步步執行的程式`, nLab && `${nLab} 個實驗室`, nChk && `${nChk} 題小測驗`].filter(Boolean).join('、');
  app.innerHTML = topBar() + `<main class="chpage"><button class="back" id="bk">${ICO.left}全部章節</button>
  <header class="chhead"><span class="seal ${sealCls(id)}">${NUM[id]}</span><div><small>第${NUM[id]}章　課本 ${esc(c.sec)}</small><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p><a class="btn ghost sm notes" href="notes.html#ch${id}" target="_blank" rel="noopener">看講義第${NUM[id]}章的完整講解</a></div></header>
  <ol class="stages">
  ${stage(1, lDone ? 'done' : 'next', '先學', `${steps.length} 個步驟，有講解、${what}。`,
     lDone ? '已經學完，可以隨時回來複習' : at ? `<span class="mini"><i style="width:${at / steps.length * 100}%"></i></span>看到第 ${at + 1} 步` : '',
     `<button class="btn ${lDone ? 'ghost' : ''}" id="goT">${lDone ? '複習' : at ? '繼續' : '開始'}</button>`)}
  ${stage(2, st ? 'done' : lDone ? 'next' : '', '練習', `${c.items.length} 題，有 3 次答錯的機會，答錯的題目會再出一次。零失誤拿三顆星。`,
     pOk ? `<span class="st">${starRow(st)}</span>${st ? `最佳 ${st} 顆星` : '還沒通過'}` : '學完教學就能練習',
     `<button class="btn ${st || !lDone ? 'ghost' : ''}" id="goL" ${pOk ? '' : 'disabled'}>${st ? '再練一次' : '開始練習'}</button>`)}
  ${stage(3, best ? 'done' : '', '快打：' + esc(c.rush.title), `60 秒內答越多越好。${esc(c.rush.desc)}`, best ? `最高 ${best} 分` : '', `<button class="btn ghost" id="goR" ${pOk ? '' : 'disabled'}>快打</button>`)}
  </ol></main>`;
  bindTop();
  $('#bk').onclick = showMap;
  $('#goT').onclick = () => startLearn(id, lDone ? 0 : at);
  $('#goL').onclick = () => startLesson(id);
  $('#goR').onclick = () => startRush(id);
  scrollTo(0, 0);
}
function showBossSheet(){
  modal(`<h2>期末總複習</h2><p class="sub">九章的練習題混在一起，隨機抽 ${BOSS.count} 題。一樣有 3 次答錯的機會。</p>${S.boss.beat ? '<p>你已經通過過了，可以再挑戰一次。</p>' : ''}
  <div class="row"><button class="btn" id="goB">開始</button><button class="btn ghost" id="cls">先不要</button></div>`);
  $('#goB').onclick = () => { closeModal(); startLesson('boss'); };
  $('#cls').onclick = closeModal;
}
function showBadges(){
  const n = Object.keys(S.badges).length;
  modal(`<h2>印章收集</h2><p class="sub">已經蓋了 ${n} / ${BADGES.length} 個</p><div class="badges">${BADGES.map(b => `<div class="bdg ${S.badges[b.id] ? '' : 'off'}"><div class="md">${b.g}</div><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div><div class="row"><button class="btn ghost" id="cls">關閉</button></div>`);
  $('#cls').onclick = closeModal;
}
function showSettings(){
  const sw = (id, on, t, p) => `<div class="set"><div><b>${t}</b><p>${p}</p></div><button class="sw" id="${id}" role="switch" aria-checked="${on}" aria-label="${t}"></button></div>`;
  modal(`<h2>設定</h2>
  <div class="set"><div style="flex:1"><b>名字</b><input class="inp" id="nm2" maxlength="12" value="${esc(S.name)}" style="margin-top:6px"></div></div>
  ${sw('sSnd', S.sound, '音效', '答對、答錯和完成時的提示音')}
  ${sw('sTch', S.teacher, '老師模式', '不用先學完就能練習，期末總複習也直接打開')}
  <div class="set"><div><b>重設進度</b><p>教學進度、星星、經驗值和印章全部歸零</p></div><button class="btn sm ghost" id="rst">重設</button></div>
  <div class="row"><button class="btn" id="ok">完成</button></div>`);
  const tg = (id, k) => $('#' + id).onclick = e => { S[k] = !S[k]; e.currentTarget.setAttribute('aria-checked', S[k]); save(); sfx.tap(); };
  tg('sSnd', 'sound'); tg('sTch', 'teacher');
  $('#rst').onclick = e => {
    if (e.currentTarget.dataset.c) { const nm = S.name; S = fresh(); S.name = nm; S.seen = true; save(); showMap(); return; }
    e.currentTarget.dataset.c = 1; e.currentTarget.textContent = '確定重設？'; e.currentTarget.classList.remove('ghost'); e.currentTarget.classList.add('badb');
  };
  $('#ok').onclick = () => { S.name = $('#nm2').value.trim().slice(0, 12); save(); closeModal(); VIEW(); };
}
