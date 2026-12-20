// Giao diện People Analytics: sổ phân tích dữ liệu nhân sự (dạng notebook báo cáo). Bảng theo bộ phận có cột tỷ lệ % thành biểu đồ
// kẹo mút trên thang 0–100% (số gốc các cột khác in cạnh); ghi chú có ≥3 cặp "nhãn N%" thành dải 100% chia phần; ghi chú khác dạng ô kết quả.
(() => {
  const K = window.VVKit;
  const pct = t => { const m = String(t ?? '').match(/^\s*(\d+(?:,\d+)?)\s*%\s*$/); return m ? +m[1].replace(',', '.') : null; };

  function lolli(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    const j = h.findIndex((_, k) => k > 0 && rows.every(r => pct(r[k]) != null));
    if (h.length < 3 || rows.length < 2 || j < 0) return '';
    const other = h.map((_, k) => k).filter(k => k > 0 && k !== j);
    return `<div class="ch-lol"><div class="ch-ax" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>${rows.map(r => `<div class="ch-r${/toàn/i.test(r[0]) ? ' ch-all' : ''}"><div class="ch-lab"><b>${M.esc(r[0])}</b>${other.map(k => `<small>${M.esc(h[k])}: ${M.esc(r[k] ?? '')}</small>`).join('')}</div><div class="ch-tr" aria-hidden="true"><i style="width:${pct(r[j])}%"></i><b style="left:${pct(r[j])}%"></b></div><span class="ch-v">${M.esc(r[j])}</span></div>`).join('')}<p class="ch-cap">${M.esc(h[j])}</p></div>`;
  }
  function mix(M, f) {
    const parts = [...String(f).matchAll(/([^,:;.]+?)\s+(\d+(?:,\d+)?)%/g)].map(m => ({ l: m[1].replace(/^.*?:\s*/, '').trim(), v: +m[2].replace(',', '.') }));
    const sum = parts.reduce((a, p) => a + p.v, 0);
    return parts.length >= 3 && sum > 90 && sum <= 101 ? `<div class="ch-mix" aria-hidden="true">${parts.map((p, i) => `<span class="ch-m${i % 5}" style="flex:${p.v}"><b>${M.esc(String(p.v).replace('.', ','))}%</b></span>`).join('')}</div><ul class="ch-ml">${parts.map((p, i) => `<li><i class="ch-m${i % 5}" aria-hidden="true"></i>${M.esc(p.l)} · ${M.esc(String(p.v).replace('.', ','))}%</li>`).join('')}</ul>` : '';
  }
  const cells = (M, src) => src.facts?.length ? `<div class="ch-cells">${src.facts.map((f, i) => `<article><code>[${i + 1}]</code><div>${mix(M, f)}<p>${M.esc(f)}</p></div></article>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) return (lolli(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return cells(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="ch-top"><div class="ch-ico" aria-hidden="true">∑</div><div class="ch-app"><small>PHÂN TÍCH NHÂN SỰ · BÁO CÁO THEO NHÓM</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ch-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ch-nav" aria-label="Các bước">${K.steps(M, 'ch-step', (id, l, i, ok) => `<code>${ok ? '✓' : 'In [' + (i + 1) + ']'}</code><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ch-two"><section class="ch-card"><p class="ch-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu →', 'ch-btn')}</section>
      <aside class="ch-card ch-q" aria-label="Câu hỏi phân tích"><p class="ch-kick">KHUNG PHÂN TÍCH</p>${['Ở đâu?', 'Khi nào?', 'Vì sao?', 'Tốn bao nhiêu?', 'Được phép dùng dữ liệu nào?'].map(x => `<div><span aria-hidden="true">›</span>${x}</div>`).join('')}</aside></div><div class="ch-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ch-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'ch-src')).join('')}</div>
      <section class="ch-card">${cur ? `<header class="ch-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="ch-empty"><span aria-hidden="true">∑</span><p>Chọn một bảng ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ch-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'ch-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ch-card"><header class="ch-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ch-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ch-p', (p, i, on) => `<span class="ch-ck" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ch-actions">${K.next(M, 'post', 'Viết email →', 'ch-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ch-two">${K.form('ch-card ch-ed', `<header class="ch-eh"><b>Email kết quả phân tích</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ch-card ch-side"><p class="ch-kick">XEM TRƯỚC</p>${P.preview()}<div class="ch-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hành động →', 'ch-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ch-plan',
      `<fieldset class="ch-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ch-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ch-a', (id, l, on) => `<span class="ch-ck" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ch-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ch-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ch-k', (id, l, on) => `<span class="ch-fx" aria-hidden="true">ƒ</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ch-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'ch-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ch-two">${K.handoff('ch-card ch-final', `<header class="ch-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ch-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ch-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ch-btn')}`)}
      <aside class="ch-card ch-side ch-sum"><p class="ch-kick">TÓM TẮT PHÂN TÍCH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Hành động', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    cohort: { css: '/workspace/skins/cohort.css', render: M => `<div class="ch">${top(M)}${nav(M)}<div class="ch-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
