// Giao diện Corporate RM: hồ sơ đề xuất tín dụng doanh nghiệp (mô phỏng). Tiêu đề kiểu ngân hàng, bảng chỉ tiêu – chính sách thành thẻ
// "số liệu | chính sách" đặt cạnh nhau, chỉ tiêu cùng đơn vị với trần chính sách có thêm thước đo; ghi chú có ngày thành dải mốc.
(() => {
  const K = window.VVKit;
  const val = t => { const m = String(t ?? '').match(/(\d+(?:\.\d{3})*(?:,\d+)?)\s*(lần|tỷ|%)/); return m ? { v: +m[1].replace(/\.(?=\d{3})/g, '').replace(',', '.'), u: m[2] } : null; };

  function metrics(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length !== 3 || rows.length < 2) return '';
    return `<div class="fa-mets">${rows.map(r => { const a = val(r[1]), b = val(r[2]), gauge = a && b && a.u === b.u && /tối đa/i.test(r[2]);
      return `<article class="fa-met"><p>${M.esc(r[0])}</p><div class="fa-pair"><div><small>${M.esc(h[1])}</small><b>${M.esc(r[1])}</b></div><div class="${r[2] ? '' : 'fa-none'}"><small>${M.esc(h[2])}</small><span>${M.esc(r[2] || '—')}</span></div></div>
        ${gauge ? `<div class="fa-gauge" aria-hidden="true"><i style="width:${Math.min(a.v / b.v, 1) * 100}%"></i><span style="left:100%"></span></div><div class="fa-gl" aria-hidden="true"><span>0</span><span>${M.esc(String(b.v).replace('.', ','))} ${M.esc(b.u)}</span></div>` : ''}</article>`; }).join('')}</div>`;
  }
  function dates(M, src) {
    const d = (src.facts ?? []).flatMap(f => [...String(f).matchAll(/(\d{1,2}\/\d{1,2})/g)].map(m => m[1]));
    if (d.length < 3) return '';
    return `<div class="fa-cal" aria-label="Các mốc">${d.map(x => `<div><span>${M.esc(x.split('/')[0])}</span><small>Th ${M.esc(x.split('/')[1])}</small></div>`).join('<i aria-hidden="true"></i>')}</div>`;
  }
  const clauses = (M, src) => src.facts?.length ? `<ol class="fa-cl">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (metrics(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return dates(M, src) + (clauses(M, src) || K.srcBody(M, src));
  }

  const top = M => `<header class="fa-top"><div class="fa-crest" aria-hidden="true">N</div><div class="fa-app"><small>KHỐI KHÁCH HÀNG DOANH NGHIỆP · HỒ SƠ ĐỀ XUẤT TÍN DỤNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="fa-due">Hạn ${M.esc(M.CASE.deadline)}</span></header><p class="fa-sim">Nội dung mô phỏng phục vụ học tập, không phải tư vấn tài chính hay quyết định tín dụng thật.</p>`;
  const nav = M => `<nav class="fa-nav" aria-label="Các bước">${K.steps(M, 'fa-step', (id, l, i, ok) => `<span class="fa-sec">${ok ? '✓' : ['I', 'II', 'III', 'IV', 'V', 'VI'][i] ?? i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="fa-two"><section class="fa-card"><p class="fa-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ khách hàng →', 'fa-btn')}</section>
      <aside class="fa-card fa-toc" aria-label="Mục lục hồ sơ"><p class="fa-kick">MỤC LỤC HỒ SƠ</p>${['Thông tin khách hàng', 'Tình hình tài chính', 'Phương án sử dụng vốn', 'Tài sản đảm bảo', 'Cấu trúc đề xuất', 'Điều kiện'].map((x, i) => `<div><span>${i + 1}.</span>${x}<i aria-hidden="true"></i></div>`).join('')}</aside></div><div class="fa-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="fa-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<small>Phụ lục ${i + 1}</small>${esc(s.title)}`, 'fa-src')).join('')}</div>
      <section class="fa-card">${cur ? `<header class="fa-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="fa-empty"><span aria-hidden="true">§</span><p>Chọn một phụ lục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="fa-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'fa-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="fa-card"><header class="fa-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'fa-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'fa-p', (p, i, on) => `<span class="fa-sec sm" aria-hidden="true">${on ? '✓' : String.fromCharCode(97 + i)}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="fa-actions">${K.next(M, 'post', 'Viết email khách →', 'fa-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="fa-two">${K.form('fa-card fa-ed', `<header class="fa-eh"><b>Thư gửi khách hàng</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="fa-card fa-side"><p class="fa-kick">XEM TRƯỚC</p>${P.preview()}<div class="fa-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn cấu trúc đề xuất →', 'fa-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('fa-plan',
      `<fieldset class="fa-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="fa-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'fa-a', (id, l, on) => `<span class="fa-art" aria-hidden="true">Điều ${i + 1}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="fa-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="fa-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'fa-k', (id, l, on) => `<span class="fa-seal" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="fa-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'fa-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="fa-two">${K.handoff('fa-card fa-final', `<header class="fa-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="fa-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="fa-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'fa-btn')}`)}
      <aside class="fa-card fa-side fa-term"><p class="fa-kick">TÓM TẮT ĐỀ XUẤT</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Phát hiện', S.picks], ['Cấu trúc', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    facility: { css: '/workspace/skins/facility.css', render: M => `<div class="fa">${top(M)}${nav(M)}<div class="fa-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
