// Giao diện Organizational Development: bàn thiết kế tổ chức. Bảng cấp bậc × số người thành sơ đồ tầng (mỗi ô vuông một người,
// tầng trên cùng ở trên), cột quản lý trực tiếp in cạnh tầng; ghi chú thành thẻ có các con số được tách ra dạng nhãn.
(() => {
  const K = window.VVKit;
  const int = t => { const m = String(t ?? '').match(/^\s*(\d+)\s*$/); return m ? +m[1] : null; };

  function tiers(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 3 || rows.some(r => int(r[1]) == null) || Math.max(...rows.map(r => int(r[1]))) > 120) return '';
    return `<div class="og-tree">${rows.map((r, i) => `<div class="og-tier"><div class="og-lv"><span>${i + 1}</span><b>${M.esc(r[0])}</b><small>${M.esc(r[1])} ${M.esc(h[1].toLowerCase())}</small></div><div class="og-ppl og-t${Math.min(i, 4)}" aria-hidden="true">${'<i></i>'.repeat(int(r[1]))}</div>${h[2] ? `<p class="og-span">${r[2] ? `<small>${M.esc(h[2])}</small>${M.esc(r[2])}` : ''}</p>` : ''}</div>`).join('<div class="og-link" aria-hidden="true"></div>')}</div>`;
  }
  function notes(M, src) {
    const f = src.facts ?? [];
    if (!f.length) return '';
    return `<div class="og-notes">${f.map(x => { const tags = [...String(x).matchAll(/\d+(?:[.,]\d+)?\s*(?:%|cấp|ngày|người)|\d+\/\d+/g)].map(m => m[0]).slice(0, 4);
      return `<article>${tags.length ? `<div class="og-tags">${tags.map(t => `<span>${M.esc(t)}</span>`).join('')}</div>` : ''}<p>${M.esc(x)}</p></article>`; }).join('')}</div>`;
  }
  function body(M, src) {
    if (src.rows) return (tiers(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return notes(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="og-top"><div class="og-ico" aria-hidden="true"><i></i><i></i><i></i></div><div class="og-app"><small>THIẾT KẾ TỔ CHỨC · BẢN LÀM VIỆC</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="og-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="og-nav" aria-label="Các bước">${K.steps(M, 'og-step', (id, l, i, ok) => `<span class="og-node">${ok ? '✓' : i + 1}</span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="og-two"><section class="og-card"><p class="og-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ tổ chức →', 'og-btn')}</section>
      <aside class="og-card og-lens" aria-label="Các góc nhìn thiết kế"><p class="og-kick">GÓC NHÌN THIẾT KẾ</p>${['Số cấp', 'Tầm quản lý', 'Quyền quyết định', 'Thời gian của quản lý', 'Con người & giao tiếp'].map(x => `<span>${x}</span>`).join('')}</aside></div><div class="og-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="og-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'og-src')).join('')}</div>
      <section class="og-card">${cur ? `<header class="og-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="og-empty"><span aria-hidden="true">⌘</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="og-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'og-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="og-card"><header class="og-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'og-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'og-p', (p, i, on) => `<span class="og-node" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="og-actions">${K.next(M, 'post', 'Viết email →', 'og-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="og-two">${K.form('og-card og-ed', `<header class="og-eh"><b>Email đề xuất thiết kế</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="og-card og-side"><p class="og-kick">XEM TRƯỚC</p>${P.preview()}<div class="og-bar" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hành động →', 'og-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('og-plan',
      `<fieldset class="og-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="og-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'og-a', (id, l, on) => `<span class="og-node" aria-hidden="true">${on ? '✓' : '+'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="og-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="og-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'og-k', (id, l, on) => `<span class="og-sq" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="og-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'og-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="og-two">${K.handoff('og-card og-final', `<header class="og-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="og-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="og-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'og-btn')}`)}
      <aside class="og-card og-side og-sum"><p class="og-kick">TÓM TẮT THIẾT KẾ</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Hành động', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    orgchart: { css: '/workspace/skins/orgchart.css', render: M => `<div class="og">${top(M)}${nav(M)}<div class="og-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
