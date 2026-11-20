// Công cụ hỗ trợ khi làm bài mô phỏng (thêm vào, không đổi luồng nhiệm vụ):
// 1) Ngăn kéo "Xem nhanh dữ liệu": mở lại các bảng/tài liệu ở bước Dữ liệu mà không đổi tab (cần window.caseTools.dataHtml).
// 2) Sổ nháp: ghi chú riêng cho từng nhiệm vụ + máy tính nhanh (% tăng/giảm, tỷ lệ).
// 3) Đồng hồ tự đo (Bắt đầu / Tạm dừng / Đặt lại): trong sổ nháp, và ở cột bước bên trái khi chọn chế độ Thử sức.
// Dữ liệu: ghi chú ở localStorage "vaoviec-user-scratch" (đồng bộ theo tài khoản như các khoá vaoviec-user-*),
// đồng hồ ở "vaoviec-case-timer" (chỉ trên máy này).
(() => {
  const NOTES_KEY = 'vaoviec-user-scratch', TIMER_KEY = 'vaoviec-case-timer';
  const missionId = () => window.caseTools?.id || (typeof CASE !== 'undefined' && CASE.id) || 'MISSION_001';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };

  // ---------- Đồng hồ ----------
  const timer = {
    get() { return readJSON(TIMER_KEY, {})[missionId()] ?? { acc: 0, since: 0 }; },
    set(v) { const all = readJSON(TIMER_KEY, {}); all[missionId()] = v; writeJSON(TIMER_KEY, all); },
    elapsed() { const t = this.get(); return t.acc + (t.since ? Date.now() - t.since : 0); },
    running() { return !!this.get().since; },
    toggle() { const t = this.get(); this.set(t.since ? { acc: t.acc + Date.now() - t.since, since: 0 } : { acc: t.acc, since: Date.now() }); },
    reset() { this.set({ acc: 0, since: 0 }); }
  };
  const fmt = ms => { const sec = Math.floor(ms / 1000), h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s2 = sec % 60; return (h ? `${h}:${String(m).padStart(2, '0')}` : String(m).padStart(2, '0')) + ':' + String(s2).padStart(2, '0'); };
  function timerHtml(compact) {
    const on = timer.running(), any = timer.elapsed() > 0;
    return `<div class="ct-clock${on ? ' on' : ''}"><span class="ct-label">${compact ? 'Tự bấm giờ' : 'Đồng hồ tự đo'}</span><strong data-ct-time aria-live="off">${fmt(timer.elapsed())}</strong></div>
      <div class="ct-clock-btns"><button type="button" class="ct-btn" data-ct="timer">${on ? 'Tạm dừng' : any ? 'Tiếp tục' : 'Bắt đầu'}</button>${any ? '<button type="button" class="ct-btn ghost" data-ct="timer-reset">Đặt lại</button>' : ''}</div>`;
  }
  function paintTimers() { document.querySelectorAll('[data-ct-timer]').forEach(el => { el.innerHTML = timerHtml(el.dataset.ctTimer !== 'full'); }); }
  setInterval(() => { if (timer.running()) document.querySelectorAll('[data-ct-time]').forEach(el => { el.textContent = fmt(timer.elapsed()); }); }, 1000);

  // ---------- Máy tính nhanh ----------
  // Nhận cả kiểu viết Việt Nam: 1.290.000 (dấu chấm hàng nghìn), 4,5 (dấu phẩy thập phân).
  function num(raw) {
    let v = String(raw ?? '').trim().replace(/\s|đ|%/g, '');
    if (!v) return NaN;
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(v)) v = v.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)) v = v.replace(/,/g, '');
    else v = v.replace(',', '.');
    return Number(v);
  }
  const vn = (n, d = 2) => n.toLocaleString('vi-VN', { maximumFractionDigits: d });
  function calcResult(panel) {
    const a = num(panel.querySelector('[name="ct-a"]').value), b = num(panel.querySelector('[name="ct-b"]').value);
    const out = panel.querySelector('.ct-result');
    if (!Number.isFinite(a) || !Number.isFinite(b)) { out.innerHTML = '<span class="ct-hint">Nhập hai số, ví dụ 230 và 105, hoặc 1.290.000 và 990.000.</span>'; return; }
    const diff = b - a, pct = a ? diff / Math.abs(a) * 100 : NaN, share = b ? a / b * 100 : NaN;
    out.innerHTML = `<p><span>Thay đổi từ A sang B</span><strong class="${diff < 0 ? 'down' : diff > 0 ? 'up' : ''}">${diff > 0 ? '+' : ''}${vn(diff)}${Number.isFinite(pct) ? ` (${pct > 0 ? '+' : ''}${vn(pct, 1)}%)` : ''}</strong></p>
      <p><span>A chiếm bao nhiêu % của B</span><strong>${Number.isFinite(share) ? vn(share, 1) + '%' : '—'}</strong></p>
      <p><span>B chia A</span><strong>${a ? vn(b / a) + ' lần' : '—'}</strong></p>`;
  }

  // ---------- Sổ nháp (nút nổi góc trái, trên nút lên đầu trang) ----------
  let pad = null;
  const notes = () => readJSON(NOTES_KEY, {})[missionId()] ?? '';
  function openPad() {
    if (pad) { pad.querySelector('textarea')?.focus(); return; }
    pad = document.createElement('section');
    pad.className = 'ct-pad';
    pad.setAttribute('role', 'dialog');
    pad.setAttribute('aria-label', 'Sổ nháp');
    pad.innerHTML = `<header><strong>Sổ nháp</strong><div class="ct-tabs" role="tablist"><button type="button" role="tab" data-ct-tab="notes" aria-selected="true">Ghi chú</button><button type="button" role="tab" data-ct-tab="calc" aria-selected="false">Tính nhanh</button><button type="button" role="tab" data-ct-tab="time" aria-selected="false">Bấm giờ</button></div><button type="button" class="ct-x" data-ct="close-pad" aria-label="Đóng sổ nháp">×</button></header>
      <div class="ct-pane" data-pane="notes"><textarea rows="8" placeholder="Ghi số liệu, ý chính, câu hỏi… Ghi chú tự lưu riêng cho nhiệm vụ này.">${esc(notes())}</textarea><small class="ct-hint">Tự lưu. Không gửi kèm bài nộp.</small></div>
      <div class="ct-pane" data-pane="calc" hidden><div class="ct-calc"><label>A (giá trị cũ)<input name="ct-a" inputmode="decimal" autocomplete="off"></label><label>B (giá trị mới)<input name="ct-b" inputmode="decimal" autocomplete="off"></label></div><div class="ct-result" aria-live="polite"></div></div>
      <div class="ct-pane" data-pane="time" hidden><div data-ct-timer="full"></div><small class="ct-hint">Đồng hồ chỉ để bạn tự đo tốc độ, không ảnh hưởng kết quả chấm.</small></div>`;
    document.body.append(pad);
    calcResult(pad); paintTimers();
    pad.querySelector('textarea').focus();
    document.querySelector('.ct-fab')?.setAttribute('aria-expanded', 'true');
  }
  function closePad() { pad?.remove(); pad = null; const fab = document.querySelector('.ct-fab'); fab?.setAttribute('aria-expanded', 'false'); fab?.focus(); }
  function fab() {
    if (document.querySelector('.ct-fab')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ct-fab'; b.dataset.ct = 'pad';
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg><span>Sổ nháp</span>';
    document.body.append(b);
  }

  // ---------- Ngăn kéo xem nhanh dữ liệu (không chặn ô đang gõ) ----------
  let drawer = null, lastFocus = null;
  function openDrawer() {
    const html = window.caseTools?.dataHtml?.();
    if (!html) return;
    lastFocus = document.activeElement;
    drawer?.remove();
    drawer = document.createElement('aside');
    drawer.className = 'ct-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-labelledby', 'ct-drawer-title');
    drawer.innerHTML = `<header><h2 id="ct-drawer-title" tabindex="-1">Dữ liệu của nhiệm vụ</h2><button type="button" class="ct-x" data-ct="close-drawer" aria-label="Đóng ngăn dữ liệu">×</button></header><div class="ct-drawer-body">${html}</div>`;
    document.body.append(drawer);
    document.body.classList.add('ct-has-drawer');
    requestAnimationFrame(() => drawer?.classList.add('open'));
    drawer.querySelector('h2').focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.remove(); drawer = null;
    document.body.classList.remove('ct-has-drawer');
    (lastFocus?.isConnected ? lastFocus : document.querySelector('.ct-quick'))?.focus();
  }

  // ---------- Sự kiện ----------
  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-ct-tab]');
    if (tab && pad) {
      pad.querySelectorAll('[data-ct-tab]').forEach(t => t.setAttribute('aria-selected', String(t === tab)));
      pad.querySelectorAll('.ct-pane').forEach(p => { p.hidden = p.dataset.pane !== tab.dataset.ctTab; });
      return;
    }
    const el = e.target.closest('[data-ct]');
    if (!el) return;
    const act = el.dataset.ct;
    if (act === 'data') return drawer ? closeDrawer() : openDrawer();
    if (act === 'close-drawer') return closeDrawer();
    if (act === 'pad') return pad ? closePad() : openPad();
    if (act === 'close-pad') return closePad();
    if (act === 'timer') { timer.toggle(); paintTimers(); return; }
    if (act === 'timer-reset') { timer.reset(); paintTimers(); }
  });
  document.addEventListener('input', e => {
    if (!pad || !pad.contains(e.target)) return;
    if (e.target.matches('textarea')) { const all = readJSON(NOTES_KEY, {}); all[missionId()] = e.target.value.slice(0, 5000); writeJSON(NOTES_KEY, all); }
    else calcResult(pad);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (drawer && drawer.contains(document.activeElement)) { closeDrawer(); return; }
    if (pad && pad.contains(document.activeElement)) closePad();
  });

  window.caseTools = Object.assign(window.caseTools ?? {}, { refresh: paintTimers, openDrawer, openPad });
  const boot = () => { fab(); paintTimers(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
