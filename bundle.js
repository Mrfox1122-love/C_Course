// 執行 node bundle.js 可將模組版一鍵打包回單一離線 HTML 檔（方便 LINE 傳給學生）
const fs = require('fs');
const path = require('path');

const root = __dirname;
const outPath = path.resolve(root, '..', 'C_C++從零開始_修正版.html');

const shell = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'assets', 'style.css'), 'utf8').trimEnd();
const appJs = fs.readFileSync(path.join(root, 'assets', 'app.js'), 'utf8').trimEnd();

// Read chapter scripts in the exact order listed in index.html
const scriptMatches = [...shell.matchAll(/<script src="chapters\/([^"]+)"><\/script>/g)]
  .map(m => m[1])
  .filter(f => f !== 'loader.js');

const pagesHtml = scriptMatches.map(fname => {
  const code = fs.readFileSync(path.join(root, 'chapters', fname), 'utf8');
  let captured = '';
  const fn = new Function('window', code);
  fn({ registerStudyPage: (h) => { captured = h; } });
  return captured;
}).join('\n\n');

const bundled = shell
  .replace(/<link rel="stylesheet" href="assets\/style\.css">/, () => '<style>\n' + css + '\n</style>')
  .replace(/<main class="main" id="main"><\/main>/, () => '<main class="main" id="main">\n' + pagesHtml + '\n</main>')
  .replace(/(\s*<script src="chapters\/[^"]+"><\/script>)+\s*<script src="assets\/app\.js"><\/script>/, () => '\n<script>\n' + appJs + '\n</script>');

fs.writeFileSync(outPath, bundled, 'utf8');
console.log('Bundled:', outPath, '(' + Buffer.byteLength(bundled, 'utf8') + ' bytes)');
