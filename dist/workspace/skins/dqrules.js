// Giao diện Data Quality: bảng điều khiển quy tắc kiểm tra dữ liệu. Bảng kết quả quy tắc thành dòng kiểm tra có thanh tỷ lệ
// (thang 0–100%), số lượng và tác động giữ nguyên chữ; ghi chú có giờ dạng hh:mm thành mốc đồng hồ; ghi chú khác dạng sổ điều tra.
(() => {
  const K = window.VVKit;
  const pct = t => { const m = String(t ?? '').match(/(\d+(?:,\d+)?)\s*%/); return m ? +m[1].replace(',', '.') : null; };

  function checks(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    const j = h.findIndex((_, k) => k > 0 && rows.every(r => pct(r[k]) != null));
    if (h.length < 3 || rows.length < 2 || j < 0) return '';
    const rest = h.map((_, k) => k).filter(k => k > 0 && k !== j);
    return `<div class="dq-checks">${rows.map((r, i) => `<article class="dq-row"><header><code>RULE-${String(i + 1).padStart(2, '0')}</code><b>${M.esc(r[0])}</b></header>
      <div class="dq-meter"><div aria-hidden="true"><i style="width:${pct(r[j])}%"></i></div><span>${M.esc(h[j])}: <b>${M.esc(r[j])}</b></span></div>
      <dl>${rest.map(k => `<div><dt>${M.esc(h[k])}</dt><dd>${M.esc(r[k] ?? '')}</dd></div>`).join('')}</dl></article>`).join('')}<p class="dq-scale" aria-hidden="true">Thanh: thang 0–100%</p></div>`;
  }
  function clock(M, src) {
    const t = (src.facts ?? []).flatMap(f => [...String(f).matchAll(/\b(\d{1,2}:\d{2})\b/g)].map(m => m[1]));
    return t.length ? `<div class="dq-clock">${[...new Set(t)].map(x => `<span><i aria-hidden="true">◷</i>${M.esc(x)}</span>`).join('')}</div>` : '';
  }
  const log = (M, src) => src.facts?.length ? `<ol class="dq-log">${src.facts.map(f => `<li><p>${M.esc(f)}</p></li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (checks(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return clock(M, src) + (log(M, src) || K.srcBody(M, src));
  }

  const top = M => `<header class="dq-top"><div class="dq-ok" aria-hidden="true"><i></i><i></i><i></i></div><div class="dq-app"><small>CHẤT LƯỢNG DỮ LIỆU · BẢNG QUY TẮC</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="dq-due"><small>Hạn</small><b>${M.esc(M.CASE.deadline)}</b></div></header>`;
  const nav = M => `<nav class="dq-nav" aria-label="Các bước">${K.steps(M, 'dq-step', (id, l, i, ok) => `<span class="dq-st">${ok ? '✓' : '·'}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dq-two"><section class="dq-card"><p class="dq-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả kiểm tra →', 'dq-btn')}</section>
      <aside class="dq-card dq-dims" aria-label="Các chiều chất lượng"><p class="dq-kick">CÁC CHIỀU CHẤT LƯỢNG</p>${['Đầy đủ', 'Hợp lệ', 'Duy nhất', 'Nhất quán', 'Kịp thời'].map(x => `<span>${x}</span>`).join('')}</aside></div><div class="dq-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="dq-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'dq-src')).join('')}</div>
      <section class="dq-card">${cur ? `<header class="dq-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="dq-empty"><span aria-hidden="true">✓✗</span><p>Chọn một mục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="dq-actions">${K.next(M, 'evp', 'Chọn lỗi ưu tiên →', 'dq-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="dq-card"><header class="dq-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'dq-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dq-p', (p, i, on) => `<span class="dq-st" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="dq-actions">${K.next(M, 'post', 'Viết email →', 'dq-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="dq-two">${K.form('dq-card dq-ed', `<header class="dq-eh"><b>Email gửi chủ dữ liệu</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="dq-card dq-side"><p class="dq-kick">XEM TRƯỚC</p>${P.preview()}<div class="dq-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'dq-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('dq-plan',
      `<fieldset class="dq-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="dq-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'dq-a', (id, l, on) => `<code aria-hidden="true">${on ? '✓' : 'TASK-' + (i + 1)}</code><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="dq-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="dq-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'dq-k', (id, l, on) => `<span class="dq-st" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="dq-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'dq-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="dq-two">${K.handoff('dq-card dq-final', `<header class="dq-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="dq-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="dq-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'dq-btn')}`)}
      <aside class="dq-card dq-side dq-rep"><p class="dq-kick">BÁO CÁO CHẤT LƯỢNG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Lỗi ưu tiên', S.picks], ['Việc xử lý', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    dqrules: { css: '/workspace/skins/dqrules.css', render: M => `<div class="dq">${top(M)}${nav(M)}<div class="dq-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
