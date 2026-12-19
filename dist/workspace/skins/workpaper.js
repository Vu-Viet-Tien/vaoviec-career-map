// Giao diện Kiểm toán: bìa hồ sơ làm việc (binder) có tab chỉ mục, giấy làm việc kẻ ô với ký hiệu kiểm toán (tick mark),
// điểm phát hiện, thư gửi khách hàng, chương trình kiểm toán có ô ký soát xét, và ghi chú soát xét của trưởng nhóm.
(() => {
  const K = window.VVKit;
  const IDX = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const TICK = ['✓', 'ⓒ', 'ⓥ', '⊕', 'ⓘ', 'Ⓡ'];
  const top = M => `<header class="wp-top"><div class="wp-firm"><span>NA</span><div><b>NOVA Audit</b><small>Hồ sơ kiểm toán · ${M.esc(M.CASE.brief.subject)}</small></div></div>
    <div class="wp-ref"><span>Mã hồ sơ <b>WP-${M.CASE.id.slice(-3)}</b></span><span>Người lập <b>Bạn</b></span><span>Hạn <b>${M.esc(M.CASE.deadline)}</b></span></div></header>`;
  const nav = M => `<nav class="wp-index" aria-label="Chỉ mục hồ sơ">${K.steps(M, 'wp-tab', (id, l, i, ok) => `<b>${IDX[i]}</b><span>${M.esc(l)}</span>${ok ? '<i>✓</i>' : ''}`)}</nav>`;
  const sheet = (M, ref, title, inner, cls = '') => `<section class="wp-sheet ${cls}"><header class="wp-sh"><span class="wp-refbox">${ref}</span><b>${M.esc(title)}</b><span class="wp-sig">Lập: Bạn · Soát xét: ${M.esc(M.CASE.managerShort)}</span></header>${inner}</section>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return sheet(M, 'A-1', 'Kế hoạch & phân công', `<div class="wp-pad"><p class="wp-from">Từ ${esc(b.from)} · ${esc(b.subject)}</p>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}<div class="wp-legend"><b>Ký hiệu:</b> ✓ đã đối chiếu · ⓒ đã xác nhận · ⓥ đã xem chứng từ · ⊕ đã cộng dồn</div>${K.next(M, 'data', 'Mở giấy làm việc →', 'wp-btn')}</div>`) + `<div class="wp-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M), i = CASE.sources.indexOf(cur);
    return `${M.errorBox('data')}<div class="wp-desk"><aside class="wp-list" aria-label="Giấy làm việc">${CASE.sources.map((s, j) => K.srcBtn(M, s, `<span class="wp-ref2">B-${j + 1}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span><i class="wp-tm">${M.s.read[s.id] ? TICK[j % TICK.length] : ''}</i>`, 'wp-item')).join('')}<p>${M.readCount()}/${CASE.sources.length} giấy đã soát</p></aside>
      ${cur ? sheet(M, `B-${i + 1}`, cur.title, `<div class="wp-pad"><p class="wp-meta">${esc(cur.meta)}</p>${K.srcBody(M, cur)}<p class="wp-conc"><span>${TICK[i % TICK.length]}</span> Đã đối chiếu với nguồn. Kết luận ghi ở mục C.</p></div>`, 'grid') : `<section class="wp-sheet wp-empty"><p>Chọn một giấy làm việc bên trái.</p></section>`}</div>
      <div class="wp-actions">${K.next(M, 'evp', 'Ghi điểm phát hiện →', 'wp-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}${sheet(M, 'C-1', `Tổng hợp phát hiện · ${n}/${PICK}`, `<div class="wp-pad"><p class="wp-meta">${esc(UI.pick.lead)}</p>
      ${K.pillars(M, 'wp-finds', CASE.pillars.map((p, i) => K.pick(M, p, i, 'wp-find', (p, i, on) => `<span class="wp-no">${String(i + 1).padStart(2, '0')}</span><span class="wp-ft"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span><span class="wp-mark">${on ? '⚑' : ''}</span>`)).join(''))}</div>`)}
      <div class="wp-actions">${K.next(M, 'post', 'Soạn thư gửi khách hàng →', 'wp-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="wp-two">${K.form('wp-sheet wp-letter', `<header class="wp-sh"><span class="wp-refbox">D-1</span><b>Thư gửi khách hàng</b><span class="wp-sig">${esc(M.UI.write.sender ?? '')}</span></header><div class="wp-pad wp-fields">
      ${P.channel('Kính gửi', 'Chọn người nhận…')}${P.title('V/v')}${P.quote('Đính kèm')}${P.tools()}${P.body(13)}${P.len()}${P.table()}</div>`)}
      <aside class="wp-sheet wp-side"><div class="wp-pad"><p class="wp-kick">BẢN KHÁCH NHẬN</p>${P.preview()}<div class="wp-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chương trình kiểm toán →', 'wp-btn')}</div></aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('wp-plan',
      `<fieldset class="wp-sheet"><legend class="wp-sh"><span class="wp-refbox">E-1</span><b>${esc(P.channelLegend)} · ${s.plan.channels.length}/${MAX_CH}</b></legend><div class="wp-prog"><div class="wp-row head"><span>Bước</span><span>Thủ tục</span><span>Ký</span></div>${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'wp-row', (id, l, on) => `<span>${i + 1}</span><span>${esc(l)}</span><span class="wp-init">${on ? 'BẠN' : ''}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="wp-sheet"><legend class="wp-sh"><span class="wp-refbox">E-2</span><b>${esc(P.kpiLegend)} · ${s.plan.kpis.length}/${KPI_N}</b></legend><div class="wp-pad">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'wp-kpi', (id, l, on) => `<span class="wp-box">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}${K.target(M)}</div></fieldset>`)}
      <div class="wp-actions">${K.next(M, 'handoff', 'Chuyển soát xét →', 'wp-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="wp-two">${K.handoff('wp-sheet wp-review', `<header class="wp-sh"><span class="wp-refbox">R-1</span><b>Ghi chú soát xét</b><span class="wp-sig">${esc(CASE.handoff.subject)}</span></header><div class="wp-pad wp-fields">
        <div class="wp-rn"><span class="wp-rnno">RN1</span><p><b>${esc(CASE.managerShort)}:</b> ${esc(CASE.handoff.question)}</p></div>
        ${ev ? `<div class="wp-rn hot"><span class="wp-rnno">RN2</span><div><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div></div>${K.event(M)}` : ''}
        ${K.rec(M, 'Trả lời ghi chú soát xét')}${K.submit(M, 'Chuyển ' + CASE.managerShort + ' soát xét', 'wp-btn')}</div>`)}
      <aside class="wp-sheet wp-side"><div class="wp-pad"><p class="wp-kick">TÓM TẮT HỒ SƠ</p><ol class="wp-sum">${[...S.picks.map(x => '⚑ ' + x), S.post && '✉ ' + S.post, ...S.channels.map(x => '▸ ' + x), ...S.kpis.map(x => '◎ ' + x)].filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('') || '<li>—</li>'}</ol></div></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    workpaper: { css: '/workspace/skins/workpaper.css', render: M => `<div class="wp">${top(M)}<div class="wp-body">${nav(M)}<div class="wp-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div></div>` }
  });
})();
