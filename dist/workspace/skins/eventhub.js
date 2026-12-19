// Giao diện Sự kiện & kích hoạt thương hiệu: sân khấu sáng màu. Vé sự kiện cho từng nguồn, thẻ phát hiện,
// brief gửi đơn vị tổ chức, bảng phân bổ ngân sách dạng vòng tròn, thẻ đeo chỉ số, và lịch chạy chương trình.
(() => {
  const K = window.VVKit;
  const HUE = ['#ec4899', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
  const ICON = ['🎪', '🎟️', '🛡️', '📋', '🗓️', '📎'];
  const top = M => `<header class="eh-top"><div class="eh-lights" aria-hidden="true">${'<i></i>'.repeat(14)}</div>
    <div class="eh-title"><span class="eh-badge">EVENT OPS</span><b>${M.esc(M.CASE.brief.subject)}</b></div>
    <div class="eh-due"><small>Nộp kế hoạch</small><b>${M.esc(M.CASE.deadline)}</b></div></header>`;
  const nav = M => `<nav class="eh-nav" aria-label="Các bước">${K.steps(M, 'eh-step', (id, l, i, ok) => `<span class="eh-n" style="--h:${HUE[i]}">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc, CASE } = M;
    return `<div class="eh-invite"><div class="eh-inv-l"><p class="eh-kick">THƯ GIAO VIỆC</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Vào hậu trường xem dữ liệu →', 'eh-btn')}</div>
      <div class="eh-inv-r"><span>🎉</span><b>${esc(b.from)}</b><small>Người giao việc</small><div class="eh-stub"><small>HẠN</small><b>${esc(CASE.deadline)}</b></div></div></div><div class="eh-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M), ci = CASE.sources.indexOf(cur);
    return `${M.errorBox('data')}<div class="eh-tickets" aria-label="Nguồn dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="eh-tk-ic">${ICON[i % ICON.length]}</span><span class="eh-tk-t"><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span><span class="eh-tk-stub">${M.s.read[s.id] ? '✓' : 'MỞ'}</span>`, 'eh-ticket')).join('')}</div>
      <section class="eh-stage-card" style="--h:${HUE[Math.max(0, ci) % HUE.length]}">${cur ? `<header><span>${ICON[ci % ICON.length]}</span><div><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></div></header><div class="eh-body">${K.srcBody(M, cur)}</div>` : `<div class="eh-empty"><span>🎟️</span><p>Chọn một tấm vé phía trên để xem dữ liệu (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="eh-actions">${K.next(M, 'evp', 'Chọn phát hiện →', 'eh-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<div class="eh-head"><h2>Phát hiện chính</h2><p>${esc(UI.pick.lead)}</p><span class="eh-count">${'★'.repeat(n)}${'☆'.repeat(Math.max(0, PICK - n))}</span></div>
      ${K.pillars(M, 'eh-cards', CASE.pillars.map((p, i) => K.pick(M, p, i, 'eh-card', (p, i, on) => `<span class="eh-stripe" style="--h:${HUE[i % HUE.length]}"></span><span class="eh-ct"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small><em>${on ? '★ Đã chọn' : '☆ Chọn'}</em></span>`)).join(''))}
      <div class="eh-actions">${K.next(M, 'post', 'Viết brief cho đơn vị tổ chức →', 'eh-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="eh-split">${K.form('eh-brief', `<header class="eh-bh"><span>✉️</span><div><b>Email brief sự kiện</b><small>${esc(M.UI.write.lead ?? '')}</small></div></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="eh-phone"><div class="eh-notch"></div><p class="eh-kick">XEM TRƯỚC</p>${P.preview()}<div class="eh-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Phân bổ ngân sách →', 'eh-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan, n = s.plan.channels.length;
    const donut = `<svg class="eh-donut" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="15.9" class="bg"/>${s.plan.channels.map((id, i) => `<circle cx="21" cy="21" r="15.9" class="seg" style="stroke:${HUE[i % HUE.length]};stroke-dasharray:${100 / MAX_CH - 1} ${100 - 100 / MAX_CH + 1};stroke-dashoffset:${25 - i * 100 / MAX_CH}"/>`).join('')}<text x="21" y="20">${n}/${MAX_CH}</text><text x="21" y="26" class="s">hạng mục</text></svg>`;
    return `${M.errorBox('plan')}${K.plan('eh-plan',
      `<fieldset class="eh-panel"><legend>${esc(P.channelLegend)}</legend><div class="eh-alloc">${donut}<div class="eh-opts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'eh-opt', (id, l, on) => `<span class="eh-sw" style="--h:${HUE[i % HUE.length]}">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></div></fieldset>`,
      `<fieldset class="eh-panel"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="eh-lanyards">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'eh-lan', (id, l, on) => `<span class="eh-strap" style="--h:${HUE[(i + 2) % HUE.length]}"></span><span class="eh-tag">${on ? 'THEO DÕI' : 'KPI'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="eh-actions">${K.next(M, 'handoff', 'Gửi kế hoạch →', 'eh-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    const slot = (t, k, v) => `<li><time>${t}</time><div><b>${esc(k)}</b><p>${v.length ? v.map(esc).join(' · ') : '<em>chưa có</em>'}</p></div></li>`;
    return K.missing(M) + `<div class="eh-split"><section class="eh-panel eh-ros"><p class="eh-kick">LỊCH CHẠY KẾ HOẠCH</p><ol>${slot('01', 'Phát hiện', S.picks)}${slot('02', 'Brief', S.post ? [S.post] : [])}${slot('03', 'Phân bổ', S.channels)}${slot('04', 'Chỉ số', S.kpis)}</ol></section>
      ${K.handoff('eh-panel eh-chat', `<div class="eh-msg"><b>${esc(CASE.managerShort)}</b><p>${esc(CASE.handoff.question)}</p></div>
        ${ev ? `<div class="eh-msg hot"><b>🔔 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M)}${K.submit(M, 'Gửi ' + CASE.managerShort, 'eh-btn')}`)}</div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    eventhub: { css: '/workspace/skins/eventhub.css', render: M => `<div class="eh">${top(M)}${nav(M)}<div class="eh-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
