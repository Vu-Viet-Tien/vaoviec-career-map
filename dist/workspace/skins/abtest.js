// Giao diện Product Analyst: báo cáo thử nghiệm A/B. Bảng kết quả thành biểu đồ khoảng tin cậy (mỗi chỉ số một trục riêng quanh 0,
// chấm là mức chênh, vạch là khoảng tin cậy như trong bảng); ghi chú "Tuần n: x" thành cột theo tuần; không gắn nhãn thắng/thua.
(() => {
  const K = window.VVKit;
  const sn = t => +String(t).replace('−', '-').replace(',', '.');
  const NUM = '([+−-]?\\d+(?:,\\d+)?)';

  function forest(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 4 || rows.length < 2) return '';
    const last = h.length - 1;
    const P = rows.map(r => { const s = String(r[last] ?? ''), pt = s.match(new RegExp('^\\s*' + NUM)), ci = s.match(new RegExp('\\(\\s*' + NUM + '[^\\d+−-]*đến\\s*' + NUM)); return pt ? { pt: sn(pt[1]), lo: ci ? sn(ci[1]) : null, hi: ci ? sn(ci[2]) : null } : null; });
    if (P.filter(Boolean).length < 2) return '';
    return `<figure class="ab-forest"><figcaption><span><i class="ab-dot" aria-hidden="true"></i>${M.esc(h[last])}</span><span><i class="ab-ci" aria-hidden="true"></i>Khoảng tin cậy (nếu bảng có)</span></figcaption>${rows.map((r, i) => { const p = P[i];
      const side = `<div class="ab-ab"><span>${M.esc(h[1])}: <b>${M.esc(r[1])}</b></span><span>${M.esc(h[2])}: <b>${M.esc(r[2])}</b></span></div>`;
      if (!p) return `<div class="ab-fr"><p>${M.esc(r[0])}</p><div class="ab-none">${M.esc(r[last] || '—')}</div>${side}</div>`;
      const m = Math.max(Math.abs(p.pt), Math.abs(p.lo ?? 0), Math.abs(p.hi ?? 0)) * 1.35 || 1, x = v => 50 + v / m * 50;
      return `<div class="ab-fr"><p>${M.esc(r[0])}</p><div class="ab-axis" aria-hidden="true"><span class="ab-zero"></span>${p.lo != null ? `<span class="ab-bar" style="left:${x(p.lo)}%;width:${x(p.hi) - x(p.lo)}%"></span>` : ''}<span class="ab-pt" style="left:${x(p.pt)}%"></span></div><b class="ab-val">${M.esc(r[last])}</b>${side}</div>`; }).join('')}<p class="ab-note">Mỗi dòng có thang riêng, vạch giữa là 0.</p></figure>`;
  }
  function weeks(M, src) {
    const w = (src.facts ?? []).flatMap(f => [...String(f).matchAll(new RegExp('Tuần\\s*(\\d+)\\s*:\\s*' + NUM, 'g'))]).map(m => ({ k: m[1], v: sn(m[2]), t: m[2] }));
    if (w.length < 3) return '';
    const mx = Math.max(...w.map(x => Math.abs(x.v))) || 1;
    return `<div class="ab-weeks" aria-label="Theo tuần">${w.map(x => `<div class="ab-wk"><b>${M.esc(x.t)}</b><div aria-hidden="true"><i style="height:${Math.abs(x.v) / mx * 100}%"></i></div><small>Tuần ${M.esc(x.k)}</small></div>`).join('')}</div>`;
  }
  const notes = (M, src) => src.facts?.length ? `<ul class="ab-notes">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>` : '';
  function body(M, src) {
    if (src.rows) return (forest(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return weeks(M, src) + (notes(M, src) || K.srcBody(M, src));
  }

  const top = M => `<header class="ab-top"><div class="ab-badge" aria-hidden="true"><span>A</span><span>B</span></div><div class="ab-app"><small>NỀN TẢNG THỬ NGHIỆM · BÁO CÁO KẾT QUẢ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ab-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ab-nav" aria-label="Các bước">${K.steps(M, 'ab-step', (id, l, i, ok) => `<span class="ab-i">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ab-two"><section class="ab-card"><p class="ab-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả thử nghiệm →', 'ab-btn')}</section>
      <aside class="ab-card ab-split" aria-label="Thiết kế thử nghiệm"><p class="ab-kick">THIẾT KẾ THỬ NGHIỆM</p><div class="ab-arms"><div><b>A</b><small>Đối chứng</small></div><div><b>B</b><small>Thử</small></div></div><p class="ab-mini">Chỉ số chính · Chỉ số bảo vệ · Thời gian chạy · Phân nhóm</p></aside></div><div class="ab-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ab-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'ab-src')).join('')}</div>
      <section class="ab-card">${cur ? `<header class="ab-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="ab-empty"><span aria-hidden="true">A│B</span><p>Chọn một báo cáo ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ab-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'ab-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ab-card"><header class="ab-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ab-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ab-p', (p, i, on) => `<span class="ab-i" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ab-actions">${K.next(M, 'post', 'Viết email kết luận →', 'ab-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ab-two">${K.form('ab-card ab-ed', `<header class="ab-eh"><b>Email kết luận thử nghiệm</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ab-card ab-side"><p class="ab-kick">XEM TRƯỚC</p>${P.preview()}<div class="ab-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn bước tiếp →', 'ab-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ab-plan',
      `<fieldset class="ab-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ab-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ab-a', (id, l, on) => `<span class="ab-tg" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ab-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ab-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ab-k', (id, l, on) => `<span class="ab-i" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ab-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'ab-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ab-two">${K.handoff('ab-card ab-final', `<header class="ab-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ab-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ab-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ab-btn')}`)}
      <aside class="ab-card ab-side ab-sum"><p class="ab-kick">TÓM TẮT QUYẾT ĐỊNH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Bước tiếp', S.channels], ['Chỉ số quyết định', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    abtest: { css: '/workspace/skins/abtest.css', render: M => `<div class="ab">${top(M)}${nav(M)}<div class="ab-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
