// Giao diện Business Analyst: không gian phân tích yêu cầu. Thanh tỷ lệ lý do liên hệ, bản đồ quy trình theo thời gian từng bước,
// ghi chép phỏng vấn dạng giấy note, yêu cầu dạng thẻ backlog, user story, phạm vi sprint dạng bảng kanban và trang tóm tắt.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };
  const TONES = ['#a21caf', '#d946ef', '#f0abfc', '#e9d5ff', '#c4b5fd'];

  // Bảng có cột tỷ lệ % → một thanh 100% xếp chồng.
  function share(M, src) {
    const h = src.head ?? [], ip = h.findIndex(x => /tỷ lệ|%/i.test(x));
    const rows = (src.rows ?? []).filter(r => r[0] && !/^tổng/i.test(r[0]));
    if (ip < 0 || rows.some(r => num(r[ip]) == null)) return '';
    return `<figure class="bl-share"><div class="bl-stack">${rows.map((r, i) => `<i style="width:${num(r[ip])}%;background:${TONES[i % TONES.length]}" title="${M.esc(r[0])}"><em>${M.esc(r[ip])}</em></i>`).join('')}</div>
      <ul>${rows.map((r, i) => `<li><span style="background:${TONES[i % TONES.length]}"></span>${M.esc(r[0])} <b>${M.esc(r[ip])}</b></li>`).join('')}</ul></figure>`;
  }
  // Bảng quy trình có cột thời gian → các bước nối tiếp, thanh dài theo thời gian, nhãn người làm.
  function flow(M, src) {
    const h = src.head ?? [], it = h.findIndex(x => /thời gian/i.test(x)), iw = h.findIndex(x => /ai làm/i.test(x));
    const rows = (src.rows ?? []).filter(r => r[0] && !/^tổng/i.test(r[0]));
    if (it < 0 || rows.length < 2 || rows.some(r => num(r[it]) == null)) return '';
    const tot = rows.reduce((a, r) => a + num(r[it]), 0) || 1;
    return `<figure class="bl-flow"><figcaption>Thời gian theo bước · cộng ${M.esc(String(Math.round(tot * 10) / 10).replace('.', ','))} ngày</figcaption>
      <div class="bl-tl">${rows.map((r, i) => `<div class="bl-stp" style="flex:${Math.max(num(r[it]), tot * .06)}"><span class="bl-dur">${M.esc(r[it])}</span><i></i><b>${i + 1}. ${M.esc(r[0])}</b>${iw >= 0 ? `<small>${M.esc(r[iw])}</small>` : ''}</div>`).join('')}</div></figure>`;
  }
  // Ghi chép phỏng vấn: dòng có trích dẫn thành giấy note.
  function notes(M, src) {
    const f = src.facts ?? [];
    if (!f.some(x => /:\s*["“]/.test(x))) return '';
    return `<div class="bl-notes">${f.map((x, i) => { const m = x.match(/^([^:]{2,40}):\s*(.*)$/);
      return `<div class="bl-note" style="--r:${(i % 3 - 1) * 1.2}deg">${m ? `<b>${M.esc(m[1])}</b><p>${M.esc(m[2])}</p>` : `<p>${M.esc(x)}</p>`}</div>`; }).join('')}</div>`;
  }
  const top = M => `<header class="bl-top"><div class="bl-logo" aria-hidden="true"><i></i><i></i><i></i></div><div class="bl-app"><small>PHÂN TÍCH NGHIỆP VỤ · ${M.esc(M.CASE.id)}</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="bl-sprint">Sprint planning</span><span class="bl-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="bl-nav" aria-label="Các bước">${K.steps(M, 'bl-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="bl-two"><section class="bl-card"><p class="bl-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở tài liệu phân tích →', 'bl-btn')}</section>
      <aside class="bl-card bl-tmpl"><p class="bl-kick">MẪU USER STORY</p><p><b>Là</b> &lt;vai trò&gt;,</p><p><b>tôi muốn</b> &lt;chức năng&gt;</p><p><b>để</b> &lt;giá trị&gt;.</p><hr><p class="bl-gwt"><b>Cho trước</b> … <b>Khi</b> … <b>Thì</b> …</p></aside></div><div class="bl-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? (share(M, cur) || flow(M, cur)) : notes(M, cur)) : '';
    return `${M.errorBox('data')}<div class="bl-desk"><aside class="bl-tree" aria-label="Tài liệu"><p class="bl-kick">TÀI LIỆU</p>${CASE.sources.map(s => K.srcBtn(M, s, `<span class="bl-ic" aria-hidden="true">▤</span><span>${esc(s.title)}</span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'bl-src')).join('')}</aside>
      <section class="bl-card">${cur ? `<header class="bl-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && !cur.rows ? '' : K.srcBody(M, cur)}` : `<div class="bl-empty"><span aria-hidden="true">🗒️</span><p>Chọn một tài liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="bl-actions">${K.next(M, 'evp', 'Chọn yêu cầu cốt lõi →', 'bl-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="bl-card"><header class="bl-h"><b>Backlog · ${esc(UI.pick.summary)} ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'bl-cards', CASE.pillars.map((p, i) => K.pick(M, p, i, 'bl-it', (p, i, on) => `<span class="bl-key">REQ-${101 + i}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="bl-actions">${K.next(M, 'post', 'Viết user story →', 'bl-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="bl-two">${K.form('bl-card bl-story', `<header class="bl-h"><b>User story &amp; tiêu chí nghiệm thu</b><small>${esc(M.UI.write.lead ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="bl-card bl-side"><p class="bl-kick">XEM TRƯỚC</p>${P.preview()}<div class="bl-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chốt phạm vi sprint →', 'bl-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('bl-plan',
      `<fieldset class="bl-card bl-board"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="bl-cols" aria-hidden="true"><span>Backlog</span><span>Bản đầu tiên</span></div><div class="bl-lane">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'bl-tk', (id, l, on) => `<span class="bl-mv" aria-hidden="true">${on ? '⇢ Bản đầu tiên' : 'Backlog'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="bl-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="bl-ms">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'bl-m', (id, l, on) => `<span class="bl-tg" aria-hidden="true">${on ? '◉' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="bl-actions">${K.next(M, 'handoff', 'Gửi tóm tắt →', 'bl-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="bl-two">${K.handoff('bl-card bl-final', `<header class="bl-h"><b>Gửi ${esc(CASE.managerShort)} trước sprint planning</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="bl-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="bl-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'bl-btn')}`)}
      <aside class="bl-card bl-side bl-sum"><p class="bl-kick">TÓM TẮT PHẠM VI</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Yêu cầu cốt lõi', S.picks], ['Bản đầu tiên', S.channels], ['Đo thành công', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    backlog: { css: '/workspace/skins/backlog.css', render: M => `<div class="bl">${top(M)}${nav(M)}<div class="bl-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
