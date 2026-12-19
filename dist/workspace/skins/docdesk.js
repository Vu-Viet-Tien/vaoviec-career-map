// Giao diện Chứng từ XNK: bàn soi chứng từ. Thanh hành trình tàu ở trên, chứng từ giấy trải trên bàn,
// cờ đỏ đánh dấu sai lệch, thư gửi nhà cung cấp, lịch tàu cập & lưu bãi, phiếu trình ký cho trưởng nhóm.
(() => {
  const K = window.VVKit;
  const TONES = ['#1f4e8c', '#8c1f2e', '#1f6b4e', '#7a5a12', '#4b2f7a', '#2f5d6b'];
  const head = M => {
    const { CASE, esc } = M, vessel = CASE.sources.flatMap(s => s.rows ?? []).find(r => /container/i.test(r[0]));
    return `<header class="dd-voyage"><div class="dd-port"><small>Cảng đi</small><b>Ninh Ba</b></div>
      <div class="dd-sea" aria-hidden="true"><svg viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M0 22 Q 50 8 100 22 T 200 22 T 300 22 T 400 22" /></svg><span class="dd-ship" style="--p:${Math.min(92, 18 + M.readCount() / M.CASE.sources.length * 62)}%">🚢</span></div>
      <div class="dd-port"><small>Cảng đến</small><b>Hải Phòng</b></div>
      <div class="dd-chips"><span>${esc(vessel?.[2] ?? vessel?.[1] ?? 'Container')}</span><span class="warn">Hạn ${esc(CASE.deadline)}</span></div></header>`;
  };
  const nav = M => `<nav class="dd-tabs" aria-label="Các bước">${K.steps(M, 'dd-tab', (id, l, i, ok) => `<span class="dd-no">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dd-memo"><div class="dd-memo-head"><b>PHIẾU GIAO VIỆC</b><span>Nhóm Xuất nhập khẩu · NOVA Commerce</span></div>
      <dl><dt>Người giao</dt><dd>${esc(b.from)}</dd><dt>Việc</dt><dd><b>${esc(b.subject)}</b></dd><dt>Hạn</dt><dd>${esc(M.CASE.deadline)}</dd></dl>
      ${b.body.map(p => `<p>${esc(p)}</p>`).join('')}<div class="dd-sign">Ký nhận: <span>Bạn</span></div>
      ${K.next(M, 'data', 'Trải chứng từ ra bàn →', 'dd-btn')}</div><div class="dd-extras">${M.handoffExtras()}</div>`;
  }
  function sheet(M, src, i) {
    const { esc } = M;
    return `<div class="dd-sheet" style="--t:${TONES[i % TONES.length]}"><div class="dd-band"><b>${esc(src.title)}</b><small>${esc(src.meta)}</small></div>
      <div class="dd-paper-body">${K.srcBody(M, src)}</div>${M.s.read[src.id] ? '<span class="dd-stamp">ĐÃ SOÁT</span>' : ''}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="dd-desk">
      <aside class="dd-pile" aria-label="Chứng từ trên bàn"><p class="dd-hint">Bấm từng chứng từ để soi (${M.readCount()}/${CASE.sources.length})</p>
        ${CASE.sources.map((src, i) => K.srcBtn(M, src, `<span class="dd-mini" style="--t:${TONES[i % TONES.length]}"><i></i><i></i><i></i></span><span><b>${esc(src.title)}</b><small>${esc(src.meta)}</small></span>`, 'dd-doc')).join('')}</aside>
      <section class="dd-lens">${cur ? sheet(M, cur, CASE.sources.indexOf(cur)) : `<div class="dd-empty"><span>🔍</span><p>Chọn một chứng từ bên trái để đặt lên bàn soi.</p></div>`}</section></div>
      <div class="dd-actions">${K.next(M, 'evp', 'Đánh dấu sai lệch →', 'dd-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<div class="dd-flagboard"><header><h2>Biên bản đối chiếu</h2><p>${esc(UI.pick.lead)}</p><span class="dd-count">${n}/${PICK} cờ đỏ</span></header>
      ${K.pillars(M, 'dd-flags', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dd-flag', (p, i, on) => `<span class="dd-pin">${on ? '🚩' : '⚐'}</span><span class="dd-ftext"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</div>
      <div class="dd-actions">${K.next(M, 'post', 'Soạn thư đề nghị sửa →', 'dd-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { UI, esc } = M;
    return `${M.errorBox('post')}<div class="dd-letter-wrap">${K.form('dd-letter', `
      <div class="dd-airmail" aria-hidden="true"></div>
      <div class="dd-lh"><b>NOVA COMMERCE JSC</b><span>Import–Export Team · Hà Nội, Việt Nam</span></div>
      ${P.channel('Gửi tới', 'Chọn bên nhận…')}${P.title('Về việc')}${P.quote('Đính kèm')}
      ${P.tools()}${P.body(13, 'dd-lined')}${P.len()}${P.table()}
      <div class="dd-sigline"><span>Trân trọng,</span><b>${esc(UI.write.sender ?? 'Bạn')}</b></div>`)}
      <aside class="dd-env"><p>Phong bì</p><div class="dd-envelope"><span class="dd-postmark">NOVA · HN</span><small>Kính gửi</small><b>${esc(P.channelName() || '…')}</b></div>
        <div class="dd-meter"><span style="width:${P.pct}%"></span></div><small>Độ dài thư ${P.pct}%</small>${K.next(M, 'plan', 'Lên lịch xử lý →', 'dd-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    const days = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
    const cal = `<div class="dd-cal" aria-hidden="true">${days.map(d => `<div class="${d === 18 ? 'ship' : d === 22 ? 'free' : d > 22 ? 'late' : ''}"><b>${d}/12</b><small>${d === 18 ? 'Tàu cập' : d === 22 ? 'Hết miễn phí lưu bãi' : d > 22 ? 'Phí lưu bãi' : ''}</small></div>`).join('')}</div>`;
    return `${M.errorBox('plan')}<h2 class="dd-h">Lịch xử lý trước khi tàu cập</h2>${cal}${K.plan('dd-plan',
      `<fieldset class="dd-stamps"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend>${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'dd-act', (id, l, on) => `<span class="dd-seal">${on ? 'DUYỆT' : 'CHỜ'}</span><span>${esc(l)}</span>`)).join('')}</fieldset>`,
      `<fieldset class="dd-check"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend>${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'dd-kpi', (id, l, on) => `<span class="dd-box">${on ? '✔' : ''}</span><span>${esc(l)}</span>`)).join('')}${K.target(M)}</fieldset>`)}
      <div class="dd-actions">${K.next(M, 'handoff', 'Lập tờ trình →', 'dd-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + K.handoff('dd-memo dd-sub', `<div class="dd-memo-head"><b>TỜ TRÌNH</b><span>${esc(CASE.handoff.subject)}</span></div>
      <dl><dt>Sai lệch</dt><dd>${S.picks.map(esc).join('<br>') || '—'}</dd><dt>Thư đã soạn</dt><dd>${esc(S.post) || '—'}</dd><dt>Việc cần làm</dt><dd>${S.channels.map(esc).join('<br>') || '—'}</dd><dt>Theo dõi</dt><dd>${S.kpis.map(esc).join('<br>') || '—'}</dd></dl>
      <div class="dd-note"><b>${esc(CASE.managerShort)} hỏi:</b> ${esc(CASE.handoff.question)}</div>
      ${ev ? `<div class="dd-note urgent"><b>📞 ${esc(ev.from)} · ${esc(ev.at)} — ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
      ${K.rec(M, `Ý kiến đề xuất gửi ${CASE.managerShort}`)}${K.submit(M, 'Trình ký', 'dd-btn')}`);
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    docdesk: { css: '/workspace/skins/docdesk.css', render: M => `<div class="dd">${head(M)}${nav(M)}<div class="dd-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
