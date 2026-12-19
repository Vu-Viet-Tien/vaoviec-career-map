// Giao diện Giao nhận vận tải: màn hình theo dõi lô hàng. Thanh trạng thái container, dòng thời gian sự kiện,
// thẻ so sánh phương án (ngày tới, chi phí) dạng vé tàu, email cho khách, checklist xử lý và phiếu sự cố.
(() => {
  const K = window.VVKit;
  const STAGES = ['Đặt chỗ', 'Hạ bãi', 'Chứng từ', 'Lên tàu', 'Trên biển', 'Cảng đích'];
  function options(M, src) {
    const h = src.head ?? [];
    if (!h.some(x => /tới|chạy/i.test(x))) return '';
    return `<div class="tk-opts">${src.rows.map((r, i) => `<article class="tk-ticket"><header><span class="tk-mode">${/hàng không|máy bay/i.test(r[0]) ? '✈' : '🚢'}</span><b>${M.esc(r[0])}</b></header><div class="tk-legs">${h.slice(1).map((x, j) => `<div><small>${M.esc(x)}</small><span>${M.esc(r[j + 1])}</span></div>`).join('')}</div></article>`).join('')}</div>`;
  }
  function timeline(M, src) {
    return src.facts ? `<ol class="tk-tl">${src.facts.map(f => `<li class="${/sai|quá hạn|chưa báo|lỗi/i.test(f) ? 'bad' : ''}"><p>${M.esc(f)}</p></li>`).join('')}</ol>` : '';
  }
  const top = M => { const done = Math.min(STAGES.length - 1, 2 + Math.floor(M.readCount() / 2));
    return `<header class="tk-top"><div class="tk-id"><small>THEO DÕI LÔ HÀNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="tk-badge">⚠ Cần xử lý</span><span class="tk-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>
      <div class="tk-stages" aria-label="Trạng thái lô hàng">${STAGES.map((s, i) => `<span class="${i < 2 ? 'ok' : i === 2 ? 'bad' : ''}"><i></i>${s}</span>`).join('')}</div>`; };
  const nav = M => `<nav class="tk-nav" aria-label="Các bước">${K.steps(M, 'tk-step', (id, l, i, ok) => `<span class="tk-n">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="tk-two"><section class="tk-card"><p class="tk-kick">GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ lô hàng →', 'tk-btn')}</section>
      <aside class="tk-card tk-ctr" aria-hidden="true"><div class="tk-box"><span>NOVU 123456 7</span><i></i><i></i><i></i><i></i><i></i></div><p>Container 40' · đã hạ bãi · chưa lên tàu</p></aside></div><div class="tk-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="tk-tabs" role="tablist" aria-label="Nguồn dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `${M.s.read[s.id] ? '✓ ' : ''}${esc(s.title)}`, 'tk-src')).join('')}</div>
      <section class="tk-card">${cur ? `<header class="tk-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${(cur.rows && options(M, cur)) || (/diễn biến|timeline/i.test(cur.title + cur.id) && timeline(M, cur)) || K.srcBody(M, cur)}` : `<div class="tk-empty"><span>📦</span><p>Chọn một mục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="tk-actions">${K.next(M, 'evp', 'Ghi nhận định →', 'tk-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="tk-card"><header class="tk-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'tk-labels', CASE.pillars.map((p, i) => K.pick(M, p, i, 'tk-label', (p, i, on) => `<span class="tk-bc" aria-hidden="true"></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="tk-actions">${K.next(M, 'post', 'Viết email cho khách →', 'tk-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="tk-two">${K.form('tk-card tk-mail', `<header class="tk-h"><b>Email gửi khách</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="tk-card tk-side"><p class="tk-kick">XEM TRƯỚC</p>${P.preview()}<div class="tk-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'tk-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('tk-plan',
      `<fieldset class="tk-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="tk-checks">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'tk-chk', (id, l, on) => `<span class="tk-tick">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="tk-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="tk-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'tk-kpi', (id, l, on) => `<span class="tk-led"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="tk-actions">${K.next(M, 'handoff', 'Lập phiếu sự cố →', 'tk-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="tk-two">${K.handoff('tk-card tk-inc', `<header class="tk-h"><b>Phiếu xử lý sự cố</b><small>${esc(CASE.handoff.subject)} · gửi ${esc(CASE.managerShort)}</small></header>
        <p class="tk-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="tk-alert"><b>📞 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất xử lý')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'tk-btn')}`)}
      <aside class="tk-card tk-side"><p class="tk-kick">NHẬT KÝ XỬ LÝ</p><ol class="tk-log">${[...S.picks.map(x => ['Nhận định', x]), S.post && ['Báo khách', S.post], ...S.channels.map(x => ['Hành động', x]), ...S.kpis.map(x => ['Theo dõi', x])].filter(Boolean).map(([k, v]) => `<li><small>${k}</small>${esc(v)}</li>`).join('') || '<li>—</li>'}</ol></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    tracking: { css: '/workspace/skins/tracking.css', render: M => `<div class="tk">${top(M)}${nav(M)}<div class="tk-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
