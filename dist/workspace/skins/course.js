// Giao diện Learning & Development: bảng đánh giá chương trình đào tạo (kiểu LMS). Bảng thí điểm thành thẻ chương trình — mỗi chỉ số một dòng,
// cột dạng "a → b" vẽ thành đoạn trước → sau trên cùng một thang cho mọi chương trình; ghi chú "N% ..." thành thanh; ghi chú khác dạng thẻ.
(() => {
  const K = window.VVKit;
  const arrow = t => { const m = String(t ?? '').match(/(\d+(?:,\d+)?)\s*→\s*(\d+(?:,\d+)?)/); return m ? [+m[1].replace(',', '.'), +m[2].replace(',', '.')] : null; };

  function programs(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2) return '';
    const aj = h.findIndex((_, k) => k > 0 && rows.every(r => arrow(r[k])));
    const all = aj > 0 ? rows.flatMap(r => arrow(r[aj])) : [];
    const lo = all.length ? Math.min(...all) - 3 : 0, hi = all.length ? Math.max(...all) + 3 : 1, x = v => (v - lo) / (hi - lo) * 100;
    return `<div class="co-progs">${rows.map((r, i) => { const [code, ...rest] = String(r[0]).split('·');
      return `<article class="co-pgm"><header><span class="co-badge co-b${i % 4}">${M.esc(code.trim())}</span><b>${M.esc(rest.join('·').trim() || r[0])}</b></header><dl>${h.slice(1).map((t, k) => { const j = k + 1;
        if (j === aj) { const [a, b] = arrow(r[j]); return `<div class="co-ar"><dt>${M.esc(t)}</dt><dd><span class="co-slope" aria-hidden="true"><i class="co-a" style="left:${x(a)}%"></i><i class="co-line" style="left:${Math.min(x(a), x(b))}%;width:${Math.abs(x(b) - x(a))}%"></i><i class="co-b" style="left:${x(b)}%"></i></span><b>${M.esc(r[j])}</b></dd></div>`; }
        return `<div><dt>${M.esc(t)}</dt><dd><b>${M.esc(r[j] ?? '')}</b></dd></div>`; }).join('')}</dl></article>`; }).join('')}${aj > 0 ? `<p class="co-cap">Đoạn ○→● : ${M.esc(h[aj])}, cùng thang ${Math.round(lo)}–${Math.round(hi)} cho mọi chương trình</p>` : ''}</div>`;
  }
  function bars(M, src) {
    const f = src.facts ?? [], P = f.map(x => String(x).match(/^(\d+(?:,\d+)?)%\s*(.*)$/));
    if (P.filter(Boolean).length < 2) return '';
    return `<div class="co-bars">${f.map((x, i) => P[i] ? `<div class="co-bar"><span><b>${M.esc(P[i][1])}%</b> ${M.esc(P[i][2])}</span><div aria-hidden="true"><i style="width:${+P[i][1].replace(',', '.')}%"></i></div></div>` : `<p class="co-note">${M.esc(x)}</p>`).join('')}</div>`;
  }
  const cards = (M, src) => src.facts?.length ? `<div class="co-cards">${src.facts.map(f => `<article><p>${M.esc(f)}</p></article>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) return (programs(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return bars(M, src) || cards(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="co-top"><div class="co-cap-ic" aria-hidden="true">🎓</div><div class="co-app"><small>ĐÀO TẠO & PHÁT TRIỂN · ĐÁNH GIÁ CHƯƠNG TRÌNH</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="co-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="co-nav" aria-label="Các bước">${K.steps(M, 'co-step', (id, l, i, ok) => `<span class="co-mod">Bài ${i + 1}${ok ? ' ✓' : ''}</span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="co-two"><section class="co-card"><p class="co-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả thí điểm →', 'co-btn')}</section>
      <aside class="co-card co-levels" aria-label="Bốn mức đánh giá đào tạo"><p class="co-kick">BỐN MỨC ĐÁNH GIÁ</p>${['Phản ứng', 'Học được gì', 'Hành vi khi làm việc', 'Kết quả công việc'].map((x, i) => `<div style="--w:${100 - i * 12}%"><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="co-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="co-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'co-src')).join('')}</div>
      <section class="co-card">${cur ? `<header class="co-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="co-empty"><span aria-hidden="true">✎</span><p>Chọn một tài liệu ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="co-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'co-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="co-card"><header class="co-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'co-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'co-p', (p, i, on) => `<span class="co-ck" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="co-actions">${K.next(M, 'post', 'Viết đề xuất →', 'co-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="co-two">${K.form('co-card co-ed', `<header class="co-eh"><b>Đề xuất chương trình</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="co-card co-side"><p class="co-kick">XEM TRƯỚC</p>${P.preview()}<div class="co-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn kế hoạch →', 'co-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('co-plan',
      `<fieldset class="co-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="co-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'co-opt', (id, l, on) => `<span class="co-mod" aria-hidden="true">${on ? '✓' : 'Mục ' + (i + 1)}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="co-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="co-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'co-k', (id, l, on) => `<span class="co-ck" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="co-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'co-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="co-two">${K.handoff('co-card co-final', `<header class="co-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="co-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="co-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'co-btn')}`)}
      <aside class="co-card co-side co-sum"><p class="co-kick">ĐỀ CƯƠNG CHƯƠNG TRÌNH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Kế hoạch', S.channels], ['Đo lường', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    course: { css: '/workspace/skins/course.css', render: M => `<div class="co">${top(M)}${nav(M)}<div class="co-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
