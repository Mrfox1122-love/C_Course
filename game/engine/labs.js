/* ===== 實驗室 ===== */
const vis = s => esc(s).replace(/ /g, '<i>·</i>');
/* 和 C 的 printf 一樣：照實際二進位值四捨五入，剛好一半時取偶數 */
function fixC(x, p){
  if (!isFinite(x)) return String(x);
  const neg = x < 0 || Object.is(x, -0), full = Math.abs(x).toFixed(100), [ip, fp] = full.split('.');
  let keep = ip + fp.slice(0, p), rest = fp.slice(p);
  const half = rest[0] > '5' || (rest[0] === '5' && /[1-9]/.test(rest.slice(1)));
  const tie = rest[0] === '5' && !/[1-9]/.test(rest.slice(1));
  let up = half || (tie && +keep[keep.length - 1] % 2 === 1);
  let d = keep.split('').map(Number);
  if (up) { let k = d.length - 1; while (k >= 0) { if (d[k] === 9) { d[k] = 0; k--; } else { d[k]++; break; } } if (k < 0) d.unshift(1); }
  const str = d.join(''), il = str.length - p;
  const out = p ? str.slice(0, il) + '.' + str.slice(il) : str;
  return (neg ? '-' : '') + out;
}
function cfmt(spec, val){
  const m = /^%(-)?(0)?(\d+)?(?:\.(\d+))?([dfc])$/.exec(spec); if (!m) return '';
  const [, left, zero, w, pr, t] = m;
  let s = t === 'd' ? String(Math.trunc(val)) : t === 'f' ? fixC(Number(val), pr == null ? 6 : +pr) : String.fromCharCode(val);
  const W = w ? +w : 0;
  if (s.length < W) {
    if (left) s = s.padEnd(W);
    else if (zero && t !== 'c') { const neg = s[0] === '-'; s = (neg ? '-' : '') + (neg ? s.slice(1) : s).padStart(W - (neg ? 1 : 0), '0'); }
    else s = s.padStart(W);
  }
  return s;
}
const rowsHtml = (head, rows) => `<div class="rows"><div class="r h">${head.map(h => `<span>${h}</span>`).join('')}</div>${rows.map(r => `<div class="r"><code>${r[0]}</code><span class="out">${r[1]}</span><small>${r[2] || ''}</small></div>`).join('')}</div>`;
const num = (el, def) => { const v = parseFloat(el.value); return isFinite(v) ? v : def; };
const LABS = {
  printf(box){
    box.innerHTML = `<div class="ctrls"><label>int n<input id="pn" type="number" value="42" step="1"></label><label>double x<input id="px" type="number" value="3.14159" step="any"></label></div><div id="po"></div>`;
    const go = () => {
      const n = Math.trunc(num($('#pn'), 0)), x = num($('#px'), 0);
      const R = [['%d', 'n', '整數'], ['%5d', 'n', '寬度 5，靠右，前面補空白'], ['%-5d', 'n', '寬度 5，靠左，後面補空白'], ['%05d', 'n', '寬度 5，前面補 0'], ['%f', 'x', '小數，預設印 6 位'], ['%.2f', 'x', '小數點後 2 位，會四捨五入'], ['%8.2f', 'x', '總寬度 8，小數點也算一格'], ['%c', 'n', '把 n 當成 ASCII 碼，印出對應的字元']];
      $('#po').innerHTML = rowsHtml(['程式', '螢幕上', '說明'], R.map(([f, a, d]) => {
        let out, note = d;
        if (f === '%c' && (n < 32 || n > 126)) { out = '<i>？</i>'; note = '32 到 126 之間才是看得到的字元，試試 65 或 97'; }
        else out = '[' + vis(cfmt(f, a === 'n' ? n : x)) + ']';
        return [esc(`printf("[${f}]", ${a});`), out, note];
      }));
    };
    box.querySelectorAll('input').forEach(i => i.oninput = go); go();
  },
  types(box){
    box.innerHTML = `<div class="ctrls"><label>放進去的數<input id="tv0" type="number" value="3.99" step="any"></label></div><div id="to"></div>`;
    const go = () => {
      const v = num($('#tv0'), 0), R = [];
      const iv = Math.trunc(v), big = Math.abs(v) > 2147483647;
      R.push([esc('int n = 數; printf("%d", n);'), big ? '<i>？</i>' : String(iv), big ? '<span class="warn">超出 int 的範圍（約正負 21 億），要用 long long</span>' : (iv !== v ? '小數部分直接丟掉，不是四捨五入' : '整數放進去剛剛好')]);
      R.push([esc('double d = 數; printf("%f", d);'), fixC(v, 6), '%f 預設印到小數點後 6 位']);
      R.push([esc('printf("%.10f", d);'), fixC(v, 10), 'double 大約有 15 位有效數字']);
      R.push([esc('float f = 數; printf("%.10f", f);'), fixC(Math.fround(v), 10), Math.fround(v) !== v ? 'float 只有約 7 位有效數字，後面的位數就不準了' : '這個數 float 剛好存得準']);
      const ok = Number.isInteger(v) && v >= 32 && v <= 126;
      R.push([esc('char c = 數; printf("%c %d", c, c);'), ok ? vis(String.fromCharCode(v) + ' ' + v) : '<i>？</i>', ok ? '字元其實就是一個小整數' : '試試 65、97 或 48，看看是哪個字元']);
      R.push([esc('int r = (int)(數 + 0.5);'), big ? '<i>？</i>' : String(Math.trunc(v + 0.5)), v >= 0 ? '先加 0.5 再捨去，就是四捨五入' : '負數這招不適用，結果會偏']);
      $('#to').innerHTML = rowsHtml(['程式', '螢幕上', '說明'], R);
    };
    $('#tv0').oninput = go; go();
  },
  ops(box){
    box.innerHTML = `<div class="ctrls"><label>int a<input id="oa" type="number" value="17" step="1"></label><label>int b<input id="ob" type="number" value="5" step="1"></label></div><div id="oo"></div>`;
    const go = () => {
      const a = Math.trunc(num($('#oa'), 0)), b = Math.trunc(num($('#ob'), 0)), z = b === 0;
      const div0 = '<span class="warn">除以 0：程式執行到這裡會當掉</span>';
      const R = [
        ['a + b', String(a + b), ''], ['a - b', String(a - b), ''], ['a * b', String(a * b), ''],
        ['a / b', z ? '<i>？</i>' : String(Math.trunc(a / b)), z ? div0 : '兩個整數相除，小數部分丟掉'],
        ['a % b', z ? '<i>？</i>' : String(a - b * Math.trunc(a / b)), z ? div0 : '餘數；正負號跟著 a'],
        ['(double)a / b', z ? '<i>？</i>' : fixC(a / b, 6), z ? div0 : '先轉成小數再除，才有小數部分'],
        ['a > b', a > b ? '1' : '0', '成立是 1，不成立是 0'],
        ['a == b', a === b ? '1' : '0', '兩個等號才是比較'],
        ['a % 2 == 0', a % 2 === 0 ? '1' : '0', 'a 是偶數嗎？'],
        ['a > 0 && b > 0', a > 0 && b > 0 ? '1' : '0', '兩邊都成立才是 1']
      ];
      $('#oo').innerHTML = rowsHtml(['運算', '結果', '說明'], R.map(r => [esc(r[0]), r[1], r[2]]));
    };
    box.querySelectorAll('input').forEach(i => i.oninput = go); go();
  },
  loop(box){
    box.innerHTML = `<div class="ctrls"><label>起始 i =<input id="ls" type="number" value="1" step="1"></label><label>條件<select id="lo"><option>&lt;=</option><option>&lt;</option><option>&gt;=</option><option>&gt;</option><option>!=</option></select></label><label>結束值<input id="le" type="number" value="5" step="1"></label><label>更新<select id="lu"><option>i++</option><option>i--</option><option>i += 2</option><option>i += 3</option><option>i -= 2</option><option>i *= 2</option></select></label><div id="lcode" style="flex:1 1 100%"></div></div><div class="labout"><p class="plabel" id="lcount"></p><div class="chips" id="lchips"></div><p class="hint" id="lnote"></p></div>`;
    const go = () => {
      const s = Math.trunc(num($('#ls'), 0)), e = Math.trunc(num($('#le'), 0)), op = $('#lo').value, up = $('#lu').value;
      $('#lcode').innerHTML = codeBlock(`for (i = ${s}; i ${op} ${e}; ${up})\n    printf("%d ", i);`);
      const cond = i => op === '<' ? i < e : op === '<=' ? i <= e : op === '>' ? i > e : op === '>=' ? i >= e : i !== e;
      const step = i => up === 'i++' ? i + 1 : up === 'i--' ? i - 1 : up === 'i += 2' ? i + 2 : up === 'i += 3' ? i + 3 : up === 'i -= 2' ? i - 2 : i * 2;
      const out = []; let i = s, guard = 0;
      while (cond(i) && guard < 40) { out.push(i); i = step(i); guard++; }
      const inf = guard >= 40;
      $('#lcount').textContent = inf ? '停不下來！' : `跑了 ${out.length} 圈，離開時 i = ${i}`;
      $('#lchips').innerHTML = out.map((v, k) => `<span style="animation-delay:${Math.min(k, 20) * 30}ms">${v}</span>`).join('') + (inf ? '<span>…</span>' : '');
      $('#lnote').innerHTML = inf ? '條件永遠成立，這是<b>無窮迴圈</b>（這裡只畫前 40 圈）。檢查更新的方向對不對。' : out.length === 0 ? '條件一開始就不成立，一圈都沒跑。' : '';
    };
    box.querySelectorAll('input,select').forEach(x => x.oninput = go); go();
  },
  array(box){
    const A = [3, 1, 4, 1, 5];
    box.innerHTML = `<div class="ctrls"><div id="acode" style="flex:1 1 100%"></div><label>索引 i<input id="ai" type="number" value="2" min="0" max="6" step="1"></label></div><div class="mem" id="amem"></div><div id="ao"></div>`;
    $('#acode').innerHTML = codeBlock('int a[5] = {3, 1, 4, 1, 5};\nint *p = a;');
    const go = () => {
      let i = Math.trunc(num($('#ai'), 0)); i = Math.max(0, Math.min(6, i));
      const out = i > 4;
      $('#amem').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(k => `<div class="cell ${k > 4 ? 'out' : ''} ${k === i ? 'on' : ''}"><div class="ix">${k > 4 ? `(a[${k}])` : `a[${k}]`}</div><div class="v">${k > 4 ? '?' : A[k]}</div><div class="ad">${1000 + 4 * k}</div></div>`).join('');
      const val = out ? '<i>？</i>' : String(A[i]);
      $('#ao').innerHTML = rowsHtml(['寫法', '結果', '說明'], [
        [esc(`a[${i}]`), val, out ? '<span class="warn">超出範圍！a 只有 a[0] 到 a[4]，這格不屬於陣列，C 不會擋你，會讀到不知道是什麼的值</span>' : `第 ${i + 1} 格（索引從 0 開始）`],
        [esc(`&a[${i}]`), String(1000 + 4 * i), '位址：從 1000 開始，每格 int 佔 4 個 byte'],
        [esc(`p + ${i}`), String(1000 + 4 * i), `p + ${i} 不是加 ${i}，是往後跳 ${i} 格，位址加 ${4 * i}`],
        [esc(`*(p + ${i})`), val, `和 a[${i}] 是同一格`],
        [esc('sizeof(a)'), '20', '5 格 × 4 byte'],
        [esc('sizeof(a) / sizeof(a[0])'), '5', '用這招算出陣列有幾格']
      ]);
    };
    $('#ai').oninput = go; go();
  }
};
