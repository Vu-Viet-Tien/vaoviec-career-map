// Giao diện Nhân sự (HRBP): bảng hoạch định nhân lực. Hàng hình người minh hoạ số liệu %, thẻ số lớn,
// nhận định dạng thẻ hồ sơ, email, lộ trình sáng kiến theo quý và "nhịp tim" chỉ số.
(() => {
  const K = window.VVKit;
  const pctOf = t => { const m = String(t).match(/(\d+(?:,\d+)?)\s*%/); return m ? +m[1].replace(',', '.') : null; };
  function callouts(M, src) {
    if (!src.facts) return '';
    return `<div class="pp-calls">${src.facts.map(f => { const p = pctOf(f), big = (f.match(/\d+(?:[.,]\d+)?\s*(?:%|người|ngày|tháng)?/) ?? [''])[0];
      return `<article class="pp-call">${p != null ? `<div class="pp-dolls" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < Math.round(p / 10) ? 'on' : ''}"></i>`).join('')}</div>` : ''}<b>${M.esc(big)}</b><p>${M.esc(f)}</p></article>`; }).join('')}</div>`;
  }
  const top = M => `<header class="pp-top"><div class="pp-team" aria-hidden="true">${['#f9a8d4', '#a5b4fc', '#86efac', '#fcd34d', '#93c5fd'].map(c => `<i style="--c:${c}"></i>`).join('')}</div><div><small>ĐỐI TÁC NHÂN SỰ · KẾ HOẠCH NHÂN LỰC</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="pp-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="pp-nav" aria-label="Các bước">${K.steps(M, 'pp-step', (id, l, i, ok) => `<span class="pp-dot">${ok ? '✓' : ''}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="pp-two"><section class="pp-card"><p class="pp-kick">TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Xem dữ liệu nhân sự →', 'pp-btn')}</section>
      <aside class="pp-card pp-lens"><p class="pp-kick">NHÌN BẰNG 3 LĂNG KÍNH</p><div><span>📊</span><b>Số liệu</b><small>Khối lượng, năng suất, nghỉ việc</small></div><div><span>🧑‍🤝‍🧑</span><b>Con người</b><small>Lý do nghỉ, trải nghiệm</small></div><div><span>🏢</span><b>Kinh doanh</b><small>Nhu cầu của bộ phận</small></div></aside></div><div class="pp-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="pp-tabs" role="tablist" aria-label="Nguồn dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="pp-dot">${M.s.read[s.id] ? '✓' : ''}</span>${esc(s.title)}`, 'pp-src')).join('')}</div>
      <section class="pp-card">${cur ? `<header class="pp-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${(cur.facts && callouts(M, cur)) || K.srcBody(M, cur)}` : `<div class="pp-empty"><span>🧑‍💼</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="pp-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'pp-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="pp-card"><header class="pp-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'pp-cards', CASE.pillars.map((p, i) => K.pick(M, p, i, 'pp-insight', (p, i, on) => `<span class="pp-ava" style="--c:${['#f9a8d4', '#a5b4fc', '#86efac', '#fcd34d', '#93c5fd', '#fdba74', '#c4b5fd', '#5eead4'][i % 8]}">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="pp-actions">${K.next(M, 'post', 'Viết email →', 'pp-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="pp-two">${K.form('pp-card pp-mail', `<header class="pp-h"><b>💌 Email đề xuất</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="pp-card pp-side"><p class="pp-kick">XEM TRƯỚC</p>${P.preview()}<div class="pp-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên lộ trình →', 'pp-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('pp-plan',
      `<fieldset class="pp-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="pp-road"><div class="pp-q"><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'pp-lane', (id, l, on) => `<span class="pp-ln">${esc(l)}</span><span class="pp-span" style="--s:${i % 2};--w:${3 - (i % 2)}"></span>`)).join('')}</div></fieldset>`,
      `<fieldset class="pp-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="pp-pulses">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'pp-pulse', (id, l, on) => `<svg viewBox="0 0 60 18" aria-hidden="true"><polyline points="0,9 14,9 18,3 22,15 26,9 36,9 40,5 44,13 48,9 60,9"/></svg><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="pp-actions">${K.next(M, 'handoff', 'Gửi đề xuất →', 'pp-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="pp-two">${K.handoff('pp-card pp-prop', `<header class="pp-h"><b>Đề xuất gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="pp-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="pp-alert"><b>💬 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'pp-btn')}`)}
      <aside class="pp-card pp-side"><p class="pp-kick">MỘT TRANG TÓM TẮT</p>${[['Vấn đề', S.picks, '#fce7f3'], ['Sáng kiến', S.channels, '#e0e7ff'], ['Đo lường', S.kpis, '#dcfce7']].map(([k, v, c]) => `<div class="pp-blk" style="background:${c}"><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    people: { css: '/workspace/skins/people.css', render: M => `<div class="pp">${top(M)}${nav(M)}<div class="pp-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
