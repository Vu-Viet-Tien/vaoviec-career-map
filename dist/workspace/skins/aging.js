// Giao diện Kế toán công nợ phải thu: sổ theo dõi công nợ khách hàng. Danh sách tài khoản bên trái, báo cáo tuổi nợ
// thành thanh xếp chồng có vạch hạn mức, hoá đơn thành dải số ngày quá hạn, thư đối chiếu, việc xử lý và phiếu trình.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  // Tuổi nợ: các cột sau "Dư nợ" là các nhóm tuổi; vạch đứng là hạn mức.
  function aging(M, src) {
    const h = src.head ?? [], il = h.findIndex(x => /hạn mức/i.test(x)), ib = h.findIndex(x => /dư nợ/i.test(x));
    if (ib < 0 || ib === h.length - 1) return '';
    const bk = h.slice(ib + 1), rows = (src.rows ?? []).filter(r => r[0] && !/tổng/i.test(r[0]));
    const data = rows.map(r => ({ n: r[0], lim: il >= 0 ? num(r[il]) : null, bal: num(r[ib]), v: bk.map((_, j) => num(r[ib + 1 + j]) ?? 0), raw: r.slice(ib + 1) }));
    if (!data.length || data.some(d => d.bal == null)) return '';
    const max = Math.max(...data.flatMap(d => [d.bal, d.lim ?? 0]), 1);
    return `<figure class="ag-fig"><figcaption><b>Cơ cấu dư nợ theo tuổi</b><small>${bk.map((b, j) => `<span class="ag-k k${j}"></span>${M.esc(b)}`).join(' ')}${il >= 0 ? ' <span class="ag-k lim"></span>Hạn mức' : ''}</small></figcaption>
      ${data.map(d => `<div class="ag-row"><p><b>${M.esc(d.n)}</b><small>Dư nợ ${M.esc(fmt(d.bal))}${d.lim != null ? ' · hạn mức ' + M.esc(fmt(d.lim)) : ''}</small></p>
        <div class="ag-track">${d.v.map((v, j) => v ? `<i class="k${j}" style="width:${v / max * 100}%" title="${M.esc(bk[j])}: ${M.esc(d.raw[j])}"><em>${M.esc(fmt(v))}</em></i>` : '').join('')}${d.lim != null ? `<s style="left:${d.lim / max * 100}%" aria-hidden="true"></s>` : ''}</div></div>`).join('')}</figure>`;
  }
  const fmt = v => (Math.round(v * 10) / 10).toLocaleString('vi-VN');
  // Hoá đơn: "HĐ 0388 ...: 80 triệu, ... quá hạn 36 ngày" hoặc "còn trong hạn".
  function invoices(M, src) {
    const f = (src.facts ?? []).map(x => { const id = x.match(/HĐ\s*(\w+)/), amt = x.match(/:\s*([\d.,]+)\s*triệu/), od = x.match(/quá hạn\s*(\d+)\s*ngày/);
      return id && amt ? { id: id[1], amt: num(amt[1]), d: od ? +od[1] : 0, x } : null; });
    if (!f.length || f.some(x => !x)) return '';
    const mx = Math.max(...f.map(x => x.d), 30), ma = Math.max(...f.map(x => x.amt));
    return `<div class="ag-inv"><div class="ag-axis" aria-hidden="true"><span>Trong hạn</span><span style="left:${30 / mx * 100}%">30 ngày</span></div>${f.map(x => `<div class="ag-iv"><span class="ag-no">HĐ ${M.esc(x.id)}</span>
      <div class="ag-line"><i style="width:${x.d / mx * 100}%"></i><b style="left:${x.d / mx * 100}%;width:${12 + x.amt / ma * 18}px;height:${12 + x.amt / ma * 18}px"></b></div><small>${M.esc(x.x)}</small></div>`).join('')}</div>`;
  }

  const top = M => `<header class="ag-top"><span class="ag-logo" aria-hidden="true">₫</span><div class="ag-app"><small>CÔNG NỢ PHẢI THU · SỔ KHÁCH HÀNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ag-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ag-nav" aria-label="Các bước">${K.steps(M, 'ag-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ag-two"><section class="ag-card"><p class="ag-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở sổ công nợ →', 'ag-btn')}</section>
      <aside class="ag-card ag-cycle"><p class="ag-kick">CHU TRÌNH THU TIỀN</p><ol>${['Bán chịu theo hạn mức', 'Xuất hoá đơn', 'Đối chiếu công nợ', 'Nhắc nợ', 'Thu tiền & ghi sổ'].map(x => `<li>${x}</li>`).join('')}</ol></aside></div><div class="ag-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? aging(M, cur) : invoices(M, cur)) : '';
    return `${M.errorBox('data')}<div class="ag-desk"><aside class="ag-list" aria-label="Sổ công nợ">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="ag-acc">${String(i + 1).padStart(3, '0')}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span><i>${M.s.read[s.id] ? '✓' : ''}</i>`, 'ag-src')).join('')}</aside>
      <section class="ag-card">${cur ? `<header class="ag-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && !cur.rows ? '' : K.srcBody(M, cur)}` : `<div class="ag-empty"><span aria-hidden="true">📒</span><p>Chọn một mục bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="ag-actions">${K.next(M, 'evp', 'Chọn khoản cần xử lý →', 'ag-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ag-card"><header class="ag-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ag-tix', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ag-ti', (p, i, on) => `<span class="ag-flag" aria-hidden="true">${on ? '⚑' : '⚐'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ag-actions">${K.next(M, 'post', 'Viết thư đối chiếu →', 'ag-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ag-two">${K.form('ag-card ag-letter', `<header class="ag-lh"><b>THƯ ĐỐI CHIẾU &amp; ĐỀ NGHỊ THANH TOÁN</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ag-card ag-side"><p class="ag-kick">XEM TRƯỚC</p>${P.preview()}<div class="ag-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'ag-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ag-plan',
      `<fieldset class="ag-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ag-todo">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'ag-do', (id, l, on) => `<span class="ag-box" aria-hidden="true">${on ? '✓' : ''}</span><span><small>Việc ${i + 1}</small>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ag-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ag-kp">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ag-k1', (id, l, on) => `<span class="ag-dial" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ag-actions">${K.next(M, 'handoff', 'Trình kế toán trưởng →', 'ag-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ag-two">${K.handoff('ag-card ag-final', `<header class="ag-h"><b>Phiếu trình ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ag-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ag-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'ag-btn')}`)}
      <aside class="ag-card ag-side ag-sum"><p class="ag-kick">TÓM TẮT XỬ LÝ CÔNG NỢ</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Khoản ưu tiên', S.picks], ['Việc xử lý', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    aging: { css: '/workspace/skins/aging.css', render: M => `<div class="ag">${top(M)}${nav(M)}<div class="ag-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
