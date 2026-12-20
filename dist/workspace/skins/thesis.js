// Giao diện Investment Analyst: bản ghi luận điểm đầu tư (investment memo) — MÔ PHỎNG, không phải khuyến nghị đầu tư.
// Bảng kết quả kinh doanh thành ô chỉ tiêu năm nay / năm trước; các mức giá có trong ghi chú định giá được đặt lên một trục giá chung.
(() => {
  const K = window.VVKit;
  const price = t => +String(t).replace(/\./g, '');

  function tiles(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 3) return '';
    return `<div class="th-tiles">${rows.map(r => `<article class="th-tile"><p>${M.esc(r[0])}</p><b>${M.esc(r[1])}</b>${h[2] ? `<small>${M.esc(h[2])}: ${M.esc(r[2] || '—')}</small>` : ''}</article>`).join('')}<p class="th-cap">${M.esc(h[1])}${h[2] ? ` · so với ${M.esc(h[2].toLowerCase())}` : ''}</p></div>`;
  }
  // Ghi chú có ≥3 mức giá dạng 52.000đ → trục giá chung, nhãn lấy từ phần chữ đứng trước con số.
  function axis(M, src) {
    const pts = [];
    for (const f of src.facts ?? []) for (const seg of String(f).split(/;\s*|,\s+(?=tương|nếu)/)) {
      const m = seg.match(/^(.*?)\s*(?:khoảng\s*)?(\d{1,3}(?:\.\d{3})+)đ/);
      if (m) pts.push({ l: m[1].replace(/^(giá trị|và)\s+/i, '').trim() || 'Mức giá', v: price(m[2]), t: m[2] + 'đ' });
    }
    if (pts.length < 3) return '';
    const lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v)), pad = (hi - lo) * .12, a = lo - pad, b = hi + pad, x = v => (v - a) / (b - a) * 100;
    const sorted = [...pts].sort((p, q) => p.v - q.v);
    return `<figure class="th-axis"><figcaption>Các mức giá trong ghi chú, đặt trên cùng một trục (đồng/cổ phiếu)</figcaption><div class="th-line" aria-hidden="true">${sorted.map((p, i) => `<div class="th-pt ${i % 2 ? 'dn' : 'up'}" style="left:${x(p.v)}%"><i></i><span><b>${M.esc(p.t)}</b>${M.esc(p.l)}</span></div>`).join('')}</div>
      <ul class="th-list">${pts.map(p => `<li><b>${M.esc(p.t)}</b> ${M.esc(p.l)}</li>`).join('')}</ul></figure>`;
  }
  const notes = (M, src) => src.facts?.length ? `<ul class="th-notes">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>` : '';
  function body(M, src) {
    if (src.rows) return (tiles(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return axis(M, src) + (notes(M, src) || K.srcBody(M, src));
  }

  const top = M => `<header class="th-top"><div class="th-app"><small>PHÒNG PHÂN TÍCH · BẢN GHI LUẬN ĐIỂM</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="th-due">Hạn ${M.esc(M.CASE.deadline)}</span></header><p class="th-sim" role="note">Mô phỏng phục vụ học tập. Số liệu, công ty và mức giá là giả lập — không phải khuyến nghị đầu tư.</p>`;
  const nav = M => `<nav class="th-nav" aria-label="Các bước">${K.steps(M, 'th-step', (id, l, i, ok) => `<span class="th-n">${ok ? '✓' : '§' + (i + 1)}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="th-two"><section class="th-card th-paper"><p class="th-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ phân tích →', 'th-btn')}</section>
      <aside class="th-card th-frame" aria-label="Khung bản ghi"><p class="th-kick">KHUNG BẢN GHI</p>${['Luận điểm', 'Bằng chứng', 'Định giá', 'Rủi ro', 'Điều kiện xem lại'].map(x => `<div><b>${x}</b><i aria-hidden="true"></i><i aria-hidden="true"></i></div>`).join('')}</aside></div><div class="th-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="th-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'th-src')).join('')}</div>
      <section class="th-card">${cur ? `<header class="th-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="th-empty"><span aria-hidden="true">¶</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="th-actions">${K.next(M, 'evp', 'Chọn phát hiện →', 'th-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="th-card"><header class="th-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'th-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'th-p', (p, i, on) => `<span class="th-n" aria-hidden="true">${on ? '✓' : i + 1}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="th-actions">${K.next(M, 'post', 'Viết email →', 'th-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="th-two">${K.form('th-card th-ed', `<header class="th-eh"><b>Email nội bộ</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="th-card th-side"><p class="th-kick">XEM TRƯỚC</p>${P.preview()}<div class="th-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hướng xử lý →', 'th-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('th-plan',
      `<fieldset class="th-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="th-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'th-a', (id, l, on) => `<span class="th-box" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="th-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="th-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'th-k', (id, l, on) => `<span class="th-box" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="th-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'th-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="th-two">${K.handoff('th-card th-final', `<header class="th-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="th-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="th-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'th-btn')}`)}
      <aside class="th-card th-side th-memo"><p class="th-kick">BẢN GHI MỘT TRANG · MÔ PHỎNG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Hướng xử lý', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    thesis: { css: '/workspace/skins/thesis.css', render: M => `<div class="th">${top(M)}${nav(M)}<div class="th-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
