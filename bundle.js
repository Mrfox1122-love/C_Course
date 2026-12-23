// 執行 node bundle.js，把多檔版打包回三個單一 HTML（方便用 LINE 傳給學生）
// 輸出在 dist/：index.html、notes.html、game.html，三個放在同一個資料夾就能互相連結
const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'dist');
const read = f => fs.readFileSync(path.join(root, f), 'utf8').trimEnd();
const fox = 'data:image/webp;base64,' + fs.readFileSync(path.join(root, 'assets/fox.webp')).toString('base64');

fs.mkdirSync(out, { recursive: true });
for (const page of ['index.html', 'notes.html', 'game.html']) {
  const html = read(page)
    // 只處理本機檔案，Google Fonts 等 https 連結保持原樣
    .replace(/<link rel="stylesheet" href="(?!https?:)([^"]+)">/g, (_, f) => '<style>\n' + read(f) + '\n</style>')
    .replace(/<script src="(?!https?:)([^"]+)"><\/script>/g, (_, f) => {
      const code = read(f);
      if (/<\/script/i.test(code)) throw new Error(f + ' 裡面有 </script，不能直接內嵌');
      return '<script>\n' + code + '\n</script>';
    })
    .replaceAll('assets/fox.webp', () => fox);
  fs.writeFileSync(path.join(out, page), html + '\n', 'utf8');
  console.log('dist/' + page, Buffer.byteLength(html, 'utf8') + ' bytes');
}
