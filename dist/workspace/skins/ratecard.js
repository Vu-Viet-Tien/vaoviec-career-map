// Giao diện Logistics Sales: bàn báo giá cước. Bảng chi phí thành thanh cộng dồn theo từng thùng, giá đối thủ thành thẻ so sánh,
// nhu cầu khách thành thẻ kiện hàng, nhận định, email báo giá, gói đề xuất dạng phiếu dịch vụ và cam kết.
(() => {
  const K = window.VVKit;
  const money = t => { const m = String(t ?? '').match(/(\d{1,3}(?:\.\d{3})+|\d+)\s*đ/); return m ? +m[1].replace(/\./g, '') : null; };
  function stack(M, src) {
    const h = src.head ?? [];
    if (!/mỗi thùng/i.test(h[1] ?? '')) return '';
    const rows = src.rows.map(r => ({ n: r[0], v: money(r[1]), raw: r[1], add: /^\s*\+/.test(r[1]) })).filter(r => r.v != null);
    const max = Math.max(...rows.map(r => r.v), rows.filter(r => !/^giá/i.test(r.n)).reduce((a, r) => a + r.v, 0));
    let acc = 0;
    return `<div class="rc-stack"><p class="rc-cap">Cộng dồn trên mỗi thùng (đồng)</p>${rows.map(r => { const isPrice = /^giá/i.test(r.n), from = isPrice ? 0 : acc; if (!isPrice) acc += r.v;
      return `<div class="rc-sr ${isPrice ? 'price' : ''}"><span>${M.esc(r.n)}</span><div><i style="margin-left:${from / max * 100}%;width:${r.v / max * 100}%"></i></div><b>${M.esc(r.raw)}</b></div>`; }).join('')}</div>`;
  }
  function rivals(M, src) {
    if (!src.facts || !/đối thủ/i.test(src.title)) return '';
    return `<div class="rc-riv">${src.facts.map(f => { const p = money(f); return `<div class="rc-card"><small>${M.esc((f.match(/^[^:,]*?(?=\s(?:chào|là|:))/) ?? [f.split(' ').slice(0, 3).join(' ')])[0])}</small>${p ? `<b>${p.toLocaleString('vi-VN')}đ<em>/thùng</em></b>` : ''}<p>${M.esc(f)}</p></div>`; }).join('')}</div>`;
  }
  function needs(M, src) {
    if (!src.facts || !/yêu cầu|vấn đề/i.test(src.title)) return '';
    return `<div class="rc-boxes">${src.facts.map((f, i) => `<div class="rc-box ${/^["“]|chị|anh/i.test(f.trim()) && /"/.test(f) ? 'q' : ''}"><span aria-hidden="true">${['📦', '⚠️', '💬', '🚚'][i % 4]}</span><p>${M.esc(f)}</p></div>`).join('')}</div>`;
  }
  const top = M => `<header class="rc-top"><div class="rc-route" aria-hidden="true"><span>KHO</span><i></i><span>🚚</span><i></i><span>CỬA HÀNG</span></div><div><small>KINH DOANH LOGISTICS · BÁO GIÁ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="rc-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="rc-nav" aria-label="Các bước">${K.steps(M, 'rc-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="rc-two"><section class="rc-card"><p class="rc-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ báo giá →', 'rc-btn')}</section>
      <aside class="rc-card rc-eq"><p class="rc-kick">BÁO GIÁ TỐT = </p><div><span>Giá</span><b>+</b><span>Chất lượng giao</span><b>+</b><span>Cam kết đo được</span></div><p>Khách mua giải pháp cho vấn đề của họ, không chỉ mua giá cước thấp.</p></aside></div><div class="rc-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? stack(M, cur) : rivals(M, cur) || needs(M, cur)) : '';
    return `${M.errorBox('data')}<div class="rc-tabs" role="tablist" aria-label="Hồ sơ">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' ✓' : ''}`, 'rc-src')).join('')}</div>
      <section class="rc-card">${cur ? `<header class="rc-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && !cur.rows ? '' : K.srcBody(M, cur)}` : `<div class="rc-empty"><span>🚚</span><p>Chọn một mục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="rc-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'rc-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="rc-card"><header class="rc-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'rc-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'rc-in', (p, i, on) => `<span class="rc-lbl" aria-hidden="true">${on ? '▣' : '▢'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="rc-actions">${K.next(M, 'post', 'Viết email báo giá →', 'rc-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="rc-two">${K.form('rc-card rc-mail', `<header class="rc-h"><b>Email báo giá</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="rc-card rc-side"><p class="rc-kick">KHÁCH SẼ ĐỌC</p>${P.preview()}<div class="rc-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên gói đề xuất →', 'rc-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('rc-plan',
      `<fieldset class="rc-card rc-ticket"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="rc-th"><b>PHIẾU ĐỀ XUẤT DỊCH VỤ</b><span>Số: ${esc(M.CASE.id.slice(-3))}</span></div>${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'rc-line', (id, l, on) => `<span class="rc-cb">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</fieldset>`,
      `<fieldset class="rc-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="rc-sla">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'rc-k', (id, l, on) => `<span class="rc-seal" aria-hidden="true">SLA</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="rc-actions">${K.next(M, 'handoff', 'Trình báo giá →', 'rc-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="rc-two">${K.handoff('rc-card rc-go', `<header class="rc-h"><b>Trình ${esc(CASE.managerShort)} trước khi gửi khách</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="rc-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="rc-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'rc-btn')}`)}
      <aside class="rc-card rc-side rc-quote"><p class="rc-kick">BẢN BÁO GIÁ</p><b class="rc-qt">${esc(S.post || 'Chưa có tiêu đề')}</b><div><small>Gói dịch vụ</small>${S.channels.map(x => `<p>✓ ${esc(x)}</p>`).join('') || '<p>—</p>'}</div><div><small>Cam kết đo bằng</small>${S.kpis.map(x => `<p>◆ ${esc(x)}</p>`).join('') || '<p>—</p>'}</div><div><small>Lý do</small>${S.picks.map(x => `<p>• ${esc(x)}</p>`).join('') || '<p>—</p>'}</div></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    ratecard: { css: '/workspace/skins/ratecard.css', render: M => `<div class="rc">${top(M)}${nav(M)}<div class="rc-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
