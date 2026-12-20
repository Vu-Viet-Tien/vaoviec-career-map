// Giao diện HR Generalist: hồ sơ phân tích nghỉ việc. Bảng lý do × số người thành hàng chấm (mỗi chấm một người) kèm tỷ lệ gốc;
// ghi chú có phân số "a/b" thành vòng tròn tỷ lệ cạnh câu gốc; ghi chú khác dạng thẻ. Không đánh giá lý do nào quan trọng hơn.
(() => {
  const K = window.VVKit;
  const int = t => { const m = String(t ?? '').match(/^\s*(\d+)\s*$/); return m ? +m[1] : null; };

  function dots(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 2 || rows.some(r => int(r[1]) == null) || Math.max(...rows.map(r => int(r[1]))) > 40) return '';
    return `<div class="ex-dots">${rows.map(r => `<div class="ex-row"><p>${M.esc(r[0])}</p><div class="ex-ppl" aria-hidden="true">${'<i></i>'.repeat(int(r[1]))}</div><span><b>${M.esc(r[1])}</b>${h[2] ? ` · ${M.esc(r[2] ?? '')}` : ''}</span></div>`).join('')}<p class="ex-cap">Mỗi chấm là một người · ${M.esc(h[1])}</p></div>`;
  }
  function facts(M, src) {
    const f = src.facts ?? [];
    if (!f.length) return '';
    return `<div class="ex-facts">${f.map(x => { const fr = String(x).match(/(\d+)\s*\/\s*(\d+)\s*(?:người|nhân viên)/); const ok = fr && +fr[2] > 0 && +fr[1] <= +fr[2];
      return `<article class="ex-f">${ok ? `<div class="ex-ring" style="--p:${+fr[1] / +fr[2] * 100}" aria-hidden="true"><b>${M.esc(fr[1])}/${M.esc(fr[2])}</b></div>` : ''}<p>${M.esc(x)}</p></article>`; }).join('')}</div>`;
  }
  function body(M, src) {
    if (src.rows) return (dots(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return facts(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="ex-top"><div class="ex-door" aria-hidden="true"><i></i></div><div class="ex-app"><small>NHÂN SỰ TỔNG HỢP · PHÂN TÍCH NGHỈ VIỆC</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ex-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ex-nav" aria-label="Các bước">${K.steps(M, 'ex-step', (id, l, i, ok) => `<span class="ex-n">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ex-two"><section class="ex-card"><p class="ex-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu nghỉ việc →', 'ex-btn')}</section>
      <aside class="ex-card ex-life" aria-label="Vòng đời nhân viên"><p class="ex-kick">VÒNG ĐỜI NHÂN VIÊN</p><div class="ex-line">${['Tuyển', 'Hội nhập', '90 ngày', 'Gắn bó', 'Nghỉ việc'].map(x => `<span>${x}</span>`).join('')}</div></aside></div><div class="ex-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ex-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'ex-src')).join('')}</div>
      <section class="ex-card">${cur ? `<header class="ex-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="ex-empty"><span aria-hidden="true">◌</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ex-actions">${K.next(M, 'evp', 'Chọn nguyên nhân →', 'ex-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ex-card"><header class="ex-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ex-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ex-p', (p, i, on) => `<span class="ex-n" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ex-actions">${K.next(M, 'post', 'Viết email đề xuất →', 'ex-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ex-two">${K.form('ex-card ex-ed', `<header class="ex-eh"><b>Email đề xuất</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ex-card ex-side"><p class="ex-kick">XEM TRƯỚC</p>${P.preview()}<div class="ex-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn giải pháp →', 'ex-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ex-plan',
      `<fieldset class="ex-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ex-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ex-a', (id, l, on) => `<span class="ex-n" aria-hidden="true">${on ? '✓' : '+'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ex-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ex-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ex-k', (id, l, on) => `<span class="ex-ring-s" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ex-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'ex-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ex-two">${K.handoff('ex-card ex-final', `<header class="ex-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ex-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ex-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ex-btn')}`)}
      <aside class="ex-card ex-side ex-sum"><p class="ex-kick">KẾ HOẠCH GIỮ CHÂN</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nguyên nhân', S.picks], ['Giải pháp', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    exitlog: { css: '/workspace/skins/exitlog.css', render: M => `<div class="ex">${top(M)}${nav(M)}<div class="ex-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
