// Giao diện Rủi ro thị trường: màn hình giám sát hạn mức. Ô chỉ số dạng đồng hồ đo so với ngưỡng chính sách,
// bảng cảnh báo, email, lệnh xử lý dạng danh sách kiểm soát và báo cáo gửi Uỷ ban rủi ro. Mô phỏng, không phải khuyến nghị đầu tư.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  // Mỗi hàng: tên, số liệu, ngưỡng → thanh đo có vạch ngưỡng (nếu có số ngưỡng).
  function meters(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 2 || rows.some(r => num(r[1]) == null)) return '';
    const it = h.findIndex(x => /ngưỡng|hạn mức/i.test(x));
    return `<div class="lm-tiles">${rows.map(r => {
      const v = num(r[1]), raw = it >= 0 ? r[it] : '', t = raw ? num(raw) : null, pct = /%/.test(r[1]);
      const mx = pct && t == null ? 100 : Math.max(v, t ?? 0) * 1.25 || 1;
      return `<div class="lm-tile"><p>${M.esc(r[0])}</p><b>${M.esc(r[1])}</b>
        <div class="lm-gauge" aria-hidden="true"><i style="width:${Math.min(100, v / mx * 100)}%"></i>${t != null ? `<s style="left:${t / mx * 100}%"></s>` : ''}</div>
        <small>${raw ? M.esc(raw) : '&nbsp;'}</small></div>`; }).join('')}</div>`;
  }
  const top = M => `<header class="lm-top"><div class="lm-pulse" aria-hidden="true"><svg viewBox="0 0 60 20"><polyline points="0,12 12,12 16,4 22,18 27,10 34,12 60,12"/></svg></div><div class="lm-app"><small>RỦI RO THỊ TRƯỜNG · GIÁM SÁT HẠN MỨC</small><b>${M.esc(M.CASE.brief.subject)}</b></div>
    <span class="lm-sim">Mô phỏng · không phải khuyến nghị đầu tư</span><span class="lm-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="lm-nav" aria-label="Các bước">${K.steps(M, 'lm-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc, CASE } = M;
    return `<div class="lm-two"><section class="lm-card"><p class="lm-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở màn hình giám sát →', 'lm-btn')}</section>
      <aside class="lm-card lm-feed"><p class="lm-kick">NGUỒN DỮ LIỆU</p>${CASE.sources.map(s => `<div><span class="${M.s.read[s.id] ? 'on' : ''}" aria-hidden="true"></span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></div>`).join('')}</aside></div><div class="lm-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur && cur.rows ? meters(M, cur) : '';
    return `${M.errorBox('data')}<div class="lm-desk"><nav class="lm-rail" aria-label="Màn hình">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="lm-led" aria-hidden="true"></span><span>${esc(s.title)}</span>`, 'lm-src')).join('')}</nav>
      <section class="lm-card lm-screen">${cur ? `<header class="lm-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="lm-empty"><span aria-hidden="true">📈</span><p>Chọn một màn hình bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="lm-actions">${K.next(M, 'evp', 'Chọn phát hiện →', 'lm-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="lm-card"><header class="lm-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'lm-alerts', CASE.pillars.map((p, i) => K.pick(M, p, i, 'lm-al', (p, i, on) => `<span class="lm-sev" aria-hidden="true">${on ? '◆' : '◇'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="lm-actions">${K.next(M, 'post', 'Viết email →', 'lm-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="lm-two">${K.form('lm-card lm-mail', `<header class="lm-h"><b>Email cảnh báo rủi ro</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="lm-card lm-side"><p class="lm-kick">XEM TRƯỚC</p>${P.preview()}<div class="lm-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hành động →', 'lm-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('lm-plan',
      `<fieldset class="lm-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="lm-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'lm-act', (id, l, on) => `<span class="lm-no">A${i + 1}</span><span>${esc(l)}</span><span class="lm-st">${on ? 'Đã chọn' : 'Chờ'}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="lm-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="lm-kps">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'lm-kp', (id, l, on) => `<span class="lm-mini" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="lm-actions">${K.next(M, 'handoff', 'Gửi báo cáo →', 'lm-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="lm-two">${K.handoff('lm-card lm-final', `<header class="lm-h"><b>Báo cáo gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="lm-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="lm-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Kết luận của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'lm-btn')}`)}
      <aside class="lm-card lm-side lm-rep"><p class="lm-kick">TÓM TẮT CHO UỶ BAN RỦI RO</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Hành động', S.channels], ['Giám sát', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    limits: { css: '/workspace/skins/limits.css', render: M => `<div class="lm">${top(M)}${nav(M)}<div class="lm-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
