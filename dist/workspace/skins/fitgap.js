// Giao diện ERP Consulting: bảng phân tích fit-gap của dự án triển khai ERP. Thanh bước dạng breadcrumb giai đoạn dự án,
// bảng nhóm yêu cầu thành dải chia phần theo số yêu cầu (hàng có số bằng tổng các hàng khác tách riêng thành dòng tổng);
// ghi chú có ngày thành mốc lịch dự án; ghi chú khác dạng danh sách vấn đề mở.
(() => {
  const K = window.VVKit;
  const lead = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*)/); return m ? +m[1].replace(/\./g, '') : null; };

  function seg(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 3 || rows.some(r => lead(r[1]) == null)) return '';
    const v = rows.map(r => lead(r[1]));
    const ti = v.findIndex((x, i) => x === v.reduce((a, b, j) => j === i ? a : a + b, 0));
    const parts = rows.filter((_, i) => i !== ti), tot = ti >= 0 ? rows[ti] : null, sum = parts.reduce((a, r) => a + lead(r[1]), 0);
    return `<div class="fg-seg"><div class="fg-strip" aria-hidden="true">${parts.map((r, i) => `<span class="fg-c${i % 4}" style="flex:${lead(r[1])}"><b>${M.esc(r[1])}</b></span>`).join('')}</div>
      <div class="fg-legend">${parts.map((r, i) => `<div><i class="fg-c${i % 4}" aria-hidden="true"></i><p><b>${M.esc(r[1])}</b> · ${M.esc(r[0])}</p>${h[2] ? `<small>${M.esc(h[2])}: ${M.esc(r[2] ?? '')}</small>` : ''}</div>`).join('')}</div>
      ${tot ? `<div class="fg-tot"><span>${M.esc(tot[0])}</span><b>${M.esc(tot[1])}</b>${h[2] ? `<span>${M.esc(h[2])}: <b>${M.esc(tot[2] ?? '')}</b></span>` : ''}</div>` : `<p class="fg-sum">Tổng: ${sum}</p>`}</div>`;
  }
  function dates(M, src) {
    const d = (src.facts ?? []).flatMap(f => [...String(f).matchAll(/(\d{1,2}\/\d{1,2})/g)].map(m => m[1]));
    return d.length >= 2 ? `<div class="fg-ms">${d.map((x, i) => `<span><small>M${i + 1}</small>${M.esc(x)}</span>`).join('<i aria-hidden="true">›</i>')}</div>` : '';
  }
  const issues = (M, src) => src.facts?.length ? `<ul class="fg-iss">${src.facts.map((f, i) => `<li><code>#${100 + i + 1}</code><p>${M.esc(f)}</p></li>`).join('')}</ul>` : '';
  function body(M, src) {
    if (src.rows) return (seg(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return dates(M, src) + (issues(M, src) || K.srcBody(M, src));
  }

  const top = M => `<header class="fg-top"><div class="fg-cube" aria-hidden="true"><i></i><i></i><i></i></div><div class="fg-app"><small>DỰ ÁN TRIỂN KHAI ERP · PHÂN TÍCH FIT-GAP</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="fg-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="fg-nav" aria-label="Các bước">${K.steps(M, 'fg-step', (id, l, i, ok) => `${ok ? '<span class="fg-ok" aria-hidden="true">✓</span>' : ''}${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="fg-two"><section class="fg-card"><p class="fg-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ dự án →', 'fg-btn')}</section>
      <aside class="fg-card fg-phases" aria-label="Giai đoạn dự án"><p class="fg-kick">GIAI ĐOẠN DỰ ÁN</p>${['Khảo sát', 'Fit-gap', 'Cấu hình', 'Kiểm thử người dùng', 'Chuyển dữ liệu', 'Chạy chính thức'].map((x, i) => `<div><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="fg-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="fg-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'fg-src')).join('')}</div>
      <section class="fg-card">${cur ? `<header class="fg-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="fg-empty"><span aria-hidden="true">⧉</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="fg-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'fg-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="fg-card"><header class="fg-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'fg-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'fg-p', (p, i, on) => `<span class="fg-chk" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="fg-actions">${K.next(M, 'post', 'Viết email khách →', 'fg-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="fg-two">${K.form('fg-card fg-ed', `<header class="fg-eh"><b>Email chốt phạm vi</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="fg-card fg-side"><p class="fg-kick">XEM TRƯỚC</p>${P.preview()}<div class="fg-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn phạm vi →', 'fg-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('fg-plan',
      `<fieldset class="fg-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="fg-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'fg-a', (id, l, on) => `<code aria-hidden="true">${on ? '✓' : 'WP' + (i + 1)}</code><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="fg-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="fg-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'fg-k', (id, l, on) => `<span class="fg-chk" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="fg-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'fg-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="fg-two">${K.handoff('fg-card fg-final', `<header class="fg-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="fg-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="fg-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'fg-btn')}`)}
      <aside class="fg-card fg-side fg-sum"><p class="fg-kick">BIÊN BẢN CHỐT PHẠM VI</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Phạm vi', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    fitgap: { css: '/workspace/skins/fitgap.css', render: M => `<div class="fg">${top(M)}${nav(M)}<div class="fg-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
