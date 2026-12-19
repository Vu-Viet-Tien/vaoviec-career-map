// Giao diện Vận hành sàn TMĐT: kênh người bán, kiểm tra flash sale trước giờ khoá. Thẻ SKU tự kiểm 3 luật
// (giá ≥10% dưới giá thấp nhất 30 ngày, giá đúng bảng duyệt, tồn kho đủ suất), trang sản phẩm đạt/sai, báo cáo và việc sửa ngay.
(() => {
  const K = window.VVKit;
  const money = t => { const m = String(t ?? '').match(/\d{1,3}(?:\.\d{3})+|\d+/); return m ? +m[0].replace(/\./g, '') : null; };
  const col = (h, re) => h.findIndex(x => re.test(x));
  function skus(M, src) {
    const h = src.head ?? [], fs = col(h, /flash/i), lo = col(h, /thấp nhất/i), st = col(h, /tồn/i), sl = col(h, /suất/i);
    if (fs < 0 || lo < 0) return '';
    const ap = M.CASE.sources.find(s => s.head && s.head.some(x => /đã duyệt/i.test(x))), aj = ap ? col(ap.head, /đã duyệt/i) : -1;
    return `<div class="fs-grid">${src.rows.map(r => { const min = money(r[lo]);
      const apr = ap ? (ap.rows.find(x => x[0] === r[0]) ?? [])[aj] : null;
      const stock = st >= 0 ? money(r[st]) : null, slot = sl >= 0 ? money(r[sl]) : null;
      return `<article class="fs-sku"><header><span>${M.esc(r[0])}</span><em class="q">Cần kiểm tra</em></header><b class="fs-name">${M.esc(r[1])}</b>
        <div class="fs-price"><s>${M.esc(r[col(h, /thường/i)] ?? '')}</s><strong>${M.esc(r[fs])}</strong></div>
        <ul><li>Giá thấp nhất 30 ngày: ${M.esc(r[lo])} → thấp hơn 10% là ${Math.floor(min * .9).toLocaleString('vi-VN')}đ</li>
        ${apr ? `<li>Giá Marketing đã duyệt: ${M.esc(apr)}</li>` : ''}
        ${stock != null && slot != null ? `<li>Tồn ${M.esc(r[st])} · suất đăng ký ${M.esc(r[sl])}<span class="fs-meter"><i style="width:${Math.min(100, stock / slot * 100)}%"></i></span></li>` : ''}</ul></article>`; }).join('')}</div><p class="fs-note">Thẻ chỉ gom số liệu cạnh nhau; bạn tự đối chiếu với quy định sàn để tìm lỗi.</p>`;
  }
  function listing(M, src) {
    const h = src.head ?? [], rs = col(h, /kết quả/i);
    if (rs < 0) return '';
    return `<div class="fs-pages">${src.rows.map(r => { const ok = /đạt/i.test(r[rs]); return `<div class="fs-pg ${ok ? '' : 'bad'}"><span class="fs-img" aria-hidden="true">${ok ? '🖼️' : '⚠️'}</span><span><b>${M.esc(r[0])}</b><small>${M.esc(r[1])}</small>${ok ? '' : `<small class="real">Hàng thật: ${M.esc(r[2])}</small>`}</span><em>${M.esc(r[rs])}</em></div>`; }).join('')}</div>`;
  }
  const top = M => `<header class="fs-top"><div class="fs-brand"><span>⚡</span><div><small>KÊNH NGƯỜI BÁN · CHƯƠNG TRÌNH FLASH SALE</small><b>${M.esc(M.CASE.brief.subject)}</b></div></div><div class="fs-lock"><small>Sàn khoá đăng ký</small><b>${M.esc(M.CASE.deadline)}</b></div></header>`;
  const nav = M => `<nav class="fs-nav" aria-label="Các bước">${K.steps(M, 'fs-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="fs-two"><section class="fs-card"><p class="fs-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở danh sách SKU →', 'fs-btn')}</section>
      <aside class="fs-card fs-rules"><p class="fs-kick">KIỂM TRA MỖI SKU</p><div><span>💲</span>Giá đúng luật sàn và đúng bảng duyệt</div><div><span>📦</span>Tồn kho đủ cho số suất đăng ký</div><div><span>🖼️</span>Ảnh, tiêu đề khớp hàng thật</div></aside></div><div class="fs-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur && cur.rows ? (skus(M, cur) || listing(M, cur)) : '';
    return `${M.errorBox('data')}<div class="fs-tabs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' ✓' : ''}`, 'fs-src')).join('')}</div>
      <section class="fs-card">${cur ? `<header class="fs-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz ? '' : K.srcBody(M, cur)}` : `<div class="fs-empty"><span>🛒</span><p>Chọn một mục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="fs-actions">${K.next(M, 'evp', 'Chọn lỗi nghiêm trọng →', 'fs-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="fs-card"><header class="fs-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'fs-bugs', CASE.pillars.map((p, i) => K.pick(M, p, i, 'fs-bug', (p, i, on) => `<span class="fs-sev">${on ? '🔴' : '⚪'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="fs-actions">${K.next(M, 'post', 'Nhắn báo cáo →', 'fs-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="fs-two">${K.form('fs-card fs-mail', `<header class="fs-h"><b>Báo cáo kiểm tra trước giờ khoá</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="fs-card fs-side"><p class="fs-kick">XEM TRƯỚC</p>${P.preview()}<div class="fs-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn việc sửa ngay →', 'fs-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('fs-plan',
      `<fieldset class="fs-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="fs-fix">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'fs-f', (id, l, on) => `<span class="fs-bolt">${on ? '⚡' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="fs-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="fs-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'fs-k', (id, l, on) => `<span class="fs-pulse">${on ? '◉' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="fs-actions">${K.next(M, 'handoff', 'Chốt trước giờ khoá →', 'fs-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="fs-two">${K.handoff('fs-card fs-go', `<header class="fs-h"><b>Chốt với ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="fs-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="fs-alert"><b>🔔 ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'fs-btn')}`)}
      <aside class="fs-card fs-side"><p class="fs-kick">TRẠNG THÁI TRƯỚC GIỜ KHOÁ</p><ul class="fs-sum">${S.picks.map(x => `<li class="n">${esc(x)}</li>`).join('')}${S.channels.map(x => `<li class="y">${esc(x)}</li>`).join('')}${S.kpis.map(x => `<li class="k">${esc(x)}</li>`).join('')}</ul></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    flashsale: { css: '/workspace/skins/flashsale.css', render: M => `<div class="fs">${top(M)}${nav(M)}<div class="fs-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
