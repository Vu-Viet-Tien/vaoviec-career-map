// Giao diện Ngân hàng bán lẻ: phòng tư vấn chi nhánh. Bảng gọi số + lịch hẹn, hồ sơ khách kiểu CRM,
// phiếu đánh giá phù hợp, email bảo mật cho khách, các "hũ" phân bổ khoản tiền, tờ trình giám đốc chi nhánh.
(() => {
  const K = window.VVKit;
  const top = M => `<header class="bk-top"><div class="bk-brand"><span class="bk-logo">N</span><div><b>NOVA Bank</b><small>Phòng tư vấn khách hàng cá nhân</small></div></div>
    <div class="bk-queue" aria-label="Bảng gọi số"><small>LỊCH HẸN</small><b>${M.esc(M.CASE.brief.subject)}</b></div>
    <div class="bk-clock"><small>Hạn chuẩn bị</small><b>${M.esc(M.CASE.deadline)}</b></div></header>`;
  const nav = M => `<nav class="bk-nav" aria-label="Các bước">${K.steps(M, 'bk-step', (id, l, i, ok) => `<span class="bk-i">${ok ? '✓' : i + 1}</span><span>${M.esc(l)}</span>`)}</nav>`;
  const initials = s => s.replace(/^(cô|chú|anh|chị|bà|ông)\s+/i, '').trim()[0]?.toUpperCase() ?? 'K';

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="bk-grid"><section class="bk-card"><p class="bk-kick">CHỈ ĐẠO TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ khách hàng →', 'bk-btn')}</section>
      <aside class="bk-card bk-ticket"><small>SỐ THỨ TỰ</small><b>A·0427</b><span>Quầy tư vấn 03</span><div class="bk-tline"></div><small>Mời khách tới quầy</small></aside></div><div class="bk-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const nm = CASE.brief.subject.replace(/^.*gặp\s+/i, '') || 'Khách hàng';
    let body = '';
    if (cur) body = cur.rows ? `<div class="bk-products">${cur.rows.map(r => `<article class="bk-prod ${/có thể lỗ|lỗ/i.test(r[r.length - 1]) ? 'risk' : ''}"><b>${esc(r[0])}</b>${(cur.head ?? []).slice(1).map((h, j) => `<div><small>${esc(h)}</small><span>${esc(r[j + 1])}</span></div>`).join('')}</article>`).join('')}</div>` : K.srcBody(M, cur);
    return `${M.errorBox('data')}<div class="bk-crm"><aside class="bk-card bk-profile"><div class="bk-av">${esc(initials(nm))}</div><b>${esc(nm)}</b><small>Khách hàng cá nhân · ưu tiên</small>
      <div class="bk-tabs" role="list">${CASE.sources.map(s => K.srcBtn(M, s, `<span>${esc(s.title)}</span><i>${M.s.read[s.id] ? '✓' : '›'}</i>`, 'bk-src')).join('')}</div><p class="bk-prog">Đã xem ${M.readCount()}/${CASE.sources.length} mục hồ sơ</p></aside>
      <section class="bk-card bk-detail">${cur ? `<header><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${body}` : `<div class="bk-empty"><span>🗂️</span><p>Chọn một mục hồ sơ bên trái.</p></div>`}</section></div>
      <div class="bk-actions">${K.next(M, 'evp', 'Đánh giá mức phù hợp →', 'bk-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<section class="bk-card"><header class="bk-h"><div><p class="bk-kick">PHIẾU ĐÁNH GIÁ PHÙ HỢP</p><h2>${esc(UI.pick.summary)}</h2><p>${esc(UI.pick.lead)}</p></div><span class="bk-ring" style="--p:${n / PICK * 100}%"><b>${n}/${PICK}</b></span></header>
      ${K.pillars(M, 'bk-checks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'bk-check', (p, i, on) => `<span class="bk-tog" aria-hidden="true"></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="bk-actions">${K.next(M, 'post', 'Soạn email cho khách →', 'bk-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="bk-grid">${K.form('bk-card bk-mail', `<header class="bk-mh"><span class="bk-lock">🔒</span><div><b>Hộp thư bảo mật NOVA Bank</b><small>Thư gửi khách được lưu vết theo quy định tư vấn</small></div></header>
      ${P.channel('Đến', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="bk-card bk-side"><p class="bk-kick">KHÁCH SẼ NHẬN</p>${P.preview()}<div class="bk-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Phân bổ khoản tiền →', 'bk-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('bk-plan',
      `<fieldset class="bk-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="bk-jars">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'bk-jar', (id, l, on) => `<span class="bk-jarimg" aria-hidden="true"><i style="height:${on ? 70 : 12}%"></i></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="bk-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="bk-badges">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'bk-badge', (id, l, on) => `<span class="bk-shield">${on ? '✓' : '◇'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="bk-actions">${K.next(M, 'handoff', 'Lập tờ trình →', 'bk-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="bk-grid">${K.handoff('bk-card bk-memo', `<header class="bk-h"><div><p class="bk-kick">TỜ TRÌNH GIÁM ĐỐC CHI NHÁNH</p><h2>${esc(CASE.handoff.subject)}</h2></div><span class="bk-stamp">${M.s.submission ? 'ĐÃ TRÌNH' : 'BẢN NHÁP'}</span></header>
        <p class="bk-q"><b>${esc(CASE.managerShort)}:</b> ${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="bk-alert"><b>📩 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến đề xuất')}${K.submit(M, 'Trình ' + CASE.managerShort, 'bk-btn')}`)}
      <aside class="bk-card bk-side"><p class="bk-kick">TÓM TẮT HỒ SƠ</p><dl><dt>Phát hiện</dt><dd>${S.picks.map(esc).join('<br>') || '—'}</dd><dt>Email</dt><dd>${esc(S.post) || '—'}</dd><dt>Phương án</dt><dd>${S.channels.map(esc).join('<br>') || '—'}</dd><dt>Chỉ số</dt><dd>${S.kpis.map(esc).join('<br>') || '—'}</dd></dl></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    branch: { css: '/workspace/skins/branch.css', render: M => `<div class="bk">${top(M)}${nav(M)}<div class="bk-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
