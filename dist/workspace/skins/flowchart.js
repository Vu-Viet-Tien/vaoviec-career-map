// Giao diện Media planning: biểu đồ chi phí mỗi đơn theo kênh (có vạch mục tiêu), thẻ phát hiện kiểu sticker,
// email duyệt kế hoạch, và "media flowchart" theo tuần: chọn phương án thì các ô tuần sáng lên.
(() => {
  const K = window.VVKit;
  const HUE = ['#7c3aed', '#0ea5e9', '#f97316', '#10b981', '#e11d48', '#eab308'];
  const money = t => { const s = String(t).replace(/[~đ\s]/g, ''); const m = s.match(/([\d.,]+)\s*(triệu)?/i); if (!m) return null; return /triệu/i.test(s) ? +m[1].replace(',', '.') * 1e6 : +m[1].replace(/\./g, ''); };
  function cpo(M, src) {
    const h = src.head ?? [], ci = h.findIndex(x => /chi phí mỗi/i.test(x));
    if (ci < 0) return '';
    const rows = src.rows.map(r => ({ n: r[0], raw: r[ci], v: money(r[ci]) })).filter(r => r.v);
    const tgt = money((M.CASE.handoff.question.match(/dưới\s*([\d.]+\s*đ)/i) ?? [])[1] ?? ''), max = Math.max(...rows.map(r => r.v), tgt ?? 0) * 1.08;
    return `<div class="fc-cpo" role="img" aria-label="Chi phí mỗi đơn theo kênh${tgt ? ', mục tiêu ' + tgt.toLocaleString('vi-VN') + 'đ' : ''}">${tgt ? `<span class="fc-tgt" style="left:calc(190px + (100% - 190px) * ${tgt / max})"><em>Mục tiêu ${tgt.toLocaleString('vi-VN')}đ</em></span>` : ''}
      ${rows.map((r, i) => `<div class="fc-r"><span>${M.esc(r.n)}</span><div><i class="${tgt && r.v > tgt ? 'over' : ''}" style="width:${r.v / max * 100}%;--c:${HUE[i % HUE.length]}"></i><b>${M.esc(r.raw)}</b></div></div>`).join('')}</div>
      <details class="fc-raw"><summary>Xem bảng số liệu</summary>${K.srcBody(M, src)}</details>`;
  }
  const top = M => `<header class="fc-top"><div class="fc-logo" aria-hidden="true"><i></i><i></i><i></i></div><div><small>MEDIA PLAN · NOVA Media</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="fc-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="fc-nav" aria-label="Các bước">${K.steps(M, 'fc-step', (id, l, i, ok) => `<span class="fc-dot" style="--c:${HUE[i]}">${ok ? '✓' : ''}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="fc-two"><section class="fc-card"><p class="fc-kick">BRIEF TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu chiến dịch →', 'fc-btn')}</section>
      <aside class="fc-card fc-funnel" aria-hidden="true"><span style="--w:100%;--c:${HUE[0]}">Thấy quảng cáo</span><span style="--w:78%;--c:${HUE[1]}">Xem video</span><span style="--w:56%;--c:${HUE[2]}">Tìm kiếm</span><span style="--w:36%;--c:${HUE[3]}">Mua hàng</span></aside></div><div class="fc-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="fc-chips" aria-label="Nguồn dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="fc-dot" style="--c:${HUE[i % 6]}">${M.s.read[s.id] ? '✓' : ''}</span>${esc(s.title)}`, 'fc-chip')).join('')}</div>
      <section class="fc-card">${cur ? `<header class="fc-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && cpo(M, cur) || K.srcBody(M, cur)}` : `<div class="fc-empty"><span>📺</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="fc-actions">${K.next(M, 'evp', 'Chọn insight →', 'fc-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="fc-card"><header class="fc-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'fc-stickers', CASE.pillars.map((p, i) => K.pick(M, p, i, 'fc-sticker', (p, i, on) => `<span class="fc-pin" style="--c:${HUE[i % 6]}"></span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small>`)).join(''))}</section>
      <div class="fc-actions">${K.next(M, 'post', 'Viết email cho khách →', 'fc-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="fc-two">${K.form('fc-card fc-mail', `<header class="fc-h"><b>Email gửi khách hàng</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="fc-card fc-side"><p class="fc-kick">XEM TRƯỚC</p>${P.preview()}<div class="fc-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên flowchart →', 'fc-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan, W = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'];
    return `${M.errorBox('plan')}${K.plan('fc-plan',
      `<fieldset class="fc-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="fc-grid"><div class="fc-gh"><span>Hạng mục</span>${W.map((w, i) => `<span><b class="fc-wl">${w}</b><b class="fc-ws" aria-hidden="true">T${i + 1}</b></span>`).join('')}</div>${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'fc-line', (id, l, on) => `<span class="fc-name">${esc(l)}</span>${W.map((w, k) => `<span class="fc-cell"><i style="--c:${HUE[i % 6]};opacity:${on ? (k === 0 || k === 3 ? .55 : 1) : 0}"></i></span>`).join('')}`)).join('')}</div></fieldset>`,
      `<fieldset class="fc-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="fc-kpis">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'fc-kpi', (id, l, on) => `<span class="fc-dot" style="--c:${HUE[(i + 1) % 6]}">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="fc-actions">${K.next(M, 'handoff', 'Trình kế hoạch →', 'fc-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="fc-two">${K.handoff('fc-card fc-report', `<header class="fc-h"><b>Trình ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="fc-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="fc-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'fc-btn')}`)}
      <aside class="fc-card fc-side"><p class="fc-kick">TÓM TẮT KẾ HOẠCH</p>${[['Insight', S.picks], ['Phân bổ', S.channels], ['Đo bằng', S.kpis]].map(([k, v], i) => `<div class="fc-blk" style="--c:${HUE[i]}"><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    flowchart: { css: '/workspace/skins/flowchart.css', render: M => `<div class="fc">${top(M)}${nav(M)}<div class="fc-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
