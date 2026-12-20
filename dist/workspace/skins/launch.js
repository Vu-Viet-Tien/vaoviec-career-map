// Giao diện Product Marketing: bàn chuẩn bị ra mắt sản phẩm. Thanh tỷ lệ khảo sát, so sánh thông số theo từng tiêu chí giữa các mẫu,
// thông điệp dạng thẻ định vị, brief gửi agency, hoạt động ra mắt dạng lịch đếm ngược và trang định vị một trang.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  // Bảng 2 cột có % → thanh ngang.
  function survey(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length !== 2 || !rows.every(r => /%/.test(r[1]))) return '';
    return `<div class="la-sv">${rows.map(r => `<div class="la-sr"><p>${M.esc(r[0])}</p><div><i style="width:${num(r[1])}%"></i></div><b>${M.esc(r[1])}</b></div>`).join('')}</div>`;
  }
  // Bảng mẫu × thông số → mỗi thông số một nhóm thanh, mẫu đầu tiên tô màu nhấn (sản phẩm đang ra mắt).
  function specs(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2) return '';
    const cols = h.slice(1).map((t, j) => ({ t, v: rows.map(r => num(r[j + 1])) })).filter(c => c.v.every(v => v != null));
    if (!cols.length) return '';
    return `<div class="la-sp"><p class="la-lg">${rows.map((r, i) => `<span class="${i ? '' : 'me'}"></span>${M.esc(r[0])}`).join(' ')}</p><div class="la-grid">${cols.map(c => { const mx = Math.max(...c.v);
      return `<div class="la-g"><p>${M.esc(c.t)}</p>${rows.map((r, i) => `<div class="la-b ${i ? '' : 'me'}"><span>${M.esc(r[0])}</span><div><i style="width:${c.v[i] / mx * 100}%"></i></div><b>${M.esc(r[h.indexOf(c.t)])}</b></div>`).join('')}</div>`; }).join('')}</div></div>`;
  }
  const top = M => `<header class="la-top"><div class="la-badge" aria-hidden="true">NEW</div><div class="la-app"><small>MARKETING SẢN PHẨM · CHUẨN BỊ RA MẮT</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="la-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="la-nav" aria-label="Các bước">${K.steps(M, 'la-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="la-two"><section class="la-card"><p class="la-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu sản phẩm →', 'la-btn')}</section>
      <aside class="la-card la-canvas"><p class="la-kick">KHUNG ĐỊNH VỊ</p>${['Dành cho ai', 'Vấn đề của họ', 'Sản phẩm giải quyết thế nào', 'Bằng chứng'].map(x => `<div>${x}<span aria-hidden="true">…</span></div>`).join('')}</aside></div><div class="la-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur && cur.rows ? (survey(M, cur) || specs(M, cur)) : '';
    return `${M.errorBox('data')}<div class="la-pills" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'la-src')).join('')}</div>
      <section class="la-card">${cur ? `<header class="la-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="la-empty"><span aria-hidden="true">🚀</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="la-actions">${K.next(M, 'evp', 'Chọn thông điệp →', 'la-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="la-card"><header class="la-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'la-msgs', CASE.pillars.map((p, i) => K.pick(M, p, i, 'la-m', (p, i, on) => `<span class="la-q" aria-hidden="true">“</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="la-actions">${K.next(M, 'post', 'Viết brief →', 'la-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="la-two">${K.form('la-card la-brief', `<header class="la-bh"><b>CREATIVE BRIEF</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="la-card la-side"><p class="la-kick">XEM TRƯỚC</p>${P.preview()}<div class="la-prog"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hoạt động ra mắt →', 'la-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('la-plan',
      `<fieldset class="la-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="la-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'la-a', (id, l, on) => `<span class="la-rk" aria-hidden="true">${on ? '★' : '☆'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="la-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="la-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'la-k', (id, l, on) => `<span class="la-tg" aria-hidden="true">#</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="la-actions">${K.next(M, 'handoff', 'Gửi kế hoạch →', 'la-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="la-two">${K.handoff('la-card la-final', `<header class="la-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="la-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="la-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'la-btn')}`)}
      <aside class="la-card la-side la-one"><p class="la-kick">ĐỊNH VỊ MỘT TRANG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Thông điệp', S.picks], ['Hoạt động', S.channels], ['Đo lường', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    launch: { css: '/workspace/skins/launch.css', render: M => `<div class="la">${top(M)}${nav(M)}<div class="la-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
