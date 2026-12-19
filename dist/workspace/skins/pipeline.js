// Giao diện Kinh doanh B2B: CRM. Thanh giai đoạn thương vụ, dòng hoạt động (cuộc gọi, khảo sát, tồn kho),
// bảng gói hàng thành thẻ báo giá, ghi chú thương vụ, email báo giá, kế hoạch các bước tiếp theo và đánh giá thương vụ.
(() => {
  const K = window.VVKit;
  const STAGES = ['Tiếp cận', 'Tìm hiểu nhu cầu', 'Đề xuất', 'Đàm phán', 'Chốt'];
  const ICON = { notes: '📞', table: '🏷️', files: '📎' };
  function quotes(M, src) {
    const h = src.head ?? [];
    if (src.rows.length > 5 || h.length < 3) return '';
    return `<div class="pl-quotes">${src.rows.map((r, i) => `<article class="pl-q"><span class="pl-pk">${M.esc(r[0])}</span>${h.slice(1).map((x, j) => `<div class="${j === h.length - 2 ? 'tot' : ''}"><small>${M.esc(x)}</small><b>${M.esc(r[j + 1])}</b></div>`).join('')}</article>`).join('')}</div>`;
  }
  const top = M => { const st = Math.min(3, 1 + Math.floor((M.readCount() + M.chosen().length) / 3));
    return `<header class="pl-top"><div class="pl-acct"><span class="pl-logo">${M.esc((M.CASE.brief.subject.match(/cho\s+(\S+\s?\S*)$/i) ?? [, 'KH'])[1].slice(0, 2).toUpperCase())}</span><div><small>THƯƠNG VỤ</small><b>${M.esc(M.CASE.brief.subject)}</b></div></div><span class="pl-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>
    <div class="pl-stages" aria-label="Giai đoạn thương vụ">${STAGES.map((s, i) => `<span class="${i < st ? 'done' : i === st ? 'now' : ''}">${s}</span>`).join('')}</div>`; };
  const nav = M => `<nav class="pl-nav" aria-label="Các bước">${K.steps(M, 'pl-step', (id, l, i, ok) => `${ok ? '✓ ' : ''}${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="pl-two"><section class="pl-card"><p class="pl-kick">GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Xem hoạt động khách hàng →', 'pl-btn')}</section>
      <aside class="pl-card pl-contact"><span class="pl-av">👤</span><b>Đầu mối khách hàng</b><small>Mọi trao đổi đi qua đầu mối</small><div class="pl-tags"><span>Khách mới</span><span>Doanh nghiệp</span><span>Ưu tiên</span></div></aside></div><div class="pl-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="pl-crm"><aside class="pl-feed" aria-label="Dòng hoạt động">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="pl-ic">${ICON[K.kind(s)] ?? '📄'}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'pl-act')).join('')}</aside>
      <section class="pl-card">${cur ? `<header class="pl-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && quotes(M, cur) || K.srcBody(M, cur)}` : `<div class="pl-empty"><span>💼</span><p>Chọn một hoạt động bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="pl-actions">${K.next(M, 'evp', 'Ghi nhận định →', 'pl-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="pl-card"><header class="pl-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'pl-notes', CASE.pillars.map((p, i) => K.pick(M, p, i, 'pl-note', (p, i, on) => `<span class="pl-pin">${on ? '📌' : '📝'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="pl-actions">${K.next(M, 'post', 'Soạn email đề xuất →', 'pl-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="pl-two">${K.form('pl-card pl-mail', `<header class="pl-h"><b>✉️ Email đề xuất</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="pl-card pl-side"><p class="pl-kick">KHÁCH SẼ NHẬN</p>${P.preview()}<div class="pl-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên các bước tiếp theo →', 'pl-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('pl-plan',
      `<fieldset class="pl-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="pl-tasks">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'pl-task', (id, l, on) => `<span class="pl-cb">${on ? '✓' : ''}</span><span>${esc(l)}</span><span class="pl-who">${on ? 'Bạn' : ''}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="pl-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="pl-tiles">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'pl-tile', (id, l, on) => `<span class="pl-num">${on ? '●' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="pl-actions">${K.next(M, 'handoff', 'Đánh giá thương vụ →', 'pl-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="pl-two">${K.handoff('pl-card pl-review', `<header class="pl-h"><b>Đánh giá thương vụ với ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="pl-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="pl-alert"><b>💬 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'pl-btn')}`)}
      <aside class="pl-card pl-side"><p class="pl-kick">TÓM TẮT THƯƠNG VỤ</p><ul class="pl-sum">${[...S.picks.map(x => '📌 ' + x), S.post && '✉️ ' + S.post, ...S.channels.map(x => '☑ ' + x), ...S.kpis.map(x => '● ' + x)].filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('') || '<li>—</li>'}</ul></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    pipeline: { css: '/workspace/skins/pipeline.css', render: M => `<div class="pl">${top(M)}${nav(M)}<div class="pl-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
