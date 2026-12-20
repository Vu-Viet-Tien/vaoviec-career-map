// Giao diện Data Governance: danh mục dữ liệu & từ điển nghiệp vụ (data catalog). Bảng "con số – cách tính" theo phòng thành thẻ
// định nghĩa kèm thanh giá trị trên cùng thang; ghi chú dạng "Từ A lên B: C" thành cầu nối từng bậc; ghi chú khác thành mục từ điển.
(() => {
  const K = window.VVKit;
  const n = t => { const m = String(t ?? '').match(/(\d+(?:\.\d{3})*(?:,\d+)?)/); return m ? +m[1].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  function defs(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length !== 3 || rows.length < 2 || rows.some(r => n(r[1]) == null)) return '';
    const mx = Math.max(...rows.map(r => n(r[1])));
    return `<div class="gl-defs">${rows.map((r, i) => `<article class="gl-def"><header><span class="gl-tag gl-t${i % 4}">${M.esc(r[0])}</span><b>${M.esc(r[1])}</b></header><div class="gl-bar" aria-hidden="true"><i class="gl-t${i % 4}" style="width:${n(r[1]) / mx * 100}%"></i></div><dl><dt>${M.esc(h[2])}</dt><dd>${M.esc(r[2])}</dd></dl></article>`).join('')}</div>`;
  }
  // "Từ 412 lên 438 tỷ: 26 tỷ hàng trả lại." → bậc cầu nối
  function bridge(M, src) {
    const st = (src.facts ?? []).map(f => String(f).match(/^Từ\s+(\d+(?:,\d+)?)\s+lên\s+(\d+(?:,\d+)?)\s*([^\s:]*)\s*:\s*(.*)$/)).filter(Boolean);
    if (st.length < 2) return '';
    const vals = st.flatMap(m => [+m[1].replace(',', '.'), +m[2].replace(',', '.')]), lo = Math.min(...vals) * .9, hi = Math.max(...vals), x = v => (v - lo) / (hi - lo) * 100;
    return `<div class="gl-br"><div class="gl-row"><span>${M.esc(st[0][1])} ${M.esc(st[0][3])}</span><div aria-hidden="true"><i class="gl-base" style="width:${x(+st[0][1].replace(',', '.'))}%"></i></div></div>${st.map(m => { const a = +m[1].replace(',', '.'), b = +m[2].replace(',', '.');
      return `<div class="gl-row"><span>${M.esc(m[4])}</span><div aria-hidden="true"><i class="gl-inc" style="margin-left:${x(a)}%;width:${x(b) - x(a)}%"></i></div><b>→ ${M.esc(m[2])} ${M.esc(m[3])}</b></div>`; }).join('')}</div>`;
  }
  const entries = (M, src, skip) => { const f = (src.facts ?? []).filter(x => !skip || !/^Từ\s+\d/.test(x)); return f.length ? `<ul class="gl-ent">${f.map(x => `<li>${M.esc(x)}</li>`).join('')}</ul>` : ''; };
  function body(M, src) {
    if (src.rows) return (defs(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    const b = bridge(M, src);
    return b + (entries(M, src, !!b) || (b ? '' : K.srcBody(M, src)));
  }

  const top = M => `<header class="gl-top"><div class="gl-logo" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="gl-app"><small>DANH MỤC DỮ LIỆU · TỪ ĐIỂN NGHIỆP VỤ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="gl-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="gl-nav" aria-label="Các bước">${K.steps(M, 'gl-step', (id, l, i, ok) => `<span class="gl-ix">${ok ? '✓' : String.fromCharCode(65 + i)}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="gl-two"><section class="gl-card"><p class="gl-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở danh mục dữ liệu →', 'gl-btn')}</section>
      <aside class="gl-card gl-entry" aria-label="Mẫu mục từ điển"><p class="gl-kick">MẪU MỤC TỪ ĐIỂN</p>${['Tên chỉ số', 'Định nghĩa', 'Cách tính', 'Chủ sở hữu', 'Nguồn', 'Ai được xem'].map(x => `<div><dt>${x}</dt><dd aria-hidden="true"></dd></div>`).join('')}</aside></div><div class="gl-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="gl-wrap"><nav class="gl-tree" aria-label="Dữ liệu"><p class="gl-kick">TÀI SẢN DỮ LIỆU</p>${CASE.sources.map(s => K.srcBtn(M, s, `<span aria-hidden="true">${s.rows ? '▦' : s.quotes ? '⎘' : '▤'}</span>${esc(s.title)}`, 'gl-src')).join('')}</nav>
      <section class="gl-card">${cur ? `<header class="gl-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="gl-empty"><span aria-hidden="true">⌗</span><p>Chọn một tài sản dữ liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="gl-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'gl-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="gl-card"><header class="gl-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'gl-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'gl-p', (p, i, on) => `<span class="gl-ix" aria-hidden="true">${on ? '✓' : '#'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="gl-actions">${K.next(M, 'post', 'Viết email →', 'gl-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="gl-two">${K.form('gl-card gl-ed', `<header class="gl-eh"><b>Email đề nghị duyệt định nghĩa</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="gl-card gl-side"><p class="gl-kick">XEM TRƯỚC</p>${P.preview()}<div class="gl-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc chuẩn hoá →', 'gl-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('gl-plan',
      `<fieldset class="gl-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="gl-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'gl-a', (id, l, on) => `<span class="gl-ix" aria-hidden="true">${on ? '✓' : '+'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="gl-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="gl-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'gl-k', (id, l, on) => `<span class="gl-key" aria-hidden="true">${on ? '●' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="gl-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'gl-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="gl-two">${K.handoff('gl-card gl-final', `<header class="gl-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="gl-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="gl-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'gl-btn')}`)}
      <aside class="gl-card gl-side gl-sum"><p class="gl-kick">PHIẾU QUẢN TRỊ DỮ LIỆU</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Chuẩn hoá', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    glossary: { css: '/workspace/skins/glossary.css', render: M => `<div class="gl">${top(M)}${nav(M)}<div class="gl-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
