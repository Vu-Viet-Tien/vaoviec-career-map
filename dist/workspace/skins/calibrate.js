// Giao diện Performance Management: phòng hiệu chỉnh đánh giá (calibration). Bảng bộ phận có hai cột % thành biểu đồ phân tán
// (trục ngang = cột % thứ hai, trục dọc = cột % thứ nhất; khoảng "a–b%" vẽ thành đoạn), điểm đánh số và chú thích bên dưới để không chồng chữ.
(() => {
  const K = window.VVKit;
  const rng = t => { const m = String(t ?? '').match(/^\s*(\d+(?:,\d+)?)(?:\s*[–-]\s*(\d+(?:,\d+)?))?\s*%\s*$/); return m ? [+m[1].replace(',', '.'), +(m[2] ?? m[1]).replace(',', '.')] : null; };

  function scatter(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    const pc = h.map((_, k) => k).filter(k => k > 0 && rows.filter(r => rng(r[k])).length >= 3);
    if (pc.length < 2 || rows.length < 3) return '';
    const [yj, xj] = pc, pts = rows.map((r, i) => ({ r, i, y: rng(r[yj]), x: rng(r[xj]) })).filter(p => p.x && p.y);
    const xs = pts.flatMap(p => p.x), ys = pts.flatMap(p => p.y);
    const x0 = Math.floor((Math.min(...xs) - 5) / 5) * 5, x1 = Math.ceil((Math.max(...xs) + 5) / 5) * 5, y1 = Math.min(100, Math.ceil((Math.max(...ys) + 8) / 10) * 10);
    const X = v => (v - x0) / (x1 - x0) * 100, Y = v => 100 - v / y1 * 100;
    const skipped = rows.filter(r => !pts.some(p => p.r === r));
    return `<figure class="cb-sc"><div class="cb-plot" aria-hidden="true"><span class="cb-yl">${M.esc(h[yj])}</span><span class="cb-xl">${M.esc(h[xj])}</span>
        <div class="cb-grid">${[0, 25, 50, 75, 100].map(t => `<i style="top:${t}%"></i>`).join('')}${pts.map((p, n) => `${p.x[0] !== p.x[1] ? `<b class="cb-rg" style="left:${X(p.x[0])}%;width:${X(p.x[1]) - X(p.x[0])}%;top:${Y(p.y[0])}%"></b>` : ''}<span class="cb-pt" style="left:${X((p.x[0] + p.x[1]) / 2)}%;top:${Y(p.y[0])}%${pts.some((q, m) => m !== n && Math.abs(X((q.x[0] + q.x[1]) / 2) - X((p.x[0] + p.x[1]) / 2)) < 6 && Math.abs(Y(q.y[0]) - Y(p.y[0])) < 10 && (p.x[0] === p.x[1] ? (q.x[0] !== q.x[1] || m > n) : false)) ? ';margin-top:-24px' : ''}">${n + 1}</span>`).join('')}</div>
        <div class="cb-xt"><span>${x0}%</span><span>${x1}%</span></div><div class="cb-yt"><span>${y1}%</span><span>0%</span></div></div>
      <figcaption><ol>${pts.map(p => `<li><b>${M.esc(p.r[0])}</b> · ${M.esc(h[yj])}: ${M.esc(p.r[yj])} · ${M.esc(h[xj])}: ${M.esc(p.r[xj])}${h[1] && 1 !== yj && 1 !== xj ? ` · ${M.esc(h[1])}: ${M.esc(p.r[1])}` : ''}</li>`).join('')}</ol>${skipped.length ? `<p>Không vẽ (thiếu số): ${skipped.map(r => M.esc(r[0])).join(', ')}</p>` : ''}</figcaption></figure>`;
  }
  const notes = (M, src) => src.facts?.length ? `<ul class="cb-notes">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>` : '';
  function body(M, src) {
    if (src.rows) return (scatter(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return notes(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="cb-top"><div class="cb-ico" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="cb-app"><small>ĐÁNH GIÁ HIỆU SUẤT · HỌP HIỆU CHỈNH</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="cb-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="cb-nav" aria-label="Các bước">${K.steps(M, 'cb-step', (id, l, i, ok) => `<span class="cb-r">${ok ? '✓' : ['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="cb-two"><section class="cb-card"><p class="cb-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu đánh giá →', 'cb-btn')}</section>
      <aside class="cb-card cb-agenda" aria-label="Chương trình họp hiệu chỉnh"><p class="cb-kick">CHƯƠNG TRÌNH HỌP HIỆU CHỈNH</p>${['Xem phân bố điểm', 'Đối chiếu kết quả bộ phận', 'Xem bằng chứng', 'Thống nhất điều chỉnh', 'Truyền đạt kết quả'].map((x, i) => `<div><time>${String(9 + i).padStart(2, '0')}:00</time>${x}</div>`).join('')}</aside></div><div class="cb-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="cb-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'cb-src')).join('')}</div>
      <section class="cb-card">${cur ? `<header class="cb-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="cb-empty"><span aria-hidden="true">⊞</span><p>Chọn một bảng ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="cb-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'cb-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="cb-card"><header class="cb-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'cb-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'cb-p', (p, i, on) => `<span class="cb-ck" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="cb-actions">${K.next(M, 'post', 'Viết email →', 'cb-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="cb-two">${K.form('cb-card cb-ed', `<header class="cb-eh"><b>Email trước buổi hiệu chỉnh</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="cb-card cb-side"><p class="cb-kick">XEM TRƯỚC</p>${P.preview()}<div class="cb-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hành động →', 'cb-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('cb-plan',
      `<fieldset class="cb-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="cb-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'cb-a', (id, l, on) => `<span class="cb-ck" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="cb-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="cb-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'cb-k', (id, l, on) => `<span class="cb-ck" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="cb-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'cb-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="cb-two">${K.handoff('cb-card cb-final', `<header class="cb-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="cb-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="cb-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'cb-btn')}`)}
      <aside class="cb-card cb-side cb-sum"><p class="cb-kick">BIÊN BẢN HIỆU CHỈNH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Hành động', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    calibrate: { css: '/workspace/skins/calibrate.css', render: M => `<div class="cb">${top(M)}${nav(M)}<div class="cb-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
