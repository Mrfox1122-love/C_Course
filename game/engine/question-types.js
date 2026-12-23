/* ===== 各種題型 ===== */
const TYPES = {
  mc(it, body, upd){
    let sel = -1;
    const order = shuffle(it.opts.map((_, i) => i));
    body.innerHTML = (it.code ? codeBlock(it.code) : '') + `<div class="opts">${order.map((k, j) => `<button class="opt ${it.mono ? 'mono' : ''}" data-k="${k}"><span class="key">${j + 1}</span><span>${esc(it.opts[k])}</span></button>`).join('')}</div>`;
    const bs = [...body.querySelectorAll('.opt')];
    bs.forEach(b => b.onclick = () => { if (body.dataset.lock) return; sel = +b.dataset.k; bs.forEach(x => x.classList.toggle('sel', x === b)); sfx.tap(); upd(); });
    return {
      ready:() => sel >= 0 && !body.dataset.lock,
      key:n => bs[n] && bs[n].click(),
      check(){ body.dataset.lock = 1; const ok = sel === it.a; bs.forEach(b => { const k = +b.dataset.k; if (k === it.a) b.classList.add('right'); else if (k === sel) b.classList.add('wrong'); b.classList.remove('sel'); }); return { ok, show:esc(it.opts[it.a]) }; }
    };
  },
  out(it, body, upd){
    body.innerHTML = codeBlock(it.code) + (it.input ? `<div class="kbd">鍵盤輸入：${esc(it.input)} ⏎</div>` : '') +
      `<div class="term"><div class="bar"><i></i><i></i><i></i>&nbsp;螢幕輸出</div><textarea id="ans" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="你預測的輸出" placeholder="把螢幕上會出現的字打在這裡&#10;空白和換行都要照輸出打"></textarea></div><p class="hint">換行就按 Enter；按 Ctrl + Enter 可以直接檢查。</p>`;
    const ta = body.querySelector('#ans'); ta.oninput = upd;
    ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#fbtn').click(); } };
    setTimeout(() => ta.focus({ preventScroll:true }), 50);
    const norm = s => s.replace(/[\uff01-\uff5e]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ').replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/^\n+|\n+$/g, '');
    return {
      ready:() => ta.value.trim().length > 0 && !ta.readOnly,
      check(){
        ta.readOnly = true;
        const u = norm(ta.value), a = norm(it.a);
        if (u === a) return { ok:true };
        const ul = u.split('\n'), al = a.split('\n');
        if (ul.length === al.length && ul.every((l, i) => l.replace(/\s/g, '') === al[i].replace(/\s/g, ''))) return { ok:false, note:'字都對了，只差在空白。C 的輸出一個空白都不會多、也不會少，要和程式印的一模一樣。', show:`<pre>${esc(it.a)}</pre>` };
        return { ok:false, show:`<pre>${esc(it.a)}</pre>` };
      }
    };
  },
  bug(it, body, upd){
    let sel = -1;
    body.innerHTML = codeBlock(it.code, 'pick') + `<p class="hint">點一下有問題的那一行。</p>`;
    const ls = [...body.querySelectorAll('.ln')];
    ls.forEach((l, i) => { l.tabIndex = 0; l.setAttribute('role', 'button'); l.onclick = () => { if (body.dataset.lock) return; sel = i; ls.forEach(x => x.classList.toggle('sel', x === l)); sfx.tap(); upd(); }; l.onkeydown = e => { if (e.key === ' ' ) { e.preventDefault(); l.click(); } }; });
    return {
      ready:() => sel >= 0 && !body.dataset.lock,
      check(){
        body.dataset.lock = 1;
        const ok = sel === it.line;
        ls.forEach(x => x.classList.remove('sel'));
        if (!ok && sel >= 0) ls[sel].classList.add('bad');
        ls[it.line].classList.add(ok ? 'good' : 'bad');
        const f = document.createElement('div'); f.className = 'ln fix'; f.innerHTML = hl(it.fix); ls[it.line].after(f);
        return { ok, show:`第 ${it.line + 1} 行，改成 <code>${esc(it.fix.trim())}</code>` };
      }
    };
  },
  order(it, body, upd){
    const n = it.lines.length;
    let pool = shuffle(it.lines.map((t, i) => ({ t, i })));
    if (pool.every((p, k) => p.t === it.lines[k])) pool.reverse();
    let ans = [];
    const draw = () => {
      if (it.code) {
        body.innerHTML = `<div class="code slot" aria-label="你的程式">${ans.length ? ans.map((p, k) => `<div class="ln" data-k="${k}" data-n="${k + 1}" role="button" tabindex="0" title="點一下放回去">${hl(p.t) || ' '}</div>`).join('') : '<div class="empty">從下面依序點選程式碼，拼成完整的程式。點上面的行可以放回去。</div>'}</div>`;
      } else {
        body.innerHTML = `<div class="steps">${ans.length ? ans.map((p, k) => `<button class="st" data-k="${k}"><b>${k + 1}</b>${esc(p.t)}</button>`).join('') : '<div class="empty">從下面依序點選，排出正確順序。點上面的步驟可以放回去。</div>'}</div>`;
      }
      body.innerHTML += `<div class="pool">${pool.map((p, k) => `<button class="chip ${it.code ? '' : 'plain'}" data-p="${k}">${it.code ? esc(p.t.trim()) : esc(p.t)}</button>`).join('')}</div>`;
      body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (body.dataset.lock) return; ans.push(pool.splice(+b.dataset.p, 1)[0]); sfx.tap(); draw(); upd(); });
      body.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => { if (body.dataset.lock) return; pool.push(ans.splice(+b.dataset.k, 1)[0]); sfx.tap(); draw(); upd(); }; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
    };
    draw();
    return {
      ready:() => ans.length === n && !body.dataset.lock,
      check(){
        body.dataset.lock = 1;
        const ok = ans.every((p, k) => p.t === it.lines[k]);
        const rows = body.querySelectorAll(it.code ? '.slot .ln' : '.steps .st');
        rows.forEach((r, k) => { r.classList.add(ans[k].t === it.lines[k] ? 'good' : 'bad'); if (!it.code) r.style.background = ans[k].t === it.lines[k] ? 'var(--ok-bg)' : 'var(--bad-bg)'; });
        return { ok, show:it.code ? `<pre>${esc(it.lines.join('\n'))}</pre>` : `<br>${it.lines.map((l, k) => `${k + 1}. ${esc(l)}`).join('<br>')}` };
      }
    };
  },
  fill(it, body, upd){
    const parts = it.code.split(/⟦(\d)⟧/);
    let html = '';
    parts.forEach((p, k) => { if (k % 2 === 0) html += hl(p); else { const b = it.blanks[+p]; html += `<select data-b="${p}" class="empty" aria-label="第 ${+p + 1} 個空格"><option value="">？</option>${b.opts.map((o, j) => `<option value="${j}">${esc(o)}</option>`).join('')}</select>`; } });
    body.innerHTML = `<div class="code">${html.split('\n').map((l, i) => `<div class="ln" data-n="${i + 1}">${l || ' '}</div>`).join('')}</div><p class="hint">點黃色的空格選出答案。</p>`;
    const ss = [...body.querySelectorAll('select')];
    ss.forEach(s => s.onchange = () => { s.classList.toggle('empty', s.value === ''); sfx.tap(); upd(); });
    return {
      ready:() => ss.every(s => s.value !== '') && !body.dataset.lock,
      check(){
        body.dataset.lock = 1;
        let ok = true;
        ss.forEach(s => { const b = it.blanks[+s.dataset.b], r = +s.value === b.a; ok = ok && r; s.classList.add(r ? 'right' : 'wrong'); s.disabled = true; });
        return { ok, show:it.blanks.map((b, k) => `空格 ${k + 1} 填 <code>${esc(b.opts[b.a])}</code>`).join('，') };
      }
    };
  },
  match(it, body){
    const left = shuffle(it.pairs.map((p, i) => ({ t:p[0], i }))), right = shuffle(it.pairs.map((p, i) => ({ t:p[1], i })));
    let sl = null, sr = null, matched = 0, miss = false;
    body.innerHTML = `<div class="mgrid"><div class="mcol">${left.map(x => `<button class="mi ${it.leftMono ? 'mono' : ''}" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="mcol">${right.map(x => `<button class="mi ${it.rightMono ? 'mono' : ''}" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div><p class="hint">左右各點一個，配成一對。</p>`;
    const all = [...body.querySelectorAll('.mi')];
    all.forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      const side = b.dataset.s;
      all.filter(x => x.dataset.s === side).forEach(x => x.classList.remove('sel'));
      b.classList.add('sel'); sfx.tap();
      if (side === 'L') sl = b; else sr = b;
      if (sl && sr) {
        const a = sl, c = sr; sl = sr = null;
        if (a.dataset.i === c.dataset.i) {
          [a, c].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
          matched++; tone([[600 + matched * 80, .08]], 'triangle', .08);
          if (matched === it.pairs.length) setTimeout(() => resolve(!miss, it.pairs.map(p => `${esc(p[0])} ↔ ${esc(p[1])}`).join('<br>'), null, true), 250);
        } else {
          miss = true; sfx.bad();
          [a, c].forEach(x => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); });
        }
      }
    });
    return { ready:() => false, check:() => ({ ok:false }) };
  }
};
