// Giao diện Phân tích cổ phiếu: bản tin nghiên cứu. Bảng KQKD có mũi tên tăng/giảm, cầu lợi nhuận báo cáo → lõi,
// bảng so sánh P/E dạng thanh, luận điểm, bản nháp bản tin, bảng định giá và luồng duyệt tuân thủ.
(() => {
  const K = window.VVKit;
  const n = t => { const m = String(t).replace('−', '-').match(/-?\d{1,3}(?:\.\d{3})*(?:,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : null; };
  function pnl(M, src) {
    const h = src.head ?? [];
    if (!/thay đổi/i.test(h[h.length - 1] ?? '')) return '';
    return `<div class="rs-pnl"><div class="rs-pr head"><span></span>${h.slice(1).map(x => `<small>${M.esc(x)}</small>`).join('')}</div>${src.rows.map(r => { const ch = r[r.length - 1], neg = /^[−-]/.test(ch), odd = /xem/i.test(ch);
      return `<div class="rs-pr ${/lợi nhuận sau thuế/i.test(r[0]) ? 'key' : ''}"><span>${M.esc(r[0])}</span>${r.slice(1, -1).map(c => `<b>${M.esc(c)}</b>`).join('')}<em class="${odd ? 'odd' : neg ? 'dn' : 'up'}">${odd ? '⚠ ' : neg ? '▼ ' : '▲ '}${M.esc(ch)}</em></div>`; }).join('')}
</div>`;
  }
  function bridge(M, src) {
    const t = (src.facts ?? []).join(' '), core = t.match(/lõi"?\s*quý\s*\d\s*khoảng\s*(\d+)\s*tỷ/i), one = t.match(/khoảng\s*(\d+)\s*tỷ sau thuế/i);
    if (!core || !one) return '';
    const c = +core[1], o = +one[1], tot = c + o, H = 130, s = v => v / tot * H;
    return `<figure class="rs-br"><svg viewBox="0 0 300 170" role="img" aria-label="Lợi nhuận báo cáo ${tot} tỷ gồm ${o} tỷ một lần và ${c} tỷ lõi">
      <rect x="20" y="${150 - s(tot)}" width="60" height="${s(tot)}" rx="4" fill="#1e3a5f"/><rect x="120" y="${150 - s(tot)}" width="60" height="${s(o)}" rx="4" fill="#f59e0b"/><rect x="220" y="${150 - s(c)}" width="60" height="${s(c)}" rx="4" fill="#0f766e"/>
      <line x1="80" x2="120" y1="${150 - s(tot)}" y2="${150 - s(tot)}" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="180" x2="220" y1="${150 - s(c)}" y2="${150 - s(c)}" stroke="#94a3b8" stroke-dasharray="3 3"/>
      <text x="50" y="${144 - s(tot)}" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a5f">${tot}</text><text x="150" y="${144 - s(tot)}" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">−${o}</text><text x="250" y="${144 - s(c)}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">${c}</text>
      <text x="50" y="166" text-anchor="middle" font-size="10" fill="#475569">Báo cáo</text><text x="150" y="166" text-anchor="middle" font-size="10" fill="#475569">Bán đất 1 lần</text><text x="250" y="166" text-anchor="middle" font-size="10" fill="#475569">Lợi nhuận lõi</text></svg>
      <figcaption>Cầu lợi nhuận sau thuế quý (tỷ đồng), tính từ thuyết minh</figcaption></figure>`;
  }
  function peers(M, src) {
    const h = src.head ?? [], j = h.findIndex(x => /lõi/i.test(x) && /P\/E/i.test(x));
    if (j < 0) return '';
    const vs = src.rows.map(r => n(r[j])), max = Math.max(...vs);
    return `<div class="rs-peers"><p class="rs-cap">${M.esc(h[j])}</p>${src.rows.map((r, i) => `<div class="rs-pe ${i === 0 ? 'me' : /trung bình/i.test(r[0]) ? 'avg' : ''}"><span>${M.esc(r[0])}</span><i style="width:${vs[i] / max * 100}%"></i><b>${M.esc(r[j])}</b></div>`).join('')}</div>${K.srcBody(M, src)}`;
  }
  const top = M => `<header class="rs-top"><div class="rs-mast"><b>NOVA Research</b><small>Bản tin cập nhật doanh nghiệp · mô phỏng, không phải khuyến nghị đầu tư</small></div><div class="rs-tick" aria-hidden="true"><span>Mã: GDV</span><span>Ngành: Bán lẻ</span></div><span class="rs-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="rs-nav" aria-label="Các bước">${K.steps(M, 'rs-step', (id, l, i, ok) => `<span>${ok ? '✓' : String(i + 1).padStart(2, '0')}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="rs-two"><section class="rs-card"><p class="rs-kick">${esc(b.from)}</p><h2 class="rs-hl">${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Đọc báo cáo →', 'rs-btn')}</section>
      <aside class="rs-card rs-rules"><p class="rs-kick">NGUYÊN TẮC PHÒNG PHÂN TÍCH</p><ol><li>Chỉ dùng thông tin đã công bố</li><li>Tách khoản một lần khỏi lợi nhuận lõi</li><li>Nêu rõ rủi ro chính</li><li>Duyệt trước khi phát hành</li></ol></aside></div><div class="rs-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const body = cur && ((cur.rows && (pnl(M, cur) || peers(M, cur))) || (cur.facts && bridge(M, cur) + K.srcBody(M, cur)) || K.srcBody(M, cur));
    return `${M.errorBox('data')}<div class="rs-tabs" role="tablist" aria-label="Tài liệu">${CASE.sources.map(s => K.srcBtn(M, s, `${esc(s.title)}${M.s.read[s.id] ? ' <i>✓</i>' : ''}`, 'rs-src')).join('')}</div>
      <section class="rs-card">${cur ? `<header class="rs-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${body}` : `<div class="rs-empty"><span>📰</span><p>Chọn một tài liệu ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="rs-actions">${K.next(M, 'evp', 'Chọn luận điểm →', 'rs-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="rs-card"><header class="rs-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'rs-thesis', CASE.pillars.map((p, i) => K.pick(M, p, i, 'rs-th', (p, i, on) => `<span class="rs-no">${on ? '✓' : i + 1}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="rs-actions">${K.next(M, 'post', 'Viết bản tin →', 'rs-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="rs-two">${K.form('rs-card rs-draft', `<header class="rs-dh"><span>BẢN NHÁP · CHƯA PHÁT HÀNH</span><b>Cập nhật KQKD</b></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="rs-card rs-side"><p class="rs-kick">BẢN IN THỬ</p>${P.preview()}<div class="rs-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn cơ sở định giá →', 'rs-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('rs-plan',
      `<fieldset class="rs-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="rs-vals">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'rs-val', (id, l, on) => `<span class="rs-rad">${on ? '●' : ''}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="rs-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="rs-watch">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'rs-w', (id, l, on) => `<span class="rs-eye">${on ? '◉' : '○'}</span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="rs-actions">${K.next(M, 'handoff', 'Gửi duyệt →', 'rs-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="rs-two">${K.handoff('rs-card rs-appr', `<header class="rs-h"><b>Luồng duyệt phát hành</b><small>${esc(CASE.handoff.subject)}</small></header>
        <ol class="rs-flow" aria-hidden="true"><li class="done">Chuyên viên</li><li class="now">${esc(CASE.managerShort)}</li><li>Tuân thủ</li><li>Phát hành</li></ol>
        <p class="rs-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="rs-alert"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Ghi chú của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort + ' duyệt', 'rs-btn')}`)}
      <aside class="rs-card rs-side"><p class="rs-kick">TRANG BÌA BẢN TIN</p><div class="rs-cover"><b>${esc(S.post || 'Chưa có tiêu đề')}</b>${S.picks.map(x => `<p>■ ${esc(x)}</p>`).join('')}<hr>${[...S.channels, ...S.kpis].map(x => `<small>${esc(x)}</small>`).join('')}</div></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    research: { css: '/workspace/skins/research.css', render: M => `<div class="rs">${top(M)}${nav(M)}<div class="rs-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
