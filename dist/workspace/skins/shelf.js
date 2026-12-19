// Giao diện Trade marketing: cửa hàng tạp hoá. Kệ trưng bày theo vùng (số hộp hàng = tỷ lệ đạt chuẩn),
// phát hiện dạng thẻ giá, email, sơ đồ kệ (planogram) cho phương án, bảng treo kệ (wobbler) cho chỉ số.
(() => {
  const K = window.VVKit;
  const COLORS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
  const pct = t => +(String(t).match(/(\d+)\s*%/) ?? [0, 0])[1];
  function shelves(M, src) {
    const h = src.head ?? [], pi = h.findIndex(x => /tỷ lệ|%/i.test(x));
    if (pi < 0) return '';
    return `<div class="sh-store" role="img" aria-label="Tỷ lệ cửa hàng đạt chuẩn theo vùng">${src.rows.map((r, j) => { const p = pct(r[pi]), full = Math.round(p / 10);
      return `<div class="sh-unit ${/^tổng/i.test(r[0]) ? 'total' : ''}"><div class="sh-shelf">${Array.from({ length: 10 }, (_, k) => `<i class="${k < full ? 'f' : ''}" style="--c:${COLORS[(j + k) % COLORS.length]}"></i>`).join('')}</div><div class="sh-plank"></div><div class="sh-tag"><b>${M.esc(r[0])}</b><span>${M.esc(r[pi])}</span><small>${h.slice(1, pi).map((x, k) => `${M.esc(x)}: ${M.esc(r[k + 1])}`).join(' · ')}</small></div></div>`; }).join('')}</div>`;
  }
  const top = M => `<header class="sh-top"><div class="sh-awning" aria-hidden="true"></div><div class="sh-sign"><span>🏪</span><div><small>TRADE MARKETING · NOVA Foods</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="sh-due">Hạn ${M.esc(M.CASE.deadline)}</span></div></header>`;
  const nav = M => `<nav class="sh-nav" aria-label="Các bước">${K.steps(M, 'sh-step', (id, l, i, ok) => `<span class="sh-num" style="--c:${COLORS[i]}">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="sh-two"><section class="sh-card sh-note"><p class="sh-kick">GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Đi kiểm tra cửa hàng →', 'sh-btn')}</section>
      <aside class="sh-card sh-mini" aria-hidden="true"><div class="sh-shelf">${Array.from({ length: 10 }, (_, k) => `<i class="f" style="--c:${COLORS[k % 6]}"></i>`).join('')}</div><div class="sh-plank"></div><div class="sh-shelf">${Array.from({ length: 10 }, (_, k) => `<i class="${k < 6 ? 'f' : ''}" style="--c:${COLORS[(k + 3) % 6]}"></i>`).join('')}</div><div class="sh-plank"></div><p>Kệ đạt chuẩn: đầu kệ, đủ hàng, đủ thời gian trưng bày.</p></aside></div><div class="sh-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="sh-aisles" aria-label="Nguồn dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="sh-aisle" style="--c:${COLORS[i % 6]}">Quầy ${i + 1}</span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small>${M.s.read[s.id] ? '<i>✓ Đã xem</i>' : ''}`, 'sh-src')).join('')}</div>
      <section class="sh-card">${cur ? `<header class="sh-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && shelves(M, cur) || K.srcBody(M, cur)}` : `<div class="sh-empty"><span>🛒</span><p>Chọn một quầy ở trên để xem dữ liệu.</p></div>`}</section>
      <div class="sh-actions">${K.next(M, 'evp', 'Dán thẻ phát hiện →', 'sh-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="sh-card"><header class="sh-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'sh-tags', CASE.pillars.map((p, i) => K.pick(M, p, i, 'sh-price', (p, i, on) => `<span class="sh-hole" aria-hidden="true"></span><span class="sh-pt"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span><span class="sh-sale">${on ? 'ĐÃ CHỌN' : 'CHỌN'}</span>`)).join(''))}</section>
      <div class="sh-actions">${K.next(M, 'post', 'Viết email →', 'sh-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="sh-two">${K.form('sh-card sh-mail', `<header class="sh-h"><b>✉️ Email đề xuất</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="sh-card sh-side"><p class="sh-kick">XEM TRƯỚC</p>${P.preview()}<div class="sh-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên sơ đồ kệ →', 'sh-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('sh-plan',
      `<fieldset class="sh-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="sh-pog">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'sh-slot', (id, l, on) => `<span class="sh-box" style="--c:${COLORS[i % 6]}" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="sh-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="sh-wobs">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'sh-wob', (id, l, on) => `<span class="sh-stem" aria-hidden="true"></span><span class="sh-disc" style="--c:${COLORS[(i + 2) % 6]}">${on ? '★' : 'KPI'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="sh-actions">${K.next(M, 'handoff', 'Viết báo cáo →', 'sh-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="sh-two">${K.handoff('sh-card sh-report', `<header class="sh-h"><b>Báo cáo gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="sh-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="sh-alert"><b>📱 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi báo cáo', 'sh-btn')}`)}
      <aside class="sh-card sh-receipt"><p class="sh-kick">HOÁ ĐƠN KẾ HOẠCH</p><ul>${[...S.picks.map(x => ['Phát hiện', x]), S.post && ['Email', S.post], ...S.channels.map(x => ['Phương án', x]), ...S.kpis.map(x => ['Chỉ số', x])].filter(Boolean).map(([k, v]) => `<li><small>${k}</small><span>${esc(v)}</span></li>`).join('') || '<li>—</li>'}</ul><p class="sh-thanks">*** Cảm ơn quý khách ***</p></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    shelf: { css: '/workspace/skins/shelf.css', render: M => `<div class="sh">${top(M)}${nav(M)}<div class="sh-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
