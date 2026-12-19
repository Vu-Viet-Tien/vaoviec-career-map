// Giao diện Kế toán thuế: rà soát hoá đơn điện tử. Hoá đơn đầu vào thành phiếu hoá đơn có dấu cảnh báo,
// lịch hạn nộp đếm ngược, thuế đầu vào được khấu trừ dạng thác nước, checklist, email và hồ sơ tờ khai.
(() => {
  const K = window.VVKit;
  const n = t => { const m = String(t ?? '').match(/\d{1,3}(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : null; };
  function invoices(M, src) {
    const h = src.head ?? [];
    if (!/hoá đơn/i.test(h[0] ?? '')) return '';
    const nt = h.findIndex(x => /ghi chú/i.test(x)), tx = h.findIndex(x => /thuế/i.test(x));
    return `<div class="ei-grid">${src.rows.map(r => { const warn = nt >= 0 && r[nt] && !/^\s*$/.test(r[nt]) && !/còn lại/i.test(r[0]);
      return `<article class="ei-inv ${warn ? 'warn' : 'ok'}"><header><small>HOÁ ĐƠN GTGT</small><b>${M.esc(r[0])}</b></header><p class="ei-ven">${M.esc(r[1])}</p>
        <dl>${h.slice(2).map((x, j) => j + 2 === nt ? '' : `<dt>${M.esc(x)}</dt><dd>${M.esc(r[j + 2])}</dd>`).join('')}</dl>
        ${nt >= 0 && r[nt] ? `<p class="ei-flag">${warn ? '⚠ ' : ''}${M.esc(r[nt])}</p>` : ''}${warn ? '<span class="ei-stamp">CÓ GHI CHÚ</span>' : ''}</article>`; }).join('')}</div>`;
  }
  function calc(M, src) {
    const t = (src.facts ?? []).join(' '), m = t.match(/(\d+(?:,\d+)?)\s*((?:\s*−\s*\d+(?:,\d+)?)+)\s*=\s*(\d+(?:,\d+)?)/);
    const d = t.match(/Hạn nộp[^:]*:\s*(\d+)\/(\d+)[^.]*\.\s*Hôm nay là\s*(\d+)\/(\d+)/i);
    let out = '';
    if (d) { const left = +d[1] - +d[3]; out += `<div class="ei-cal"><div class="ei-day"><small>Hôm nay</small><b>${d[3]}/${d[4]}</b></div><div class="ei-run">${Array.from({ length: left + 1 }, (_, i) => `<i class="${i === left ? 'end' : ''}"></i>`).join('')}<span>còn ${left} ngày</span></div><div class="ei-day end"><small>Hạn nộp</small><b>${d[1]}/${d[2]}</b></div></div>`; }
    if (m) { const base = +m[1].replace(',', '.'), cuts = m[2].match(/\d+(?:,\d+)?/g).map(x => +x.replace(',', '.')), fin = +m[3].replace(',', '.'), sc = v => v / base * 100;
      let acc = base;
      out += `<div class="ei-fall"><p>Thuế GTGT đầu vào (triệu đồng)</p><div class="ei-fr"><span>Tổng trên hoá đơn</span><div><i class="b" style="width:${sc(base)}%"></i></div><b>${m[1]}</b></div>${cuts.map(c => { const row = `<div class="ei-fr"><span>Loại ra</span><div><i class="c" style="margin-left:${sc(acc - c)}%;width:${Math.max(sc(c), .8)}%"></i></div><b>−${String(c).replace('.', ',')}</b></div>`; acc -= c; return row; }).join('')}<div class="ei-fr fin"><span>Được khấu trừ</span><div><i class="f" style="width:${sc(fin)}%"></i></div><b>${m[3]}</b></div></div>`; }
    return out;
  }
  const top = M => `<header class="ei-top"><span class="ei-ic">🧾</span><div><small>KẾ TOÁN THUẾ · RÀ SOÁT TỜ KHAI</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ei-form">Mẫu tờ khai GTGT</span><span class="ei-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ei-nav" aria-label="Các bước">${K.steps(M, 'ei-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ei-two"><section class="ei-card"><p class="ei-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ hoá đơn →', 'ei-btn')}</section>
      <aside class="ei-card ei-rule"><p class="ei-kick">BA CÂU HỎI VỚI MỖI HOÁ ĐƠN</p><div><b>1</b>Thông tin người mua có đúng không?</div><div><b>2</b>Thanh toán có đúng cách không?</div><div><b>3</b>Chi phí có phục vụ kinh doanh không?</div></aside></div><div class="ei-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? invoices(M, cur) : calc(M, cur)) : '';
    return `${M.errorBox('data')}<div class="ei-tabs" role="tablist" aria-label="Hồ sơ">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'ei-src')).join('')}</div>
      <section class="ei-card">${cur ? `<header class="ei-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && cur.rows ? '' : K.srcBody(M, cur)}` : `<div class="ei-empty"><span>🧾</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ei-actions">${K.next(M, 'evp', 'Chọn vấn đề →', 'ei-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ei-card"><header class="ei-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ei-issues', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ei-iss', (p, i, on) => `<span class="ei-mark">${on ? '!' : '?'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ei-actions">${K.next(M, 'post', 'Viết email →', 'ei-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ei-two">${K.form('ei-card ei-mail', `<header class="ei-h"><b>Email đề nghị xử lý hoá đơn</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ei-card ei-side"><p class="ei-kick">XEM TRƯỚC</p>${P.preview()}<div class="ei-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'ei-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ei-plan',
      `<fieldset class="ei-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ei-list">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ei-do', (id, l, on) => `<span class="ei-box">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ei-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ei-list">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ei-k', (id, l, on) => `<span class="ei-dot">${on ? '●' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ei-actions">${K.next(M, 'handoff', 'Trình Kế toán trưởng →', 'ei-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ei-two">${K.handoff('ei-card ei-file', `<header class="ei-h"><b>Hồ sơ trình ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ei-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ei-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'ei-btn')}`)}
      <aside class="ei-card ei-side ei-sheet"><p class="ei-kick">PHIẾU RÀ SOÁT</p>${[['Vấn đề', S.picks], ['Xử lý', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>☐ ${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}<p class="ei-sign">Người lập ............ · Kế toán trưởng ............</p></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    einvoice: { css: '/workspace/skins/einvoice.css', render: M => `<div class="ei">${top(M)}${nav(M)}<div class="ei-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
