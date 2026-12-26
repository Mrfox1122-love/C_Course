/* ===== 使用紀錄 =====
   只有用專屬連結（例如 ?u=s1）開過的瀏覽器才會送紀錄，其他人完全不送。
   停止紀錄：用 ?u=off 開一次。 */
(function () {
  'use strict';
  // Apps Script 部署後的網址（結尾是 /exec）。留空就不會送出任何東西。
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbz1ifyon4tmWCtDDSk91ayyfwWKjPHbUlR-9yfkIvAdOwxIwkB4uzzycPw_6zTtBnoE/exec';

  var UKEY = 'ctrack.user', QKEY = 'ctrack.queue', OKEY = 'ctrack.opened';
  var GAME_KEY = 'c-island-nangong-v1';   // 要和 game/engine/state.js 的 KEY 一樣
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 無痕或離線檔案可能不允許 */ } }

  var param = (new URLSearchParams(location.search).get('u') || '').toLowerCase();
  if (param === 'off') { set(UKEY, ''); set(QKEY, []); }
  else if (/^[a-z0-9]{1,12}$/.test(param)) set(UKEY, param);
  var user = param === 'off' ? '' : get(UKEY, '') || '';

  window.track = function () {};
  if (!user) return;

  // 讓被記錄的人知道
  var note = document.getElementById('privacy');
  if (note) note.textContent = '進度存在你自己的瀏覽器裡，換電腦或清除瀏覽資料會重來。你用的是專屬連結，老師看得到你的使用時間和練習結果。';

  if (!ENDPOINT) return;

  function progress() {
    var s = get(GAME_KEY, null) || {}, ch = s.ch || {};
    return { done: Object.keys(ch).filter(function (k) { return ch[k] && ch[k].stars > 0; }).length, xp: s.xp || 0 };
  }
  function flush() {
    get(QKEY, []).forEach(function (r) {
      // no-cors：看不到回應內容，但有送到就會 resolve；沒網路會 reject，留到下次再送。
      // 換頁時可能重送，Apps Script 會用 id 去掉重複的。
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify(r) })
        .then(function () { set(QKEY, get(QKEY, []).filter(function (x) { return x.id !== r.id; })); })
        .catch(function () {});
    });
  }
  window.track = function (event, data) {
    var r = Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), t: Date.now(), u: user, e: event }, data, progress());
    set(QKEY, get(QKEY, []).concat(r).slice(-50));
    flush();
  };

  // 同一頁 10 分鐘內重新整理只算一次
  var page = /notes/.test(location.pathname) ? 'notes' : /game/.test(location.pathname) ? 'game' : 'home';
  var opened = get(OKEY, {});
  if (Date.now() - (opened[page] || 0) > 600000) {
    opened[page] = Date.now(); set(OKEY, opened);
    window.track('open', { page: page });
  } else flush();
  window.addEventListener('online', flush);
})();
