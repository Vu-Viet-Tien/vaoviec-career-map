// Giao diện Mua hàng: phòng so sánh báo giá. Bảng so sánh theo cột nhà cung cấp (đánh dấu ô tốt nhất),
// thẻ điểm nhà cung cấp, tiêu chí chọn, email đề xuất, điều khoản đơn hàng và phiếu trình duyệt mua hàng.
(() => {
  const K = window.VVKit;
  const COL = ['#2563eb', '#16a34a', '#ea580c', '#9333ea'];
  const money = t => { const s = String(t); const m = s.match(/([\d.]+)\s*(triệu|tỷ|đ)/i); if (!m) return null; const v = +m[1].replace(/\./g, ''); return /tỷ/i.test(m[2]) ? v * 1e9 : /triệu/i.test(m[2]) ? v * 1e6 : v; };
  function matrix(M, src) {
    const h = src.head ?? [];
    if (h.length < 3 || src.rows.length < 3) return '';
    return `<div class="td-mx" style="--n:${h.length - 1}"><div class="td-row head"><span></span>${h.slice(1).map((x, j) => `<span style="--c:${COL[j % 4]}"><i>${M.esc(x.split('(')[0].trim().slice(0, 2).toUpperCase())}</i>${M.esc(x)}</span>`).join('')}</div>
      ${src.rows.map(r => { const vs = r.slice(1).map(money), valid = vs.filter(v => v != null), best = valid.length > 1 && /giá|tổng/i.test(r[0]) ? Math.min(...valid) : null;
        return `<div class="td-row"><span class="td-k">${M.esc(r[0])}</span>${r.slice(1).map((c, j) => `<span class="${best != null && vs[j] === best ? 'best' : ''}">${M.esc(c)}</span>`).join('')}</div>`; }).join('')}</div>
      <p class="td-note">Ô xanh: giá thấp nhất ở dòng đó. Thấp nhất chưa chắc là tốt nhất khi tính điều kiện, rủi ro và yêu cầu bắt buộc.</p>`;
  }
  const top = M => `<header class="td-top"><span class="td-ic">⚖️</span><div><small>MUA HÀNG · SO SÁNH BÁO GIÁ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="td-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="td-nav" aria-label="Các bước">${K.steps(M, 'td-step', (id, l, i, ok) => `<span class="td-n">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="td-two"><section class="td-card"><p class="td-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng so sánh →', 'td-btn')}</section>
      <aside class="td-card td-scale" aria-hidden="true"><div class="td-beam"><span>Giá</span><i></i><span>Chất lượng · Hạn giao · Rủi ro</span></div><p>Chọn nhà cung cấp theo tổng chi phí và mức đáp ứng, không chỉ theo đơn giá.</p></aside></div><div class="td-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="td-tabs" role="tablist" aria-label="Hồ sơ mua hàng">${CASE.sources.map(s => K.srcBtn(M, s, `${M.s.read[s.id] ? '✓ ' : ''}${esc(s.title)}`, 'td-src')).join('')}</div>
      <section class="td-card">${cur ? `<header class="td-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && matrix(M, cur) || K.srcBody(M, cur)}` : `<div class="td-empty"><span>📑</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="td-actions">${K.next(M, 'evp', 'Chọn căn cứ →', 'td-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="td-card"><header class="td-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'td-crit', CASE.pillars.map((p, i) => K.pick(M, p, i, 'td-cr', (p, i, on) => `<span class="td-w">${on ? '⚖' : '·'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="td-actions">${K.next(M, 'post', 'Viết email đề xuất →', 'td-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="td-two">${K.form('td-card td-mail', `<header class="td-h"><b>Email đề xuất nhà cung cấp</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="td-card td-side"><p class="td-kick">XEM TRƯỚC</p>${P.preview()}<div class="td-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chốt điều khoản →', 'td-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('td-plan',
      `<fieldset class="td-card td-po"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="td-poh"><b>ĐƠN ĐẶT HÀNG (NHÁP)</b><span>PO-${M.CASE.id.slice(-3)}</span></div>${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'td-line', (id, l, on) => `<span class="td-ln">${String(i + 1).padStart(2, '0')}</span><span>${esc(l)}</span><span class="td-ok">${on ? '✓' : ''}</span>`)).join('')}</fieldset>`,
      `<fieldset class="td-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="td-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'td-kpi', (id, l, on) => `<span class="td-star">${on ? '★' : '☆'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="td-actions">${K.next(M, 'handoff', 'Trình duyệt →', 'td-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="td-two">${K.handoff('td-card td-appr', `<header class="td-h"><b>Phiếu trình duyệt mua hàng</b><small>${esc(CASE.handoff.subject)} · gửi ${esc(CASE.managerShort)}</small></header>
        <p class="td-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="td-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'td-btn')}`)}
      <aside class="td-card td-side"><p class="td-kick">TÓM TẮT</p><table class="td-sum">${[['Căn cứ', S.picks], ['Điều khoản', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<tr><th>${k}</th><td>${v.length ? v.map(esc).join('<br>') : '—'}</td></tr>`).join('')}</table></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    tender: { css: '/workspace/skins/tender.css', render: M => `<div class="td">${top(M)}${nav(M)}<div class="td-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
