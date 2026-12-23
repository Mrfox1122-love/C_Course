/* ===== 存檔 ===== */
const KEY = 'c-island-nangong-v1';
const fresh = () => ({ name:'', xp:0, ch:{}, rush:{}, boss:{ beat:false, best:0 }, cnt:{ mc:0, out:0, bug:0, order:0, fill:0, match:0 }, maxCombo:0, badges:{}, sound:true, teacher:false, seen:false, learn:{} });
let S = fresh();
function load(extra){
  let d = null;
  try { d = JSON.parse(localStorage.getItem(KEY)); } catch(e) {}
  if (extra && (!d || (extra.xp || 0) > (d.xp || 0))) d = extra;
  if (d) S = Object.assign(fresh(), d, { cnt:Object.assign(fresh().cnt, d.cnt || {}), boss:Object.assign(fresh().boss, d.boss || {}), learn:Object.assign({}, d.learn || {}) });
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} }

const CH = window.CHAPTERS;
const $ = s => document.querySelector(s);
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];

function lvInfo(xp){ let lv = 1, base = 0, need = 100; while (xp >= base + need) { base += need; lv++; need = 100 + (lv - 1) * 40; } return { lv, cur:xp - base, need }; }
const TITLES = ['程式新手', '見習工程師', 'Bug 獵人', '迴圈騎士', '指標魔法師', '函式工匠', '結構建築師', 'C 語言大師'];
const titleOf = lv => TITLES[Math.min(Math.floor((lv - 1) / 2), TITLES.length - 1)];
const starsOf = id => (S.ch[id] && S.ch[id].stars) || 0;
const doneCount = () => CH.filter(c => starsOf(c.id) > 0).length;
const totalStars = () => CH.reduce((s, c) => s + starsOf(c.id), 0);
const unlocked = id => true;   // 各章都開放，跟上課進度走
const bossOpen = () => S.teacher || doneCount() >= 9;
const maxRush = () => Math.max(0, ...Object.values(S.rush));
