// Giao diện Ngân hàng đầu tư: phòng thương vụ. Trình chiếu pitchbook (mỗi nguồn một slide), biểu đồ khoảng định giá
// (football field) tự tính từ số trong case, bảng phát hiện, email cho khách, lộ trình thương vụ, tờ trình VP.
(() => {
  const K = window.VVKit;
  const tyNums = M => M.CASE.sources.flatMap(s => s.facts ?? []).flatMap(f => [...f.matchAll(/(\d+(?:[.,]\d+)?)\s*lần\s*→\s*([\d.]+)\s*tỷ/g)]).map(m => ({ x: m[1], v: +m[2].replace(/\./g, '') }));
  const ask = M => { const m = (M.CASE.sources.flatMap(s => s.facts ?? []).join(' ').match(/con số\s*([\d.]+)\s*tỷ/i) ?? [])[1]; return m ? +m.replace(/\./g, '') : null; };
  function football(M) {
    const pts = tyNums(M); if (pts.length < 2) return '';
    const a = ask(M), lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v)), max = Math.max(hi, a ?? 0) * 1.12, X = v => 40 + v / max * 500;
    return `<figure class="dr-ff"><figcaption>Khoảng định giá vốn cổ phần (tỷ đồng)</figcaption><svg viewBox="0 0 580 150" role="img" aria-label="Khoảng định giá ${lo} đến ${hi} tỷ${a ? `, mong muốn ${a} tỷ` : ''}">
      ${[0, .25, .5, .75, 1].map(t => `<line x1="${X(max * t)}" x2="${X(max * t)}" y1="20" y2="118" class="g"/><text x="${X(max * t)}" y="136" class="ax">${Math.round(max * t).toLocaleString('vi-VN')}</text>`).join('')}
      <rect x="${X(lo)}" y="40" width="${X(hi) - X(lo)}" height="34" rx="6" class="band"/>
      ${pts.map((p, k) => `<line x1="${X(p.v)}" x2="${X(p.v)}" y1="${k % 2 ? 40 : 34}" y2="${k % 2 ? 92 : 74}" class="tick"/><text x="${X(p.v)}" y="${k % 2 ? 104 : 30}" class="lb">${p.x}x · ${p.v.toLocaleString('vi-VN')}</text>`).join('')}
      ${a ? `<line x1="${X(a)}" x2="${X(a)}" y1="22" y2="118" class="ask"/><text x="${X(a)}" y="100" class="askt" dy="-82">Mong muốn ${a.toLocaleString('vi-VN')}</text>` : ''}</svg></figure>`;
  }
  const top = M => `<header class="dr-top"><div><span class="dr-conf">BẢO MẬT · CHỈ DÙNG NỘI BỘ</span><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="dr-meta"><span>Dự án <b>${M.esc(M.CASE.id.replace('MISSION_', 'Project '))}</b></span><span>Hạn <b>${M.esc(M.CASE.deadline)}</b></span></div></header>`;
  const nav = M => `<nav class="dr-nav" aria-label="Các bước">${K.steps(M, 'dr-step', (id, l, i, ok) => `<small>${String(i + 1).padStart(2, '0')}${ok ? ' ✓' : ''}</small>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dr-slide dr-cover"><div class="dr-cv-l"><p class="dr-kick">ĐỀ BÀI TỪ ${esc(b.from).toUpperCase()}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở pitchbook dữ liệu →', 'dr-btn')}</div><div class="dr-cv-r" aria-hidden="true"><span></span><span></span><span></span></div></div><div class="dr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M), i = CASE.sources.indexOf(cur);
    return `${M.errorBox('data')}<div class="dr-deck"><aside class="dr-thumbs" aria-label="Các slide">${CASE.sources.map((s, j) => K.srcBtn(M, s, `<span class="dr-tn"><i>${j + 1}</i><b>${esc(s.title)}</b></span>`, 'dr-thumb')).join('')}<p>${M.readCount()}/${CASE.sources.length} slide đã xem</p></aside>
      <section class="dr-slide">${cur ? `<header class="dr-sh"><span>${String(i + 1).padStart(2, '0')}</span><div><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></div></header>${K.srcBody(M, cur)}${/comps|so sánh|tương tự/i.test(cur.id + cur.title) ? football(M) : ''}<footer>NOVA Securities · Bảo mật</footer>` : `<div class="dr-empty"><p>Chọn một slide bên trái để trình chiếu.</p></div>`}</section></div>
      <div class="dr-actions">${K.next(M, 'evp', 'Chốt phát hiện chính →', 'dr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<div class="dr-slide"><header class="dr-sh"><span>KF</span><div><b>Key findings · ${esc(UI.pick.summary)}</b><small>${esc(UI.pick.lead)}</small></div><em class="dr-n">${n}/${PICK}</em></header>
      ${K.pillars(M, 'dr-finds', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dr-find', (p, i, on) => `<span class="dr-bul">${on ? '■' : '□'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}${football(M)}</div>
      <div class="dr-actions">${K.next(M, 'post', 'Soạn email cho khách hàng →', 'dr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="dr-two">${K.form('dr-slide dr-mail', `<header class="dr-sh"><span>✉</span><div><b>Email gửi khách hàng</b><small>${esc(M.UI.write.lead)}</small></div></header>
      ${P.channel('Đến', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="dr-slide dr-side"><p class="dr-kick">XEM TRƯỚC</p>${P.preview()}<div class="dr-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lộ trình thương vụ →', 'dr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('dr-plan',
      `<fieldset class="dr-slide"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><ol class="dr-road">${CASE.planChannels.map((c, i) => `<li>${K.planOpt(M, 'plan-channel', c, 'dr-ms', (id, l, on) => `<span class="dr-dot">${on ? '◆' : '◇'}</span><span>${esc(l)}</span>`)}</li>`).join('')}</ol></fieldset>`,
      `<fieldset class="dr-slide"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="dr-tiles">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'dr-tile', (id, l, on) => `<span class="dr-tk">${on ? 'KPI ●' : 'KPI ○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="dr-actions">${K.next(M, 'handoff', 'Trình ' + esc(M.CASE.managerShort) + ' →', 'dr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="dr-two">${K.handoff('dr-slide dr-memo', `<header class="dr-sh"><span>IC</span><div><b>Memo trình ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></div></header>
        <blockquote>${esc(CASE.handoff.question)}</blockquote>
        ${ev ? `<div class="dr-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Khuyến nghị')}${K.submit(M, 'Trình memo', 'dr-btn')}`)}
      <aside class="dr-slide dr-side"><p class="dr-kick">EXECUTIVE SUMMARY</p><ul class="dr-sum">${[...S.picks, S.post, ...S.channels].filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('') || '<li>—</li>'}</ul><p class="dr-kick">KPI</p><ul class="dr-sum">${S.kpis.map(x => `<li>${esc(x)}</li>`).join('') || '<li>—</li>'}</ul></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    dealroom: { css: '/workspace/skins/dealroom.css', render: M => `<div class="dr">${top(M)}${nav(M)}<div class="dr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
