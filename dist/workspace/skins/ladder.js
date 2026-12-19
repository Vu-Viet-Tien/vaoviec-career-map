// Giao diện Ngân quỹ: biểu đồ số dư theo tuần có vạch "số dư tối thiểu", phát hiện dạng thẻ sổ cái,
// email ký duyệt, các "nguồn tiền" kèm chi phí cho phương án, chỉ số dạng đồng hồ, và tờ trình ngân quỹ.
(() => {
  const K = window.VVKit;
  const val = t => { const m = String(t).replace('−', '-').match(/-?\d+(?:,\d+)?/); return m ? +m[0].replace(',', '.') : null; };
  function chart(M, src) {
    const h = src.head ?? [], bi = h.findIndex(x => /số dư/i.test(x));
    if (bi < 0) return '';
    const pts = src.rows.map(r => ({ w: r[0], e: r[1] ?? '', v: val(r[bi]), raw: r[bi] })).filter(p => p.v != null);
    const minPol = val((src.meta.match(/tối thiểu\s*([\d,]+)/i) ?? [])[1] ?? '') ?? 0;
    const hi = Math.max(...pts.map(p => p.v), minPol) + 2, lo = Math.min(...pts.map(p => p.v), 0) - 2;
    const W = 560, H = 240, L = 46, B = 30, Y = v => 14 + (hi - v) / (hi - lo) * (H - B - 14), bw = (W - L - 10) / pts.length;
    return `<figure class="ld-fig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Số dư cuối tuần so với mức tối thiểu ${minPol} tỷ">
      <line x1="${L}" x2="${W - 6}" y1="${Y(0)}" y2="${Y(0)}" class="zero"/><text x="${L - 6}" y="${Y(0) + 4}" class="ax">0</text>
      ${minPol ? `<rect x="${L}" y="${Y(minPol)}" width="${W - L - 6}" height="${Y(0) - Y(minPol)}" class="buf"/><line x1="${L}" x2="${W - 6}" y1="${Y(minPol)}" y2="${Y(minPol)}" class="min"/><text x="${W - 8}" y="${Y(minPol) - 5}" class="mint">Tối thiểu ${minPol} tỷ</text>` : ''}
      ${pts.map((p, i) => { const x = L + i * bw + bw * .18, w = bw * .64, y0 = Y(0), y1 = Y(p.v);
        return `<rect x="${x}" y="${Math.min(y0, y1)}" width="${w}" height="${Math.max(2, Math.abs(y1 - y0))}" rx="5" class="${p.v < 0 ? 'neg' : p.v < minPol ? 'low' : 'pos'}"/><text x="${x + w / 2}" y="${p.v < 0 ? y1 + 15 : y1 - 6}" class="vl">${M.esc(p.raw)}</text><text x="${x + w / 2}" y="${H - 8}" class="ax">${M.esc(p.w)}</text>`; }).join('')}
      <polyline points="${pts.map((p, i) => `${L + i * bw + bw / 2},${Y(p.v)}`).join(' ')}" class="line"/></svg>
      <ul class="ld-events">${pts.filter(p => p.e).map(p => `<li><b>${M.esc(p.w)}</b> ${M.esc(p.e)}</li>`).join('')}</ul></figure>`;
  }
  const top = M => `<header class="ld-top"><div><small>NGÂN QUỸ · DỰ BÁO DÒNG TIỀN</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="ld-ticker" aria-hidden="true"><span>VND</span><span>Hạn mức</span><span>Lãi suất</span><span>Số dư tối thiểu</span></div><span class="ld-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ld-nav" aria-label="Các bước">${K.steps(M, 'ld-step', (id, l, i, ok) => `<span class="ld-n">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ld-two"><section class="ld-card"><p class="ld-kick">YÊU CẦU TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dự báo dòng tiền →', 'ld-btn')}</section>
      <aside class="ld-card ld-coins" aria-hidden="true"><div class="ld-stack">${'<i></i>'.repeat(7)}</div><div class="ld-stack s2">${'<i></i>'.repeat(4)}</div><div class="ld-stack s3">${'<i></i>'.repeat(2)}</div><p>Mục tiêu: không để số dư xuống dưới mức tối thiểu, với chi phí thấp nhất.</p></aside></div><div class="ld-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ld-tabs" role="tablist" aria-label="Nguồn dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'ld-src')).join('')}</div>
      <section class="ld-card">${cur ? `<header class="ld-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && chart(M, cur) || K.srcBody(M, cur)}` : `<div class="ld-empty"><span>💹</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ld-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'ld-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ld-card"><header class="ld-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ld-ledger', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ld-entry', (p, i, on) => `<span class="ld-ref">${String(i + 1).padStart(3, '0')}</span><span class="ld-et"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span><span class="ld-post">${on ? 'GHI SỔ' : '—'}</span>`)).join(''))}</section>
      <div class="ld-actions">${K.next(M, 'post', 'Soạn email trình ký →', 'ld-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ld-two">${K.form('ld-card ld-mail', `<header class="ld-h"><b>✍️ Email trình ký</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ld-card ld-side"><p class="ld-kick">XEM TRƯỚC</p>${P.preview()}<div class="ld-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn nguồn bù thiếu hụt →', 'ld-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ld-plan',
      `<fieldset class="ld-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ld-levers">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ld-lever', (id, l, on) => `<span class="ld-sw" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ld-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ld-dials">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ld-dial', (id, l, on) => `<span class="ld-g" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ld-actions">${K.next(M, 'handoff', 'Lập tờ trình →', 'ld-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ld-two">${K.handoff('ld-card ld-memo', `<header class="ld-h"><b>Tờ trình ngân quỹ gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ld-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ld-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Khuyến nghị')}${K.submit(M, 'Trình ' + CASE.managerShort, 'ld-btn')}`)}
      <aside class="ld-card ld-side"><p class="ld-kick">BẢNG TÓM TẮT</p><table class="ld-sum">${[['Phát hiện', S.picks], ['Email', S.post ? [S.post] : []], ['Phương án', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<tr><th>${k}</th><td>${v.length ? v.map(esc).join('<br>') : '—'}</td></tr>`).join('')}</table></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    ladder: { css: '/workspace/skins/ladder.css', render: M => `<div class="ld">${top(M)}${nav(M)}<div class="ld-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
