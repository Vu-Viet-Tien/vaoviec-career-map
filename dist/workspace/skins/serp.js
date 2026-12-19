// Giao diện SEO: bảng điều khiển tìm kiếm. Ô tìm kiếm ở đầu trang, biểu đồ cột trước/sau theo nhóm trang,
// kết quả quét kỹ thuật dạng danh sách lỗi, phiếu yêu cầu sửa lỗi, phương án hiển thị như kết quả tìm kiếm.
(() => {
  const K = window.VVKit;
  const n = t => +String(t).replace(/[^\d,-]/g, '').replace(',', '.').replace('−', '-') || 0;
  function compare(M, src) {
    const h = src.head ?? [], a = h.findIndex(x => /^trước/i.test(x)), b = h.findIndex(x => /^sau/i.test(x));
    if (a < 0 || b < 0) return '';
    const rows = src.rows.filter(r => !/^tổng/i.test(r[0])), tot = src.rows.find(r => /^tổng/i.test(r[0])), max = Math.max(...rows.map(r => Math.max(n(r[a]), n(r[b]))), 1);
    return `${tot ? `<div class="sp-kpis"><div><small>${M.esc(h[a])}</small><b>${M.esc(tot[a])}</b></div><div><small>${M.esc(h[b])}</small><b>${M.esc(tot[b])}</b></div><div class="down"><small>Thay đổi</small><b>${M.esc(tot[tot.length - 1])}</b></div></div>` : ''}
      <div class="sp-bars" role="img" aria-label="So sánh trước và sau theo nhóm trang">${rows.map(r => `<div class="sp-br"><span class="sp-bl">${M.esc(r[0])}</span><div class="sp-pair"><i class="a" style="width:${n(r[a]) / max * 100}%"><em>${M.esc(r[a])}</em></i><i class="b" style="width:${n(r[b]) / max * 100}%"><em>${M.esc(r[b])}</em></i></div><span class="sp-d ${n(r[r.length - 1]) < 0 ? 'neg' : ''}">${M.esc(r[r.length - 1])}</span></div>`).join('')}
      <p class="sp-key"><i class="a"></i>${M.esc(h[a])} <i class="b"></i>${M.esc(h[b])}</p></div>`;
  }
  const issues = (M, src) => src.facts ? `<ul class="sp-issues">${src.facts.map(f => { const bad = /404|noindex|canonical|lỗi|sai/i.test(f); return `<li class="${bad ? 'err' : 'ok'}"><span>${bad ? '✕' : '✓'}</span><p>${M.esc(f)}</p></li>`; }).join('')}</ul>` : '';
  const top = M => `<header class="sp-top"><span class="sp-logo"><b aria-hidden="true">N</b>NOVA Search Console</span><div class="sp-search" role="search"><span aria-hidden="true">🔍</span><span>${M.esc(M.CASE.brief.subject)}</span></div><span class="sp-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="sp-nav" aria-label="Các bước">${K.steps(M, 'sp-step', (id, l, i, ok) => `<span class="sp-dot">${ok ? '✓' : ''}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="sp-two"><section class="sp-card"><p class="sp-kick">YÊU CẦU TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở báo cáo hiệu suất →', 'sp-btn')}</section>
      <aside class="sp-card sp-health"><p class="sp-kick">SỨC KHOẺ WEBSITE</p><div class="sp-gauge" aria-hidden="true"><span></span></div><b>Cần kiểm tra</b><small>Chưa rõ nguyên nhân. Mở dữ liệu để chẩn đoán.</small></aside></div><div class="sp-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const body = cur ? (cur.rows && compare(M, cur)) || (/quét|crawl/i.test(cur.title + cur.id) && issues(M, cur)) || K.srcBody(M, cur) : '';
    return `${M.errorBox('data')}<div class="sp-console"><aside class="sp-menu" aria-label="Báo cáo">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="sp-mi">${s.rows ? '📈' : s.quotes ? '📎' : /quét|crawl/i.test(s.title + s.id) ? '🧰' : '📄'}</span><span>${esc(s.title)}</span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'sp-item')).join('')}<p>${M.readCount()}/${CASE.sources.length} báo cáo đã xem</p></aside>
      <section class="sp-card">${cur ? `<header class="sp-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${body}` : `<div class="sp-empty"><span>📊</span><p>Chọn một báo cáo ở menu bên trái.</p></div>`}</section></div>
      <div class="sp-actions">${K.next(M, 'evp', 'Chẩn đoán nguyên nhân →', 'sp-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="sp-card"><header class="sp-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'sp-diag', CASE.pillars.map((p, i) => K.pick(M, p, i, 'sp-dx', (p, i, on) => `<span class="sp-sev">${on ? '!' : '?'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="sp-actions">${K.next(M, 'post', 'Tạo yêu cầu sửa lỗi →', 'sp-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="sp-two">${K.form('sp-card sp-ticket', `<header class="sp-h"><b>🎫 Yêu cầu sửa lỗi (email)</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="sp-card sp-side"><p class="sp-kick">XEM TRƯỚC</p>${P.preview()}<div class="sp-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc sửa →', 'sp-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('sp-plan',
      `<fieldset class="sp-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="sp-results">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'sp-res', (id, l, on) => `<span class="sp-url">nova.vn › ke-hoach › ${esc(id)}</span><span class="sp-title">${esc(l)}</span><span class="sp-snip">${on ? '✓ Đã thêm vào kế hoạch sửa' : 'Bấm để thêm vào kế hoạch sửa'}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="sp-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="sp-tiles">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'sp-tile', (id, l, on) => `<svg viewBox="0 0 60 20" aria-hidden="true"><polyline points="0,${14 - i},12,${12 + i % 3},24,${9 + i % 2},36,${11 - i % 3},48,${6 + i % 4},60,${4 + i % 2}"/></svg><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="sp-actions">${K.next(M, 'handoff', 'Viết báo cáo →', 'sp-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="sp-two">${K.handoff('sp-card sp-report', `<header class="sp-h"><b>Báo cáo gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="sp-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="sp-alert"><b>🔔 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Kết luận và đề xuất')}${K.submit(M, 'Gửi báo cáo', 'sp-btn')}`)}
      <aside class="sp-card sp-side"><p class="sp-kick">TÓM TẮT CHẨN ĐOÁN</p><ul class="sp-sum">${S.picks.map(x => `<li class="e">${esc(x)}</li>`).join('')}${S.channels.map(x => `<li class="f">${esc(x)}</li>`).join('')}${S.kpis.map(x => `<li class="k">${esc(x)}</li>`).join('')}</ul></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    serp: { css: '/workspace/skins/serp.css', render: M => `<div class="sp">${top(M)}${nav(M)}<div class="sp-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
