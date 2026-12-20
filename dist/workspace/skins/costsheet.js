// Giao diện Kế toán giá thành: phiếu tính giá thành. Cột giá bán xếp chồng từ chi phí trực tiếp, chi phí chung và lãi/lỗ theo từng sản phẩm,
// thanh tỷ lệ sử dụng nguồn lực (giờ máy, giờ công), nhận định dạng dòng sổ, email, đề xuất dạng phiếu duyệt và tờ tóm tắt.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/[-+]?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };
  const vn = v => Math.round(v).toLocaleString('vi-VN');

  // Bảng sản phẩm theo cột: dòng "Giá bán", các dòng chi phí, dòng lãi/lỗ → cột xếp chồng cho từng sản phẩm.
  function stack(M, src) {
    const h = src.head ?? [], rows = src.rows ?? [];
    const price = rows.find(r => /giá bán/i.test(r[0])), profit = rows.find(r => /lãi|lỗ/i.test(r[0]));
    const costs = rows.filter(r => /chi phí|nguyên vật liệu|nhân công/i.test(r[0]) && r !== profit);
    if (h.length < 3 || !price || !costs.length) return '';
    const cols = h.slice(1).map((n, j) => ({ n, p: num(price[j + 1]), c: costs.map(r => num(r[j + 1])), pr: profit ? num(profit[j + 1]) : null }));
    if (cols.some(c => c.p == null || c.c.some(v => v == null))) return '';
    const mx = Math.max(...cols.map(c => Math.max(c.p, c.c.reduce((a, b) => a + b, 0)))), H = 230;
    return `<figure class="cs-fig"><figcaption><b>Cấu thành giá bán mỗi đơn vị</b><small>${costs.map((r, i) => `<span class="cs-k k${i}"></span>${M.esc(r[0])}`).join(' ')}${profit ? ` <span class="cs-k kp"></span>${M.esc(profit[0])}` : ''} <span class="cs-k kl"></span>${M.esc(price[0])}</small></figcaption>
      <div class="cs-cols">${cols.map(c => { const sum = c.c.reduce((a, b) => a + b, 0), gap = c.p - sum;
        return `<div class="cs-col"><div class="cs-bar" style="height:${H}px"><s style="bottom:${c.p / mx * H}px"><em>${M.esc(vn(c.p))}</em></s>
          ${c.c.map((v, i) => `<i class="k${i}" style="height:${v / mx * H}px"><em>${M.esc(vn(v))}</em></i>`).join('')}${gap > 0 ? `<i class="kp" style="height:${gap / mx * H}px"><em>${M.esc((c.pr != null ? (c.pr > 0 ? '+' : '') + vn(c.pr) : vn(gap)))}</em></i>` : ''}</div><b>${M.esc(c.n)}</b></div>`; }).join('')}</div></figure>`;
  }
  // Ghi chú dạng "Giờ máy CNC: G2 dùng 80%, G1 20%" → thanh chia tỷ lệ theo nguồn lực.
  function drivers(M, src) {
    const parts = (src.facts ?? []).flatMap(f => f.split(/\.\s+/)).map(c => { const m = c.match(/^(Giờ [^:]{1,30}):\s*(.*)$/i); if (!m) return null;
      const sh = [...m[2].matchAll(/\b([A-Z]+\d+)\s*(?:dùng\s*)?(\d+(?:,\d+)?)\s*%/g)].map(x => ({ p: x[1], v: num(x[2]) })).sort((a, b) => a.p.localeCompare(b.p));
      return sh.length > 1 ? { l: m[1], sh } : null; }).filter(Boolean);
    if (!parts.length) return '';
    return `<div class="cs-drv"><p class="cs-sub">Tỷ lệ sử dụng nguồn lực theo sản phẩm</p>${parts.map(d => `<div class="cs-dr"><span>${M.esc(d.l)}</span><div>${d.sh.map((x, i) => `<i class="d${i}" style="width:${x.v}%">${M.esc(x.p)} · ${M.esc(String(x.v).replace('.', ','))}%</i>`).join('')}</div></div>`).join('')}</div>`;
  }
  const top = M => `<header class="cs-top"><div class="cs-stamp" aria-hidden="true">GT</div><div class="cs-app"><small>KẾ TOÁN GIÁ THÀNH · PHIẾU TÍNH GIÁ</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="cs-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="cs-nav" aria-label="Các bước">${K.steps(M, 'cs-step', (id, l, i, ok) => `<span>${ok ? '✓' : String(i + 1).padStart(2, '0')}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="cs-two"><section class="cs-card"><p class="cs-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở phiếu tính giá →', 'cs-btn')}</section>
      <aside class="cs-card cs-formula"><p class="cs-kick">CÔNG THỨC CƠ BẢN</p><div><b>Giá thành</b> = Chi phí trực tiếp + Chi phí chung được phân bổ</div><div><b>Lãi mỗi đơn vị</b> = Giá bán − Giá thành</div></aside></div><div class="cs-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? stack(M, cur) : drivers(M, cur)) : '';
    return `${M.errorBox('data')}<div class="cs-binder" role="tablist" aria-label="Hồ sơ">${CASE.sources.map((s, i) => K.srcBtn(M, s, `<small>Phụ lục ${i + 1}</small>${esc(s.title)}`, 'cs-src')).join('')}</div>
      <section class="cs-card cs-sheet">${cur ? `<header class="cs-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="cs-empty"><span aria-hidden="true">🧾</span><p>Chọn một phụ lục ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="cs-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'cs-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="cs-card"><header class="cs-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'cs-ledger', CASE.pillars.map((p, i) => K.pick(M, p, i, 'cs-ln', (p, i, on) => `<span class="cs-no">${String(i + 1).padStart(2, '0')}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span><span class="cs-tick" aria-hidden="true">${on ? '✔' : ''}</span>`)).join(''))}</section>
      <div class="cs-actions">${K.next(M, 'post', 'Viết email →', 'cs-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="cs-two">${K.form('cs-card cs-mail', `<header class="cs-h"><b>Email giải trình giá thành</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="cs-card cs-side"><p class="cs-kick">XEM TRƯỚC</p>${P.preview()}<div class="cs-prog"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn đề xuất →', 'cs-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('cs-plan',
      `<fieldset class="cs-card cs-voucher"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="cs-vs">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'cs-v', (id, l, on) => `<span class="cs-vn">ĐX-${String(i + 1).padStart(2, '0')}</span><span>${esc(l)}</span><span class="cs-seal" aria-hidden="true">${on ? 'ĐỀ XUẤT' : ''}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="cs-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="cs-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'cs-k1', (id, l, on) => `<span class="cs-cb" aria-hidden="true">${on ? '■' : '□'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="cs-actions">${K.next(M, 'handoff', 'Trình kế toán trưởng →', 'cs-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="cs-two">${K.handoff('cs-card cs-final', `<header class="cs-h"><b>Trình ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="cs-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="cs-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Kết luận của bạn')}${K.submit(M, 'Trình ' + CASE.managerShort, 'cs-btn')}`)}
      <aside class="cs-card cs-side cs-sum"><p class="cs-kick">TỜ TÓM TẮT GIÁ THÀNH</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Nhận định', S.picks], ['Đề xuất', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    costsheet: { css: '/workspace/skins/costsheet.css', render: M => `<div class="cs">${top(M)}${nav(M)}<div class="cs-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
