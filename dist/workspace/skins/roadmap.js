// Giao diện Product Operations: bảng tổng hợp phản hồi & lộ trình sản phẩm. Thanh bước dạng cột kanban nhỏ, bảng chủ đề thành
// thẻ chủ đề có thanh số phản hồi trên cùng thang; ghi chú có "N tuần"/"%" được gắn nhãn số dạng sticker, câu gốc giữ nguyên.
(() => {
  const K = window.VVKit;
  const lead = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*)/); return m ? +m[1].replace(/\./g, '') : null; };

  function topics(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 2 || rows.some(r => lead(r[1]) == null)) return '';
    const mx = Math.max(...rows.map(r => lead(r[1])));
    return `<div class="rm-topics">${rows.map((r, i) => `<article class="rm-topic"><span class="rm-pin rm-c${i % 5}" aria-hidden="true"></span><b>${M.esc(r[0])}</b><div class="rm-bar" aria-hidden="true"><i class="rm-c${i % 5}" style="width:${lead(r[1]) / mx * 100}%"></i></div><p><small>${M.esc(h[1])}</small><strong>${M.esc(r[1])}</strong></p>${h[2] ? `<p class="rm-from"><small>${M.esc(h[2])}</small>${M.esc(r[2] ?? '')}</p>` : ''}</article>`).join('')}</div>`;
  }
  function notes(M, src) {
    const f = src.facts ?? [];
    if (!f.length) return '';
    return `<div class="rm-notes">${f.map(x => { const tags = [...String(x).matchAll(/\d+(?:[.,]\d+)*\s*(?:%|tuần|phút|giây|khách|yêu cầu)/g)].map(m => m[0]).slice(0, 5);
      return `<article class="rm-note">${tags.length ? `<div class="rm-tags">${tags.map(t => `<span>${M.esc(t)}</span>`).join('')}</div>` : ''}<p>${M.esc(x)}</p></article>`; }).join('')}</div>`;
  }
  function body(M, src) {
    if (src.rows) return (topics(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return notes(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="rm-top"><div class="rm-app"><small>PHẢN HỒI KHÁCH HÀNG · LỘ TRÌNH QUÝ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="rm-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="rm-nav" aria-label="Các bước">${K.steps(M, 'rm-step', (id, l, i, ok) => `<i aria-hidden="true">${ok ? '✓' : ''}</i><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="rm-two"><section class="rm-card"><p class="rm-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở tổng hợp phản hồi →', 'rm-btn')}</section>
      <aside class="rm-card rm-board" aria-label="Khung lộ trình"><p class="rm-kick">KHUNG LỘ TRÌNH</p><div class="rm-cols">${['Bây giờ', 'Tiếp theo', 'Sau này'].map(x => `<div><b>${x}</b><i></i><i></i></div>`).join('')}</div></aside></div><div class="rm-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="rm-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'rm-src')).join('')}</div>
      <section class="rm-card">${cur ? `<header class="rm-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="rm-empty"><span aria-hidden="true">☰</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="rm-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'rm-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="rm-card"><header class="rm-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'rm-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'rm-p', (p, i, on) => `<span class="rm-pin rm-c${i % 5}" aria-hidden="true"></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="rm-actions">${K.next(M, 'post', 'Viết email họp →', 'rm-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="rm-two">${K.form('rm-card rm-ed', `<header class="rm-eh"><b>Email trước buổi họp ưu tiên</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="rm-card rm-side"><p class="rm-kick">XEM TRƯỚC</p>${P.preview()}<div class="rm-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn cải tiến →', 'rm-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('rm-plan',
      `<fieldset class="rm-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="rm-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'rm-a', (id, l, on) => `<span class="rm-card-ic" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="rm-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="rm-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'rm-k', (id, l, on) => `<span class="rm-card-ic" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="rm-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'rm-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="rm-two">${K.handoff('rm-card rm-final', `<header class="rm-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="rm-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="rm-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'rm-btn')}`)}
      <aside class="rm-card rm-side rm-sum"><p class="rm-kick">TÓM TẮT CHO BUỔI HỌP</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Cải tiến quy trình', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    roadmap: { css: '/workspace/skins/roadmap.css', render: M => `<div class="rm">${top(M)}${nav(M)}<div class="rm-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
