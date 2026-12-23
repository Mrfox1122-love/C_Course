/* ===== 程式碼上色 ===== */
const KW = new Set('int char double float long short unsigned signed void return if else for while do switch case default break continue struct const static sizeof bool'.split(' '));
function hl(src){
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*")|('(?:\\.|[^'\\\n])*')|(#\s*[a-z]+)|(<[a-z]+\.h>)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g;
  let out = '', m;
  while ((m = re.exec(src))) {
    const [t, c, s, ch, p, h, n, id] = m;
    if (c) out += `<span class="tk-c">${esc(t)}</span>`;
    else if (s) out += `<span class="tk-s">${esc(t)}</span>`;
    else if (ch) out += `<span class="tk-ch">${esc(t)}</span>`;
    else if (p) out += `<span class="tk-p">${esc(t)}</span>`;
    else if (h) out += `<span class="tk-h">${esc(t)}</span>`;
    else if (n) out += `<span class="tk-n">${esc(t)}</span>`;
    else if (id) out += KW.has(t) ? `<span class="tk-k">${t}</span>` : /^\s*\(/.test(src.slice(re.lastIndex)) ? `<span class="tk-f">${t}</span>` : esc(t);
    else out += esc(t);
  }
  return out;
}
const codeBlock = (src, cls = '', hls = [], at = 0) => `<div class="code ${cls}">${src.split('\n').map((l, i) => `<div class="ln${(hls || []).includes(i + 1) ? ' hl' : ''}${at === i + 1 ? ' at' : ''}" data-n="${i + 1}">${hl(l) || ' '}</div>`).join('')}</div>`;
