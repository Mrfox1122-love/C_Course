/* ===== 音效與特效 ===== */
let AC = null;
function tone(seq, type = 'sine', vol = .12){
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    seq.forEach(([f, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d); t += d * .8; });
  } catch(e) {}
}
const sfx = { ok:() => tone([[660,.1],[990,.18]], 'triangle'), bad:() => tone([[200,.15],[150,.25]], 'square', .06), tap:() => tone([[520,.05]], 'sine', .05), win:() => tone([[523,.12],[659,.12],[784,.12],[1047,.3]], 'triangle'), lose:() => tone([[392,.2],[330,.2],[262,.4]], 'triangle'), tick:() => tone([[880,.04]], 'sine', .04) };
