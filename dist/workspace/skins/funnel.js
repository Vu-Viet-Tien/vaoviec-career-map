// Giao diện Growth Marketing: bảng điều khiển thử nghiệm tăng trưởng. Thanh bên dạng menu sản phẩm, bảng phễu thành các tầng
// co dần theo số người thật; ghi chú có số thành thẻ "số đo" cạnh câu gốc; thử nghiệm dạng thẻ backlog, chỉ số dạng ô theo dõi.
(() => {
  const K = window.VVKit;
  const int = t => { const m = String(t ?? '').match(/^\s*(\d{1,3}(?:\.\d{3})+|\d+)\s*$/); return m ? +m[1].replace(/\./g, '') : null; };

  // Bảng (bước, số người, tỷ lệ) → phễu: chiều rộng mỗi tầng theo số người / số người ở tầng đầu.
  function funnel(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 3) return '';
    const v = rows.map(r => int(r[1]));
    if (v.some(x => x == null)) return '';
    const mx = Math.max(...v);
    return `<figure class="fn-fun"><figcaption>${M.esc(h[1])} theo ${M.esc(h[0].toLowerCase())}</figcaption>${rows.map((r, i) => `<div class="fn-tier"><div class="fn-lab"><span>${i + 1}</span><p>${M.esc(r[0])}</p></div><div class="fn-wrap"><div class="fn-bar" style="width:${Math.max(v[i] / mx * 100, 4)}%"><b>${M.esc(r[1])}</b></div></div>${h[2] ? `<div class="fn-rate"><small>${M.esc(h[2])}</small><b>${M.esc(r[2] ?? '')}</b></div>` : ''}</div>`).join('')}</figure>`;
  }
  // Ghi chú: rút các con số (%, đ, người) trong câu thành chip, câu gốc giữ nguyên.
  function notes(M, src) {
    const f = src.facts ?? [];
    if (!f.length) return '';
    return `<div class="fn-notes">${f.map((x, i) => { const n = [...String(x).matchAll(/\d+(?:[.,]\d+)*\s*(?:%|đ(?:\/[^\s;,.]+)?|người(?:\/tháng)?)/g)].map(m => m[0]).slice(0, 4);
      return `<article class="fn-n"><header><span>#${i + 1}</span>${n.map(c => `<code>${M.esc(c)}</code>`).join('')}</header><p>${M.esc(x)}</p></article>`; }).join('')}</div>`;
  }
  function body(M, src) {
    if (src.rows) return (funnel(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return notes(M, src) || K.srcBody(M, src);
  }

  const side = M => `<aside class="fn-rail"><div class="fn-logo"><span aria-hidden="true">▲</span><b>Growth Lab</b></div><nav class="fn-nav" aria-label="Các bước">${K.steps(M, 'fn-step', (id, l, i, ok) => `<span class="fn-ic" aria-hidden="true">${ok ? '✓' : ['◎', '▤', '◆', '✎', '⚑', '➤'][i] ?? i + 1}</span><span>${M.esc(l)}</span>`)}</nav><p class="fn-due">Hạn · ${M.esc(M.CASE.deadline)}</p></aside>`;
  const head = M => `<header class="fn-top"><small>THỬ NGHIỆM TĂNG TRƯỞNG</small><b>${M.esc(M.CASE.brief.subject)}</b></header>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="fn-two"><section class="fn-card"><p class="fn-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu phễu →', 'fn-btn')}</section>
      <aside class="fn-card fn-hyp" aria-label="Mẫu giả thuyết"><p class="fn-kick">MẪU GIẢ THUYẾT</p><p>Nếu chúng ta <i>…</i></p><p>thì <i>…</i> sẽ thay đổi</p><p>vì dữ liệu cho thấy <i>…</i></p><p>Đo bằng <i>…</i></p></aside></div><div class="fn-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="fn-seg" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'fn-src')).join('')}</div>
      <section class="fn-card">${cur ? `<header class="fn-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="fn-empty"><span aria-hidden="true">▽</span><p>Chọn một báo cáo ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="fn-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'fn-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="fn-card"><header class="fn-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'fn-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'fn-p', (p, i, on) => `<span class="fn-ck" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="fn-actions">${K.next(M, 'post', 'Viết đề xuất →', 'fn-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="fn-two">${K.form('fn-card fn-ed', `<header class="fn-eh"><b>Đề xuất thử nghiệm</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="fn-card fn-side"><p class="fn-kick">XEM TRƯỚC</p>${P.preview()}<div class="fn-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn thử nghiệm →', 'fn-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('fn-plan',
      `<fieldset class="fn-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="fn-back">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'fn-x', (id, l, on) => `<span class="fn-id" aria-hidden="true">EXP-${String(i + 1).padStart(2, '0')}</span><span>${esc(l)}</span><span class="fn-st" aria-hidden="true">${on ? 'Đã chọn' : 'Ý tưởng'}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="fn-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="fn-ms">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'fn-m', (id, l, on) => `<span class="fn-spark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="fn-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'fn-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="fn-two">${K.handoff('fn-card fn-final', `<header class="fn-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="fn-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="fn-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'fn-btn')}`)}
      <aside class="fn-card fn-side fn-doc"><p class="fn-kick">THẺ THỬ NGHIỆM</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Thử nghiệm', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    funnel: { css: '/workspace/skins/funnel.css', render: M => `<div class="fn">${side(M)}<div class="fn-main">${head(M)}<div class="fn-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div></div>` }
  });
})();
