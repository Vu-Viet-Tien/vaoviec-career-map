// Giao diện Kế toán tổng hợp: bàn đối chiếu ngân hàng. Hai cột Sổ ↔ Sao kê và khoảng chênh,
// các dòng chưa khớp được phân loại (sổ chưa ghi / lệch thời điểm / ghi sai), sổ cái chữ T, bút toán, khoá sổ.
(() => {
  const K = window.VVKit;
  const n = t => { const m = String(t ?? '').replace('−', '-').match(/-?\d{1,3}(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : null; };
  const fmt = x => x.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  function balances(M, src) {
    const r = src.rows ?? [], book = r.find(x => /sổ/i.test(x[0]) && !/chênh/i.test(x[0])), bank = r.find(x => /sao kê/i.test(x[0]) && !/chênh/i.test(x[0]));
    if (!book || !bank) return '';
    const a = n(book[1]), b = n(bank[1]);
    return `<div class="lg-bal"><div class="lg-acct"><small>${M.esc(book[0])}</small><b>${M.esc(book[1])}</b><span>${M.esc(book[2] ?? '')}</span></div>
      <div class="lg-gap"><i>≠</i><b>${fmt(Math.abs(b - a))}</b><small>cần giải thích</small></div>
      <div class="lg-acct bank"><small>${M.esc(bank[0])}</small><b>${M.esc(bank[1])}</b><span>${M.esc(bank[2] ?? '')}</span></div></div>`;
  }
  function lines(M, src) {
    const h = src.head ?? [];
    if (!h.some(x => /sao kê/i.test(x)) || !h.some(x => /sổ/i.test(x))) return '';
    const i = h.findIndex(x => /sao kê/i.test(x)), j = h.findIndex(x => /sổ/i.test(x));
    const kind = r => { const a = r[i], b = r[j]; if (/chưa ghi/i.test(b)) return ['adj', 'Sao kê có, sổ chưa ghi']; if (/chưa/i.test(a)) return ['time', 'Sổ đã ghi, ngân hàng chưa xử lý']; if (n(a) != null && n(b) != null && n(a) !== n(b)) return ['err', 'Hai bên khác số tiền']; return ['', ''] };
    return `<div class="lg-match"><div class="lg-ln head"><span>Ngày</span><span>Nội dung</span><span class="lg-amt bank">${M.esc(h[i])}</span><span></span><span class="lg-amt">${M.esc(h[j])}</span></div>${src.rows.map(r => { const [k, t] = kind(r);
      return `<div class="lg-ln ${k}"><span class="lg-dt">${M.esc(r[0])}</span><span class="lg-ds">${M.esc(r[1])}</span><span class="lg-amt bank">${M.esc(r[i])}</span><span class="lg-link" aria-hidden="true">${k === 'err' ? '≠' : k ? '∅' : '='}</span><span class="lg-amt">${M.esc(r[j])}</span>${t ? `<em>${t}</em>` : ''}</div>`; }).join('')}
</div>`;
  }
  const top = M => `<header class="lg-top"><span class="lg-ic">⚖</span><div><small>KẾ TOÁN TỔNG HỢP · ĐỐI CHIẾU &amp; KHOÁ SỔ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="lg-lock">🔓 Kỳ đang mở</span><span class="lg-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="lg-nav" aria-label="Các bước">${K.steps(M, 'lg-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="lg-two"><section class="lg-card"><p class="lg-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bàn đối chiếu →', 'lg-btn')}</section>
      <aside class="lg-card lg-t"><p class="lg-kick">TÀI KHOẢN CHỮ T</p><div class="lg-tt"><b>TK 112 · Tiền gửi ngân hàng</b><div><span>Nợ (tăng)</span><span>Có (giảm)</span></div><div><small>Tiền về</small><small>Tiền ra</small></div></div><p>Mỗi khoản chênh phải có chứng từ và lý do; không ghi bút toán "cho khớp".</p></aside></div><div class="lg-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? (balances(M, cur) || lines(M, cur)) : '') : '';
    return `${M.errorBox('data')}<div class="lg-desk"><aside class="lg-binder" aria-label="Hồ sơ">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="lg-ref">${String.fromCharCode(65 + i)}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'lg-src')).join('')}</aside>
      <section class="lg-card">${cur ? `<header class="lg-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && /lg-match/.test(viz) ? '' : K.srcBody(M, cur)}` : `<div class="lg-empty"><span>📒</span><p>Chọn hồ sơ bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="lg-actions">${K.next(M, 'evp', 'Chọn khoản chênh →', 'lg-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="lg-card"><header class="lg-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'lg-items', CASE.pillars.map((p, i) => K.pick(M, p, i, 'lg-item', (p, i, on) => `<span class="lg-tick">${on ? '✔' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="lg-actions">${K.next(M, 'post', 'Viết email trình duyệt →', 'lg-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="lg-two">${K.form('lg-card lg-mail', `<header class="lg-h"><b>Email trình bảng đối chiếu</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="lg-card lg-side"><p class="lg-kick">XEM TRƯỚC</p>${P.preview()}<div class="lg-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lập bút toán & việc →', 'lg-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('lg-plan',
      `<fieldset class="lg-card lg-journal"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="lg-jh"><span>Số</span><span>Diễn giải</span><span>Duyệt</span></div>${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'lg-je', (id, l, on) => `<span class="lg-no">BT${String(i + 1).padStart(2, '0')}</span><span>${esc(l)}</span><span class="lg-ok">${on ? '✓' : ''}</span>`)).join('')}</fieldset>`,
      `<fieldset class="lg-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="lg-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'lg-kpi', (id, l, on) => `<span class="lg-sq">${on ? '■' : '□'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="lg-actions">${K.next(M, 'handoff', 'Trình khoá sổ →', 'lg-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="lg-two">${K.handoff('lg-card lg-close', `<header class="lg-h"><b>Trình ${esc(CASE.managerShort)} trước khi khoá sổ</b><small>${esc(CASE.handoff.subject)}</small></header>
        <ol class="lg-steps" aria-hidden="true"><li class="d">Đối chiếu</li><li class="d">Bút toán</li><li class="n">Duyệt</li><li>Khoá sổ 🔒</li></ol>
        <p class="lg-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="lg-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'lg-btn')}`)}
      <aside class="lg-card lg-side"><p class="lg-kick">BẢNG ĐỐI CHIẾU TÓM TẮT</p><table class="lg-sum">${[['Khoản chênh', S.picks], ['Xử lý', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<tr><th>${k}</th><td>${v.length ? v.map(esc).join('<br>') : '—'}</td></tr>`).join('')}</table></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    ledger: { css: '/workspace/skins/ledger.css', render: M => `<div class="lg">${top(M)}${nav(M)}<div class="lg-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
