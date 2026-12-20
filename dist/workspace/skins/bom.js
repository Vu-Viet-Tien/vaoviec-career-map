// Giao diện Material Planning: bảng hoạch định vật tư (MRP) của xưởng nội thất. Bảng nhu cầu – tồn – đang về thành thẻ vật tư,
// mỗi thẻ ba thanh trên thang riêng của vật tư đó (đơn vị khác nhau) kèm thời gian giao; ghi chú dạng phiếu kho đánh số.
(() => {
  const K = window.VVKit;
  const lead = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*(?:,\d+)?)/); return m ? +m[1].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  function mats(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2) return '';
    const cols = h.map((_, j) => j).filter(j => j > 0 && rows.every(r => lead(r[j]) != null) && !rows.every(r => /tuần|ngày/.test(r[j])));
    const time = h.findIndex((_, j) => j > 0 && rows.every(r => /tuần|ngày/.test(r[j])));
    if (cols.length < 2) return '';
    return `<div class="bm-mats"><p class="bm-leg">${cols.map((j, k) => `<span class="bm-c${k}" aria-hidden="true"></span>${M.esc(h[j])}`).join('')}</p><div class="bm-grid">${rows.map(r => { const mx = Math.max(...cols.map(j => lead(r[j])), 1);
      return `<article class="bm-m"><header><b>${M.esc(r[0])}</b>${time > 0 ? `<span class="bm-lt" title="${M.esc(h[time])}">⏱ ${M.esc(r[time])}</span>` : ''}</header>${cols.map((j, k) => `<div class="bm-row"><small>${M.esc(h[j])}</small><div aria-hidden="true"><i class="bm-c${k}" style="width:${lead(r[j]) / mx * 100}%"></i></div><b>${M.esc(r[j])}</b></div>`).join('')}</article>`; }).join('')}</div></div>`;
  }
  const slips = (M, src) => src.facts?.length ? `<ol class="bm-slips">${src.facts.map((f, i) => `<li><span aria-hidden="true">PK-${String(i + 1).padStart(2, '0')}</span><p>${M.esc(f)}</p></li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (mats(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return slips(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="bm-top"><div class="bm-ico" aria-hidden="true"><i></i><i></i><i></i></div><div class="bm-app"><small>HOẠCH ĐỊNH VẬT TƯ · MRP</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="bm-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="bm-nav" aria-label="Các bước">${K.steps(M, 'bm-step', (id, l, i, ok) => `<span class="bm-lv">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="bm-two"><section class="bm-card"><p class="bm-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng vật tư →', 'bm-btn')}</section>
      <aside class="bm-card bm-tree" aria-label="Cấu trúc sản phẩm"><p class="bm-kick">CẤU TRÚC SẢN PHẨM</p><div class="bm-root">Thành phẩm</div><div class="bm-kids">${['Khung', 'Bọc', 'Liên kết', 'Đóng gói'].map(x => `<span>${x}</span>`).join('')}</div></aside></div><div class="bm-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="bm-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'bm-src')).join('')}</div>
      <section class="bm-card">${cur ? `<header class="bm-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="bm-empty"><span aria-hidden="true">▦</span><p>Chọn một bảng ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="bm-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'bm-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="bm-card"><header class="bm-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'bm-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'bm-p', (p, i, on) => `<span class="bm-tag" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="bm-actions">${K.next(M, 'post', 'Viết email →', 'bm-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="bm-two">${K.form('bm-card bm-ed', `<header class="bm-eh"><b>Yêu cầu mua vật tư</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="bm-card bm-side"><p class="bm-kick">XEM TRƯỚC</p>${P.preview()}<div class="bm-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc →', 'bm-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('bm-plan',
      `<fieldset class="bm-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="bm-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'bm-a', (id, l, on) => `<span class="bm-po" aria-hidden="true">${on ? '✓' : 'YC-' + (i + 1)}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="bm-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="bm-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'bm-k', (id, l, on) => `<span class="bm-tag" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="bm-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'bm-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="bm-two">${K.handoff('bm-card bm-final', `<header class="bm-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="bm-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="bm-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'bm-btn')}`)}
      <aside class="bm-card bm-side bm-plan1"><p class="bm-kick">KẾ HOẠCH VẬT TƯ</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Việc', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    bom: { css: '/workspace/skins/bom.css', render: M => `<div class="bm">${top(M)}${nav(M)}<div class="bm-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
