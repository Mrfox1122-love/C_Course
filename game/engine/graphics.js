/* ===== 圖形 ===== */
const FOX_SRC = "assets/fox.webp";
const FOX = `<img class="fox" src="${FOX_SRC}" alt="" aria-hidden="true" draggable="false">`;
const NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.4.8-4.7 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z" style="fill:${on ? 'var(--gold)' : 'none'};stroke:${on ? 'var(--gold)' : 'var(--ink3)'}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const ICO = {
  gear:`<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.6 4.8-.1-2.6 2-1.6-2-3.4-2.4.8-2.2-1.3L15.4 3h-4l-.5 2.2-2.2 1.3-2.4-.8-2 3.4 2 1.6v2.6l-2 1.6 2 3.4 2.4-.8 2.2 1.3.5 2.2h4l.5-2.2 2.2-1.3 2.4.8 2-3.4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  medal:`<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-4 12 12)"/><path d="M9 12h6M12 9v6" stroke="currentColor" stroke-width="1.6"/></svg>`,
  back:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  left:`<svg viewBox="0 0 24 24" width="18" height="18"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
const KINDS = { mc:['選擇'], out:['預測輸出'], bug:['抓錯'], order:['排順序'], fill:['填空'], match:['配對'] };
