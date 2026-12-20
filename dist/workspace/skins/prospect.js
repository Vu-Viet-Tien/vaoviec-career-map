// Giao diện Business Development (B2B): sổ tìm khách doanh nghiệp. Danh sách lead thành thẻ công ty (quy mô, thành phố, người liên hệ,
// tín hiệu gốc) kèm thanh quy mô nhân sự trên cùng thang; khảo sát thành thanh n/tổng; email mẫu cũ thành thư trong hộp thư; không xếp hạng lead.
(() => {
  const K = window.VVKit;
  const staff = t => { const m = String(t ?? '').match(/(\d+(?:\.\d{3})*)\s*nhân viên/); return m ? +m[1].replace(/\./g, '') : null; };

  function leads(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 3 || !rows.some(r => staff(r[0]) != null)) return '';
    const mx = Math.max(...rows.map(r => staff(r[0]) ?? 0), 1);
    return `<div class="ps-leads">${rows.map((r, i) => { const [name, ...meta] = String(r[0]).split('·').map(x => x.trim()), n = staff(r[0]);
      return `<article class="ps-lead"><header><span class="ps-logo" aria-hidden="true">${M.esc(name.slice(0, 1))}</span><div><b>${M.esc(name)}</b><small>${M.esc(meta.join(' · '))}</small></div><span class="ps-no">#${i + 1}</span></header>
        ${n != null ? `<div class="ps-size" aria-hidden="true"><i style="width:${n / mx * 100}%"></i></div>` : ''}
        <dl><div><dt>${M.esc(h[1])}</dt><dd>${M.esc(r[1])}</dd></div><div><dt>${M.esc(h[2])}</dt><dd>${M.esc(r[2])}</dd></div></dl></article>`; }).join('')}</div>`;
  }
  function survey(M, src) {
    if (!Array.isArray(src.items) || !src.items.length) return '';
    return src.items.map(([t, rows]) => { const tot = src.total ?? Math.max(...rows.map(r => +r[1] || 0));
      return `<section class="ps-sv"><h4>${M.esc(t)}</h4>${rows.map(([l, n]) => `<div class="ps-sr"><p>${M.esc(l)}</p><div aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<i class="${Math.round(+n / tot * 10) > k ? 'on' : ''}"></i>`).join('')}</div><b>${M.esc(String(n))}${src.total ? `<small>/${M.esc(String(src.total))}</small>` : ''}</b></div>`).join('')}</section>`; }).join('');
  }
  const posts = (M, src) => Array.isArray(src.posts) ? src.posts.map(p => `<article class="ps-mail"><header><span aria-hidden="true">✉</span><b>Thư đã gửi năm ngoái</b></header><p>${M.esc(p)}</p></article>`).join('') : '';
  const crm = (M, src) => src.facts?.length && src.facts.every(f => /^[^:]{2,40}:/.test(f)) ? `<ol class="ps-log">${src.facts.map(f => { const i = f.indexOf(':'); return `<li><b>${M.esc(f.slice(0, i))}</b><p>${M.esc(f.slice(i + 1).trim())}</p></li>`; }).join('')}</ol>` : '';
  function body(M, src) {
    const note = src.note ? `<p class="ps-note">${M.esc(src.note)}</p>` : '';
    if (src.items) return (survey(M, src) || K.srcBody(M, src)) + note;
    if (src.posts) return posts(M, src) + note;
    if (src.rows) return (leads(M, src) ? leads(M, src) + `<details class="ps-raw"><summary>Bảng gốc từ CRM</summary>${K.srcBody(M, src)}</details>` : K.srcBody(M, src)) + note;
    if (src.quotes) return K.srcBody(M, src) + note;
    return (crm(M, src) || K.srcBody(M, src)) + note;
  }

  const top = M => `<header class="ps-top"><div class="ps-app"><small>B2B · SỔ TÌM KHÁCH</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ps-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="ps-nav" aria-label="Các bước">${K.steps(M, 'ps-step', (id, l, i, ok) => `<span class="ps-sq">${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ps-two"><section class="ps-card"><p class="ps-kick">GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu khách hàng →', 'ps-btn')}</section>
      <aside class="ps-card ps-stages" aria-label="Các giai đoạn bán hàng"><p class="ps-kick">GIAI ĐOẠN</p>${['Lead', 'Đã liên hệ', 'Có cuộc hẹn', 'Báo giá', 'Chốt đơn'].map((x, i) => `<div style="--w:${100 - i * 14}%"><span>${x}</span></div>`).join('')}</aside></div><div class="ps-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ps-row"><nav class="ps-list" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<b>${esc(s.title)}</b><small>${esc(s.meta ?? '')}</small>`, 'ps-src')).join('')}</nav>
      <section class="ps-card">${cur ? `<header class="ps-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="ps-empty"><span aria-hidden="true">◎</span><p>Chọn một mục ở cột trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="ps-actions">${K.next(M, 'evp', 'Chọn lead →', 'ps-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ps-card"><header class="ps-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ps-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ps-p', (p, i, on) => `<span class="ps-logo sm" aria-hidden="true">${on ? '✓' : esc(p.label.slice(0, 1))}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="ps-actions">${K.next(M, 'post', 'Viết email đầu tiên →', 'ps-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ps-two">${K.form('ps-card ps-ed', `<header class="ps-eh"><b>Email tiếp cận</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ps-card ps-side"><p class="ps-kick">XEM TRƯỚC</p>${P.preview()}<div class="ps-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn bước theo dõi →', 'ps-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ps-plan',
      `<fieldset class="ps-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><ol class="ps-seq">${CASE.planChannels.map(c => `<li>${K.planOpt(M, 'plan-channel', c, 'ps-a', (id, l, on) => `<span class="ps-dot" aria-hidden="true"></span><span>${esc(l)}</span>`)}</li>`).join('')}</ol></fieldset>`,
      `<fieldset class="ps-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ps-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ps-k', (id, l, on) => `<span class="ps-sq sm" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ps-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'ps-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ps-two">${K.handoff('ps-card ps-final', `<header class="ps-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ps-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ps-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ps-btn')}`)}
      <aside class="ps-card ps-side ps-sum"><p class="ps-kick">KẾ HOẠCH TIẾP CẬN</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Lead đã chọn', S.picks], ['Bước theo dõi', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    prospect: { css: '/workspace/skins/prospect.css', render: M => `<div class="ps">${top(M)}${nav(M)}<div class="ps-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
