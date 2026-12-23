/* ===== 啟動 ===== */
const boot = d => { load(d && d.xp != null ? d : null); const m = /^#ch([1-9])$/.exec(location.hash || ''); if (m) { if (!S.seen) { S.seen = true; save(); } showChapter(+m[1]); } else showMap(); };
const H = window.claude && window.claude.hot;
if (H && H.snapshot) H.snapshot(() => S);
if (H && H.ready) H.ready(boot); else boot(H && H.data);

window.__game = { get S(){ return S; }, get L(){ return L; }, get R(){ return R; }, get T(){ return T; }, startLesson, startLearn, startRush, showMap, showChapter, endRush, GEN, mkNum, TYPES, CH, fixC, cfmt };
