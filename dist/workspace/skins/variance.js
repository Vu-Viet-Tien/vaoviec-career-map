// Giao diện FP&A: sổ kế hoạch ngân sách so với thực tế. Biểu đồ cầu (waterfall) từ lợi nhuận ngân sách đến thực tế,
// biểu đồ nhỏ theo tháng, dòng chênh lệch dạng hàng bảng tính, bản ghi nhớ, kịch bản quý IV và trang báo cáo ban giám đốc.
(() => {
  const K = window.VVKit;
  const num = t => {
    const m = String(t ?? '').replace(/[−–]/g, '-').match(/[-+]?\d+(?:\.\d{3})*(?:,\d+)?/);
    return m ? +m[0].replace(/\.(?=\d{3})/g, '').replace(',', '.') : null;
  };
  const fmt = v => (Math.round(v * 10) / 10).toLocaleString('vi-VN');

  // Cầu lợi nhuận: điểm đầu = ngân sách của dòng cuối, các bước = chênh lệch từng khoản (bỏ dòng "lợi nhuận" trung gian), điểm cuối = thực tế.
  function bridge(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0]);
    const iv = h.findIndex(x => /chênh/i.test(x)), ib = h.findIndex(x => /ngân sách/i.test(x)), ia = h.findIndex(x => /thực tế/i.test(x));
    if (iv < 0 || ib < 0 || ia < 0 || rows.length < 3) return '';
    const last = rows[rows.length - 1], start = num(last[ib]), end = num(last[ia]);
    const steps = rows.slice(0, -1).filter(r => !/lợi nhuận/i.test(r[0])).map(r => ({ l: r[0], v: num(r[iv]) }));
    if (start == null || end == null || steps.some(x => x.v == null)) return '';
    let run = start; const bars = [{ l: 'Ngân sách · ' + last[0], a: 0, b: start, t: 'end' }];
    steps.forEach(x => { bars.push({ l: x.l, a: run, b: run + x.v, t: x.v >= 0 ? 'up' : 'dn', v: x.v }); run += x.v; });
    bars.push({ l: 'Thực tế · ' + last[0], a: 0, b: end, t: 'end' });
    const vals = bars.flatMap(b => [b.a, b.b]), hi = Math.max(...vals, 0), lo = Math.min(...vals, 0), span = hi - lo || 1;
    const W = 760, H = 300, top = 28, bot = 92, cw = W / bars.length, y = v => top + (hi - v) / span * (H - top - bot);
    const svg = bars.map((b, i) => {
      const x = i * cw + cw * .18, w = cw * .64, y1 = y(Math.max(b.a, b.b)), y2 = y(Math.min(b.a, b.b));
      const lab = b.t === 'end' ? fmt(b.b) : (b.v > 0 ? '+' : '') + fmt(b.v);
      const conn = i < bars.length - 1 ? `<line class="vr-cn" x1="${x + w}" x2="${x + cw}" y1="${y(b.b)}" y2="${y(b.b)}"/>` : '';
      const words = String(b.l).split(' '), lines = []; words.forEach(wd => { const L = lines[lines.length - 1]; if (L && (L + ' ' + wd).length <= 13) lines[lines.length - 1] += ' ' + wd; else lines.push(wd); });
      return `<rect class="vr-${b.t}" x="${x}" y="${y1}" width="${w}" height="${Math.max(2, y2 - y1)}" rx="3"/>${conn}<text class="vr-v" x="${x + w / 2}" y="${y1 - 7}" text-anchor="middle">${M.esc(lab)}</text>
        <text class="vr-l" x="${x + w / 2}" y="${H - bot + 18}" text-anchor="middle">${lines.slice(0, 4).map((t, k) => `<tspan x="${x + w / 2}" dy="${k ? 13 : 0}">${M.esc(t)}</tspan>`).join('')}</text>`;
    }).join('');
    return `<figure class="vr-fig"><figcaption><b>Cầu lợi nhuận: ngân sách → thực tế</b><small>Đơn vị theo nguồn · mỗi cột là chênh lệch của một khoản mục</small></figcaption>
      <div class="vr-scroll"><svg class="vr-wf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ cầu từ ${M.esc(fmt(start))} đến ${M.esc(fmt(end))}"><line class="vr-zero" x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}"/>${svg}</svg></div>
      <p class="vr-key"><span class="up"></span>Tăng lợi nhuận <span class="dn"></span>Giảm lợi nhuận <span class="end"></span>Tổng</p></figure>`;
  }
  // Biểu đồ nhỏ: mỗi cột số của bảng theo tháng thành một dãy cột nhỏ.
  function multiples(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0] && !/tổng/i.test(r[0]));
    if (h.length < 3 || rows.length < 2 || !/tháng|kỳ|quý/i.test(h[0])) return '';
    const cols = h.slice(1).map((t, j) => ({ t, vs: rows.map(r => num(r[j + 1])) })).filter(c => c.vs.every(v => v != null));
    if (!cols.length) return '';
    return `<div class="vr-mult">${cols.map(c => { const mx = Math.max(...c.vs.map(Math.abs), 1e-9);
      return `<div class="vr-sm"><p>${M.esc(c.t)}</p><div class="vr-cols">${rows.map((r, i) => `<span class="${i === rows.length - 1 ? 'last' : ''}"><b>${M.esc(r[h.indexOf(c.t)])}</b><i style="height:${Math.max(4, Math.abs(c.vs[i]) / mx * 64)}px"></i><small>${M.esc(r[0])}</small></span>`).join('')}</div></div>`; }).join('')}</div>`;
  }

  const top = M => `<header class="vr-top"><div class="vr-logo" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="vr-app"><small>FP&amp;A · NGÂN SÁCH SO VỚI THỰC TẾ</small><b>${M.esc(M.CASE.brief.subject)}</b></div>
    <div class="vr-ver" aria-hidden="true"><span>Ngân sách</span><span>Thực tế</span><span class="on">Chênh lệch</span></div><span class="vr-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="vr-nav" aria-label="Các bước">${K.steps(M, 'vr-step', (id, l, i, ok) => `<span>${ok ? '✓' : String.fromCharCode(65 + i)}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc, CASE } = M;
    return `<div class="vr-two"><section class="vr-card"><p class="vr-kick">YÊU CẦU · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở sổ số liệu →', 'vr-btn')}</section>
      <aside class="vr-card vr-cells"><p class="vr-kick">BẢNG TÍNH</p><div class="vr-grid" aria-hidden="true"><span></span><span>A</span><span>B</span>${CASE.sources.map((s, i) => `<span>${i + 1}</span><span>${esc(s.title)}</span><span>${M.s.read[s.id] ? '✓' : '·'}</span>`).join('')}</div></aside></div><div class="vr-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur && cur.rows ? (bridge(M, cur) || multiples(M, cur)) : '';
    return `${M.errorBox('data')}<section class="vr-card vr-book">${cur ? `<header class="vr-h"><span class="vr-fx" aria-hidden="true">fx</span><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${K.srcBody(M, cur)}` : `<div class="vr-empty"><span aria-hidden="true">📊</span><p>Chọn một trang tính ở dưới (${M.readCount()}/${CASE.sources.length}).</p></div>`}
      <div class="vr-sheets" role="tablist" aria-label="Trang tính">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'vr-sheet')).join('')}</div></section>
      <div class="vr-actions">${K.next(M, 'evp', 'Chọn khoản chênh lệch →', 'vr-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="vr-card"><header class="vr-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'vr-lines', CASE.pillars.map((p, i) => K.pick(M, p, i, 'vr-line', (p, i, on) => `<span class="vr-rn" aria-hidden="true">${on ? '✓' : i + 1}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="vr-actions">${K.next(M, 'post', 'Viết bản ghi nhớ →', 'vr-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="vr-two">${K.form('vr-card vr-memo', `<header class="vr-mh"><b>BẢN GHI NHỚ · PHÂN TÍCH CHÊNH LỆCH</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="vr-card vr-side"><p class="vr-kick">XEM TRƯỚC</p>${P.preview()}<div class="vr-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lập kịch bản quý IV →', 'vr-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('vr-plan',
      `<fieldset class="vr-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="vr-scen">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'vr-sc', (id, l, on) => `<span class="vr-sw" aria-hidden="true"><i></i></span><span><small>Hành động ${i + 1}</small>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="vr-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="vr-drv">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'vr-dv', (id, l, on) => `<span class="vr-cell" aria-hidden="true">${on ? 'Σ' : ''}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="vr-actions">${K.next(M, 'handoff', 'Gửi kết luận →', 'vr-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="vr-two">${K.handoff('vr-card vr-final', `<header class="vr-h"><b>Kết luận gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="vr-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="vr-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Kết luận của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'vr-btn')}`)}
      <aside class="vr-card vr-side vr-pack"><p class="vr-kick">TRANG BÁO CÁO BAN GIÁM ĐỐC</p><h3>${esc(S.post || 'Chưa có tiêu đề')}</h3>
        <table><tbody>${[['Chênh lệch chính', S.picks], ['Hành động', S.channels], ['Theo dõi', S.kpis]].map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '—'}</td></tr>`).join('')}</tbody></table></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    variance: { css: '/workspace/skins/variance.css', render: M => `<div class="vr">${top(M)}${nav(M)}<div class="vr-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
