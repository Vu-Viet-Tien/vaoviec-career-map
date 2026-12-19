// Giao diện Customer Success: hồ sơ sức khoẻ khách hàng. Ngày gia hạn, thanh mức độ sử dụng theo nhóm,
// trích lời khách thành bóng thoại, tín hiệu rủi ro, email, kế hoạch 60 ngày dạng chặng và bản tóm tắt QBR.
(() => {
  const K = window.VVKit;
  const n = t => { const m = String(t ?? '').match(/\d+(?:,\d+)?/); return m ? +m[0].replace(',', '.') : null; };
  function adoption(M, src) {
    const h = src.head ?? [];
    if (h.length < 3 || !src.rows.every(r => r.slice(1).every(c => n(c) != null))) return '';
    return `<div class="hl-adopt">${src.rows.map(r => { const base = n(r[1]) || 1;
      return `<div class="hl-ar ${/tổng/i.test(r[0]) ? 'tot' : ''}"><p><b>${M.esc(r[0])}</b><small>${M.esc(h[1])}: ${M.esc(r[1])}</small></p>${h.slice(2).map((x, j) => { const v = n(r[j + 2]), p = Math.round(v / base * 100);
        return `<div class="hl-m"><span>${M.esc(x)}</span><div><i class="${p < 50 ? 'lo' : p < 80 ? 'mid' : 'hi'}" style="width:${p}%"></i></div><b>${M.esc(r[j + 2])}/${M.esc(r[1])} · ${p}%</b></div>`; }).join('')}</div>`; }).join('')}</div>`;
  }
  function voice(M, src) {
    if (!src.facts) return '';
    const q = src.facts.filter(x => /^["“]/.test(x.trim())), rest = src.facts.filter(x => !/^["“]/.test(x.trim()));
    if (!q.length) return '';
    return `<div class="hl-voice">${q.map(x => `<blockquote>${M.esc(x.replace(/^["“]|["”]$/g, ''))}</blockquote>`).join('')}</div>${rest.length ? `<ul class="hl-facts">${rest.map(x => `<li>${M.esc(x)}</li>`).join('')}</ul>` : ''}`;
  }
  const top = M => `<header class="hl-top"><div class="hl-logo" aria-hidden="true">♥</div><div><small>CUSTOMER SUCCESS · HỒ SƠ KHÁCH HÀNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="hl-hs"><small>Sức khoẻ tài khoản</small><span class="hl-pill">Cần chú ý</span></div><span class="hl-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="hl-nav" aria-label="Các bước">${K.steps(M, 'hl-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="hl-two"><section class="hl-card"><p class="hl-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Xem sức khoẻ tài khoản →', 'hl-btn')}</section>
      <aside class="hl-card hl-life"><p class="hl-kick">VÒNG ĐỜI KHÁCH HÀNG</p><ol><li class="d">Ký hợp đồng</li><li class="d">Triển khai</li><li class="n">Sử dụng &amp; tạo giá trị</li><li>Gia hạn</li></ol><p>Khách gia hạn khi thấy giá trị, không chỉ khi được giảm giá.</p></aside></div><div class="hl-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? adoption(M, cur) : voice(M, cur)) : '';
    return `${M.errorBox('data')}<div class="hl-desk"><aside class="hl-list" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="hl-dot" aria-hidden="true"></span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>`, 'hl-src')).join('')}</aside>
      <section class="hl-card">${cur ? `<header class="hl-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && !cur.rows ? '' : K.srcBody(M, cur)}` : `<div class="hl-empty"><span>💚</span><p>Chọn dữ liệu bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="hl-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'hl-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="hl-card"><header class="hl-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'hl-sigs', CASE.pillars.map((p, i) => K.pick(M, p, i, 'hl-sig', (p, i, on) => `<span class="hl-beat" aria-hidden="true">${on ? '♥' : '♡'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="hl-actions">${K.next(M, 'post', 'Viết email cho khách →', 'hl-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="hl-two">${K.form('hl-card hl-mail', `<header class="hl-h"><b>Email gửi khách hàng</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="hl-card hl-side"><p class="hl-kick">KHÁCH SẼ ĐỌC</p>${P.preview()}<div class="hl-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên kế hoạch 60 ngày →', 'hl-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('hl-plan',
      `<fieldset class="hl-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="hl-days"><span>Ngày 1</span><span>Ngày 30</span><span>Ngày 60</span></div><div class="hl-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'hl-act', (id, l, on) => `<span class="hl-ck">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="hl-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="hl-vit">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'hl-v', (id, l, on) => `<svg viewBox="0 0 48 16" aria-hidden="true"><polyline points="0,8 12,8 16,2 20,14 24,8 48,8"/></svg><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="hl-actions">${K.next(M, 'handoff', 'Gửi kế hoạch →', 'hl-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="hl-two">${K.handoff('hl-card hl-qbr', `<header class="hl-h"><b>Kế hoạch giữ chân gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="hl-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="hl-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'hl-btn')}`)}
      <aside class="hl-card hl-side"><p class="hl-kick">TÓM TẮT CHO BUỔI ĐÁNH GIÁ</p>${[['Tín hiệu', S.picks, 'r'], ['Việc 60 ngày', S.channels, 'g'], ['Đo giá trị', S.kpis, 'b']].map(([k, v, c]) => `<div class="hl-blk ${c}"><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    health: { css: '/workspace/skins/health.css', render: M => `<div class="hl">${top(M)}${nav(M)}<div class="hl-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
