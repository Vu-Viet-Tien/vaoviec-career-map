// Giao diện CRM Marketing: nền tảng chăm sóc khách hàng. Phân khúc thành thanh số khách / đã đồng ý nhận tin / tỷ trọng doanh thu,
// nhận định dạng thẻ, trình soạn email có khung điện thoại, hành trình chiến dịch dạng sơ đồ nút và báo cáo chiến dịch.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  function segments(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0] && !/^tổng/i.test(r[0]));
    const ic = h.findIndex(x => /số khách|số người|khách/i.test(x)), io = h.findIndex(x => /đồng ý/i.test(x)), ir = h.findIndex(x => /tỷ trọng|doanh thu/i.test(x));
    if (ic < 0 || rows.length < 2 || rows.some(r => num(r[ic]) == null)) return '';
    const mx = Math.max(...rows.map(r => num(r[ic])));
    return `<figure class="jr-seg"><figcaption><span class="a"></span>${M.esc(h[ic])}${io >= 0 ? ` <span class="b"></span>${M.esc(h[io])}` : ''}${ir >= 0 ? ` <span class="c"></span>${M.esc(h[ir])}` : ''}</figcaption>
      ${rows.map(r => { const c = num(r[ic]), o = io >= 0 ? num(r[io]) : null, rv = ir >= 0 ? num(r[ir]) : null;
        return `<div class="jr-sr"><p>${M.esc(r[0])}</p><div class="jr-bars"><div class="jr-pop" style="width:${c / mx * 100}%">${o != null ? `<i style="width:${o / c * 100}%"></i>` : ''}<b>${M.esc(r[ic])}${o != null ? ' · ' + M.esc(r[io]) : ''}</b></div>
          ${rv != null ? `<div class="jr-rev"><i style="width:${rv}%"></i><b>${M.esc(r[ir])}</b></div>` : ''}</div></div>`; }).join('')}</figure>`;
  }
  const top = M => `<header class="jr-top"><div class="jr-logo" aria-hidden="true">✉</div><div class="jr-app"><small>CRM · CHIẾN DỊCH KHÁCH HÀNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="jr-draft">Bản nháp chiến dịch</span><span class="jr-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="jr-nav" aria-label="Các bước">${K.steps(M, 'jr-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="jr-two"><section class="jr-card"><p class="jr-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Xem dữ liệu khách hàng →', 'jr-btn')}</section>
      <aside class="jr-card jr-steps"><p class="jr-kick">CÁC BƯỚC MỘT CHIẾN DỊCH</p>${['Chọn tệp khách', 'Soạn nội dung', 'Lên hành trình', 'Gửi', 'Đo kết quả'].map((x, i) => `<div><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="jr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur && cur.rows ? segments(M, cur) : '';
    return `${M.errorBox('data')}<div class="jr-desk"><aside class="jr-aud" aria-label="Dữ liệu"><p class="jr-kick">DỮ LIỆU</p>${CASE.sources.map(s => K.srcBtn(M, s, `<span class="jr-av" aria-hidden="true">${esc(s.title.slice(0, 1))}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>`, 'jr-src')).join('')}</aside>
      <section class="jr-card">${cur ? `<header class="jr-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="jr-empty"><span aria-hidden="true">👥</span><p>Chọn dữ liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="jr-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'jr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="jr-card"><header class="jr-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'jr-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'jr-in', (p, i, on) => `<span class="jr-chk" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="jr-actions">${K.next(M, 'post', 'Soạn email →', 'jr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="jr-two">${K.form('jr-card jr-mail', `<header class="jr-h"><b>Trình soạn email</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Tệp nhận', 'Chọn tệp nhận…')}${P.title('Tiêu đề')}${P.quote('Khối nội dung')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="jr-side"><div class="jr-phone"><div class="jr-notch" aria-hidden="true"></div><div class="jr-screen">${P.preview()}</div></div><div class="jr-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên hành trình →', 'jr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('jr-plan',
      `<fieldset class="jr-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="jr-start" aria-hidden="true">Bắt đầu</div><div class="jr-flow">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'jr-node', (id, l, on) => `<span class="jr-pin" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="jr-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="jr-kps">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'jr-kp', (id, l, on) => `<span class="jr-sw" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="jr-actions">${K.next(M, 'handoff', 'Gửi kế hoạch →', 'jr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="jr-two">${K.handoff('jr-card jr-final', `<header class="jr-h"><b>Gửi ${esc(CASE.managerShort)} duyệt chiến dịch</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="jr-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="jr-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'jr-btn')}`)}
      <aside class="jr-card jr-side jr-brief"><p class="jr-kick">THẺ CHIẾN DỊCH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Hành trình', S.channels], ['Đo lường', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    journey: { css: '/workspace/skins/journey.css', render: M => `<div class="jr">${top(M)}${nav(M)}<div class="jr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
