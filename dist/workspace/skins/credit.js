// Giao diện Thẩm định tín dụng: hồ sơ vay. Thang xếp hạng rủi ro, bảng chỉ tiêu dạng dải xu hướng theo kỳ,
// điểm rủi ro có đèn, tờ trình tín dụng, điều kiện cấp tín dụng dạng điều khoản hợp đồng, và phiếu ý kiến hội đồng.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t).replace('−', '-').match(/-?\d+(?:[.,]\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };
  function trend(M, src) {
    const h = src.head ?? [];
    if (h.length < 3) return '';
    return `<div class="cr-trend" style="--n:${h.length - 1}"><div class="cr-th"><span>${M.esc(h[0])}</span>${h.slice(1).map(x => `<span>${M.esc(x)}</span>`).join('')}</div>${src.rows.map(r => {
      const vs = r.slice(1).map(num), max = Math.max(...vs.filter(v => v != null).map(Math.abs), 0.0001);
      return `<div class="cr-tr"><span class="cr-lbl">${M.esc(r[0])}</span>${r.slice(1).map((c, j) => `<span class="cr-cell">${vs[j] != null ? `<i style="height:${Math.max(6, Math.abs(vs[j]) / max * 34)}px" class="${j === vs.length - 1 ? 'last' : ''}"></i>` : '<i class="na"></i>'}<b>${M.esc(c || '—')}</b></span>`).join('')}</div>`; }).join('')}</div>`;
  }
  const top = M => `<header class="cr-top"><div class="cr-app"><small>HỒ SƠ VAY · ${M.esc(M.CASE.id)}</small><b>${M.esc(M.CASE.brief.subject)}</b></div>
    <div class="cr-scale" aria-label="Thang xếp hạng rủi ro">${['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC'].map((g, i) => `<span class="${i === 4 ? 'now' : ''}" style="--i:${i}">${g}</span>`).join('')}<small>Xếp hạng sơ bộ: đang thẩm định</small></div>
    <span class="cr-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="cr-nav" aria-label="Các bước">${K.steps(M, 'cr-step', (id, l, i, ok) => `<span class="cr-n">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="cr-two"><section class="cr-card"><p class="cr-kick">PHIẾU GIAO THẨM ĐỊNH · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ tài chính →', 'cr-btn')}</section>
      <aside class="cr-card cr-5c"><p class="cr-kick">5C TÍN DỤNG</p>${['Tư cách (Character)', 'Năng lực trả nợ (Capacity)', 'Vốn (Capital)', 'Tài sản đảm bảo (Collateral)', 'Điều kiện (Conditions)'].map((x, i) => `<div><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="cr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="cr-desk"><aside class="cr-index" aria-label="Hồ sơ">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="cr-ix">${i + 1}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span><i>${M.s.read[s.id] ? '✓' : ''}</i>`, 'cr-doc')).join('')}</aside>
      <section class="cr-card">${cur ? `<header class="cr-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && trend(M, cur) || K.srcBody(M, cur)}` : `<div class="cr-empty"><span>🏦</span><p>Chọn một tài liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="cr-actions">${K.next(M, 'evp', 'Chấm điểm rủi ro →', 'cr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="cr-card"><header class="cr-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'cr-risks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'cr-risk', (p, i, on) => `<span class="cr-light" aria-hidden="true"><i></i><i></i><i></i></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="cr-actions">${K.next(M, 'post', 'Viết tờ trình →', 'cr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="cr-two">${K.form('cr-card cr-memo', `<header class="cr-mh"><b>TỜ TRÌNH THẨM ĐỊNH TÍN DỤNG</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Kính gửi', 'Chọn người nhận…')}${P.title('V/v')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="cr-card cr-side"><p class="cr-kick">XEM TRƯỚC</p>${P.preview()}<div class="cr-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Đặt điều kiện cấp tín dụng →', 'cr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('cr-plan',
      `<fieldset class="cr-card cr-contract"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="cr-clauses">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'cr-clause', (id, l, on) => `<span class="cr-art">Điều ${i + 1}</span><span>${esc(l)}</span><span class="cr-sig">${on ? 'Đưa vào' : ''}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="cr-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="cr-mons">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'cr-mon', (id, l, on) => `<span class="cr-radar" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="cr-actions">${K.next(M, 'handoff', 'Trình hội đồng →', 'cr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="cr-two">${K.handoff('cr-card cr-vote', `<header class="cr-h"><b>Phiếu ý kiến thẩm định</b><small>${esc(CASE.handoff.subject)} · gửi ${esc(CASE.managerShort)}</small></header>
        <div class="cr-opts" aria-hidden="true"><span>Duyệt</span><span class="mid">Duyệt có điều kiện</span><span>Chưa duyệt</span></div>
        <p class="cr-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="cr-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến thẩm định')}${K.submit(M, 'Trình ' + CASE.managerShort, 'cr-btn')}`)}
      <aside class="cr-card cr-side"><p class="cr-kick">TÓM TẮT HỒ SƠ</p><dl class="cr-dl">${[['Rủi ro chính', S.picks], ['Điều kiện', S.channels], ['Giám sát', S.kpis]].map(([k, v]) => `<dt>${k}</dt>${v.length ? v.map(x => `<dd>${esc(x)}</dd>`).join('') : '<dd>—</dd>'}`).join('')}</dl></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    credit: { css: '/workspace/skins/credit.css', render: M => `<div class="cr">${top(M)}${nav(M)}<div class="cr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
