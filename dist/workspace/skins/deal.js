// Giao diện Quản lý khách hàng lớn: bàn đàm phán. Đề nghị của khách dạng thẻ yêu cầu, lợi nhuận còn lại theo từng phương án,
// tỷ trọng doanh thu, nhận định, email, kế hoạch hợp tác "đổi gì lấy gì" và biên bản đàm phán.
(() => {
  const K = window.VVKit;
  function asks(M, src) {
    const f = src.facts ?? [];
    if (!/đề nghị/i.test(src.title)) return '';
    return `<div class="dl-asks">${f.map(x => { const why = /^lý do/i.test(x); return `<div class="dl-ask ${why ? 'why' : ''}"><span>${why ? '💬' : '✋'}</span><p>${M.esc(x)}</p></div>`; }).join('')}</div>`;
  }
  function scen(M, src) {
    const f = src.facts ?? [], rows = f.map(x => { const m = x.match(/(?:còn|giữ)\s*khoảng\s*(\d+(?:,\d+)?)\s*tỷ/gi); return m ? { t: x, v: m.map(s => +s.match(/(\d+(?:,\d+)?)/)[1].replace(',', '.')) } : null; }).filter(Boolean);
    if (!rows.length) return '';
    const max = Math.max(...rows.flatMap(r => r.v));
    return `<div class="dl-scen"><p class="dl-cap">Lợi nhuận gộp còn lại theo phương án (tỷ đồng)</p>${rows.map(r => `<div class="dl-sr"><p>${M.esc(r.t.split(/[:;]/)[0])}</p>${r.v.map((x, i) => `<div class="dl-sb ${x < max * .7 ? 'low' : ''}"><i style="width:${x / max * 100}%"></i><b>${String(x).replace('.', ',')}${r.v.length > 1 ? (i ? ' (kèm phí)' : '') : ''}</b></div>`).join('')}</div>`).join('')}</div>`;
  }
  function split(M, src) {
    const r = (src.rows ?? []).map(x => [x[0], (String(x[1]).match(/\((\d+)%\)/) ?? [])[1]]).filter(x => x[1]);
    if (r.length < 2) return '';
    return `<div class="dl-split">${r.map((x, i) => `<span class="s${i}" style="flex:${x[1]}"><b>${x[1]}%</b>${M.esc(x[0])}</span>`).join('')}</div>`;
  }
  const top = M => `<header class="dl-top"><div class="dl-vs"><span class="dl-us">NOVA</span><i>⇄</i><span class="dl-them">KH</span></div><div><small>KHÁCH HÀNG LỚN · ĐÀM PHÁN</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="dl-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="dl-nav" aria-label="Các bước">${K.steps(M, 'dl-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dl-two"><section class="dl-card"><p class="dl-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Chuẩn bị đàm phán →', 'dl-btn')}</section>
      <aside class="dl-card dl-zone"><p class="dl-kick">VÙNG ĐÀM PHÁN</p><div class="dl-zbar"><span class="a">Điều khách muốn</span><span class="z">Vùng hai bên cùng có lợi</span><span class="b">Giới hạn của NOVA</span></div><p>Không nhượng bộ miễn phí: mỗi điều cho đi nên đổi lấy một cam kết.</p></aside></div><div class="dl-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (asks(M, cur) || (scen(M, cur) || split(M, cur)) + K.srcBody(M, cur)) : '';
    return `${M.errorBox('data')}<div class="dl-desk"><aside class="dl-folder" aria-label="Hồ sơ đàm phán">${CASE.sources.map(s => K.srcBtn(M, s, `<span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>${M.s.read[s.id] ? '<i>✓</i>' : ''}`, 'dl-src')).join('')}</aside>
      <section class="dl-card">${cur ? `<header class="dl-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}` : `<div class="dl-empty"><span>🤝</span><p>Chọn một hồ sơ bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="dl-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'dl-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="dl-card"><header class="dl-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'dl-cards', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dl-chip', (p, i, on) => `<span class="dl-coin">${on ? '★' : '◇'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="dl-actions">${K.next(M, 'post', 'Viết email cho khách →', 'dl-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="dl-two">${K.form('dl-card dl-mail', `<header class="dl-h"><b>Email phản hồi đề nghị</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="dl-card dl-side"><p class="dl-kick">KHÁCH SẼ ĐỌC</p>${P.preview()}<div class="dl-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên kế hoạch hợp tác →', 'dl-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('dl-plan',
      `<fieldset class="dl-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="dl-terms">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'dl-term', (id, l, on) => `<span class="dl-hand">${on ? '🤝' : '·'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="dl-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="dl-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'dl-kpi', (id, l, on) => `<span class="dl-flag">${on ? '▲' : '△'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="dl-actions">${K.next(M, 'handoff', 'Trình phương án →', 'dl-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="dl-two">${K.handoff('dl-card dl-min', `<header class="dl-h"><b>Phương án đàm phán gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="dl-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="dl-alert"><b>📞 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'dl-btn')}`)}
      <aside class="dl-card dl-side"><p class="dl-kick">BIÊN BẢN NHÁP</p><div class="dl-cols"><div><small>NOVA đưa ra</small>${S.channels.map(x => `<p>${esc(x)}</p>`).join('') || '<p>—</p>'}</div><div><small>Căn cứ</small>${S.picks.map(x => `<p>${esc(x)}</p>`).join('') || '<p>—</p>'}</div></div><p class="dl-kick">ĐO BẰNG</p>${S.kpis.map(x => `<p class="dl-m">▲ ${esc(x)}</p>`).join('') || '—'}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    deal: { css: '/workspace/skins/deal.css', render: M => `<div class="dl">${top(M)}${nav(M)}<div class="dl-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
