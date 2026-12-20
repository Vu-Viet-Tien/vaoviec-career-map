// Giao diện Brand Marketing: sổ tay thương hiệu (brand book). Mục lục chương dọc bên trái, trang trắng chữ lớn, nhấn vàng mù tạt.
// Bảng sức khoẻ thương hiệu thành biểu đồ hai chấm (thương hiệu mình và đối thủ trên cùng thang 0–100%); ghi chú có số % thành thẻ số lớn.
(() => {
  const K = window.VVKit;
  const pct = t => { const m = String(t ?? '').match(/(\d+(?:,\d+)?)\s*%/); return m ? +m[1].replace(',', '.') : null; };

  // Bảng chỉ số × (thương hiệu, đối thủ...) toàn số % → biểu đồ hai chấm.
  function dumbbell(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2) return '';
    const v = rows.map(r => r.slice(1).map(pct));
    if (v.some(a => a.some(x => x == null))) return '';
    const tone = ['bb-c0', 'bb-c1', 'bb-c2'];
    return `<figure class="bb-db"><figcaption>${h.slice(1).map((t, j) => `<span><i class="${tone[j % 3]}" aria-hidden="true"></i>${M.esc(t)}</span>`).join('')}</figcaption>
      <div class="bb-axis" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>
      ${rows.map((r, i) => { const a = v[i], lo = Math.min(...a), hi = Math.max(...a);
        return `<div class="bb-dr"><p>${M.esc(r[0])}</p><div class="bb-track"><b style="left:${lo}%;width:${hi - lo}%"></b>${a.map((x, j) => `<i class="${tone[j % 3]}" style="left:${x}%" title="${M.esc(h[j + 1])}: ${M.esc(r[j + 1])}"></i>`).join('')}</div><div class="bb-vals">${r.slice(1).map((x, j) => `<span class="${tone[j % 3]}">${M.esc(x)}</span>`).join('')}</div></div>`; }).join('')}</figure>`;
  }
  // Ghi chú: tách các số % trong câu thành thẻ số lớn, câu gốc giữ nguyên bên dưới.
  function figures(M, src) {
    const f = src.facts ?? [];
    if (!f.length || !f.some(x => /\d/.test(x))) return '';
    return `<div class="bb-figs">${f.map(x => { const n = String(x).match(/\d+(?:[.,]\d+)?\s*(?:%|\/\d+|\s*tỷ|\s*năm|\s*cửa hàng)?/);
      return `<article class="bb-fig">${n ? `<b>${M.esc(n[0].trim())}</b>` : ''}<p>${M.esc(x)}</p></article>`; }).join('')}</div>`;
  }
  function body(M, src) {
    if (src.rows) return (dumbbell(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return figures(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="bb-top"><div class="bb-mark" aria-hidden="true">N</div><div class="bb-app"><small>SỔ TAY THƯƠNG HIỆU · BẢN LÀM VIỆC</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="bb-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="bb-nav" aria-label="Các bước">${K.steps(M, 'bb-step', (id, l, i, ok) => `<span class="bb-ch">${ok ? '✓' : String(i + 1).padStart(2, '0')}</span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<section class="bb-page"><p class="bb-kick">Chương 01 · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2><div class="bb-cols">${b.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="bb-sw" aria-hidden="true"><span></span><span></span><span></span><span></span></div>${K.next(M, 'data', 'Mở dữ liệu thương hiệu →', 'bb-btn')}</section><div class="bb-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="bb-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<small>${String.fromCharCode(65 + i)}</small>${esc(s.title)}`, 'bb-src')).join('')}</div>
      <section class="bb-page">${cur ? `<header class="bb-h"><p class="bb-kick">${esc(cur.meta ?? '')}</p><h3>${esc(cur.title)}</h3></header>${body(M, cur)}` : `<div class="bb-empty"><span aria-hidden="true">Aa</span><p>Chọn một phụ lục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="bb-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'bb-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="bb-page"><header class="bb-h"><p class="bb-kick">${esc(UI.pick.summary)} · ${c}/${PICK}</p><h3>${esc(UI.pick.lead)}</h3></header>
      ${K.pillars(M, 'bb-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'bb-p', (p, i, on) => `<span class="bb-chip bb-k${i % 4}" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="bb-actions">${K.next(M, 'post', 'Viết email →', 'bb-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="bb-two">${K.form('bb-page bb-mail', `<header class="bb-lh"><span class="bb-mark sm" aria-hidden="true">N</span><div><b>Thư nội bộ</b><small>${esc(M.UI.write.sender ?? '')}</small></div></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="bb-page bb-side"><p class="bb-kick">Xem trước</p>${P.preview()}<div class="bb-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn hoạt động →', 'bb-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('bb-plan',
      `<fieldset class="bb-page"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="bb-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'bb-a', (id, l, on) => `<span class="bb-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="bb-page"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="bb-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'bb-kp', (id, l, on) => `<span class="bb-dot" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="bb-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'bb-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="bb-two">${K.handoff('bb-page bb-final', `<header class="bb-h"><p class="bb-kick">Gửi ${esc(CASE.managerShort)}</p><h3>${esc(CASE.handoff.subject)}</h3></header>
        <p class="bb-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="bb-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'bb-btn')}`)}
      <aside class="bb-page bb-side bb-one"><p class="bb-kick">Thương hiệu trên một trang</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Hoạt động', S.channels], ['Sức khoẻ thương hiệu', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    brandbook: { css: '/workspace/skins/brandbook.css', render: M => `<div class="bb">${top(M)}<div class="bb-body">${nav(M)}<div class="bb-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div></div>` }
  });
})();
