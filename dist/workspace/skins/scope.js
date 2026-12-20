// Giao diện Agency Account: phiếu công việc (job sheet) của agency. Thanh bước như các cột trạng thái job, bảng hợp đồng – thực tế
// thành cặp thanh (khung = hợp đồng, nền = thực tế) trên cùng thang; ghi chú có ngày thành dải mốc lịch; lựa chọn xử lý dạng thẻ đề xuất.
(() => {
  const K = window.VVKit;
  const lead = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*(?:,\d+)?)\s*(?:\(|$)/); return m ? +m[1].replace(/\./g, '').replace(',', '.') : null; };

  // Bảng (hạng mục, hợp đồng, thực tế): hàng có số ở cả hai cột → cặp thanh; hàng chữ → hai ô cạnh nhau.
  function compare(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length !== 3 || rows.length < 2) return '';
    const ok = rows.filter(r => lead(r[1]) != null && lead(r[2]) != null);
    if (!ok.length) return '';
    return `<div class="sc-cmp"><p class="sc-leg"><span class="sc-k1" aria-hidden="true"></span>${M.esc(h[1])}<span class="sc-k2" aria-hidden="true"></span>${M.esc(h[2])}</p>${rows.map(r => { const a = lead(r[1]), b = lead(r[2]);
      if (a == null || b == null) return `<div class="sc-row sc-text"><p>${M.esc(r[0])}</p><div class="sc-pair"><div><small>${M.esc(h[1])}</small>${M.esc(r[1])}</div><div><small>${M.esc(h[2])}</small>${M.esc(r[2])}</div></div></div>`;
      const mx = Math.max(a, b);
      return `<div class="sc-row"><p>${M.esc(r[0])}</p><div class="sc-bars"><div class="sc-b1"><i style="width:${a / mx * 100}%"></i><b>${M.esc(r[1])}</b></div><div class="sc-b2"><i style="width:${b / mx * 100}%"></i><b>${M.esc(r[2])}</b></div></div></div>`; }).join('')}</div>`;
  }
  // Facts có ngày dạng d/m → dải mốc theo thứ tự xuất hiện.
  function milestones(M, src) {
    const f = src.facts ?? [], d = [...String(f[0] ?? '').matchAll(/(\d{1,2}\/\d{1,2})/g)].map(m => m[1]);
    if (d.length < 2) return '';
    return `<div class="sc-ms" aria-label="Mốc lịch">${d.map((x, i) => `<div class="sc-m"><span>${M.esc(x)}</span><i aria-hidden="true"></i><small>Mốc ${i + 1}</small></div>`).join('')}</div>`;
  }
  const notes = (M, src) => `<ul class="sc-notes">${(src.facts ?? []).map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>`;
  function body(M, src) {
    if (src.rows) return (compare(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return milestones(M, src) + notes(M, src);
  }

  const top = M => `<header class="sc-top"><div class="sc-job"><span>JOB</span><b>${M.esc(M.CASE.id ?? '')}</b></div><div class="sc-app"><small>PHIẾU CÔNG VIỆC · QUẢN LÝ KHÁCH HÀNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="sc-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="sc-nav" aria-label="Các bước">${K.steps(M, 'sc-step', (id, l, i, ok) => `<small>${ok ? 'Xong' : 'Bước ' + (i + 1)}</small><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="sc-two"><section class="sc-card"><p class="sc-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ job →', 'sc-btn')}</section>
      <aside class="sc-card sc-sheet" aria-label="Khung phiếu job"><p class="sc-kick">PHIẾU JOB</p>${['Phạm vi hợp đồng', 'Đã dùng', 'Yêu cầu mới', 'Người duyệt', 'Mốc lịch'].map(x => `<div><span>${x}</span><i aria-hidden="true"></i></div>`).join('')}</aside></div><div class="sc-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="sc-folders" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'sc-src')).join('')}</div>
      <section class="sc-card sc-open">${cur ? `<header class="sc-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="sc-empty"><span aria-hidden="true">▣</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="sc-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'sc-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="sc-card"><header class="sc-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'sc-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'sc-p', (p, i, on) => `<span class="sc-flag" aria-hidden="true">${on ? '✓' : '⚑'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="sc-actions">${K.next(M, 'post', 'Viết email khách →', 'sc-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="sc-two">${K.form('sc-card sc-ed', `<header class="sc-eh"><b>Email khách hàng</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="sc-card sc-side"><p class="sc-kick">XEM TRƯỚC</p>${P.preview()}<div class="sc-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hướng xử lý →', 'sc-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('sc-plan',
      `<fieldset class="sc-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="sc-opts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'sc-o', (id, l, on) => `<span class="sc-no" aria-hidden="true">${on ? '✓' : String(i + 1)}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="sc-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="sc-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'sc-k', (id, l, on) => `<span class="sc-gauge" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="sc-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'sc-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="sc-two">${K.handoff('sc-card sc-final', `<header class="sc-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="sc-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="sc-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'sc-btn')}`)}
      <aside class="sc-card sc-side sc-status"><p class="sc-kick">BÁO CÁO TÌNH TRẠNG JOB</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Hướng xử lý', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    scope: { css: '/workspace/skins/scope.css', render: M => `<div class="sc">${top(M)}${nav(M)}<div class="sc-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
