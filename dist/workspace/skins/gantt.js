// Giao diện Điều phối dự án: bảng Gantt (vẽ từ cột "Chậm"/"đường găng"), bảng Kanban cho phương án,
// thẻ RAG cho chỉ số và báo cáo tình trạng dự án có đèn xanh/vàng/đỏ.
(() => {
  const K = window.VVKit;
  const num = t => +(String(t).match(/\d+/) ?? [0])[0];
  function gantt(M, src) {
    const h = src.head ?? [], di = h.findIndex(x => /chậm/i.test(x)), ci = h.findIndex(x => /găng/i.test(x));
    if (di < 0) return '';
    const max = Math.max(...src.rows.map(r => num(r[di]) + (ci >= 0 ? num((r[ci].match(/dư (\d+)/) ?? [])[1] ?? 0) : 0)), 1) + 2;
    return `<div class="gt-chart" role="img" aria-label="Biểu đồ Gantt mức chậm của từng đầu việc"><div class="gt-scale">${Array.from({ length: 5 }, (_, i) => `<span>${Math.round(max * i / 4)} ngày</span>`).join('')}</div>
      ${src.rows.map(r => { const d = num(r[di]), slack = ci >= 0 ? num((r[ci].match(/dư (\d+)/) ?? [])[1] ?? 0) : 0, crit = ci >= 0 && /^có/i.test(r[ci]);
        return `<div class="gt-row ${crit ? 'crit' : ''}"><div class="gt-lbl"><b>${M.esc(r[0])}</b><small>${M.esc(r[1] ?? '')}${crit ? ' · đường găng' : ''}</small></div><div class="gt-track"><span class="gt-delay" style="width:${d / max * 100}%">${d ? d + ' ngày chậm' : 'đúng hạn'}</span>${slack ? `<span class="gt-slack" style="width:${slack / max * 100}%">dư ${slack}</span>` : ''}</div></div>`; }).join('')}
      <p class="gt-key"><i class="k1"></i>Chậm trên đường găng <i class="k2"></i>Chậm ngoài đường găng <i class="k3"></i>Thời gian dự trữ</p></div>`;
  }
  const top = M => `<header class="gt-top"><div class="gt-proj"><span class="gt-ic">▦</span><div><small>DỰ ÁN</small><b>${M.esc(M.CASE.brief.subject)}</b></div></div>
    <div class="gt-pills"><span class="gt-pill red">● Rủi ro tiến độ</span><span class="gt-pill">Hạn báo cáo <b>${M.esc(M.CASE.deadline)}</b></span></div></header>`;
  const nav = M => `<nav class="gt-nav" aria-label="Các bước">${K.steps(M, 'gt-step', (id, l, i, ok) => `<span class="gt-chk">${ok ? '✓' : ''}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="gt-two"><section class="gt-card"><p class="gt-kick">NHIỆM VỤ TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng tiến độ →', 'gt-btn')}</section>
      <aside class="gt-card gt-milestones"><p class="gt-kick">MỐC CHÍNH</p><ol><li class="done"><b>Khởi động dự án</b><small>Hoàn thành</small></li><li class="now"><b>Báo cáo tiến độ</b><small>${esc(M.CASE.deadline)}</small></li><li><b>Chốt phương án</b><small>Sau khi bạn đề xuất</small></li><li><b>Khai trương</b><small>Đang có rủi ro</small></li></ol></aside></div><div class="gt-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="gt-srcs" role="tablist" aria-label="Nguồn dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="gt-chk">${M.s.read[s.id] ? '✓' : ''}</span><span>${esc(s.title)}</span>`, 'gt-src')).join('')}</div>
      <section class="gt-card">${cur ? `<header class="gt-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && gantt(M, cur) || K.srcBody(M, cur)}` : `<div class="gt-empty"><span>▦</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length} đã xem).</p></div>`}</section>
      <div class="gt-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'gt-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<section class="gt-card"><header class="gt-h"><b>${esc(UI.pick.summary)} · ${n}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'gt-issues', CASE.pillars.map((p, i) => K.pick(M, p, i, 'gt-issue', (p, i, on) => `<span class="gt-id">#${String(101 + i)}</span><span class="gt-it"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span><span class="gt-flag">${on ? 'ĐÃ CHỌN' : 'Chọn'}</span>`)).join(''))}</section>
      <div class="gt-actions">${K.next(M, 'post', 'Viết email cập nhật →', 'gt-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="gt-two">${K.form('gt-card gt-mail', `<header class="gt-h"><b>Email cập nhật dự án</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="gt-card gt-side"><p class="gt-kick">XEM TRƯỚC</p>${P.preview()}<div class="gt-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên bảng phương án →', 'gt-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    const card = (c, i) => K.planOpt(M, 'plan-channel', c, 'gt-kcard', (id, l, on) => `<span class="gt-tag">${on ? 'Làm' : 'Tồn đọng'}</span><span>${esc(l)}</span>`);
    return `${M.errorBox('plan')}${K.plan('gt-plan',
      `<fieldset class="gt-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="gt-board"><div class="gt-col"><h3>Các phương án <small>bấm để chuyển sang “Sẽ làm”</small></h3>${CASE.planChannels.map(card).join('')}</div></div></fieldset>`,
      `<fieldset class="gt-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="gt-rags">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'gt-rag', (id, l, on) => `<span class="gt-lights" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="gt-actions">${K.next(M, 'handoff', 'Lập báo cáo tình trạng →', 'gt-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    const row = (c, k, v) => `<tr><td><span class="gt-dot ${c}"></span></td><th>${esc(k)}</th><td>${v.length ? v.map(esc).join('<br>') : '<em>chưa có</em>'}</td></tr>`;
    return K.missing(M) + `<div class="gt-two">${K.handoff('gt-card gt-report', `<header class="gt-h"><b>Báo cáo tình trạng · ${esc(CASE.handoff.subject)}</b><small>Gửi ${esc(CASE.managerShort)}</small></header>
        <p class="gt-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="gt-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi báo cáo', 'gt-btn')}`)}
      <aside class="gt-card gt-side"><p class="gt-kick">TÌNH TRẠNG</p><table class="gt-status">${row('r', 'Nhận định', S.picks)}${row('a', 'Truyền thông', S.post ? [S.post] : [])}${row('g', 'Phương án', S.channels)}${row('g', 'Theo dõi', S.kpis)}</table></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    gantt: { css: '/workspace/skins/gantt.css', render: M => `<div class="gt">${top(M)}${nav(M)}<div class="gt-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
