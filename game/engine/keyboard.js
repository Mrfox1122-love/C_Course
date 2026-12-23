/* ===== 鍵盤 ===== */
addEventListener('keydown', e => {
  if ($('#ovl')) { if (e.key === 'Escape') closeModal(); return; }
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
  if (T && $('#lb')) {
    const s = LEARN[T.id][T.i];
    if (s.t === 'check') { const n = +e.key; if (n >= 1 && n <= 6) { const b = $('#lb').querySelectorAll('.opt')[n - 1]; b && b.click(); return; } }
    if (e.key === 'ArrowRight') { e.preventDefault(); if (s.t === 'trace' && (T.tp[T.i] || 0) < s.steps.length - 1) traceGo(1); else $('#lNext').click(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (s.t === 'trace' && (T.tp[T.i] || 0) > 0) traceGo(-1); else $('#lPrev').click(); }
    return;
  }
  if (R && !R.dead && $('#ro')) { const n = +e.key; if (n >= 1 && n <= 6) { const b = $('#ro').querySelectorAll('.opt')[n - 1]; b && b.click(); } return; }
  if (!L || !$('#fbtn')) return;
  const n = +e.key;
  if (n >= 1 && n <= 6 && ctl && ctl.key) { ctl.key(n - 1); return; }
  const onOpt = tag === 'button' && e.target.classList.contains('opt');
  if (e.key === 'Enter' && !$('#fbtn').disabled && !$('#fbtn').classList.contains('hide') && (tag !== 'button' || onOpt)) { e.preventDefault(); $('#fbtn').click(); }
});
