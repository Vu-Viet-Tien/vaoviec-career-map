// Giao diện System Analyst: tài liệu đặc tả yêu cầu (SRS). Bước đánh số mục tài liệu 1.0–6.0, bảng tỷ lệ theo nhóm thành dải 100%
// kèm thẻ ràng buộc từng nhóm; ghi chú có dấu "?" thành thẻ câu hỏi mở được tô dạ quang; ghi chú khác thành mục đánh số kiểu đặc tả.
(() => {
  const K = window.VVKit;
  const pct = t => { const m = String(t ?? '').match(/(\d+(?:,\d+)?)\s*%/); return m ? +m[1].replace(',', '.') : null; };

  function mix(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 2 || rows.some(r => pct(r[1]) == null)) return '';
    return `<div class="sx-mix"><div class="sx-strip" aria-hidden="true">${rows.map((r, i) => `<span class="sx-c${i % 4}" style="flex:${pct(r[1])}"><b>${M.esc(r[1])}</b></span>`).join('')}</div>
      <div class="sx-cons">${rows.map((r, i) => `<article><header><i class="sx-c${i % 4}" aria-hidden="true"></i><b>${M.esc(r[0])}</b><span>${M.esc(r[1])}</span></header>${h[2] ? `<p><small>${M.esc(h[2])}</small>${M.esc(r[2] ?? '')}</p>` : ''}</article>`).join('')}</div></div>`;
  }
  function clauses(M, src, sec) {
    const f = src.facts ?? [];
    if (!f.length) return '';
    if (f.filter(x => /\?/.test(x)).length >= 2) return `<div class="sx-qs">${f.map(x => `<article class="sx-qa"><span aria-hidden="true">?</span><p>${M.esc(x)}</p></article>`).join('')}</div>`;
    return `<ol class="sx-cl">${f.map((x, i) => `<li><code>${sec}.${i + 1}</code><p>${M.esc(x)}</p></li>`).join('')}</ol>`;
  }
  function body(M, src, sec) {
    if (src.rows) return (mix(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return clauses(M, src, sec) || K.srcBody(M, src);
  }

  const top = M => `<header class="sx-top"><div class="sx-doc" aria-hidden="true"><i></i><i></i><i></i></div><div class="sx-app"><small>TÀI LIỆU ĐẶC TẢ YÊU CẦU · BẢN NHÁP 0.1</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="sx-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="sx-nav" aria-label="Các bước">${K.steps(M, 'sx-step', (id, l, i, ok) => `<code>${ok ? '✓' : (i + 1) + '.0'}</code><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="sx-two"><section class="sx-card"><p class="sx-kick">1.0 · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở tài liệu phân tích →', 'sx-btn')}</section>
      <aside class="sx-card sx-toc" aria-label="Mục lục đặc tả"><p class="sx-kick">MỤC LỤC ĐẶC TẢ</p>${['Mục tiêu', 'Phạm vi', 'Quy tắc nghiệp vụ', 'Luồng ngoại lệ', 'Yêu cầu phi chức năng', 'Tiêu chí nghiệm thu'].map((x, i) => `<div><code>${i + 1}.</code>${x}</div>`).join('')}</aside></div><div class="sx-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M), idx = CASE.sources.indexOf(cur) + 1;
    return `${M.errorBox('data')}<div class="sx-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<code>2.${i + 1}</code>${esc(s.title)}`, 'sx-src')).join('')}</div>
      <section class="sx-card">${cur ? `<header class="sx-h"><code>2.${idx}</code><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur, '2.' + idx)}` : `<div class="sx-empty"><span aria-hidden="true">§</span><p>Chọn một phụ lục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="sx-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'sx-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="sx-card"><header class="sx-h"><code>3.0</code><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'sx-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'sx-p', (p, i, on) => `<span class="sx-bx" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="sx-actions">${K.next(M, 'post', 'Viết email chốt phạm vi →', 'sx-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="sx-two">${K.form('sx-card sx-ed', `<header class="sx-eh"><b>Email chốt phạm vi</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="sx-card sx-side"><p class="sx-kick">XEM TRƯỚC</p>${P.preview()}<div class="sx-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn nội dung đặc tả →', 'sx-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('sx-plan',
      `<fieldset class="sx-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="sx-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'sx-a', (id, l, on) => `<code aria-hidden="true">${on ? '✓' : 'YC-' + String(i + 1).padStart(2, '0')}</code><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="sx-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="sx-ks">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'sx-k', (id, l, on) => `<code aria-hidden="true">${on ? '✓' : 'AC-' + (i + 1)}</code><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="sx-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'sx-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="sx-two">${K.handoff('sx-card sx-final', `<header class="sx-h"><code>6.0</code><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="sx-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="sx-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'sx-btn')}`)}
      <aside class="sx-card sx-side sx-sum"><p class="sx-kick">TÓM TẮT ĐẶC TẢ</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Đưa vào đặc tả', S.channels], ['Tiêu chí nghiệm thu', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    spec: { css: '/workspace/skins/spec.css', render: M => `<div class="sx">${top(M)}${nav(M)}<div class="sx-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
