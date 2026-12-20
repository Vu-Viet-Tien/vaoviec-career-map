// Giao diện Data Scientist: bảng theo dõi thí nghiệm mô hình. Danh sách "run" bên trái, biểu đồ AUC/Accuracy theo phiên bản,
// thanh chia đơn bị gắn cờ, nhận định dạng ô notebook, email đề xuất, kế hoạch triển khai dạng pipeline và thẻ mô hình khi bàn giao.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').match(/\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };

  // Bảng có cột AUC / Accuracy → mỗi chỉ số một nhóm thanh, thang 0–1 (hoặc 0–100%).
  function metrics(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    const cols = h.map((t, j) => ({ t, j })).filter(c => c.j && rows.every(r => num(r[c.j]) != null));
    if (!cols.length || rows.length < 2) return '';
    return `<div class="ml-mx">${cols.map(c => { const pct = rows.some(r => /%/.test(r[c.j]));
      return `<div class="ml-g"><p>${M.esc(c.t)}</p>${rows.map((r, i) => { const v = num(r[c.j]), w = pct ? v : v * 100;
        return `<div class="ml-b"><span>${M.esc(r[0])}</span><div><i class="c${i % 3}" style="width:${w}%"></i></div><b>${M.esc(r[c.j])}</b></div>`; }).join('')}
        <div class="ml-ax" aria-hidden="true"><span>0</span><span>${pct ? '50%' : '0,5'}</span><span>${pct ? '100%' : '1'}</span></div></div>`; }).join('')}</div>`;
  }
  // Facts "Gắn cờ N đơn; trong đó A đơn thật sự bị bom" + "B đơn bị gắn cờ là khách thật" → thanh chia A / B.
  function flagged(M, src) {
    const t = (src.facts ?? []).join(' ');
    const all = t.match(/Gắn cờ ([\d.]+) đơn/), a = t.match(/([\d.]+) đơn thật sự bị bom/), b = t.match(/([\d.]+) đơn bị gắn cờ là khách thật/);
    if (!all || !a || !b) return '';
    const n = num(all[1]), x = num(a[1]), y = num(b[1]);
    if (!n || x + y !== n) return '';
    return `<figure class="ml-fl"><figcaption>${M.esc(all[1])} đơn bị gắn cờ</figcaption><div class="ml-fb"><i style="flex:${x}"><b>${M.esc(a[1])}</b></i><i style="flex:${y}"><b>${M.esc(b[1])}</b></i></div>
      <p class="ml-lg"><span></span>Thật sự bị bom <span></span>Khách thật nhận hàng</p></figure>`;
  }
  const top = M => `<header class="ml-top"><div class="ml-logo" aria-hidden="true"><i></i><i></i><i></i></div><div class="ml-app"><small>THEO DÕI THÍ NGHIỆM · MÔ HÌNH</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ml-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ml-nav" aria-label="Các bước">${K.steps(M, 'ml-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc, CASE } = M;
    return `<div class="ml-two"><section class="ml-card"><p class="ml-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả thí nghiệm →', 'ml-btn')}</section>
      <aside class="ml-card ml-cell"><p class="ml-kick">NOTEBOOK</p><pre><span>In [1]:</span> sources = ${CASE.sources.length}
<span>In [2]:</span> chon_nhan_dinh = ${M.PICK}
<span>In [3]:</span> han = "${esc(CASE.deadline)}"</pre></aside></div><div class="ml-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? metrics(M, cur) : flagged(M, cur)) : '';
    return `${M.errorBox('data')}<div class="ml-desk"><nav class="ml-runs" aria-label="Nguồn dữ liệu"><p class="ml-kick">RUNS · ${M.readCount()}/${CASE.sources.length}</p>${CASE.sources.map((s, i) => K.srcBtn(M, s, `<span class="ml-id">#${String(i + 1).padStart(2, '0')}</span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>`, 'ml-src')).join('')}</nav>
      <section class="ml-card">${cur ? `<header class="ml-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="ml-empty"><span aria-hidden="true">⌁</span><p>Chọn một run bên trái để xem kết quả.</p></div>`}</section></div>
      <div class="ml-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'ml-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ml-card"><header class="ml-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ml-ins', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ml-in', (p, i, on) => `<span class="ml-ln" aria-hidden="true">[${on ? '✓' : ' '}]</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ml-actions">${K.next(M, 'post', 'Viết email đề xuất →', 'ml-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ml-two">${K.form('ml-card ml-mail', `<header class="ml-mh"><b>Email đề xuất</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ml-card ml-side"><p class="ml-kick">XEM TRƯỚC</p>${P.preview()}<div class="ml-prog"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc triển khai →', 'ml-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ml-plan',
      `<fieldset class="ml-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ml-pipe">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ml-st', (id, l, on) => `<span class="ml-node" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ml-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ml-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ml-k', (id, l, on) => `<span class="ml-sp" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ml-actions">${K.next(M, 'handoff', 'Bàn giao →', 'ml-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ml-two">${K.handoff('ml-card ml-final', `<header class="ml-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ml-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ml-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ml-btn')}`)}
      <aside class="ml-card ml-side ml-mc"><p class="ml-kick">THẺ MÔ HÌNH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Triển khai', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    mlrun: { css: '/workspace/skins/mlrun.css', render: M => `<div class="ml">${top(M)}${nav(M)}<div class="ml-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
