// Giao diện Employee Experience: bảng kết quả khảo sát gắn kết. Bảng nhóm × câu hỏi (%) thành bản đồ nhiệt một màu (đậm hơn = % cao hơn,
// số gốc in trong ô); ghi chú mở đầu bằng "N%" thành thanh chủ đề ý kiến; ghi chú khác dạng thẻ. Không xếp hạng, không gắn nhãn tốt/xấu.
(() => {
  const K = window.VVKit;
  const pct = t => { const m = String(t ?? '').match(/^\s*(\d+(?:,\d+)?)\s*%\s*$/); return m ? +m[1].replace(',', '.') : null; };

  function heat(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2 || rows.some(r => r.slice(1).some(c => pct(c) == null))) return '';
    return `<div class="pu-heat" role="table" aria-label="${M.esc(src.title)}" style="--cols:${h.length - 1}"><div class="pu-hr" role="row"><span role="columnheader">${M.esc(h[0])}</span>${h.slice(1).map(t => `<span role="columnheader">${M.esc(t)}</span>`).join('')}</div>
      ${rows.map(r => `<div class="pu-hr${/toàn/i.test(r[0]) ? ' pu-all' : ''}" role="row"><span role="rowheader">${M.esc(r[0])}</span>${r.slice(1).map(c => { const v = pct(c); return `<span role="cell" class="pu-cell" style="--v:${v / 100}"><b>${M.esc(c)}</b></span>`; }).join('')}</div>`).join('')}
      <p class="pu-scale" aria-hidden="true"><span>0%</span><i></i><span>100%</span></p></div>`;
  }
  function themes(M, src) {
    const f = src.facts ?? [], P = f.map(x => String(x).match(/^(\d+(?:,\d+)?)%\s*(.*)$/));
    if (P.filter(Boolean).length < 2) return '';
    return `<div class="pu-th">${f.map((x, i) => P[i] ? `<div class="pu-t"><div class="pu-tb" aria-hidden="true"><i style="width:${+P[i][1].replace(',', '.')}%"></i></div><p><b>${M.esc(P[i][1])}%</b> ${M.esc(P[i][2])}</p></div>` : `<p class="pu-tx">${M.esc(x)}</p>`).join('')}</div>`;
  }
  const cards = (M, src) => src.facts?.length ? `<div class="pu-cards">${src.facts.map(f => `<article><p>${M.esc(f)}</p></article>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) return (heat(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return themes(M, src) || cards(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="pu-top"><div class="pu-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="pu-app"><small>KHẢO SÁT GẮN KẾT · KẾT QUẢ ẨN DANH</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="pu-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="pu-nav" aria-label="Các bước">${K.steps(M, 'pu-step', (id, l, i, ok) => `<span class="pu-dot">${ok ? '✓' : ''}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="pu-two"><section class="pu-card"><p class="pu-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả khảo sát →', 'pu-btn')}</section>
      <aside class="pu-card pu-loop" aria-label="Vòng lắng nghe"><p class="pu-kick">VÒNG LẮNG NGHE</p><div class="pu-ring">${['Hỏi', 'Hiểu', 'Hành động', 'Báo lại'].map((x, i) => `<span class="pu-r${i}">${x}</span>`).join('')}</div></aside></div><div class="pu-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="pu-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'pu-src')).join('')}</div>
      <section class="pu-card">${cur ? `<header class="pu-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="pu-empty"><span aria-hidden="true">♡</span><p>Chọn một mục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="pu-actions">${K.next(M, 'evp', 'Chọn phát hiện →', 'pu-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="pu-card"><header class="pu-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'pu-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'pu-p', (p, i, on) => `<span class="pu-dot" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="pu-actions">${K.next(M, 'post', 'Viết email →', 'pu-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="pu-two">${K.form('pu-card pu-ed', `<header class="pu-eh"><b>Email chia sẻ kết quả</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="pu-card pu-side"><p class="pu-kick">XEM TRƯỚC</p>${P.preview()}<div class="pu-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hành động →', 'pu-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('pu-plan',
      `<fieldset class="pu-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="pu-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'pu-a', (id, l, on) => `<span class="pu-heart" aria-hidden="true">${on ? '♥' : '♡'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="pu-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="pu-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'pu-k', (id, l, on) => `<span class="pu-dot" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="pu-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'pu-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="pu-two">${K.handoff('pu-card pu-final', `<header class="pu-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="pu-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="pu-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'pu-btn')}`)}
      <aside class="pu-card pu-side pu-sum"><p class="pu-kick">KẾ HOẠCH SAU KHẢO SÁT</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Hành động', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    pulse: { css: '/workspace/skins/pulse.css', render: M => `<div class="pu">${top(M)}${nav(M)}<div class="pu-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
