// Giao diện Sales Admin: màn hình xử lý đơn hàng kiểu phần mềm ERP. Thanh menu module, danh sách đơn thành lưới dòng đơn
// (mã đơn, đại lý, thanh giá trị theo cùng thang, ghi chú khi nhập giữ nguyên); ghi chú quy định dạng phiếu ghi nhớ; không gắn trạng thái đơn.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*(?:,\d+)?)\s*$/); return m ? +m[1].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  // Bảng có cột mã (cột 1), cột chữ (cột 2), cột số (cột 3) → lưới dòng đơn với thanh giá trị.
  function grid(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 3) return '';
    const j = h.findIndex((_, k) => k > 0 && rows.every(r => num(r[k]) != null));
    if (j < 0) return '';
    const mx = Math.max(...rows.map(r => num(r[j])));
    const rest = h.map((t, k) => k).filter(k => k !== 0 && k !== j);
    return `<div class="od-grid" role="table" aria-label="${M.esc(src.title)}"><div class="od-gh" role="row"><span role="columnheader">${M.esc(h[0])}</span><span role="columnheader">${M.esc(h[j])}</span>${rest.map(k => `<span role="columnheader">${M.esc(h[k])}</span>`).join('')}</div>
      ${rows.map(r => `<div class="od-gr" role="row"><span role="cell" class="od-code">${M.esc(r[0])}</span><span role="cell" class="od-val"><i aria-hidden="true" style="width:${num(r[j]) / mx * 100}%"></i><b>${M.esc(r[j])}</b></span>${rest.map(k => `<span role="cell" class="od-c${k}">${M.esc(r[k] ?? '')}</span>`).join('')}</div>`).join('')}</div>`;
  }
  const memo = (M, src) => src.facts?.length ? `<div class="od-memo">${src.facts.map((f, i) => `<p><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${M.esc(f)}</p>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) { const g = grid(M, src); return g ? g + `<details class="od-raw"><summary>Bảng gốc</summary>${K.srcBody(M, src)}</details>` : K.srcBody(M, src); }
    if (src.quotes) return K.srcBody(M, src);
    return memo(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="od-top"><div class="od-menu" aria-hidden="true"><b>NOVA ERP</b><span>Bán hàng</span><span class="on">Đơn hàng</span><span>Kho</span><span>Công nợ</span></div><div class="od-bar"><div><small>XỬ LÝ ĐƠN · ${M.esc(M.CASE.brief.subject)}</small></div><span class="od-due">Hạn ${M.esc(M.CASE.deadline)}</span></div></header>`;
  const nav = M => `<nav class="od-nav" aria-label="Các bước">${K.steps(M, 'od-step', (id, l, i, ok) => `<span class="od-ck">${ok ? '☑' : '☐'}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="od-two"><section class="od-card"><p class="od-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở danh sách đơn →', 'od-btn')}</section>
      <aside class="od-card od-chk" aria-label="Các mục đối chiếu"><p class="od-kick">MỤC ĐỐI CHIẾU</p>${['Chứng từ', 'Đơn giá', 'Hạn mức công nợ', 'Trùng lặp', 'Tồn kho', 'Giờ chốt kho'].map(x => `<label><span aria-hidden="true">☐</span>${x}</label>`).join('')}</aside></div><div class="od-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="od-tool" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'od-src')).join('')}</div>
      <section class="od-card od-win">${cur ? `<header class="od-wh"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="od-empty"><span aria-hidden="true">▤</span><p>Chọn một màn hình ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="od-actions">${K.next(M, 'evp', 'Ghi vấn đề →', 'od-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="od-card"><header class="od-wh"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'od-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'od-p', (p, i, on) => `<span class="od-box" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="od-actions">${K.next(M, 'post', 'Viết email →', 'od-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="od-two">${K.form('od-card od-ed', `<header class="od-eh"><b>Email nội bộ</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="od-card od-side"><p class="od-kick">XEM TRƯỚC</p>${P.preview()}<div class="od-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'od-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('od-plan',
      `<fieldset class="od-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="od-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'od-a', (id, l, on) => `<span class="od-box" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="od-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="od-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'od-k', (id, l, on) => `<span class="od-rad" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="od-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'od-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="od-two">${K.handoff('od-card od-final', `<header class="od-wh"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="od-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="od-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'od-btn')}`)}
      <aside class="od-card od-side od-slip"><p class="od-kick">PHIẾU XỬ LÝ ĐƠN</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Vấn đề', S.picks], ['Việc xử lý', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    orderdesk: { css: '/workspace/skins/orderdesk.css', render: M => `<div class="od">${top(M)}${nav(M)}<div class="od-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
