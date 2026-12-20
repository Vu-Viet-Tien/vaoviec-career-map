// Giao diện Hoạch định cung ứng: bảng kế hoạch cung ứng. Nhu cầu dự báo theo giai đoạn thành cột, các số tồn kho/hàng về/chỗ kho thành ô số,
// nhận định dạng thẻ kế hoạch, email đặt hàng, kế hoạch dạng lịch nhận hàng và bản tóm tắt cung ứng.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  function demand(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0] && !/^tổng/i.test(r[0]));
    if (h.length !== 2 || rows.length < 2 || rows.some(r => num(r[1]) == null)) return '';
    const mx = Math.max(...rows.map(r => num(r[1])));
    return `<figure class="sp-dem"><figcaption>${M.esc(h[1])}</figcaption><div class="sp-cols">${rows.map(r => `<div class="sp-c"><div class="sp-bar"><b>${M.esc(String(num(r[1]).toLocaleString('vi-VN')))}</b><i style="height:${num(r[1]) / mx * 150}px"></i></div><span>${M.esc(r[0])}</span></div>`).join('')}</div>
      ${rows.some(r => r[1].replace(/^[\d.,\s]+/, '').trim()) ? `<ul class="sp-nt">${rows.filter(r => r[1].replace(/^[\d.,\s]+/, '').trim()).map(r => `<li><b>${M.esc(r[0])}:</b> ${M.esc(r[1])}</li>`).join('')}</ul>` : ''}</figure>`;
  }
  // "Nhãn: 2.500 máy." → ô số. Chỉ nhận ghi chú ngắn bắt đầu bằng một con số sau dấu hai chấm.
  function tiles(M, src) {
    const t = (src.facts ?? []).map(f => { const m = f.match(/^([^:]{3,60}):\s*(?:tối đa\s*)?(?:khoảng\s*)?([\d.,]+)\s*(máy|ngày|đơn|chiếc)\b(.{0,45})$/i); return m ? { l: m[1], v: m[2], u: m[3], r: m[4].replace(/^[\s.,]+|[\s.]+$/g, '') } : null; }).filter(Boolean);
    if (t.length < 2) return '';
    return `<div class="sp-tiles">${t.map(x => `<div class="sp-t"><small>${M.esc(x.l)}</small><b>${M.esc(x.v)} <em>${M.esc(x.u)}</em></b>${x.r ? `<span>${M.esc(x.r)}</span>` : ''}</div>`).join('')}</div>`;
  }
  const top = M => `<header class="sp-top"><div class="sp-logo" aria-hidden="true"><i></i><i></i></div><div class="sp-app"><small>HOẠCH ĐỊNH CUNG ỨNG · KẾ HOẠCH NHẬP HÀNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="sp-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="sp-nav" aria-label="Các bước">${K.steps(M, 'sp-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="sp-two"><section class="sp-card"><p class="sp-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng kế hoạch →', 'sp-btn')}</section>
      <aside class="sp-card sp-eq"><p class="sp-kick">ĐẦU VÀO KẾ HOẠCH</p>${['Dự báo nhu cầu', 'Tồn kho & hàng đang về', 'Năng lực nhà cung cấp', 'Thời gian giao hàng', 'Chỗ kho'].map((x, i) => `<div class="sp-row"><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="sp-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? demand(M, cur) : tiles(M, cur)) : '';
    return `${M.errorBox('data')}<div class="sp-desk"><nav class="sp-list" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="sp-ix" aria-hidden="true"></span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>`, 'sp-src')).join('')}</nav>
      <section class="sp-card">${cur ? `<header class="sp-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="sp-empty"><span aria-hidden="true">📦</span><p>Chọn dữ liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="sp-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'sp-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="sp-card"><header class="sp-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'sp-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'sp-in', (p, i, on) => `<span class="sp-box" aria-hidden="true">${on ? '▣' : '▢'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="sp-actions">${K.next(M, 'post', 'Viết email đặt hàng →', 'sp-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="sp-two">${K.form('sp-card sp-mail', `<header class="sp-po"><b>ĐỀ NGHỊ ĐẶT HÀNG</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="sp-card sp-side"><p class="sp-kick">XEM TRƯỚC</p>${P.preview()}<div class="sp-prog"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên kế hoạch →', 'sp-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('sp-plan',
      `<fieldset class="sp-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="sp-cal">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'sp-ev', (id, l, on) => `<span class="sp-day" aria-hidden="true"><small>Việc</small>${i + 1}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="sp-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="sp-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'sp-k', (id, l, on) => `<span class="sp-gl" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="sp-actions">${K.next(M, 'handoff', 'Gửi kế hoạch →', 'sp-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="sp-two">${K.handoff('sp-card sp-final', `<header class="sp-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="sp-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="sp-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'sp-btn')}`)}
      <aside class="sp-card sp-side sp-sum"><p class="sp-kick">TÓM TẮT KẾ HOẠCH CUNG ỨNG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Việc làm', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    supply: { css: '/workspace/skins/supply.css', render: M => `<div class="sp">${top(M)}${nav(M)}<div class="sp-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
