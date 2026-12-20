// Giao diện HRIS: trang quản trị hệ thống thông tin nhân sự. Thanh bước là cột biểu tượng hẹp bên trái, bảng kết quả chuyển dữ liệu
// thành dòng kiểm tra có thanh số hồ sơ cùng thang; ghi chú dạng 'Vai trò "X" (N tài khoản)' thành thẻ vai trò; ghi chú khác dạng nhật ký.
(() => {
  const K = window.VVKit;
  const int = t => { const m = String(t ?? '').match(/^\s*(\d{1,3}(?:\.\d{3})+|\d+)\s*$/); return m ? +m[1].replace(/\./g, '') : null; };
  const ICONS = ['✉', '▦', '◎', '✎', '⚙', '➤'];

  function records(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length < 2 || rows.length < 2 || rows.some(r => int(r[1]) == null)) return '';
    const mx = Math.max(...rows.map(r => int(r[1])));
    return `<div class="hr-recs">${rows.map(r => `<article class="hr-rec"><div class="hr-n"><b>${M.esc(r[1])}</b><small>${M.esc(h[1])}</small></div><div class="hr-mid"><p>${M.esc(r[0])}</p><div class="hr-bar" aria-hidden="true"><i style="width:${int(r[1]) / mx * 100}%"></i></div></div>${h[2] ? `<p class="hr-imp"><small>${M.esc(h[2])}</small>${M.esc(r[2] ?? '')}</p>` : ''}</article>`).join('')}</div>`;
  }
  function roles(M, src) {
    const f = src.facts ?? [], R = f.map(x => String(x).match(/^(.*?)["“]([^"”]+)["”]\s*\((\d+)\s*tài khoản\)\s*(.*)$/));
    if (R.filter(Boolean).length < 2) return '';
    return `<div class="hr-roles">${f.map((x, i) => R[i] ? `<article class="hr-role"><header><span class="hr-av" aria-hidden="true">${M.esc(R[i][2].slice(0, 1))}</span><b>${M.esc(R[i][2])}</b><em>${M.esc(R[i][3])} tài khoản</em></header><p>${M.esc((R[i][1] + ' ' + R[i][4]).trim())}</p></article>` : `<article class="hr-role hr-plain"><p>${M.esc(x)}</p></article>`).join('')}</div>`;
  }
  const log = (M, src) => src.facts?.length ? `<ol class="hr-log">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ol>` : '';
  function body(M, src) {
    if (src.rows) return (records(M, src) || '') + K.srcBody(M, src);
    if (src.quotes) return K.srcBody(M, src);
    return roles(M, src) || log(M, src) || K.srcBody(M, src);
  }

  const rail = M => `<nav class="hr-rail" aria-label="Các bước"><div class="hr-logo" aria-hidden="true">HR</div>${K.steps(M, 'hr-step', (id, l, i, ok) => `<span class="hr-ic" aria-hidden="true">${ok ? '✓' : ICONS[i] ?? i + 1}</span><span class="hr-lb">${M.esc(l)}</span>`)}</nav>`;
  const top = M => `<header class="hr-top"><div class="hr-app"><small>HỆ THỐNG THÔNG TIN NHÂN SỰ · QUẢN TRỊ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="hr-env">Môi trường: chạy thử</span><span class="hr-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="hr-two"><section class="hr-card"><p class="hr-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở kết quả chuyển thử →', 'hr-btn')}</section>
      <aside class="hr-card hr-check" aria-label="Danh mục trước khi chạy"><p class="hr-kick">TRƯỚC KHI CHẠY CHÍNH THỨC</p>${['Dữ liệu hồ sơ', 'Trạng thái làm việc', 'Quan hệ quản lý', 'Phân quyền', 'Lịch chạy lương'].map(x => `<label><span aria-hidden="true"></span>${x}</label>`).join('')}</aside></div><div class="hr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="hr-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, esc(s.title), 'hr-src')).join('')}</div>
      <section class="hr-card">${cur ? `<header class="hr-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="hr-empty"><span aria-hidden="true">☷</span><p>Chọn một màn hình ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="hr-actions">${K.next(M, 'evp', 'Ghi vấn đề →', 'hr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="hr-card"><header class="hr-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'hr-picks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'hr-p', (p, i, on) => `<span class="hr-tick" aria-hidden="true">${on ? '✓' : ''}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="hr-actions">${K.next(M, 'post', 'Viết email IT →', 'hr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="hr-two">${K.form('hr-card hr-ed', `<header class="hr-eh"><b>Email gửi quản lý dự án</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="hr-card hr-side"><p class="hr-kick">XEM TRƯỚC</p>${P.preview()}<div class="hr-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc sửa →', 'hr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('hr-plan',
      `<fieldset class="hr-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="hr-acts">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'hr-a', (id, l, on) => `<span class="hr-sw" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="hr-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="hr-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'hr-k', (id, l, on) => `<span class="hr-tick" aria-hidden="true">${on ? '✓' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="hr-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'hr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="hr-two">${K.handoff('hr-card hr-final', `<header class="hr-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="hr-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="hr-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'hr-btn')}`)}
      <aside class="hr-card hr-side hr-sum"><p class="hr-kick">BIÊN BẢN SẴN SÀNG CHẠY</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Vấn đề', S.picks], ['Việc sửa', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    hrcore: { css: '/workspace/skins/hrcore.css', render: M => `<div class="hr">${rail(M)}<div class="hr-main">${top(M)}<div class="hr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div></div>` }
  });
})();
