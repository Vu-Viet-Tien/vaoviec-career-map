// Giao diện Điều phối vận tải: tháp điều phối sáng. Bản đồ tuyến Bắc Ninh → miền Trung, thẻ nhà vận chuyển,
// bảng nhận định kiểu ghi chú điều phối, lệnh đặt xe, sơ đồ chia đơn lên xe, và kênh trao đổi với trưởng nhóm.
(() => {
  const K = window.VVKit;
  const CAR = ['#2563eb', '#0d9488', '#f97316', '#9333ea'];
  function map(M) {
    const n = M.readCount(), tot = M.CASE.sources.length, p = n / tot;
    const pts = [[60, 60], [150, 150], [230, 210], [300, 300]], names = ['Bắc Ninh', 'Thanh Hoá', 'Vinh', 'Đà Nẵng'];
    return `<svg class="dp-map" viewBox="0 0 420 340" role="img" aria-label="Tuyến giao Bắc Ninh tới miền Trung">
      <path class="dp-land" d="M40 20 C 120 10 170 40 150 90 C 135 130 190 150 210 190 C 230 230 280 250 300 280 C 320 310 300 330 270 330 C 240 300 210 270 180 240 C 150 210 110 170 90 130 C 70 90 30 60 40 20 Z"/>
      <path class="dp-route" d="M${pts.map(x => x.join(' ')).join(' L')}"/>
      <path class="dp-route done" style="stroke-dashoffset:${(1 - p) * 420}" d="M${pts.map(x => x.join(' ')).join(' L')}"/>
      ${pts.map(([x, y], i) => `<g transform="translate(${x} ${y})"><circle r="${i === 0 ? 9 : 6}" class="${i === 0 ? 'hub' : ''}"/><text x="12" y="4">${names[i]}</text></g>`).join('')}
      <text class="dp-truck" x="${60 + p * 240}" y="${50 + p * 240}">🚚</text></svg>`;
  }
  const top = M => `<header class="dp-top"><div class="dp-logo">📡 <b>Điều phối vận tải</b><span>${M.esc(M.CASE.brief.subject)}</span></div>
    <div class="dp-kpis"><span><small>Lấy hàng</small><b>18/12</b></span><span><small>Hạn giao</small><b>23/12</b></span><span><small>Báo cáo</small><b>${M.esc(M.CASE.deadline)}</b></span></div></header>`;
  const nav = M => `<nav class="dp-steps" aria-label="Các bước">${K.steps(M, 'dp-step', (id, l, i, ok) => `<i>${ok ? '✓' : i + 1}</i><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dp-split"><section class="dp-card dp-order"><p class="dp-tag">YÊU CẦU ĐIỀU PHỐI</p><h2>${esc(b.subject)}</h2><p class="dp-from">Từ ${esc(b.from)}</p>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng so sánh nhà xe →', 'dp-btn')}</section>
      <section class="dp-card dp-mapcard">${map(M)}</section></div><div class="dp-extras">${M.handoffExtras()}</div>`;
  }
  function carriers(M, src) {
    const { esc } = M, h = src.head;
    return `<div class="dp-carriers">${src.rows.map((r, i) => `<article class="dp-carrier" style="--c:${CAR[i % CAR.length]}"><header><span class="dp-av">${esc(r[0].trim()[0])}</span><b>${esc(r[0])}</b></header>
      <dl>${h.slice(1).map((x, j) => `<dt>${esc(x)}</dt><dd>${esc(r[j + 1])}</dd>`).join('')}</dl></article>`).join('')}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const body = !cur ? `<div class="dp-empty">${map(M)}<p>Chọn một bảng bên trái để xem chi tiết.</p></div>`
      : cur.rows && cur.rows.length <= 5 && cur.head?.length >= 4 ? carriers(M, cur) : K.srcBody(M, cur);
    return `${M.errorBox('data')}<div class="dp-board"><aside class="dp-feeds" aria-label="Nguồn dữ liệu"><p class="dp-tag">NGUỒN DỮ LIỆU · ${M.readCount()}/${CASE.sources.length}</p>
      ${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="dp-dot" style="--c:${CAR[i % CAR.length]}"></span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>`, 'dp-feed')).join('')}</aside>
      <section class="dp-card dp-view">${cur ? `<header class="dp-vh"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>` : ''}${body}</section></div>
      <div class="dp-actions">${K.next(M, 'evp', 'Ghi nhận định điều phối →', 'dp-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<div class="dp-card"><header class="dp-vh"><b>Nhận định điều phối</b><small>${esc(UI.pick.lead)}</small><span class="dp-pill">${n}/${PICK}</span></header>
      ${K.pillars(M, 'dp-notes', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dp-note', (p, i, on) => `<span class="dp-chk">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</div>
      <div class="dp-actions">${K.next(M, 'post', 'Soạn lệnh đặt xe →', 'dp-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc, CASE } = M;
    return `${M.errorBox('post')}<div class="dp-split wide">${K.form('dp-card dp-booking', `
      <header class="dp-bk-head"><div><p class="dp-tag">LỆNH ĐẶT XE · EMAIL XÁC NHẬN</p><b>NOVA Commerce · Kho Bắc Ninh</b></div><span class="dp-code">BK-${CASE.id.slice(-3)}-1812</span></header>
      ${P.channel('Gửi cho', 'Chọn nhà vận chuyển / người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="dp-card dp-prev"><p class="dp-tag">BÊN NHẬN SẼ THẤY</p>${P.preview()}<div class="dp-prog"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chia đơn lên xe →', 'dp-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('dp-plan',
      `<fieldset class="dp-card dp-dock"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend>
        <div class="dp-bays">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'dp-bay', (id, l, on) => `<span class="dp-bayno">Dock ${i + 1}</span><span class="dp-truckic">${on ? '🚚' : '⬚'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="dp-card dp-gauges"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend>
        <div class="dp-glist">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'dp-gauge', (id, l, on) => `<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M5 30 A25 25 0 0 1 55 30" class="bg"/><path d="M5 30 A25 25 0 0 1 55 30" class="fg" style="stroke-dasharray:${on ? 60 : 0} 80"/></svg><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="dp-actions">${K.next(M, 'handoff', 'Báo cáo anh ' + esc(CASE.managerShort.split(' ').pop()) + ' →', 'dp-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    const row = (k, v) => `<div><dt>${esc(k)}</dt><dd>${v.length ? v.map(esc).join('<br>') : '<em>chưa có</em>'}</dd></div>`;
    return K.missing(M) + `<div class="dp-split wide"><section class="dp-card dp-sum"><p class="dp-tag">PHIẾU ĐIỀU PHỐI</p><dl>${row('Nhận định', S.picks)}${row('Email', S.post ? [S.post] : [])}${row('Phương án', S.channels)}${row('Theo dõi', S.kpis)}</dl></section>
      ${K.handoff('dp-card dp-chat', `<div class="dp-msg"><b>${esc(CASE.managerShort)}</b><p>${esc(CASE.handoff.question)}</p></div>
        ${ev ? `<div class="dp-msg alert"><b>⚠ ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M)}${K.submit(M, 'Gửi ' + CASE.managerShort, 'dp-btn')}`)}</div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    dispatch: { css: '/workspace/skins/dispatch.css', render: M => `<div class="dp">${top(M)}${nav(M)}<div class="dp-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
