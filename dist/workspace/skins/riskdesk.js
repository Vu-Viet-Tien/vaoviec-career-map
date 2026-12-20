// Giao diện Phân tích rủi ro tín dụng: bàn rủi ro. Hồ sơ dạng tab thư mục, so sánh hai kỳ báo cáo tài chính,
// kịch bản hệ số trả nợ so với mức chính sách, tỷ trọng khách hàng, sổ đăng ký rủi ro, bảng điều kiện và tờ ý kiến.
// Mô phỏng học tập, không phải khuyến nghị tín dụng hay đầu tư.
(() => {
  const K = window.VVKit;
  const num = t => { const m = String(t ?? '').replace(/[−–]/g, '-').match(/-?\d+(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null; };
  const vn = v => String(Math.round(v * 100) / 100).replace('.', ',');

  // Hai kỳ: bảng 3 cột (chỉ tiêu, kỳ trước, kỳ này) → mỗi chỉ tiêu hai thanh.
  function periods(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    if (h.length !== 3 || !rows.length || rows.some(r => num(r[1]) == null || num(r[2]) == null)) return '';
    return `<div class="rd-pair"><p class="rd-leg"><span class="a"></span>${M.esc(h[1])} <span class="b"></span>${M.esc(h[2])}</p>${rows.map(r => { const a = num(r[1]), b = num(r[2]), mx = Math.max(Math.abs(a), Math.abs(b), 1e-9);
      return `<div class="rd-pr"><p>${M.esc(r[0])}</p><div><span class="a" style="width:${Math.abs(a) / mx * 100}%"><b>${M.esc(vn(a))}</b></span><span class="b" style="width:${Math.abs(b) / mx * 100}%"><b>${M.esc(vn(b))}</b></span></div></div>`; }).join('')}</div>`;
  }
  // Kịch bản hệ số trả nợ: mỗi mệnh đề có "hệ số … x,yy" là một kịch bản; "tối thiểu x,y" là vạch chính sách.
  function dscr(M, src) {
    const facts = src.facts ?? [], all = facts.join(' ');
    const th = all.match(/tối thiểu\s*(\d+,\d+)/);
    const sc = [];
    facts.forEach(f => f.split(/;\s+|\.\s+(?=[A-ZĐÂĂÊÔƠƯ])/).forEach(c => {
      if (/tối thiểu/i.test(c)) return;
      const m = c.match(/hệ số[^\d]{0,16}(\d+,\d+)/i); if (!m) return;
      let l = c.split(/→|:/)[0].trim().replace(/[,.]$/, ''); l = l.charAt(0).toUpperCase() + l.slice(1);
      sc.push({ l: l.length > 70 ? l.slice(0, 68) + '…' : l, v: num(m[1]) });
    }));
    if (sc.length < 2) return '';
    const t = th ? num(th[1]) : null, mx = Math.max(...sc.map(x => x.v), t ?? 0) * 1.18;
    return `<figure class="rd-fig"><figcaption><b>Hệ số trả nợ theo kịch bản</b><small>Số lấy từ ghi chú tính toán${t != null ? ` · vạch đứng: mức tối thiểu theo chính sách ${M.esc(vn(t))}` : ''}</small></figcaption>
      <div class="rd-scn">${t != null ? `<s style="left:${t / mx * 100}%" aria-hidden="true"><em>${M.esc(vn(t))}</em></s>` : ''}${sc.map(x => `<div class="rd-sr"><p>${M.esc(x.l)}</p><div class="rd-tr"><i style="width:${x.v / mx * 100}%"></i><b>${M.esc(vn(x.v))}</b></div></div>`).join('')}</div></figure>`;
  }
  // Tỷ trọng: con số % đầu tiên trong các ghi chú thành vòng tròn.
  function share(M, src) {
    const f = (src.facts ?? []).find(x => /\d+(?:,\d+)?\s*%/.test(x));
    if (!f) return '';
    const p = num(f.match(/(\d+(?:,\d+)?)\s*%/)[1]);
    return `<div class="rd-share"><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="15.9" pathLength="100"/><circle class="v" cx="21" cy="21" r="15.9" pathLength="100" stroke-dasharray="${p} ${100 - p}" stroke-dashoffset="25"/><text x="21" y="24" text-anchor="middle">${M.esc(String(p).replace('.', ','))}%</text></svg><p>${M.esc(f)}</p></div>`;
  }

  const top = M => `<header class="rd-top"><div class="rd-mark" aria-hidden="true"><i></i><i></i><i></i></div><div class="rd-app"><small>RỦI RO TÍN DỤNG · HỒ SƠ ${M.esc(M.CASE.id)}</small><b>${M.esc(M.CASE.brief.subject)}</b></div>
    <span class="rd-tag">Mô phỏng · không phải khuyến nghị tín dụng</span><span class="rd-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="rd-nav" aria-label="Các bước">${K.steps(M, 'rd-step', (id, l, i, ok) => `<span>${ok ? '✓' : i + 1}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc, CASE } = M;
    return `<div class="rd-two"><section class="rd-card"><p class="rd-kick">PHIẾU GIAO VIỆC · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở hồ sơ rủi ro →', 'rd-btn')}</section>
      <aside class="rd-card rd-chk"><p class="rd-kick">DANH MỤC HỒ SƠ</p>${CASE.sources.map(s => `<div><span aria-hidden="true">${M.s.read[s.id] ? '■' : '□'}</span>${esc(s.title)}</div>`).join('')}</aside></div><div class="rd-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? periods(M, cur) : (dscr(M, cur) || share(M, cur))) : '';
    return `${M.errorBox('data')}<div class="rd-folders" role="tablist" aria-label="Hồ sơ">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'rd-src')).join('')}</div>
      <section class="rd-card rd-sheet">${cur ? `<header class="rd-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="rd-empty"><span aria-hidden="true">🗂️</span><p>Chọn một tab hồ sơ ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="rd-actions">${K.next(M, 'evp', 'Ghi sổ rủi ro →', 'rd-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="rd-card"><header class="rd-h"><b>Sổ đăng ký rủi ro · ${esc(UI.pick.summary)} ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'rd-reg', CASE.pillars.map((p, i) => K.pick(M, p, i, 'rd-rk', (p, i, on) => `<span class="rd-id">R-${String(i + 1).padStart(2, '0')}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="rd-actions">${K.next(M, 'post', 'Viết email →', 'rd-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="rd-two">${K.form('rd-card rd-mail', `<header class="rd-h"><b>Email ý kiến rủi ro</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="rd-card rd-side"><p class="rd-kick">XEM TRƯỚC</p>${P.preview()}<div class="rd-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lập bảng điều kiện →', 'rd-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('rd-plan',
      `<fieldset class="rd-card rd-terms"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="rd-ts">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'rd-t', (id, l, on) => `<span class="rd-tn">${String.fromCharCode(97 + i)})</span><span>${esc(l)}</span><span class="rd-tk" aria-hidden="true">${on ? '✓' : ''}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="rd-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="rd-mon">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'rd-m', (id, l, on) => `<span class="rd-spark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="rd-actions">${K.next(M, 'handoff', 'Gửi ý kiến →', 'rd-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="rd-two">${K.handoff('rd-card rd-final', `<header class="rd-h"><b>Tờ ý kiến rủi ro gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="rd-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="rd-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ý kiến của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'rd-btn')}`)}
      <aside class="rd-card rd-side rd-memo"><p class="rd-kick">TÓM TẮT HỒ SƠ</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>${[['Rủi ro ghi nhận', S.picks], ['Điều kiện', S.channels], ['Giám sát', S.kpis]].map(([k, v]) => `<section><small>${k}</small>${v.length ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p>—</p>'}</section>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    riskdesk: { css: '/workspace/skins/riskdesk.css', render: M => `<div class="rd">${top(M)}${nav(M)}<div class="rd-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
