// Giao diện Quản lý ngành hàng: bàn sắp xếp danh mục. Ma trận sản phẩm (biên gộp × số ngày tồn, bong bóng theo doanh thu),
// nhận định dạng thẻ giá, email nhà cung cấp, kế hoạch Tết dạng kệ hàng và trang kế hoạch ngành hàng.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };
  const code = t => (String(t).match(/[A-Z]{2,}-[A-Z0-9]+/) ?? [String(t).split(' ')[0]])[0];

  function matrix(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0] && !/tổng/i.test(r[0]));
    const im = h.findIndex(x => /biên/i.test(x)), id = h.findIndex(x => /ngày tồn|tồn kho/i.test(x)), ir = h.findIndex(x => /doanh thu/i.test(x));
    if (im < 0 || id < 0 || rows.length < 3) return '';
    const P = rows.map(r => ({ n: r[0], c: code(r[0]), m: num(r[im]), d: num(r[id]), r: ir >= 0 ? num(r[ir]) : 1 }));
    if (P.some(p => p.m == null || p.d == null || p.r == null)) return '';
    const W = 720, H = 360, L = 56, R = 24, T = 22, B = 46, xm = Math.max(...P.map(p => p.d)) * 1.12, ym = Math.max(...P.map(p => p.m)) * 1.2, rm = Math.max(...P.map(p => p.r));
    const x = v => L + v / xm * (W - L - R), y = v => H - B - v / ym * (H - T - B);
    const tx = [0, .25, .5, .75, 1].map(f => Math.round(xm * f / 10) * 10), ty = [0, .25, .5, .75, 1].map(f => Math.round(ym * f));
    const pts = P.map(p => ({ ...p, cx: x(p.d), cy: y(p.m), rad: 7 + Math.sqrt(p.r / rm) * 26 }));
    // Nhãn đặt bên phải bong bóng, đẩy dọc để các nhãn gần nhau không chồng lên nhau.
    const lab = pts.map(p => ({ p, lx: p.cx + p.rad + 10, ly: p.cy + 4 })).sort((a, b) => a.ly - b.ly);
    lab.forEach((l, i) => { for (let j = 0; j < i; j++) { const o = lab[j]; if (Math.abs(o.lx - l.lx) < 90 && l.ly - o.ly < 16) l.ly = o.ly + 16; } });
    const dots = [...pts].sort((a, b) => b.r - a.r).map(p => `<circle cx="${p.cx}" cy="${p.cy}" r="${p.rad}"><title>${M.esc(p.n)}</title></circle>`).join('')
      + lab.map(l => `<line class="ld" x1="${l.p.cx + l.p.rad * .7}" y1="${l.p.cy}" x2="${l.lx - 2}" y2="${l.ly - 4}"/><text class="lb" x="${l.lx}" y="${l.ly}">${M.esc(l.p.c)}</text>`).join('');
    return `<figure class="as-fig"><figcaption><b>Ma trận sản phẩm</b><small>Trục ngang: ${M.esc(h[id])} · trục dọc: ${M.esc(h[im])}${ir >= 0 ? ` · kích thước: ${M.esc(h[ir])}` : ''}</small></figcaption>
      <div class="as-scroll"><svg class="as-sc" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ma trận ${P.length} sản phẩm">
      ${tx.map(v => `<line class="g" x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${H - B}"/><text class="t" x="${x(v)}" y="${H - B + 16}" text-anchor="middle">${v}</text>`).join('')}
      ${ty.map(v => `<line class="g" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="t" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`).join('')}
      <text class="ax" x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">${M.esc(h[id])} →</text><text class="ax" x="14" y="${(T + H - B) / 2}" transform="rotate(-90 14 ${(T + H - B) / 2})" text-anchor="middle">${M.esc(h[im])} →</text>${dots}</svg></div>
      <ul class="as-key">${P.map(p => `<li><b>${M.esc(p.c)}</b>${M.esc(p.n.replace(p.c, '').trim())}</li>`).join('')}</ul></figure>`;
  }
  const top = M => `<header class="as-top"><div class="as-logo" aria-hidden="true"><i></i><i></i><i></i></div><div class="as-app"><small>NGÀNH HÀNG · DANH MỤC SẢN PHẨM</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="as-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="as-nav" aria-label="Các bước">${K.steps(M, 'as-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="as-two"><section class="as-card"><p class="as-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu ngành hàng →', 'as-btn')}</section>
      <aside class="as-card as-shelfdeco" aria-hidden="true"><p class="as-kick">KỆ NGÀNH HÀNG</p>${[0, 1, 2].map(r => `<div class="as-sh">${Array.from({ length: 5 }, (_, i) => `<i style="--h:${30 + ((r * 5 + i) * 37) % 40}px"></i>`).join('')}</div>`).join('')}</aside></div><div class="as-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur && cur.rows ? matrix(M, cur) : '';
    return `${M.errorBox('data')}<div class="as-chips" role="tablist" aria-label="Dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="as-ci">${i + 1}</span>${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'as-src')).join('')}</div>
      <section class="as-card">${cur ? `<header class="as-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="as-empty"><span aria-hidden="true">🛒</span><p>Chọn một nguồn ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="as-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'as-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="as-card"><header class="as-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'as-tags', CASE.pillars.map((p, i) => K.pick(M, p, i, 'as-tag', (p, i, on) => `<span class="as-hole" aria-hidden="true"></span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="as-actions">${K.next(M, 'post', 'Viết email →', 'as-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="as-two">${K.form('as-card as-mail', `<header class="as-h"><b>Email gửi nhà cung cấp</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="as-card as-side"><p class="as-kick">XEM TRƯỚC</p>${P.preview()}<div class="as-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên kế hoạch Tết →', 'as-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('as-plan',
      `<fieldset class="as-card as-rack"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="as-rows">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'as-row', (id, l, on) => `<span class="as-bx" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="as-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="as-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'as-kp', (id, l, on) => `<span class="as-dot" aria-hidden="true">${on ? '●' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="as-actions">${K.next(M, 'handoff', 'Gửi kế hoạch →', 'as-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="as-two">${K.handoff('as-card as-final', `<header class="as-h"><b>Kế hoạch gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="as-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="as-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'as-btn')}`)}
      <aside class="as-card as-side as-one"><p class="as-kick">KẾ HOẠCH NGÀNH HÀNG · 1 TRANG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Việc làm', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    assort: { css: '/workspace/skins/assort.css', render: M => `<div class="as">${top(M)}${nav(M)}<div class="as-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
