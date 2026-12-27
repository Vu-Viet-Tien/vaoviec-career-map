// Giao diện Kế toán bán hàng (văn phòng phẩm): quyển sổ ô ly có tab chia màu. Hoá đơn nháp thành từng liên,
// giao hàng thành cặp thanh Kho xuất / Khách ký nhận, bảng giá thành tem giá. Chỉ đặt số liệu cạnh nhau, không gắn nhãn đúng sai.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/^\s*(\d+(?:\.\d{3})*)/); return m ? +m[1].replace(/\./g, '') : null; };
  const col = (src, re) => (src.head ?? []).findIndex(h => re.test(h));

  // Hoá đơn nháp → các liên hoá đơn: số lượng × đơn giá = thành tiền.
  function slips(M, src) {
    const q = col(src, /số lượng/i), p = col(src, /đơn giá/i), t = col(src, /thành tiền/i), { esc } = M;
    if ([q, p, t].some(x => x < 0) || !src.rows.every(r => num(r[t]) != null)) return '';
    const sum = src.rows.reduce((a, r) => a + num(r[t]), 0);
    return `<div class="st-slips">${src.rows.map(r => `<article class="st-slip"><header><span>HOÁ ĐƠN NHÁP</span><b>${esc(r[0])}</b></header><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p>
      <dl><div><dt>${esc(src.head[q])}</dt><dd>${esc(r[q])}</dd></div><div><dt>${esc(src.head[p])}</dt><dd>${esc(r[p])}</dd></div><div class="st-total"><dt>${esc(src.head[t])}</dt><dd>${esc(r[t])}</dd></div></dl></article>`).join('')}
      <div class="st-sum"><small>Cộng ${src.rows.length} bản nháp</small><b>${sum.toLocaleString('vi-VN')}đ</b></div></div>`;
  }
  // Phiếu xuất kho & biên bản giao → hai thanh cùng thang trong từng đơn.
  function handover(M, src) {
    const a = col(src, /kho xuất/i), b = col(src, /ký nhận/i), { esc } = M;
    if (a < 0 || b < 0) return '';
    const bar = (label, v, mx, cls) => { const n = num(v); return `<div class="st-row"><small>${esc(label)}</small><span class="st-track" aria-hidden="true"><i class="${cls}" style="width:${n == null || !mx ? 0 : n / mx * 100}%"></i></span><b>${esc(v)}</b></div>`; };
    return `<div class="st-hand">${src.rows.map(r => { const mx = Math.max(num(r[a]) ?? 0, num(r[b]) ?? 0);
      return `<article><header><b>${esc(r[0])}</b><span>${esc(r[1])}</span></header>${bar(src.head[a], r[a], mx, 'out')}${bar(src.head[b], r[b], mx, 'got')}<p>${esc(r[4] ?? '')}</p></article>`; }).join('')}</div>`;
  }
  // Bảng giá → tem giá treo.
  function tags(M, src) {
    const u = col(src, /đơn vị/i), p = col(src, /giá bán/i), { esc } = M;
    if (u < 0 || p < 0) return '';
    return `<div class="st-tags">${src.rows.map(r => `<article class="st-tag"><i aria-hidden="true"></i><h3>${esc(r[0])}</h3><b>${esc(r[p])}<small>đ / ${esc(r[u].toLowerCase())}</small></b><p>Quy cách: ${esc(r[3] ?? '')}</p></article>`).join('')}</div>`;
  }
  const viz = (M, src) => src.rows ? (slips(M, src) || handover(M, src) || tags(M, src)) : '';

  const top = M => `<header class="st-top"><span class="st-logo" aria-hidden="true">✎</span><div><small>${M.esc(M.CASE.company)}</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="st-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="st-nav" aria-label="Các bước">${K.steps(M, 'st-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;
  const head = (M, t, s) => `<header class="st-h"><b>${M.esc(t)}</b><small>${M.esc(s)}</small></header>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="st-two"><section class="st-page st-letter"><p class="st-kick">Lời nhắn từ ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở tập chứng từ →', 'st-btn')}</section>
      <aside class="st-note"><p class="st-kick">Giấy nhớ</p><p>Một hoá đơn bán hàng cần khớp với:</p><ul><li>Biên bản giao hàng</li><li>Bảng giá và đơn vị tính</li><li>Hợp đồng của khách</li></ul><p class="st-small">Tình huống và số liệu trong bài là giả lập để luyện nghề.</p></aside></div><div class="st-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M), v = cur ? viz(M, cur) : '';
    return `${M.errorBox('data')}<p class="st-lead">${esc(M.UI.dataLead)}</p><div class="st-binder" role="group" aria-label="Tập chứng từ">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<b>${esc(s.title)}</b><small>${M.s.read[s.id] ? '✓ Đã xem' : 'Chưa xem'}</small>`, `st-src c${i % 5}`)).join('')}</div>
      <section class="st-page st-sheet">${cur ? `${head(M, cur.title, cur.meta)}${v ? `${v}<details class="st-raw"><summary>Xem dạng bảng</summary>${K.srcBody(M, cur)}</details>` : K.srcBody(M, cur)}${cur.note ? `<p class="st-small">${esc(cur.note)}</p>` : ''}` : `<div class="st-empty"><span aria-hidden="true">🗂️</span><p>Chọn một tab chứng từ phía trên (${M.readCount()}/${CASE.sources.length} đã xem).</p></div>`}</section>
      <div class="st-actions">${K.next(M, 'evp', 'Chọn điểm cần sửa →', 'st-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M;
    return `${M.errorBox('evp')}<section class="st-page">${head(M, `${UI.pick.summary} · ${M.chosen().length}/${PICK}`, UI.pick.lead)}
      ${K.pillars(M, 'st-items', CASE.pillars.map((p, i) => K.pick(M, p, i, 'st-item', (p, i, on) => `<span class="st-tick" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="st-actions">${K.next(M, 'post', 'Viết email cho khách →', 'st-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M);
    return `${M.errorBox('post')}<div class="st-two">${K.form('st-page st-mail', `${head(M, 'Thư gửi khách hàng', M.UI.write.lead)}
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="st-page st-aside"><p class="st-kick">Xem trước</p>${P.preview()}<div class="st-bar" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'st-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('st-plan',
      `<fieldset class="st-page"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="st-todo">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'st-do', (id, l, on) => `<span class="st-tick" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="st-page"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="st-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'st-kpi', (id, l, on) => `<span class="st-pin" aria-hidden="true">${on ? '●' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="st-actions">${K.next(M, 'handoff', 'Trình duyệt →', 'st-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="st-two">${K.handoff('st-page st-final', `${head(M, `Trình ${CASE.managerShort}`, CASE.handoff.subject)}
        <p class="st-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="st-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'st-btn')}`)}
      <aside class="st-note st-aside"><p class="st-kick">Phiếu tóm tắt</p>${[['Điểm cần sửa', S.picks], ['Email', S.post ? [S.post] : []], ['Việc xử lý', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<h3>${k}</h3>${v.length ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p>—</p>'}`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    stationery: { css: '/workspace/skins/stationery.css', render: M => `<div class="st">${top(M)}${nav(M)}<div class="st-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
