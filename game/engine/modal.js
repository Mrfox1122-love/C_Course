/* ===== 彈窗 ===== */
function modal(html){ const m = $('#modal'); m.innerHTML = `<div class="ovl" id="ovl"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`; $('#ovl').onclick = e => { if (e.target.id === 'ovl') closeModal(); }; const f = m.querySelector('.sheet input,.sheet button'); f && f.focus(); }
function closeModal(){ $('#modal').innerHTML = ''; }

function showWelcome(){
  modal(`<div style="display:flex;justify-content:center;margin-bottom:6px">${FOX.replace('class="fox"', 'class="fox" style="width:120px"')}</div>
  <h2>我是狐狸，你的 C 語言助教</h2><p class="sub">每一章都照這個順序走：</p>
  <ol style="margin:0 0 14px;padding-left:22px;color:var(--ink2)"><li><b style="color:var(--ink)">先學：</b>重點講解，按「下一步」一行一行執行程式，看變數怎麼變。完整講解在講義裡，每章都有按鈕可以打開。</li><li><b style="color:var(--ink)">練習：</b>預測輸出、抓錯、排順序、填空、配對。答錯的題目會再出一次。</li><li><b style="color:var(--ink)">快打：</b>60 秒內答越多越好。</li></ol>
  <label for="pname"><b>怎麼稱呼你？</b></label>
  <input class="inp" id="pname" maxlength="12" placeholder="例如：小明" value="${esc(S.name)}" style="margin-top:6px">
  <div class="row"><button class="btn" id="go">開始上課</button></div>`);
  const go = () => { S.name = $('#pname').value.trim().slice(0, 12); S.seen = true; save(); sfx.tap(); showMap(); };
  $('#go').onclick = go; $('#pname').onkeydown = e => { if (e.key === 'Enter') go(); };
}
