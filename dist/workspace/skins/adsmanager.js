// Giao diện Performance marketing: trình quản lý quảng cáo. So ROAS nền tảng tự báo với ROAS thật theo từng kênh,
// đường hoà vốn, cảnh báo tần suất "mỏi quảng cáo", thẻ nhận định, email, điều chỉnh ngân sách và chỉ số đánh giá.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/\d+(?:,\d+)?/); return m ? +m[0].replace(',', '.') : null; };
  const be = M => { const n = M.CASE.sources.flatMap(s => s.facts ?? []).join(' ').match(/hoà vốn[^.]*?khoảng\s*(\d+(?:,\d+)?)/i); return n ? +n[1].replace(',', '.') : null; };
  function roas(M, src) {
    const h = src.head ?? [], j = h.findIndex(x => /^ROAS/i.test(x));
    if (j < 0) return '';
    const fq = h.findIndex(x => /tần suất/i.test(x));
    const pj = (M.CASE.sources.find(s => s.head && /nền tảng/i.test(s.head.join(' ')) && s.head.some(x => /ROAS/i.test(x))) ?? {});
    const pRows = pj.rows ?? [], pk = (pj.head ?? []).findIndex(x => /ROAS/i.test(x)), isPlat = pj === src;
    const rows = src.rows.filter(r => num(r[j]) != null), B = be(M);
    const max = Math.max(5, ...rows.map(r => num(r[j])), ...pRows.map(r => num(r[pk]) ?? 0));
    return `<div class="ad-roas">${rows.map(r => { const real = num(r[j]), pr = !isPlat && pRows.find(p => p[0] === r[0]), pv = pr ? num(pr[pk]) : null, f = fq >= 0 ? num(r[fq]) : null;
      return `<div class="ad-r"><span class="ad-nm">${M.esc(r[0])}${f != null && f > 5 ? ' <em>mỏi: ' + M.esc(r[fq]) + ' lần/người</em>' : ''}</span><div class="ad-track">${pv != null ? `<i class="pl" style="width:${pv / max * 100}%"><b>${M.esc(pr[pk])}</b></i>` : ''}<i class="${isPlat ? 'pl' : 'rl'} ${B && real < B ? 'loss' : ''}" style="width:${real / max * 100}%"><b>${M.esc(r[j])}</b></i>${B ? `<s style="left:${B / max * 100}%"></s>` : ''}</div></div>`; }).join('')}
      <p class="ad-leg">${!isPlat && pRows.length ? '<span class="pl">Nền tảng tự báo</span><span class="rl">Đơn thật trong hệ thống</span>' : '<span class="pl">Nền tảng tự báo</span>'}${B ? `<span class="be">Hoà vốn ≈ ${String(B).replace('.', ',')}</span>` : ''}</p></div>`;
  }
  const top = M => `<header class="ad-top"><div class="ad-acc"><span class="ad-av">Ad</span><div><small>TÀI KHOẢN QUẢNG CÁO · NOVA</small><b>${M.esc(M.CASE.brief.subject)}</b></div></div>
    <div class="ad-range" aria-hidden="true">📅 Tháng trước</div><span class="ad-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ad-nav" aria-label="Các bước">${K.steps(M, 'ad-step', (id, l, i, ok) => `${ok ? '<span>●</span>' : '<span>○</span>'}${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ad-two"><section class="ad-card"><p class="ad-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở báo cáo quảng cáo →', 'ad-btn')}</section>
      <aside class="ad-card ad-gloss"><p class="ad-kick">TỪ KHOÁ</p><dl><dt>ROAS</dt><dd>Doanh thu ÷ chi phí quảng cáo</dd><dt>CPA</dt><dd>Chi phí cho mỗi đơn</dd><dt>Tần suất</dt><dd>Mỗi người xem quảng cáo bao nhiêu lần</dd><dt>Gán đơn</dt><dd>Đơn được tính cho kênh nào</dd></dl></aside></div><div class="ad-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ad-tabs" role="tablist" aria-label="Báo cáo">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' ✓' : ''}`, 'ad-src')).join('')}</div>
      <section class="ad-card">${cur ? `<header class="ad-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows ? roas(M, cur) : ''}${K.srcBody(M, cur)}` : `<div class="ad-empty"><span>📊</span><p>Chọn một báo cáo ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ad-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'ad-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ad-card"><header class="ad-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ad-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ad-in', (p, i, on) => `<span class="ad-tog" aria-hidden="true"><i></i></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ad-actions">${K.next(M, 'post', 'Viết email đề xuất →', 'ad-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ad-two">${K.form('ad-card ad-mail', `<header class="ad-h"><b>Email đề xuất chia ngân sách</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ad-card ad-side"><p class="ad-kick">XEM TRƯỚC</p>${P.preview()}<div class="ad-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Điều chỉnh chiến dịch →', 'ad-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ad-plan',
      `<fieldset class="ad-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ad-camps"><div class="ad-ch"><span>Bật</span><span>Điều chỉnh</span><span>Trạng thái</span></div>${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ad-camp', (id, l, on) => `<span class="ad-tog" aria-hidden="true"><i></i></span><span>${esc(l)}</span><span class="ad-st">${on ? 'Áp dụng' : 'Nháp'}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ad-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ad-cols">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ad-col', (id, l, on) => `<span class="ad-cb">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ad-actions">${K.next(M, 'handoff', 'Gửi duyệt →', 'ad-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ad-two">${K.handoff('ad-card ad-rev', `<header class="ad-h"><b>Gửi ${esc(CASE.managerShort)} duyệt thay đổi</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ad-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ad-alert"><b>🔔 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ad-btn')}`)}
      <aside class="ad-card ad-side"><p class="ad-kick">THAY ĐỔI CHỜ DUYỆT (${S.channels.length})</p><ul class="ad-chg">${S.channels.map(x => `<li><span>Áp dụng</span>${esc(x)}</li>`).join('') || '<li>—</li>'}</ul><p class="ad-kick">CỘT BÁO CÁO</p><p class="ad-tags">${S.kpis.map(x => `<span>${esc(x)}</span>`).join('') || '—'}</p></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    adsmanager: { css: '/workspace/skins/adsmanager.css', render: M => `<div class="ad">${top(M)}${nav(M)}<div class="ad-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
