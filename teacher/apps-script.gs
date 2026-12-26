/**
 * 學生使用紀錄 → Google 試算表
 * 貼到試算表的「擴充功能 → Apps Script」，部署成網頁應用程式。
 * @OnlyCurrentDoc
 */
const ALLOWED = ['s1'];        // 允許的代號，對應專屬連結的 ?u=s1
const SHEET = '使用紀錄';
const MAX_ROWS = 20000;        // 避免被灌爆

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (!e.postData || e.postData.contents.length > 1000) return reply('bad');
    const r = JSON.parse(e.postData.contents);
    if (!ALLOWED.includes(r.u) || !/^[a-z0-9]{8,24}$/.test(r.id)) return reply('bad');
    const text = describe(r);
    if (!text) return reply('bad');

    lock.waitLock(10000);
    const sh = getSheet(), last = sh.getLastRow();
    if (last > MAX_ROWS) return reply('full');
    // 網路不穩時同一筆可能送兩次，用 id 去掉重複
    const n = Math.min(last - 1, 200);
    if (n > 0 && sh.getRange(last - n + 1, 6, n, 1).getValues().some(v => v[0] === 'id:' + r.id)) return reply('dup');

    // 斷網時補送的紀錄用當時的時間；時間不合理就用現在
    const now = Date.now(), t = Number(r.t);
    const when = new Date(t > now - 30 * 864e5 && t < now + 6e4 ? t : now);
    sh.appendRow([when, r.u, text, num(r.done, 9), num(r.xp, 1e6), 'id:' + r.id]);
    return reply('ok');
  } catch (err) {
    console.error(err);
    return reply('error');
  } finally {
    lock.releaseLock();
  }
}

// 用瀏覽器打開部署網址時會看到這行，代表部署成功
function doGet() { return reply('紀錄程式運作中'); }

function reply(s) { return ContentService.createTextOutput(s); }
function num(v, max) { return Math.max(0, Math.min(max, Math.floor(Number(v) || 0))); }

// 文字都在這裡組，不直接寫入收到的字串
function describe(r) {
  const c = num(r.ch, 9), ch = '第 ' + c + ' 章';
  if (r.e === 'open') {
    const p = { home: '首頁', notes: '講義', game: '遊戲' }[r.page];
    return p ? '打開' + p : '';
  }
  if (r.e === 'practice') {
    const what = c === 0 ? '期末總複習' : ch + '練習';
    return r.win === true ? '通過' + what + '，' + num(r.stars, 3) + ' 星，錯 ' + num(r.miss, 99) + ' 題' : what + '沒過（機會用完）';
  }
  if (c < 1) return '';
  if (r.e === 'learn') return '學完' + ch + '的「先學」';
  if (r.e === 'read') return '講義' + ch + '標記讀完';
  if (r.e === 'rush') return ch + ' 60 秒快打，' + num(r.score, 99999) + ' 分，答對 ' + num(r.right, 999) + ' / ' + num(r.total, 999);
  return '';
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    ss.setSpreadsheetTimeZone('Asia/Taipei');
    sh = ss.insertSheet(SHEET, 0);
    sh.appendRow(['時間', '誰', '做了什麼', '完成章數', 'XP', '編號']);
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('yyyy/mm/dd hh:mm');
    sh.setColumnWidth(1, 140).setColumnWidth(3, 320);
    sh.hideColumns(6);
  }
  return sh;
}
