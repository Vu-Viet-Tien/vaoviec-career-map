// Giao diện Internal Communications: bảng tin nội bộ. Thanh bước dạng tab bìa hồ sơ, tài liệu dạng giấy ghim trên bảng tin,
// khảo sát nhanh thành thanh % (một ô có nhiều kênh thì tách từng kênh); ghi chú thành tờ giấy ghim màu; kênh & hoạt động dạng lịch phát tin.
(() => {
  const K = window.VVKit;
  // "Trưởng ca 46%, Zalo nhóm ca 38%, email 6%" → [{l:'Trưởng ca', v:46}, ...]; "58%" → [{l:'', v:58}]
  const parts = t => String(t ?? '').split(/[,;]\s*/).map(x => { const m = x.match(/^(.*?)\s*\(?(\d+(?:,\d+)?)\s*%\)?\s*$/); return m ? { l: m[1].trim(), v: +m[2].replace(',', '.') } : null; });

  function pulse(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length !== 2 || rows.length < 2) return '';
    const P = rows.map(r => parts(r[1]));
    if (P.some(a => a.some(x => x == null))) return '';
    return `<div class="bt-pulse">${rows.map((r, i) => `<div class="bt-q"><p>${M.esc(r[0])}</p>${P[i].map(x => `<div class="bt-bar"><span>${M.esc(x.l)}</span><div aria-hidden="true"><i style="width:${x.v}%"></i></div><b>${M.esc(String(x.v).replace('.', ','))}%</b></div>`).join('')}</div>`).join('')}</div>`;
  }
  const notes = (M, src) => src.facts?.length ? `<div class="bt-board">${src.facts.map((f, i) => `<article class="bt-note bt-n${i % 4}"><span class="bt-pin" aria-hidden="true"></span><p>${M.esc(f)}</p></article>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) return (pulse(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return notes(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="bt-top"><div class="bt-ico" aria-hidden="true"><i></i><i></i></div><div class="bt-app"><small>BẢNG TIN NỘI BỘ · SOẠN THÔNG BÁO</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="bt-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="bt-nav" aria-label="Các bước">${K.steps(M, 'bt-step', (id, l, i, ok) => `${ok ? '<span class="bt-ok" aria-hidden="true">✓</span>' : `<span class="bt-i">${i + 1}</span>`}${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="bt-two"><section class="bt-card bt-paper"><span class="bt-tape" aria-hidden="true"></span><p class="bt-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở tài liệu →', 'bt-btn')}</section>
      <aside class="bt-card bt-flow" aria-label="Thứ tự truyền thông"><p class="bt-kick">THỨ TỰ TRUYỀN THÔNG</p>${['Người cần biết trước', 'Thông điệp chính', 'Kênh phát tin', 'Hỏi đáp', 'Đo hiểu đúng'].map((x, i) => `<div><b>${i + 1}</b>${x}</div>`).join('')}</aside></div><div class="bt-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="bt-docs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<span aria-hidden="true">${s.rows ? '▦' : s.quotes ? '⎘' : '≡'}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta ?? '')}</small></span>`, 'bt-src')).join('')}</div>
      <section class="bt-card">${cur ? `<header class="bt-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="bt-empty"><span aria-hidden="true">📌</span><p>Chọn một tài liệu ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="bt-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'bt-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="bt-card"><header class="bt-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'bt-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'bt-p', (p, i, on) => `<span class="bt-tack" aria-hidden="true"></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="bt-actions">${K.next(M, 'post', 'Soạn thông báo →', 'bt-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="bt-two">${K.form('bt-card bt-ed', `<header class="bt-eh"><b>THÔNG BÁO</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Kênh', 'Chọn kênh…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="bt-card bt-side"><p class="bt-kick">XEM TRƯỚC</p>${P.preview()}<div class="bt-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn kênh & hoạt động →', 'bt-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('bt-plan',
      `<fieldset class="bt-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="bt-sched">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'bt-a', (id, l, on) => `<span class="bt-slot" aria-hidden="true">${on ? '✓' : String.fromCharCode(65 + i)}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="bt-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="bt-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'bt-k', (id, l, on) => `<span class="bt-box" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="bt-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'bt-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="bt-two">${K.handoff('bt-card bt-final', `<header class="bt-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="bt-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="bt-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'bt-btn')}`)}
      <aside class="bt-card bt-side bt-plan1"><p class="bt-kick">KẾ HOẠCH TRUYỀN THÔNG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Kênh & hoạt động', S.channels], ['Đo lường', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    bulletin: { css: '/workspace/skins/bulletin.css', render: M => `<div class="bt">${top(M)}${nav(M)}<div class="bt-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
