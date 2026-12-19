// Giao diện Hoạch định nhu cầu: bàn dự báo. Biểu đồ nhu cầu (đã bán, hết hàng, nhu cầu thật), thác nước dựng dự báo,
// quạt kịch bản thấp/giữa/cao, đề xuất S&OP, lịch đặt hàng và bảng đồng thuận.
(() => {
  const K = window.VVKit;
  const nums = t => (String(t).match(/\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?/g) ?? []).map(x => +x.replace(/\./g, '').replace(',', '.'));
  function demand(M, src) {
    const r = src.rows ?? [], get = k => (r.find(x => new RegExp(k, 'i').test(x[0])) ?? [])[1];
    const sold = nums(get('Số bán'))[0], days = nums(get('ngày hết'))[0], total = nums(get('ngày hết'))[1], need = nums(get('nhu cầu'))[0];
    if (!sold || !need) return '';
    const max = need * 1.1;
    return `<div class="fc-dem"><div class="fc-bars"><div class="fc-b"><i style="height:${sold / max * 100}%"></i><b>${sold.toLocaleString('vi-VN')}</b><small>Đã bán</small></div>
      <div class="fc-b lost"><i style="height:${(need - sold) / max * 100}%;margin-bottom:${sold / max * 100}%"></i><i class="ghost" style="height:${sold / max * 100}%"></i><b>${(need - sold).toLocaleString('vi-VN')}</b><small>Mất vì hết hàng</small></div>
      <div class="fc-b need"><i style="height:${need / max * 100}%"></i><b>~${need.toLocaleString('vi-VN')}</b><small>Nhu cầu thật</small></div></div>
      ${days && total ? `<div class="fc-days" aria-label="${days} trên ${total} ngày hết hàng">${Array.from({ length: total }, (_, i) => `<i class="${i >= total - days ? 'out' : ''}"></i>`).join('')}<small>${days}/${total} ngày không có hàng để bán</small></div>` : ''}</div>${K.srcBody(M, src)}`;
  }
  function fan(M, src) {
    const t = (src.facts ?? []).join(' '), m = t.match(/(\d{1,2}\.\d{3})\s*,\s*khoảng\s*(\d{1,2}\.\d{3})\D+(\d{1,2}\.\d{3})/);
    if (!m) return '';
    const [mid, lo, hi] = m.slice(1).map(x => +x.replace('.', ''));
    return `<div class="fc-fan"><svg viewBox="0 0 320 120" role="img" aria-label="Dự báo ${mid}, khoảng ${lo} đến ${hi}"><path d="M10 96 L120 70 L300 ${70 - (hi - mid) / 120} L300 ${70 + (mid - lo) / 120} L120 70Z" fill="#c7d2fe"/><path d="M10 96 L120 70 L300 70" stroke="#4f46e5" stroke-width="3" fill="none"/><circle cx="120" cy="70" r="4" fill="#4f46e5"/>
      <text x="304" y="${70 - (hi - mid) / 120 + 4}" font-size="11" fill="#312e81" text-anchor="end" dy="-6">${hi.toLocaleString('vi-VN')}</text><text x="200" y="62" font-size="13" font-weight="800" fill="#4f46e5" text-anchor="middle">Dự báo ${mid.toLocaleString('vi-VN')}</text><text x="304" y="${70 + (mid - lo) / 120 + 4}" font-size="11" fill="#312e81" text-anchor="end" dy="12">${lo.toLocaleString('vi-VN')}</text><text x="10" y="114" font-size="10" fill="#6b7280">Hôm nay</text><text x="300" y="114" font-size="10" fill="#6b7280" text-anchor="end">Tết</text></svg></div>`;
  }
  const top = M => `<header class="fc-top"><div><small>HOẠCH ĐỊNH NHU CẦU · S&amp;OP</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="fc-wk" aria-hidden="true">${['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map((w, i) => `<span class="${i === 5 ? 'tet' : ''}">${i === 5 ? 'Tết' : w}</span>`).join('')}</div><span class="fc-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="fc-nav" aria-label="Các bước">${K.steps(M, 'fc-step', (id, l, i, ok) => `<span class="fc-n">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="fc-two"><section class="fc-card"><p class="fc-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bàn dự báo →', 'fc-btn')}</section>
      <aside class="fc-card fc-tug"><p class="fc-kick">HAI ĐẦU KÉO</p><div><span class="lo">Đặt ít</span><i></i><span class="hi">Đặt nhiều</span></div><p><b>Thiếu hàng:</b> mất doanh thu, khách bỏ đi.<br><b>Thừa hàng:</b> tốn vốn, tốn kho, phải xả giá.</p></aside></div><div class="fc-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const body = cur && ((cur.rows && demand(M, cur)) || (cur.facts && fan(M, cur) + K.srcBody(M, cur)) || K.srcBody(M, cur));
    return `${M.errorBox('data')}<div class="fc-desk"><aside class="fc-list" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="fc-spark" aria-hidden="true"></span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'fc-src')).join('')}</aside>
      <section class="fc-card">${cur ? `<header class="fc-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${body}` : `<div class="fc-empty"><span>📈</span><p>Chọn dữ liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="fc-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'fc-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="fc-card"><header class="fc-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'fc-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'fc-in', (p, i, on) => `<svg class="fc-mini" viewBox="0 0 40 20" aria-hidden="true"><polyline points="${['0,16 10,12 20,14 30,6 40,4', '0,10 10,4 20,14 30,8 40,10', '0,14 10,10 20,10 30,8 40,4', '0,6 10,8 20,12 30,14 40,16'][i % 4]}"/></svg><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="fc-actions">${K.next(M, 'post', 'Viết email S&OP →', 'fc-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="fc-two">${K.form('fc-card fc-mail', `<header class="fc-h"><b>Email gửi họp S&amp;OP</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="fc-card fc-side"><p class="fc-kick">XEM TRƯỚC</p>${P.preview()}<div class="fc-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên lịch đặt hàng →', 'fc-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('fc-plan',
      `<fieldset class="fc-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="fc-cal">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'fc-ev', (id, l, on) => `<span class="fc-date"><small>Việc</small><b>${i + 1}</b></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="fc-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="fc-gauges">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'fc-g', (id, l, on) => `<span class="fc-dial" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="fc-actions">${K.next(M, 'handoff', 'Chốt đồng thuận →', 'fc-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="fc-two">${K.handoff('fc-card fc-cons', `<header class="fc-h"><b>Bảng đồng thuận S&amp;OP</b><small>${esc(CASE.handoff.subject)} · gửi ${esc(CASE.managerShort)}</small></header>
        <div class="fc-seats" aria-hidden="true">${['Kinh doanh', 'Marketing', 'Mua hàng', 'Tài chính', 'Kế hoạch'].map((x, i) => `<span class="${i === 4 ? 'me' : ''}">${x}</span>`).join('')}</div>
        <p class="fc-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="fc-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'fc-btn')}`)}
      <aside class="fc-card fc-side"><p class="fc-kick">TÓM TẮT</p>${[['Nhận định', S.picks], ['Hành động', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div class="fc-blk"><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    forecast: { css: '/workspace/skins/forecast.css', render: M => `<div class="fc">${top(M)}${nav(M)}<div class="fc-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
