// Giao diện Business Operations: phòng điều hành vận hành (control tower). Đèn trạng thái cho các bước, bảng theo kho thành thanh
// tổng đơn có phần con tô đậm (số liệu gốc in cạnh), ghi chú dạng nhật ký sự cố đánh số; việc xử lý dạng phiếu hành động.
(() => {
  const K = window.VVKit;
  const int = t => { const m = String(t ?? '').match(/^\s*(\d{1,3}(?:\.\d{3})+|\d+)\s*$/); return m ? +m[1].replace(/\./g, '') : null; };

  // Bảng (đơn vị, tổng, phần con, tỷ lệ?) với hai cột số nguyên → thanh tổng có phần con.
  function stack(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0] && !/^tổng/i.test(r[0]));
    if (h.length < 3 || rows.length < 2) return '';
    const a = rows.map(r => int(r[1])), b = rows.map(r => int(r[2]));
    if (a.some(x => x == null) || b.some(x => x == null)) return '';
    const mx = Math.max(...a);
    return `<div class="or-stack"><p class="or-leg"><span class="or-l1" aria-hidden="true"></span>${M.esc(h[1])}<span class="or-l2" aria-hidden="true"></span>${M.esc(h[2])}</p>${rows.map((r, i) => `<div class="or-sr"><p>${M.esc(r[0])}</p><div class="or-track" aria-hidden="true"><div style="width:${a[i] / mx * 100}%"><i style="width:${b[i] / a[i] * 100}%"></i></div></div><div class="or-nums"><span>${M.esc(r[1])}</span><span>${M.esc(r[2])}</span>${h[3] ? `<b>${M.esc(r[3] ?? '')}</b>` : ''}</div></div>`).join('')}</div>`;
  }
  const log = (M, src) => src.facts?.length ? `<ol class="or-log">${src.facts.map((f, i) => `<li><code>${String(i + 1).padStart(2, '0')}</code><p>${M.esc(f)}</p></li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (stack(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return log(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="or-top"><div class="or-live" aria-hidden="true"><i></i>ĐANG THEO DÕI</div><div class="or-app"><small>PHÒNG ĐIỀU HÀNH VẬN HÀNH</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="or-clock"><small>Giờ mô phỏng</small><b>${K.simClock(M, 9 * 60)}</b></div><span class="or-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="or-nav" aria-label="Các bước">${K.steps(M, 'or-step', (id, l, i, ok) => `<span class="or-led" aria-hidden="true"></span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="or-two"><section class="or-card"><p class="or-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng điều hành →', 'or-btn')}</section>
      <aside class="or-card or-chain" aria-label="Chuỗi xử lý đơn"><p class="or-kick">CHUỖI XỬ LÝ ĐƠN</p>${['Nhận đơn', 'Đóng gói', 'Xuất kho', 'Giao hàng', 'Khách nhận'].map(x => `<div><i aria-hidden="true"></i>${x}</div>`).join('')}</aside></div><div class="or-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="or-panels" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<small>${s.rows ? 'BẢNG' : s.quotes ? 'TỆP' : 'GHI CHÚ'}</small><b>${esc(s.title)}</b>`, 'or-src')).join('')}</div>
      <section class="or-card">${cur ? `<header class="or-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="or-empty"><span aria-hidden="true">◉</span><p>Chọn một bảng ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="or-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'or-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="or-card"><header class="or-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'or-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'or-p', (p, i, on) => `<code class="or-tag" aria-hidden="true">${on ? '✓' : 'P' + (i + 1)}</code><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="or-actions">${K.next(M, 'post', 'Viết email →', 'or-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="or-two">${K.form('or-card or-ed', `<header class="or-eh"><b>Email xử lý sự cố</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="or-card or-side"><p class="or-kick">XEM TRƯỚC</p>${P.preview()}<div class="or-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc xử lý →', 'or-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('or-plan',
      `<fieldset class="or-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="or-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'or-a', (id, l, on) => `<span class="or-ticket" aria-hidden="true"><small>VIỆC</small>${String(i + 1).padStart(2, '0')}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="or-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="or-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'or-k', (id, l, on) => `<span class="or-led" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="or-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'or-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="or-two">${K.handoff('or-card or-final', `<header class="or-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="or-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="or-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'or-btn')}`)}
      <aside class="or-card or-side or-rep"><p class="or-kick">BÁO CÁO SỰ CỐ</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Việc xử lý', S.channels], ['Chỉ số theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    opsroom: { css: '/workspace/skins/opsroom.css', render: M => `<div class="or">${top(M)}${nav(M)}<div class="or-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
