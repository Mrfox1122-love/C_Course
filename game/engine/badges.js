/* ===== 成就 ===== */
const BADGES = [
  { id:'learn1', g:'學', name:'開始上課', desc:'學完第一章的教學', test:() => learntCount() >= 1 },
  { id:'first', g:'一', name:'第一章過關', desc:'通過第一章的練習', test:() => doneCount() >= 1 },
  { id:'combo5', g:'五', name:'五題連對', desc:'練習時連續答對 5 題', test:() => S.maxCombo >= 5 },
  { id:'combo10', g:'十', name:'十題連對', desc:'練習時連續答對 10 題', test:() => S.maxCombo >= 10 },
  { id:'perfect', g:'全', name:'零失誤', desc:'一章練習完全沒答錯', test:() => CH.some(c => starsOf(c.id) === 3) },
  { id:'bug', g:'錯', name:'抓錯專家', desc:'抓到 8 個錯誤', test:() => S.cnt.bug >= 8 },
  { id:'out', g:'讀', name:'讀程式高手', desc:'答對 15 題預測輸出', test:() => S.cnt.out >= 15 },
  { id:'order', g:'序', name:'順序正確', desc:'排對 5 段程式或步驟', test:() => S.cnt.order >= 5 },
  { id:'fill', g:'填', name:'填空達人', desc:'答對 6 題填空', test:() => S.cnt.fill >= 6 },
  { id:'rush200', g:'快', name:'手快', desc:'快打拿到 200 分', test:() => maxRush() >= 200 },
  { id:'rush500', g:'速', name:'快打之王', desc:'快打拿到 500 分', test:() => maxRush() >= 500 },
  { id:'half', g:'半', name:'過半', desc:'通過 5 章練習', test:() => doneCount() >= 5 },
  { id:'all', g:'九', name:'九章全通', desc:'九章練習全部通過', test:() => doneCount() >= 9 },
  { id:'stars', g:'滿', name:'滿分', desc:'九章都拿到三顆星', test:() => totalStars() >= 27 },
  { id:'boss', g:'終', name:'期末過關', desc:'通過期末總複習', test:() => S.boss.beat }
];
function checkBadges(){
  const got = [];
  for (const b of BADGES) if (!S.badges[b.id] && b.test()) { S.badges[b.id] = Date.now(); got.push(b); }
  if (got.length) save();
  return got;
}
function toastBadge(b){
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `<div class="md">${b.g}</div><div><b>獲得印章：${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 3200);
}
function floatXP(txt, el){
  const r = el ? el.getBoundingClientRect() : { left:innerWidth / 2, top:innerHeight / 2, width:0 };
  const d = document.createElement('div'); d.className = 'xpf'; d.textContent = txt;
  d.style.left = (r.left + r.width / 2 - 24) + 'px'; d.style.top = (r.top - 8) + 'px';
  document.body.appendChild(d); setTimeout(() => d.remove(), 900);
}
const confetti = () => {};
