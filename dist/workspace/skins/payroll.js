// Giao diện C&B: phần mềm tính lương. Bảng lương nháp thành phiếu lương từng người, chấm công thành dải ô ngày công,
// quy chế dạng điều khoản, nhận định, email trình duyệt, việc xử lý và phiếu duyệt lương.
(() => {
  const K = window.VVKit;
  function slips(M, src) {
    const h = src.head ?? [];
    if (!/nhân viên/i.test(h[0] ?? '')) return '';
    return `<div class="pr-slips">${src.rows.map(r => { const [code, name] = String(r[0]).split('·').map(x => x.trim());
      return `<article class="pr-slip"><header><span class="pr-av" aria-hidden="true">${M.esc((name ?? code).slice(0, 1))}</span><div><b>${M.esc(name ?? code)}</b><small>${M.esc(name ? code : '')}</small></div></header>
        <dl>${h.slice(1).map((x, j) => `<dt>${M.esc(x)}</dt><dd>${M.esc(r[j + 1] || '—')}</dd>`).join('')}</dl></article>`; }).join('')}</div>`;
  }
  function attend(M, src) {
    if (!src.facts || !/chấm công/i.test(src.title)) return '';
    return `<div class="pr-att">${src.facts.map(f => { const m = f.match(/^([^:]+):.*?(\d+)\s*công/); const n = m ? +m[2] : null;
      return `<div class="pr-ar">${m ? `<b>${M.esc(m[1])}</b><div class="pr-days" aria-label="${n} trên 26 công">${Array.from({ length: 26 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}<span>${n}/26</span></div>` : ''}<p>${M.esc(f)}</p></div>`; }).join('')}</div>`;
  }
  function rules(M, src) {
    if (!src.facts || !/quy chế/i.test(src.title)) return '';
    return `<ol class="pr-rules">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ol>`;
  }
  const top = M => `<header class="pr-top"><span class="pr-ic" aria-hidden="true">₫</span><div><small>LƯƠNG &amp; PHÚC LỢI · KỲ LƯƠNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="pr-state"><span class="d">Nháp</span><span class="n">Rà soát</span><span>Duyệt</span><span>Chi trả</span></div><span class="pr-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="pr-nav" aria-label="Các bước">${K.steps(M, 'pr-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="pr-two"><section class="pr-card"><p class="pr-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kỳ lương →', 'pr-btn')}</section>
      <aside class="pr-card pr-tri"><p class="pr-kick">ĐỐI CHIẾU BA CHIỀU</p><div class="pr-v"><span>Bảng lương</span><span>Chấm công</span><span>Quy chế</span></div><p>Mỗi dòng lương phải khớp cả ngày công thực tế và quy chế; mọi khoản ngoài quy chế cần căn cứ được ký.</p></aside></div><div class="pr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? slips(M, cur) : attend(M, cur) || rules(M, cur)) : '';
    return `${M.errorBox('data')}<div class="pr-desk"><aside class="pr-menu" aria-label="Hồ sơ">${CASE.sources.map(s => K.srcBtn(M, s, `<span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'pr-src')).join('')}</aside>
      <section class="pr-card">${cur ? `<header class="pr-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz ? '' : K.srcBody(M, cur)}` : `<div class="pr-empty"><span>🧾</span><p>Chọn hồ sơ bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="pr-actions">${K.next(M, 'evp', 'Chọn lỗi cần sửa →', 'pr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="pr-card"><header class="pr-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'pr-items', CASE.pillars.map((p, i) => K.pick(M, p, i, 'pr-item', (p, i, on) => `<span class="pr-pen" aria-hidden="true">${on ? '✎' : '○'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="pr-actions">${K.next(M, 'post', 'Viết email trình duyệt →', 'pr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="pr-two">${K.form('pr-card pr-mail', `<header class="pr-h"><b>Email trình duyệt bảng lương</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="pr-card pr-side"><p class="pr-kick">XEM TRƯỚC</p>${P.preview()}<div class="pr-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'pr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('pr-plan',
      `<fieldset class="pr-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="pr-todo">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'pr-t', (id, l, on) => `<span class="pr-cb">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="pr-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="pr-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'pr-k', (id, l, on) => `<span class="pr-coin" aria-hidden="true">₫</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="pr-actions">${K.next(M, 'handoff', 'Trình duyệt →', 'pr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="pr-two">${K.handoff('pr-card pr-appr', `<header class="pr-h"><b>Trình ${esc(CASE.managerShort)} duyệt kỳ lương</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="pr-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="pr-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'pr-btn')}`)}
      <aside class="pr-card pr-side pr-form"><p class="pr-kick">PHIẾU DUYỆT LƯƠNG</p><table>${[['Điều chỉnh', S.picks], ['Xử lý', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<tr><th>${k}</th><td>${v.length ? v.map(esc).join('<br>') : '—'}</td></tr>`).join('')}</table><div class="pr-sign"><span>Người lập</span><span>Trưởng phòng Nhân sự</span></div></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    payroll: { css: '/workspace/skins/payroll.css', render: M => `<div class="pr">${top(M)}${nav(M)}<div class="pr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
