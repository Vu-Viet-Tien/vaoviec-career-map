// Giao diện Copywriting: bàn viết với trang sản phẩm thật. Dữ liệu dạng bản đồ nhiệt đọc trang,
// thông điệp là thẻ bút đánh dấu, phần viết có khung trình duyệt xem trước, phương án là bảng thí nghiệm A/B.
(() => {
  const K = window.VVKit;
  const MARK = ['#fde047', '#86efac', '#93c5fd', '#f9a8d4', '#fdba74', '#c4b5fd'];
  const top = M => `<header class="lp-top"><span class="lp-pen" aria-hidden="true">✒️</span><div><small>BÀN VIẾT · COPYWRITING</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="lp-wc">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="lp-nav" aria-label="Các bước">${K.steps(M, 'lp-step', (id, l, i, ok) => `<span class="lp-hl" style="--m:${MARK[i]}">${ok ? '✓ ' : ''}${M.esc(l)}</span>`)}</nav>`;
  const browser = (url, inner, cls = '') => `<div class="lp-browser ${cls}"><div class="lp-chrome"><i></i><i></i><i></i><span>${url}</span></div><div class="lp-page">${inner}</div></div>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="lp-two"><section class="lp-card lp-paper"><p class="lp-kick">GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Đọc dữ liệu & đánh giá khách →', 'lp-btn')}</section>
      ${browser('nova.vn/san-pham', `<div class="lp-old"><span class="lp-img" aria-hidden="true"></span><div><b>Trang hiện tại</b><p>Thông số · Thông số · Thông số · Thông số · Thông số…</p><small>Người đọc bỏ đi giữa chừng</small></div></div>`, 'lp-mini')}</div><div class="lp-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="lp-notes">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="lp-clip" aria-hidden="true"></span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small>${M.s.read[s.id] ? '<em style="--m:' + MARK[i % 6] + '">đã đọc</em>' : ''}`, 'lp-note')).join('')}</div>
      <section class="lp-card">${cur ? `<header class="lp-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${K.srcBody(M, cur)}` : `<div class="lp-empty"><span>📝</span><p>Chọn một tờ ghi chú ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="lp-actions">${K.next(M, 'evp', 'Đánh dấu thông điệp →', 'lp-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="lp-card lp-paper"><header class="lp-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'lp-msgs', CASE.pillars.map((p, i) => K.pick(M, p, i, 'lp-msg', (p, i, on) => `<span class="lp-txt"><b style="--m:${MARK[i % 6]}">${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="lp-actions">${K.next(M, 'post', 'Viết phần đầu trang →', 'lp-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="lp-two">${K.form('lp-card lp-editor', `<header class="lp-h"><b>Bản nháp nội dung</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Đặt ở', 'Chọn vị trí…')}${P.title('Tiêu đề')}${P.quote('Trích')}${P.tools()}${P.body(10)}${P.len()}${P.table()}`)}
      <aside class="lp-side">${browser('nova.vn/' + esc(M.s.post?.channel || 'san-pham'), `${P.preview()}`)}<div class="lp-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên kế hoạch thử nghiệm →', 'lp-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('lp-plan',
      `<fieldset class="lp-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="lp-ab">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'lp-exp', (id, l, on) => `<span class="lp-v" aria-hidden="true"><i>A</i><i>B</i></span><span>${esc(l)}</span><span class="lp-st">${on ? 'Sẽ làm' : 'Chưa chọn'}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="lp-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="lp-kpis">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'lp-kpi', (id, l, on) => `<span class="lp-mk" style="--m:${MARK[(i + 2) % 6]}">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="lp-actions">${K.next(M, 'handoff', 'Gửi bản đề xuất →', 'lp-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="lp-two">${K.handoff('lp-card lp-paper lp-sub', `<header class="lp-h"><b>Gửi ${esc(CASE.managerShort)} duyệt</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="lp-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="lp-alert"><b>💬 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Lập luận của bạn')}${K.submit(M, 'Gửi duyệt', 'lp-btn')}`)}
      <aside class="lp-card lp-side"><p class="lp-kick">BẢN TÓM TẮT</p>${S.picks.map((x, i) => `<p class="lp-hlt"><mark style="--m:${MARK[i]}">${esc(x)}</mark></p>`).join('')}${S.post ? `<p class="lp-hd">“${esc(S.post)}”</p>` : ''}<ul>${[...S.channels, ...S.kpis].map(x => `<li>${esc(x)}</li>`).join('')}</ul></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    landing: { css: '/workspace/skins/landing.css', render: M => `<div class="lp">${top(M)}${nav(M)}<div class="lp-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
