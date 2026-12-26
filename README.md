# 程式設計實習：C 語言

給高一學生用的 C 語言教材，對應五南《程式設計實習》九章。不需要安裝任何東西，直接用瀏覽器打開 `index.html` 就能用。

| 頁面 | 內容 |
|---|---|
| `index.html` | 首頁，連到講義和練習遊戲 |
| `notes.html` | 講義：C / C++ 從零開始，九章完整講解、例題、隨堂小測 |
| `game.html` | 練習遊戲：狐狸的 C 語言課，每章先學、練習、60 秒快打，最後是期末總複習 |

## 要改東西時看哪裡

```
index.html  notes.html  game.html   三個頁面的外框
assets/fox.webp                     狐狸圖（首頁和遊戲共用）
home/style.css                      首頁樣式
notes/
  style.css  app.js                 講義樣式、講義功能
  pages/ch01.js … ch09.js           各章講義內容（另有 home、cheat、drill）
game/
  style.css                         遊戲樣式
  lessons/ch01.js … ch09.js         「先學」的教學內容
  levels/ch01.js … ch09.js          練習題和 60 秒快打題目（boss.js 是期末總複習設定）
  engine/*.js                       遊戲程式
track.js                            使用紀錄（只有專屬連結會送）
teacher/apps-script.gs              收紀錄的 Google Apps Script
bundle.js                           打包回單檔版
```

`game.html` 和 `notes.html` 裡 `<script>` 的順序不能隨意調換，`init.js`、`loader.js` 要在各章之前，`boot.js`、`app.js` 要在最後。

## 打包成單一 HTML

執行 `node bundle.js`，會在 `dist/` 產生三個各自獨立的 HTML，方便直接傳給學生。

## 放上 GitHub Pages

到 repository 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。要上傳整個資料夾，不能只傳三個 HTML。

## 使用說明

- 講義和遊戲互相有連結：講義每章最下面可以到遊戲練同一章，遊戲每章也有按鈕打開講義的同一章。
- 也可以直接用 `game.html#ch3` 這種網址，打開遊戲的第三章。
- 學生的進度存在自己瀏覽器的 localStorage，換電腦或清除瀏覽資料會重來。一般網址不會上傳任何東西；用專屬連結開過的瀏覽器會送出使用紀錄，見下一節。
- 遊戲「設定」裡有「老師模式」，打開後不用先學完就能練習，期末總複習也會直接開放，方便老師上課示範。
- 字型從 Google Fonts 載入；沒有網路時會改用電腦內建的字型，功能不受影響。

## 使用紀錄（專屬連結）

用 `?u=s1` 開過網站的瀏覽器，會把打開頁面、學完、練習、快打和講義標記完成的紀錄送到老師的 Google 試算表。沒用專屬連結的人不會送。請先告訴學生有這個紀錄。

第一次設定：

1. 開一份新的 Google 試算表，點「擴充功能 → Apps Script」。
2. 刪掉原本的內容，貼上 `teacher/apps-script.gs` 全部內容，存檔。
3. 按「部署 → 新增部署作業」，類型選「網頁應用程式」，執行身分選「我」，存取權選「所有人」，部署並授權。
4. 用瀏覽器打開產生的網址（結尾是 `/exec`），看到「紀錄程式運作中」就是成功。
5. 把網址填進 `track.js` 最上面的 `ENDPOINT`，推上 GitHub。

- 換瀏覽器或裝置要重開一次專屬連結；LINE 內建瀏覽器和 Chrome 也算不同的。
- 停止紀錄：在那個瀏覽器用 `?u=off` 開一次。
- 多一個學生：在 Apps Script 的 `ALLOWED` 加代號，再到「管理部署作業」編輯，版本選「新版本」。
