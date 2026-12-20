// Giao diện Employee Relations: hồ sơ xử lý kiến nghị tập thể. Tài liệu kiến nghị hiện như tờ đơn có dấu số chữ ký (lấy từ meta),
// bảng chấm công thành dòng có số đầu dòng và thanh cùng thang; quy định thành điều khoản; ghi chú khác thành biên bản đánh số.
(() => {
  const K = window.VVKit;
  const lead = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*)/); return m ? +m[1].replace(/\./g, '') : null; };

  function rows(M, src) {
    const h = src.head ?? [], R = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || R.length < 2 || R.some(r => lead(r[1]) == null)) return '';
    const mx = Math.max(...R.map(r => lead(r[1])), 1);
    return `<div class="dl-rows">${R.map(r => `<div class="dl-r"><p>${M.esc(r[0])}</p><div class="dl-bar" aria-hidden="true"><i style="width:${Math.max(lead(r[1]) / mx * 100, .8)}%"></i></div><b>${M.esc(r[1])}</b></div>`).join('')}<small class="dl-cap">${M.esc(h[1])}</small></div>`;
  }
  function petition(M, src) {
    const n = String(src.meta ?? '').match(/(\d+)\s*chữ ký/);
    if (!n || !src.facts?.length) return '';
    return `<div class="dl-pet"><div class="dl-stamp" aria-hidden="true"><b>${M.esc(n[1])}</b><small>chữ ký</small></div><p class="dl-pt">ĐƠN KIẾN NGHỊ</p><ol>${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ol></div>`;
  }
  const minutes = (M, src) => src.facts?.length ? `<ol class="dl-min">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (rows(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return petition(M, src) || minutes(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="dl-top"><div class="dl-seal" aria-hidden="true">⚖</div><div class="dl-app"><small>QUAN HỆ LAO ĐỘNG · HỒ SƠ KIẾN NGHỊ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="dl-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="dl-nav" aria-label="Các bước">${K.steps(M, 'dl-step', (id, l, i, ok) => `<span class="dl-tab">${ok ? '✓' : 'Mục ' + (i + 1)}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dl-two"><section class="dl-card"><p class="dl-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ →', 'dl-btn')}</section>
      <aside class="dl-card dl-steps" aria-label="Trình tự xử lý"><p class="dl-kick">TRÌNH TỰ XỬ LÝ</p>${['Tiếp nhận', 'Xác minh số liệu', 'Đối chiếu quy định', 'Đối thoại', 'Cam kết & theo dõi'].map((x, i) => `<div><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="dl-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="dl-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'dl-src')).join('')}</div>
      <section class="dl-card">${cur ? `<header class="dl-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="dl-empty"><span aria-hidden="true">⚖</span><p>Chọn một tài liệu ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="dl-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'dl-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="dl-card"><header class="dl-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'dl-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dl-p', (p, i, on) => `<span class="dl-box" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="dl-actions">${K.next(M, 'post', 'Viết email →', 'dl-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="dl-two">${K.form('dl-card dl-ed', `<header class="dl-eh"><b>Email đề xuất xử lý</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="dl-card dl-side"><p class="dl-kick">XEM TRƯỚC</p>${P.preview()}<div class="dl-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hành động →', 'dl-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('dl-plan',
      `<fieldset class="dl-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="dl-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'dl-a', (id, l, on) => `<span class="dl-art" aria-hidden="true">${on ? '✓' : (i + 1) + '.'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="dl-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="dl-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'dl-k', (id, l, on) => `<span class="dl-box" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="dl-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'dl-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="dl-two">${K.handoff('dl-card dl-final', `<header class="dl-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="dl-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="dl-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'dl-btn')}`)}
      <aside class="dl-card dl-side dl-sum"><p class="dl-kick">DỰ THẢO BIÊN BẢN ĐỐI THOẠI</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Hành động', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    dialogue: { css: '/workspace/skins/dialogue.css', render: M => `<div class="dl">${top(M)}${nav(M)}<div class="dl-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
