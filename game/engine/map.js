/* ===== 頂欄與首頁 ===== */
const learnt = id => !!(S.learn[id] && S.learn[id].done);
const learntCount = () => CH.filter(c => learnt(c.id)).length;
const canPractice = id => S.teacher || learnt(id) || starsOf(id) > 0;
const sealCls = id => starsOf(id) ? 'done' : learnt(id) ? 'learnt' : '';
const starRow = n => [1, 2, 3].map(k => STAR(k <= n)).join('');

function topBar(){
  const L = lvInfo(S.xp);
  return `<header class="top"><button class="logo" id="home" aria-label="回到章節目錄">${FOX}<span>狐狸的 C 語言課</span></button><div class="sp"></div>
  <div class="lvl" title="經驗值 ${S.xp}"><b>Lv ${L.lv}</b><span class="tt">${esc(titleOf(L.lv))}</span><div class="xpbar"><i style="width:${L.cur / L.need * 100}%"></i></div><span class="stc">${STAR(true)}${totalStars()}</span></div>
  <button class="ib" id="bBadge" aria-label="印章收集">${ICO.medal}</button><button class="ib" id="bSet" aria-label="設定">${ICO.gear}</button></header>`;
}
function bindTop(){ $('#bBadge').onclick = showBadges; $('#bSet').onclick = showSettings; $('#home').onclick = showMap; }

function nextGoal(){
  for (const c of CH) {
    if (!unlocked(c.id)) break;
    if (!learnt(c.id)) { const at = (S.learn[c.id] && S.learn[c.id].at) || 0; return { id:c.id, what:'learn', label:`第${NUM[c.id]}章 ${c.title}`, sub:at ? `先學，看到第 ${at + 1} / ${LEARN[c.id].length} 步` : '從教學開始' }; }
    if (!starsOf(c.id)) return { id:c.id, what:'practice', label:`第${NUM[c.id]}章 ${c.title}`, sub:'教學學完了，接著練習' };
  }
  if (bossOpen() && !S.boss.beat) return { id:'boss', what:'boss', label:'期末總複習', sub:'九章混在一起出題' };
  return null;
}
let VIEW = () => showMap();
function showMap(){
  stopRush(); closeModal(); T = null; VIEW = showMap;
  const g = nextGoal();
  const rows = CH.map(c => {
    const open = unlocked(c.id), lr = S.learn[c.id] || {}, n = LEARN[c.id].length;
    const lp = learnt(c.id) ? '學完' : lr.at ? `${lr.at} / ${n}` : '—';
    return `<li class="chrow ${g && g.id === c.id ? 'cur' : ''}"><button class="chbtn" data-id="${c.id}" ${open ? '' : 'aria-disabled="true"'} aria-label="第${NUM[c.id]}章 ${esc(c.title)}${open ? '' : '（還沒開放）'}">
      <span class="seal ${sealCls(c.id)} ${open ? '' : 'lock'}">${NUM[c.id]}</span>
      <span class="tt"><b>${esc(c.title)}</b><small>${open ? esc(c.intro) : '通過上一章的練習後開放'}</small></span>
      <span class="prog"><span class="p">${lp}<span>先學</span></span><span class="p"><span class="st">${starRow(starsOf(c.id))}</span><span>練習</span></span><span class="p">${S.rush[c.id] || '—'}<span>快打</span></span></span></button></li>`;
  }).join('');
  const bo = bossOpen();
  app.innerHTML = topBar() + `<main class="home">
  <section class="intro">${FOX}<div><h1>${S.name ? esc(S.name) + '，' : ''}今天學哪一章？</h1>
  <p>課本是五南的《程式設計實習》，一共九章。每章先跟著講解和一步步執行的程式學會觀念，再做練習題，最後挑戰 60 秒快打。</p>
  ${g ? `<button class="btn resume" id="resume">繼續：${esc(g.label)}<small>${esc(g.sub)}</small></button>` : '<p><b>九章和期末總複習都完成了。</b></p>'}</div></section>
  <ol class="chlist">${rows}
  <li class="chrow ${g && g.id === 'boss' ? 'cur' : ''}"><button class="chbtn" data-id="boss" ${bo ? '' : 'aria-disabled="true"'} aria-label="期末總複習${bo ? '' : '（還沒開放）'}">
    <span class="seal ${S.boss.beat ? 'done' : ''} ${bo ? '' : 'lock'}">終</span>
    <span class="tt"><b>期末總複習</b><small>${bo ? `九章的題目混在一起，${BOSS.count} 題，3 次機會。` : '九章練習都通過後開放'}</small></span>
    <span class="prog"><span class="p">${S.boss.beat ? '通過' : '—'}<span>結果</span></span></span></button></li></ol>
  <p class="foot-note">每一章的完整講解在<a href="notes.html" target="_blank" rel="noopener">講義</a>。進度存在這台電腦的瀏覽器裡，換電腦或清除瀏覽資料會重來。</p></main>`;
  bindTop();
  app.querySelectorAll('.chbtn').forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (b.getAttribute('aria-disabled')) { sfx.bad(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); return; }
    sfx.tap(); id === 'boss' ? showBossSheet() : showChapter(+id);
  });
  if ($('#resume')) $('#resume').onclick = () => { if (g.what === 'learn') startLearn(g.id); else if (g.what === 'practice') startLesson(g.id); else startLesson('boss'); };
  scrollTo(0, 0);
  if (!S.seen) showWelcome();
}
