// Giao diện Sales Operations: bàn dự báo doanh số (forecast desk). Thanh bước dạng dải quý, bảng giai đoạn thành các cột
// giai đoạn đặt cạnh nhau (mỗi cột hai thanh cùng thang theo hai cột số của bảng), hàng Tổng tách thành dải tóm tắt; ghi chú dạng thẻ kiểm tra CRM.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*(?:,\d+)?)\s*$/); return m ? +m[1].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  function stages(M, src) {
    const h = src.head ?? [], all = (src.rows ?? []).filter(r => r[0]);
    const rows = all.filter(r => !/^tổng/i.test(r[0])), tot = all.find(r => /^tổng/i.test(r[0]));
    if (h.length < 3 || rows.length < 2) return '';
    const cols = h.map((_, j) => j).filter(j => j > 0 && rows.every(r => num(r[j]) != null));
    const pcts = h.map((_, j) => j).filter(j => j > 0 && rows.every(r => /%/.test(r[j])));
    if (!cols.length) return '';
    const mx = Math.max(...rows.flatMap(r => cols.map(j => num(r[j]))));
    return `<div class="qt-wrap"><p class="qt-leg">${cols.map((j, k) => `<span class="qt-s${k}" aria-hidden="true"></span>${M.esc(h[j])}`).join('')}</p>
      <div class="qt-cols">${rows.map(r => `<div class="qt-col"><div class="qt-bars" aria-hidden="true">${cols.map((j, k) => `<i class="qt-s${k}" style="height:${num(r[j]) / mx * 100}%"></i>`).join('')}</div><div class="qt-vals">${cols.map((j, k) => `<b class="qt-t${k}">${M.esc(r[j])}</b>`).join('')}</div><p>${M.esc(r[0])}</p>${pcts.map(j => `<small>${M.esc(h[j])}: <b>${M.esc(r[j])}</b></small>`).join('')}</div>`).join('')}</div>
      ${tot ? `<div class="qt-tot"><span>${M.esc(tot[0])}</span>${cols.map((j, k) => `<span class="qt-t${k}">${M.esc(h[j])}: <b>${M.esc(tot[j] ?? '')}</b></span>`).join('')}</div>` : ''}</div>`;
  }
  const checks = (M, src) => src.facts?.length ? `<div class="qt-checks">${src.facts.map((f, i) => `<article><span aria-hidden="true">${i + 1}</span><p>${M.esc(f)}</p></article>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) return (stages(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return checks(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="qt-top"><div class="qt-q" aria-hidden="true"><span>Q1</span></div><div class="qt-app"><small>BÀN DỰ BÁO DOANH SỐ · CRM</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="qt-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="qt-nav" aria-label="Các bước">${K.steps(M, 'qt-step', (id, l, i, ok) => `<span class="qt-wk">${ok ? '✓' : 'T' + (i + 1)}</span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="qt-two"><section class="qt-card"><p class="qt-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở pipeline →', 'qt-btn')}</section>
      <aside class="qt-card qt-steps" aria-label="Quy trình dự báo"><p class="qt-kick">QUY TRÌNH DỰ BÁO</p>${['Làm sạch dữ liệu', 'Đối chiếu giai đoạn', 'Áp tỷ lệ chốt', 'Rà soát cùng đội', 'Trình Ban Giám đốc'].map((x, i) => `<div><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="qt-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="qt-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'qt-src')).join('')}</div>
      <section class="qt-card">${cur ? `<header class="qt-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="qt-empty"><span aria-hidden="true">▥</span><p>Chọn một báo cáo ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="qt-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'qt-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="qt-card"><header class="qt-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'qt-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'qt-p', (p, i, on) => `<span class="qt-mk" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="qt-actions">${K.next(M, 'post', 'Viết email đội →', 'qt-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="qt-two">${K.form('qt-card qt-ed', `<header class="qt-eh"><b>Email gửi đội</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="qt-card qt-side"><p class="qt-kick">XEM TRƯỚC</p>${P.preview()}<div class="qt-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc cải thiện →', 'qt-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('qt-plan',
      `<fieldset class="qt-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="qt-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'qt-a', (id, l, on) => `<span class="qt-mk" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="qt-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="qt-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'qt-k', (id, l, on) => `<span class="qt-dial" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="qt-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'qt-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="qt-two">${K.handoff('qt-card qt-final', `<header class="qt-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="qt-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="qt-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'qt-btn')}`)}
      <aside class="qt-card qt-side qt-memo"><p class="qt-kick">GHI CHÚ DỰ BÁO</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Cải thiện quy trình', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    quota: { css: '/workspace/skins/quota.css', render: M => `<div class="qt">${top(M)}${nav(M)}<div class="qt-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
