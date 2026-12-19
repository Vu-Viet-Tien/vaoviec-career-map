// Giao diện Tuân thủ AML: hồ sơ vụ việc mật. Sơ đồ dòng tiền vào/ra quanh tài khoản (độ dày = giá trị),
// thẻ dấu hiệu có điểm rủi ro, bản ghi nhớ nội bộ, quy trình xử lý từng bước, và phiếu kết luận hồ sơ.
(() => {
  const K = window.VVKit;
  const amt = t => { const m = String(t).match(/([\d]+(?:,\d+)?)\s*tỷ/); return m ? +m[1].replace(',', '.') : 0; };
  function flow(M, src) {
    const h = src.head ?? [], ti = h.findIndex(x => /tổng|giá trị/i.test(x));
    if (ti < 0) return '';
    const rows = src.rows.map(r => ({ n: r[0], c: r[1], t: r[ti], v: amt(r[ti]), out: /^(chuyển|thanh toán|chi|rút)/i.test(r[0]) }));
    const ins = rows.filter(r => !r.out), outs = rows.filter(r => r.out), max = Math.max(...rows.map(r => r.v), 1);
    const W = 620, H = Math.max(ins.length, outs.length) * 120 + 60, cx = W / 2, cy = H / 2;
    const side = (list, x, left) => list.map((r, i) => { const y = (H / (list.length + 1)) * (i + 1), sw = 4 + r.v / max * 26;
      return `<path d="M${left ? x + 150 : cx + 50} ${left ? y : cy} C ${left ? (x + 150 + cx - 50) / 2 : (cx + 50 + x) / 2} ${left ? y : cy}, ${left ? (x + 150 + cx - 50) / 2 : (cx + 50 + x) / 2} ${left ? cy : y}, ${left ? cx - 50 : x} ${left ? cy : y}" class="cf-flow ${left ? 'in' : 'out'}" style="stroke-width:${sw}"/>
        <foreignObject x="${x}" y="${y - 40}" width="150" height="80"><div xmlns="http://www.w3.org/1999/xhtml" class="cf-node ${left ? 'in' : 'out'}"><b>${M.esc(r.t)}</b><span>${M.esc(r.c)} lần</span><small>${M.esc(r.n)}</small></div></foreignObject>`; }).join('');
    return `<figure class="cf-fig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sơ đồ dòng tiền vào và ra tài khoản">${side(ins, 0, true)}${side(outs, W - 150, false)}
      <circle cx="${cx}" cy="${cy}" r="48" class="cf-acc"/><text x="${cx}" y="${cy - 4}" class="cf-at">TÀI KHOẢN</text><text x="${cx}" y="${cy + 12}" class="cf-as">đang rà soát</text></svg>
      <figcaption><span class="in">● Tiền vào</span><span class="out">● Tiền ra</span> Độ dày đường = giá trị</figcaption></figure>
      <details class="cf-raw"><summary>Xem bảng giao dịch</summary>${K.srcBody(M, src)}</details>`;
  }
  const top = M => `<header class="cf-top"><div class="cf-stamp">MẬT</div><div><small>HỒ SƠ TUÂN THỦ · AML-${M.CASE.id.slice(-3)}</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="cf-meta"><span>Mức cảnh báo <b class="hi">CAO</b></span><span>Hạn <b>${M.esc(M.CASE.deadline)}</b></span></div></header>
    <p class="cf-banner">🔒 Không chia sẻ thông tin rà soát cho khách hàng hoặc bộ phận kinh doanh.</p>`;
  const nav = M => `<nav class="cf-nav" aria-label="Các bước">${K.steps(M, 'cf-step', (id, l, i, ok) => `<span class="cf-n">${ok ? '✓' : String(i + 1).padStart(2, '0')}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="cf-two"><section class="cf-card"><p class="cf-kick">GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ giao dịch →', 'cf-btn')}</section>
      <aside class="cf-card cf-checklist"><p class="cf-kick">QUY TRÌNH RÀ SOÁT</p><ol><li>Đọc giao dịch và hồ sơ khách hàng</li><li>Đối chiếu giải thích với chứng từ</li><li>Ghi dấu hiệu kèm số liệu</li><li>Đề xuất xử lý theo quy chế</li><li>Lưu lập luận, giữ bí mật</li></ol></aside></div><div class="cf-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="cf-desk"><aside class="cf-folders" aria-label="Tài liệu hồ sơ">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="cf-tab">${String.fromCharCode(65 + i)}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'cf-folder')).join('')}</aside>
      <section class="cf-card">${cur ? `<header class="cf-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${cur.rows && flow(M, cur) || K.srcBody(M, cur)}` : `<div class="cf-empty"><span>🗄️</span><p>Chọn một tài liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="cf-actions">${K.next(M, 'evp', 'Ghi dấu hiệu →', 'cf-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="cf-card"><header class="cf-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'cf-flags', CASE.pillars.map((p, i) => K.pick(M, p, i, 'cf-flag', (p, i, on) => `<span class="cf-risk" aria-hidden="true">${'▮'.repeat(on ? 4 : 1)}<em>${'▮'.repeat(on ? 0 : 3)}</em></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="cf-actions">${K.next(M, 'post', 'Soạn ghi nhớ nội bộ →', 'cf-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="cf-two">${K.form('cf-card cf-memo', `<header class="cf-h"><b>Ghi nhớ nội bộ · MẬT</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="cf-card cf-side"><p class="cf-kick">XEM TRƯỚC</p>${P.preview()}<div class="cf-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hướng xử lý →', 'cf-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('cf-plan',
      `<fieldset class="cf-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="cf-flowlist">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'cf-act', (id, l, on) => `<span class="cf-box">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="cf-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="cf-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'cf-kpi', (id, l, on) => `<span class="cf-eye">${on ? '◉' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="cf-actions">${K.next(M, 'handoff', 'Lập phiếu kết luận →', 'cf-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="cf-two">${K.handoff('cf-card cf-close', `<header class="cf-h"><b>Phiếu kết luận rà soát</b><small>${esc(CASE.handoff.subject)} · gửi ${esc(CASE.managerShort)}</small></header>
        <p class="cf-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="cf-alert"><b>☎ ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Kết luận và lập luận')}${K.submit(M, 'Trình ' + CASE.managerShort, 'cf-btn')}`)}
      <aside class="cf-card cf-side"><p class="cf-kick">TÓM TẮT HỒ SƠ</p><dl class="cf-dl"><dt>Dấu hiệu</dt>${S.picks.map(x => `<dd>${esc(x)}</dd>`).join('') || '<dd>—</dd>'}<dt>Xử lý</dt>${S.channels.map(x => `<dd>${esc(x)}</dd>`).join('') || '<dd>—</dd>'}<dt>Theo dõi</dt>${S.kpis.map(x => `<dd>${esc(x)}</dd>`).join('') || '<dd>—</dd>'}</dl></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    casefile: { css: '/workspace/skins/casefile.css', render: M => `<div class="cf">${top(M)}${nav(M)}<div class="cf-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
