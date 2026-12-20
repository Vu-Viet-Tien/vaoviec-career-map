// Giao diện Nghiên cứu thị trường: báo cáo insight. Mỗi con số % thành vòng tròn số liệu, câu hỏi khảo sát dạng phiếu,
// nhận định dạng thẻ dán tường, email, kế hoạch nghiên cứu tiếp theo dạng lộ trình và bản tóm tắt một trang.
(() => {
  const K = window.VVKit;
  const pcts = t => [...String(t).matchAll(/(\d+(?:,\d+)?)\s*%/g)].map(m => +m[1].replace(',', '.'));
  const ring = (p, cls = '') => `<svg class="in-ring ${cls}" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="16" pathLength="100"/><circle class="v" cx="21" cy="21" r="16" pathLength="100" stroke-dasharray="${p} ${100 - p}" stroke-dashoffset="25"/><text x="21" y="24.5" text-anchor="middle">${String(p).replace('.', ',')}%</text></svg>`;
  function stats(M, src) {
    if (src.rows && (src.head ?? []).length === 2) {
      return `<div class="in-stats">${src.rows.map(r => { const p = pcts(r[1])[0]; return `<div class="in-stat">${p != null ? ring(p) : '<span class="in-big">' + M.esc(r[1]) + '</span>'}<p class="in-qq">${M.esc(r[0])}</p><b>${M.esc(r[1])}</b></div>`; }).join('')}</div>`;
    }
    if (src.facts) {
      const f = src.facts.filter(x => pcts(x).length);
      if (!f.length) return '';
      return `<div class="in-stats">${f.map(x => `<div class="in-stat">${pcts(x).slice(0, 2).map((p, i) => ring(p, i ? 'b' : '')).join('')}<p>${M.esc(x)}</p></div>`).join('')}</div>`;
    }
    return '';
  }
  const top = M => `<header class="in-top"><div class="in-dots" aria-hidden="true"><i></i><i></i><i></i></div><div><small>INSIGHT · NGHIÊN CỨU THỊ TRƯỜNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="in-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="in-nav" aria-label="Các bước">${K.steps(M, 'in-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="in-two"><section class="in-card"><p class="in-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu nghiên cứu →', 'in-btn')}</section>
      <aside class="in-card in-q3"><p class="in-kick">HỒ SƠ NGHIÊN CỨU</p><div><b>${M.CASE.sources.length}</b> nguồn dữ liệu</div><div><b>${M.PICK}</b> nhận định cần chọn</div><div><b>${esc(M.CASE.deadline)}</b> hạn gửi</div></aside></div><div class="in-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? stats(M, cur) : '';
    return `${M.errorBox('data')}<div class="in-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'in-src')).join('')}</div>
      <section class="in-card">${cur ? `<header class="in-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz ? '' : K.srcBody(M, cur)}` : `<div class="in-empty"><span>🔎</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="in-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'in-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="in-card"><header class="in-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'in-wall', CASE.pillars.map((p, i) => K.pick(M, p, i, 'in-note', (p, i, on) => `<span class="in-pin" aria-hidden="true"></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="in-actions">${K.next(M, 'post', 'Viết email →', 'in-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="in-two">${K.form('in-card in-mail', `<header class="in-h"><b>Email chia sẻ insight</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="in-card in-side"><p class="in-kick">XEM TRƯỚC</p>${P.preview()}<div class="in-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên bước nghiên cứu →', 'in-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('in-plan',
      `<fieldset class="in-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="in-path">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'in-stop', (id, l, on) => `<span class="in-node" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="in-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="in-ms">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'in-m', (id, l, on) => `<span class="in-mini" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="in-actions">${K.next(M, 'handoff', 'Gửi kết luận →', 'in-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="in-two">${K.handoff('in-card in-final', `<header class="in-h"><b>Kết luận gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="in-ask">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="in-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Kết luận của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'in-btn')}`)}
      <aside class="in-card in-side in-one"><p class="in-kick">MỘT TRANG INSIGHT</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${S.picks.map((x, i) => `<p><b>${i + 1}</b>${esc(x)}</p>`).join('')}<hr>${S.channels.map(x => `<small>→ ${esc(x)}</small>`).join('')}${S.kpis.map(x => `<small>◎ ${esc(x)}</small>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    insight: { css: '/workspace/skins/insight.css', render: M => `<div class="in">${top(M)}${nav(M)}<div class="in-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
