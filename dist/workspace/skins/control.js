// Giao diện Internal Control: ma trận rủi ro – kiểm soát (RCM). Tài liệu mô tả quy trình vẽ thành sơ đồ bước nối tiếp,
// bảng phát hiện thành dòng có thanh số phiếu trên cùng thang (giá trị giữ nguyên chữ), ghi chú dạng sổ ghi nhận đánh mã.
(() => {
  const K = window.VVKit;
  const int = t => { const m = String(t ?? '').match(/^\s*(\d{1,3}(?:\.\d{3})+|\d+)\s*$/); return m ? +m[1].replace(/\./g, '') : null; };

  function findings(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 2 || rows.some(r => int(r[1]) == null)) return '';
    const mx = Math.max(...rows.map(r => int(r[1])));
    return `<div class="ic-find"><div class="ic-fh"><span>${M.esc(h[0])}</span><span>${M.esc(h[1])}</span>${h[2] ? `<span>${M.esc(h[2])}</span>` : ''}</div>${rows.map((r, i) => `<div class="ic-fr"><p><code>R${i + 1}</code>${M.esc(r[0])}</p><div class="ic-cnt"><div aria-hidden="true"><i style="width:${int(r[1]) / mx * 100}%"></i></div><b>${M.esc(r[1])}</b></div>${h[2] ? `<span class="ic-v">${M.esc(r[2] ?? '')}</span>` : ''}</div>`).join('')}</div>`;
  }
  const flow = (M, src) => /quy trình/i.test(src.title) && src.facts?.length ? `<ol class="ic-flow">${src.facts.map((f, i) => `<li><span aria-hidden="true">Bước ${i + 1}</span><p>${M.esc(f)}</p></li>`).join('')}</ol>` : '';
  const ledger = (M, src) => src.facts?.length ? `<ol class="ic-ledger">${src.facts.map((f, i) => `<li><code>${M.esc(src.id.slice(0, 3).toUpperCase())}-${String(i + 1).padStart(2, '0')}</code><p>${M.esc(f)}</p></li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (findings(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return flow(M, src) || ledger(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="ic-top"><div class="ic-shield" aria-hidden="true"></div><div class="ic-app"><small>KIỂM SOÁT NỘI BỘ · MA TRẬN RỦI RO – KIỂM SOÁT</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ic-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ic-nav" aria-label="Các bước">${K.steps(M, 'ic-step', (id, l, i, ok) => `<code>${ok ? '✓' : 'C' + (i + 1)}</code><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ic-two"><section class="ic-card"><p class="ic-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ rà soát →', 'ic-btn')}</section>
      <aside class="ic-card ic-rcm" aria-label="Khung ma trận"><p class="ic-kick">KHUNG MA TRẬN</p><div class="ic-mx"><span>Rủi ro</span><span>Kiểm soát hiện có</span><span>Khoảng trống</span><span>Đề xuất</span>${Array.from({ length: 8 }, () => '<i></i>').join('')}</div></aside></div><div class="ic-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ic-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<code>WP-${i + 1}</code>${esc(s.title)}`, 'ic-src')).join('')}</div>
      <section class="ic-card">${cur ? `<header class="ic-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="ic-empty"><span aria-hidden="true">⌘</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ic-actions">${K.next(M, 'evp', 'Ghi điểm yếu →', 'ic-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ic-card"><header class="ic-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ic-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ic-p', (p, i, on) => `<code class="ic-id" aria-hidden="true">${on ? '✓' : 'W' + (i + 1)}</code><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ic-actions">${K.next(M, 'post', 'Viết email →', 'ic-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ic-two">${K.form('ic-card ic-ed', `<header class="ic-eh"><b>Email gửi chủ quy trình</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ic-card ic-side"><p class="ic-kick">XEM TRƯỚC</p>${P.preview()}<div class="ic-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn kiểm soát →', 'ic-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ic-plan',
      `<fieldset class="ic-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ic-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'ic-a', (id, l, on) => `<code class="ic-id" aria-hidden="true">${on ? '✓' : 'K' + (i + 1)}</code><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ic-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ic-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ic-k', (id, l, on) => `<span class="ic-sw" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ic-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'ic-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ic-two">${K.handoff('ic-card ic-final', `<header class="ic-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ic-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ic-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ic-btn')}`)}
      <aside class="ic-card ic-side ic-rep"><p class="ic-kick">BÁO CÁO RÀ SOÁT</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Điểm yếu', S.picks], ['Kiểm soát đề xuất', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    control: { css: '/workspace/skins/control.css', render: M => `<div class="ct">${top(M)}${nav(M)}<div class="ic-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
