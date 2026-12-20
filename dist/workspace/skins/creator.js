// Giao diện Influencer Marketing: sàn tìm người sáng tạo nội dung. Bảng hồ sơ thành thẻ người sáng tạo (theo dõi, tương tác, phí, khán giả)
// với thanh so sánh trên cùng thang; ghi chú bắt đầu bằng "A:", "B:"… gắn huy hiệu từng người; kế hoạch dạng bảng chiến dịch.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };
  const tones = ['cr-a0', 'cr-a1', 'cr-a2', 'cr-a3', 'cr-a4', 'cr-a5'];

  // Bảng người × chỉ số → thẻ hồ sơ; cột có số ở mọi hàng → thanh nhỏ so với số lớn nhất của cột.
  function cards(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2) return '';
    const numeric = h.map((_, j) => j > 0 && rows.every(r => num(r[j]) != null && /\d/.test(String(r[j]).slice(0, 4))));
    const mx = h.map((_, j) => numeric[j] ? Math.max(...rows.map(r => num(r[j]))) : 0);
    return `<div class="cr-grid">${rows.map((r, i) => { const [id, ...rest] = String(r[0]).split('·');
      return `<article class="cr-prof"><header><span class="cr-av ${tones[i % 6]}" aria-hidden="true">${M.esc(id.trim().slice(0, 2))}</span><div><b>${M.esc(id.trim())}</b><small>${M.esc(rest.join('·').trim())}</small></div></header>
        <dl>${h.slice(1).map((t, k) => { const j = k + 1; return `<div class="${numeric[j] ? 'cr-num' : 'cr-txt'}"><dt>${M.esc(t)}</dt><dd>${M.esc(r[j] ?? '')}</dd>${numeric[j] ? `<span class="cr-meter" aria-hidden="true"><i style="width:${num(r[j]) / mx[j] * 100}%"></i></span>` : ''}</div>`; }).join('')}</dl></article>`; }).join('')}</div>`;
  }
  function notes(M, src) {
    const f = src.facts ?? [];
    if (!f.length || !f.some(x => /^[A-Z](?:\s*\+\s*[A-Z])?\s*:/.test(x))) return '';
    return `<ul class="cr-notes">${f.map(x => { const m = String(x).match(/^([A-Z])(?:\s*\+\s*([A-Z]))?\s*:\s*(.*)$/s);
      if (!m) return `<li><span class="cr-av sm cr-ax" aria-hidden="true">·</span><p>${M.esc(x)}</p></li>`;
      const tag = c => `<span class="cr-av sm ${tones[(c.charCodeAt(0) - 65) % 6]}">${M.esc(c)}</span>`;
      return `<li><span class="cr-tags">${tag(m[1])}${m[2] ? tag(m[2]) : ''}</span><p>${M.esc(m[3])}</p></li>`; }).join('')}</ul>`;
  }
  function body(M, src) {
    if (src.rows) return (cards(M, src) || '') + `<details class="cr-raw"><summary>Bảng gốc</summary>${K.srcBody(M, src)}</details>`;
    if (src.quotes) return K.srcBody(M, src);
    return notes(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="cr-top"><div class="cr-brand"><span aria-hidden="true">✦</span><b>Creator Hub</b></div><div class="cr-search" aria-hidden="true">⌕ ${M.esc(M.CASE.brief.subject)}</div><span class="cr-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="cr-nav" aria-label="Các bước">${K.steps(M, 'cr-step', (id, l, i, ok) => `${ok ? '<span class="cr-ok" aria-hidden="true">✓</span>' : ''}${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="cr-two"><section class="cr-card"><p class="cr-kick">TIN NHẮN TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Xem hồ sơ người sáng tạo →', 'cr-btn')}</section>
      <aside class="cr-card cr-check" aria-label="Tiêu chí xem hồ sơ"><p class="cr-kick">KHI XEM HỒ SƠ</p>${['Khán giả là ai', 'Tương tác có thật không', 'Đã bán được gì trước đây', 'Chi phí', 'Quy định nội dung'].map(x => `<div><span aria-hidden="true"></span>${x}</div>`).join('')}</aside></div><div class="cr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="cr-chips" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'cr-src')).join('')}</div>
      <section class="cr-card">${cur ? `<header class="cr-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="cr-empty"><span aria-hidden="true">✦</span><p>Chọn một mục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="cr-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'cr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="cr-card"><header class="cr-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'cr-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'cr-p', (p, i, on) => `<span class="cr-heart" aria-hidden="true">${on ? '♥' : '♡'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="cr-actions">${K.next(M, 'post', 'Viết email mời →', 'cr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="cr-two">${K.form('cr-card cr-ed', `<header class="cr-eh"><b>Thư mời hợp tác</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="cr-card cr-side"><p class="cr-kick">XEM TRƯỚC</p>${P.preview()}<div class="cr-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên kế hoạch →', 'cr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('cr-plan',
      `<fieldset class="cr-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="cr-board">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'cr-b', (id, l, on) => `<span class="cr-pin" aria-hidden="true">${on ? '★' : '☆'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="cr-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="cr-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'cr-k', (id, l, on) => `<span class="cr-tick" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="cr-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'cr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="cr-two">${K.handoff('cr-card cr-final', `<header class="cr-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="cr-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="cr-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'cr-btn')}`)}
      <aside class="cr-card cr-side cr-brief"><p class="cr-kick">BRIEF CHIẾN DỊCH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Kế hoạch', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    creator: { css: '/workspace/skins/creator.css', render: M => `<div class="cr">${top(M)}${nav(M)}<div class="cr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
