// Giao diện HR Operations: màn hình đối soát kỳ lương. Thanh bước là dải tiến độ chia đoạn, bảng phát hiện có cột ảnh hưởng mang dấu +/−
// thành biểu đồ hai phía quanh 0 (chữ gốc in cạnh thanh); ghi chú có ngày thành lịch chi lương; ghi chú khác dạng phiếu ghi chú.
(() => {
  const K = window.VVKit;
  const sgn = t => { const m = String(t ?? '').match(/^\s*([+−-])\s*(\d+(?:[.,]\d+)?)/); return m ? (m[1] === '+' ? 1 : -1) * +m[2].replace(',', '.') : null; };

  function diverge(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    const j = h.findIndex((_, k) => k > 0 && rows.every(r => sgn(r[k]) != null));
    if (h.length < 3 || rows.length < 2 || j < 0) return '';
    const mx = Math.max(...rows.map(r => Math.abs(sgn(r[j]))));
    const other = h.map((_, k) => k).filter(k => k > 0 && k !== j);
    return `<div class="pq-div"><div class="pq-ax" aria-hidden="true"><span>−</span><span>0</span><span>+</span></div>${rows.map(r => { const v = sgn(r[j]), w = Math.abs(v) / mx * 50;
      return `<div class="pq-r"><div class="pq-lab"><p>${M.esc(r[0])}</p>${other.map(k => `<small>${M.esc(h[k])}: <b>${M.esc(r[k] ?? '')}</b></small>`).join('')}</div><div class="pq-track" aria-hidden="true"><i class="${v < 0 ? 'neg' : 'pos'}" style="${v < 0 ? `right:50%` : `left:50%`};width:${w}%"></i></div><span class="pq-val">${M.esc(r[j])}</span></div>`; }).join('')}<p class="pq-cap">${M.esc(h[j])} · thanh trái là số mang dấu −, thanh phải là số mang dấu +</p></div>`;
  }
  function cal(M, src) {
    const d = (src.facts ?? []).flatMap(f => [...String(f).matchAll(/(\d{1,2})\/(\d{1,2})/g)].map(m => [m[1], m[2]]));
    return d.length >= 2 ? `<div class="pq-cal">${d.map(([a, b]) => `<div><small>Th ${M.esc(b)}</small><b>${M.esc(a)}</b></div>`).join('')}</div>` : '';
  }
  const memo = (M, src) => src.facts?.length ? `<ul class="pq-memo">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>` : '';
  function body(M, src) {
    if (src.rows) return (diverge(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return cal(M, src) + (memo(M, src) || K.srcBody(M, src));
  }

  const top = M => `<header class="pq-top"><div class="pq-ico" aria-hidden="true">₫</div><div class="pq-app"><small>KỲ LƯƠNG · ĐỐI SOÁT TRƯỚC KHI CHI</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="pq-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="pq-nav" aria-label="Các bước">${K.steps(M, 'pq-step', (id, l, i, ok) => `<i aria-hidden="true"></i><span>${ok ? '✓ ' : ''}${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="pq-two"><section class="pq-card"><p class="pq-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả đối soát →', 'pq-btn')}</section>
      <aside class="pq-card pq-flow" aria-label="Quy trình kỳ lương"><p class="pq-kick">QUY TRÌNH KỲ LƯƠNG</p>${['Chốt biến động', 'Tính lương nháp', 'Đối soát', 'Kế toán duyệt', 'Chuyển ngân hàng'].map((x, i) => `<div><span>${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="pq-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="pq-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'pq-src')).join('')}</div>
      <section class="pq-card">${cur ? `<header class="pq-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="pq-empty"><span aria-hidden="true">₫</span><p>Chọn một bảng ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="pq-actions">${K.next(M, 'evp', 'Chọn lỗi →', 'pq-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="pq-card"><header class="pq-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'pq-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'pq-p', (p, i, on) => `<span class="pq-ck" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="pq-actions">${K.next(M, 'post', 'Viết email Kế toán →', 'pq-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="pq-two">${K.form('pq-card pq-ed', `<header class="pq-eh"><b>Email gửi Kế toán</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="pq-card pq-side"><p class="pq-kick">XEM TRƯỚC</p>${P.preview()}<div class="pq-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc sửa →', 'pq-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('pq-plan',
      `<fieldset class="pq-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="pq-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'pq-a', (id, l, on) => `<span class="pq-ck" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="pq-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="pq-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'pq-k', (id, l, on) => `<span class="pq-ck" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="pq-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'pq-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="pq-two">${K.handoff('pq-card pq-final', `<header class="pq-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="pq-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="pq-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'pq-btn')}`)}
      <aside class="pq-card pq-side pq-slip"><p class="pq-kick">PHIẾU ĐỐI SOÁT KỲ LƯƠNG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Lỗi', S.picks], ['Việc sửa', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    payrun: { css: '/workspace/skins/payrun.css', render: M => `<div class="pv">${top(M)}${nav(M)}<div class="pq-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
