// Giao diện IT Project Coordinator: báo cáo tình trạng dự án & sổ rủi ro (RAID). Bảng việc có ngày kế hoạch / dự kiến mới thành
// hai vạch trên cùng một trục ngày (ô không có ngày giữ nguyên chữ); cột cuối của bảng hiện thành nhãn trung tính; ghi chú dạng thẻ RAID.
(() => {
  const K = window.VVKit;
  // "Xong 10/1", "13–24/1", "19–30/1" → [ngày bắt đầu, ngày kết thúc] theo số ngày tính từ đầu năm (đủ để đặt lên một trục).
  const doy = (d, m) => (m - 1) * 31 + d;
  function span(t) {
    const s = String(t ?? ''), r = s.match(/(\d{1,2})\s*[–-]\s*(\d{1,2})\/(\d{1,2})/);
    if (r) return [doy(+r[1], +r[3]), doy(+r[2], +r[3])];
    const one = s.match(/(\d{1,2})\/(\d{1,2})/);
    return one ? [doy(+one[1], +one[2]), doy(+one[1], +one[2])] : null;
  }
  function timeline(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 3 || rows.length < 2) return '';
    const S = rows.map(r => [span(r[1]), span(r[2])]);
    const all = S.flat().filter(Boolean).flat();
    if (all.length < 4) return '';
    const lo = Math.min(...all) - 2, hi = Math.max(...all) + 2, x = v => (v - lo) / (hi - lo) * 100;
    const bar = (s, cls, t) => s ? `<span class="st-b ${cls}" style="left:${x(s[0])}%;width:${Math.max(x(s[1]) - x(s[0]), 1.4)}%" title="${M.esc(t)}"></span>` : '';
    return `<div class="st-tl"><p class="st-leg"><span class="st-p1" aria-hidden="true"></span>${M.esc(h[1])}<span class="st-p2" aria-hidden="true"></span>${M.esc(h[2])}</p>${rows.map((r, i) => `<div class="st-row"><div class="st-name"><b>${M.esc(r[0])}</b>${h[3] ? `<em>${M.esc(h[3].replace(/\?$/, ''))}: ${M.esc(r[3] ?? '')}</em>` : ''}</div>
      <div class="st-track" aria-hidden="true">${bar(S[i][0], 'st-p1', r[1])}${bar(S[i][1], 'st-p2', r[2])}${!S[i][0] && !S[i][1] ? '<span class="st-none"></span>' : ''}</div><div class="st-txt"><small>${M.esc(r[1])}</small><small>${M.esc(r[2])}</small></div></div>`).join('')}</div>`;
  }
  const raid = (M, src) => src.facts?.length ? `<div class="st-raid">${src.facts.map((f, i) => `<article><code>${M.esc(src.id.slice(0, 2).toUpperCase())}-${i + 1}</code><p>${M.esc(f)}</p></article>`).join('')}</div>` : '';
  function body(M, src) {
    if (src.rows) return (timeline(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return raid(M, src) || K.srcBody(M, src);
  }

  const top = M => `<header class="st-top"><div class="st-lights" aria-hidden="true"><i></i><i></i><i></i></div><div class="st-app"><small>BÁO CÁO TÌNH TRẠNG DỰ ÁN · SỔ RỦI RO</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="st-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="st-nav" aria-label="Các bước">${K.steps(M, 'st-step', (id, l, i, ok) => `<span class="st-n">${ok ? '✓' : i + 1}</span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="st-two"><section class="st-card"><p class="st-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ dự án →', 'st-btn')}</section>
      <aside class="st-card st-raidk" aria-label="Khung RAID"><p class="st-kick">KHUNG RAID</p><div class="st-q">${[['R', 'Rủi ro'], ['A', 'Giả định'], ['I', 'Vấn đề'], ['D', 'Phụ thuộc']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></aside></div><div class="st-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="st-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'st-src')).join('')}</div>
      <section class="st-card">${cur ? `<header class="st-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="st-empty"><span aria-hidden="true">◔</span><p>Chọn một hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="st-actions">${K.next(M, 'evp', 'Chọn rủi ro →', 'st-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="st-card"><header class="st-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'st-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'st-p', (p, i, on) => `<span class="st-n" aria-hidden="true">${on ? '✓' : 'R' + (i + 1)}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="st-actions">${K.next(M, 'post', 'Viết báo cáo →', 'st-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="st-two">${K.form('st-card st-ed', `<header class="st-eh"><b>Email báo cáo tình trạng</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="st-card st-side"><p class="st-kick">XEM TRƯỚC</p>${P.preview()}<div class="st-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn phương án →', 'st-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('st-plan',
      `<fieldset class="st-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="st-acts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'st-a', (id, l, on) => `<span class="st-opt" aria-hidden="true">${on ? '✓' : String.fromCharCode(65 + i)}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="st-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="st-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'st-k', (id, l, on) => `<span class="st-opt" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="st-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'st-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="st-two">${K.handoff('st-card st-final', `<header class="st-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="st-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="st-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'st-btn')}`)}
      <aside class="st-card st-side st-sum"><p class="st-kick">TRANG TÌNH TRẠNG</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Rủi ro', S.picks], ['Phương án', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    status: { css: '/workspace/skins/status.css', render: M => `<div class="st">${top(M)}${nav(M)}<div class="st-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
