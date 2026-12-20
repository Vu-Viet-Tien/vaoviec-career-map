// Giao diện Affiliate Marketing: cổng quản lý đối tác và đối soát hoa hồng. Cột trái là danh mục tài liệu, khung giữa là sổ đối soát;
// bảng nhóm đối tác thành thanh tỷ trọng đơn + các chỉ số % đặt cạnh nhau; mốc thời gian dạng dải lịch trả; điều chỉnh dạng lệnh chi.
(() => {
  const K = window.VVKit;
  const pct = t => { const m = String(t ?? '').match(/(\d+(?:,\d+)?)\s*%/); return m ? +m[1].replace(',', '.') : null; };

  // Bảng nhóm × cột: cột đầu có số lượng (kèm %) → dải tỷ trọng; các cột % còn lại → thanh nhỏ đặt cạnh nhau.
  function share(M, src) {
    const h = src.head ?? [], rows = (src.rows ?? []).filter(r => r[0] && !/^tổng/i.test(r[0]));
    if (h.length < 3 || rows.length < 2) return '';
    const vol = rows.map(r => pct(r[1]) ?? null);
    if (vol.some(v => v == null)) return '';
    const cols = h.slice(2).map((t, j) => ({ t, v: rows.map(r => pct(r[j + 2])) })).filter(c => c.v.every(v => v != null));
    const tones = ['po-t1', 'po-t2', 'po-t3', 'po-t4', 'po-t5', 'po-t6'];
    return `<div class="po-share"><p class="po-cap">${M.esc(h[1])} · tỷ trọng theo ${M.esc(h[0].toLowerCase())}</p>
      <div class="po-strip" aria-hidden="true">${rows.map((r, i) => `<span class="${tones[i % 6]}" style="flex:${vol[i]}"></span>`).join('')}</div>
      <ul class="po-leg">${rows.map((r, i) => `<li><i class="${tones[i % 6]}" aria-hidden="true"></i>${M.esc(r[0])} <b>${M.esc(r[1])}</b></li>`).join('')}</ul>
      ${cols.length ? `<div class="po-mx">${cols.map(c => `<div class="po-col"><p>${M.esc(c.t)}</p>${rows.map((r, i) => `<div class="po-row"><span>${M.esc(r[0])}</span><div><i class="${tones[i % 6]}" style="width:${c.v[i]}%"></i></div><b>${M.esc(r[h.indexOf(c.t)])}</b></div>`).join('')}</div>`).join('')}</div>` : ''}</div>`;
  }
  // Facts có ngày dạng d/m → dải mốc.
  function dates(M, src) {
    const f = src.facts ?? [], hits = f.map(x => ({ x, d: [...String(x).matchAll(/(\d{1,2})\/(\d{1,2})/g)].map(m => m[0]) }));
    if (hits.length < 2 || hits.some(h => !h.d.length)) return '';
    return `<ol class="po-time">${hits.map(h => `<li><time>${M.esc(h.d.join(' · '))}</time><p>${M.esc(h.x)}</p></li>`).join('')}</ol>`;
  }
  function body(M, src) {
    const v = src.rows ? share(M, src) : dates(M, src);
    const fallback = src.facts && !src.rows && !src.quotes ? `<ol class="po-notes">${src.facts.map((f, i) => `<li><span aria-hidden="true">#${String(i + 1).padStart(2, '0')}</span><p>${M.esc(f)}</p></li>`).join('')}</ol>` : K.srcBody(M, src);
    return v ? v + (src.rows ? K.srcBody(M, src) : '') : fallback;
  }

  const top = M => `<header class="po-top"><div class="po-logo" aria-hidden="true"><i></i><i></i><i></i></div><div class="po-app"><small>CỔNG ĐỐI TÁC · ĐỐI SOÁT HOA HỒNG</small><b>${M.esc(M.CASE.brief.subject)}</b></div><div class="po-meta"><span>Hạn</span><b>${M.esc(M.CASE.deadline)}</b></div></header>`;
  const nav = M => `<nav class="po-nav" aria-label="Các bước">${K.steps(M, 'po-step', (id, l, i, ok) => `<span class="po-n">${ok ? '✓' : String(i + 1).padStart(2, '0')}</span><span>${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="po-split"><section class="po-card po-ticket"><header class="po-th"><span class="po-chip">YÊU CẦU</span><small>${esc(b.from)}</small></header><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở sổ đối soát →', 'po-btn')}</section>
      <aside class="po-card po-cycle" aria-label="Chu kỳ đối soát"><p class="po-cap">CHU KỲ ĐỐI SOÁT</p>${['Ghi nhận đơn', 'Kiểm tra huỷ, hoàn', 'Duyệt danh sách', 'Chuyển hoa hồng'].map((x, i) => `<div><span aria-hidden="true">${i + 1}</span>${x}</div>`).join('')}</aside></div><div class="po-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="po-data"><nav class="po-files" aria-label="Tài liệu"><p class="po-cap">TÀI LIỆU · ${M.readCount()}/${CASE.sources.length}</p>${CASE.sources.map(s => K.srcBtn(M, s, `<b>${esc(s.title)}</b><small>${esc(s.meta ?? '')}</small>`, 'po-src')).join('')}</nav>
      <section class="po-card po-sheet">${cur ? `<header class="po-sh"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="po-empty"><span aria-hidden="true">₫</span><p>Chọn một tài liệu ở cột trái để mở.</p></div>`}</section></div>
      <div class="po-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'po-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="po-card"><header class="po-sh"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'po-finds', CASE.pillars.map((p, i) => K.pick(M, p, i, 'po-f', (p, i, on) => `<span class="po-box" aria-hidden="true">${on ? '✓' : ''}</span><span class="po-ft"><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span><span class="po-id" aria-hidden="true">F-${String(i + 1).padStart(2, '0')}</span>`)).join(''))}</section>
      <div class="po-actions">${K.next(M, 'post', 'Soạn email →', 'po-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="po-split">${K.form('po-card po-mail', `<header class="po-mh"><span aria-hidden="true">✉</span><b>Thư mới</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Đến', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="po-card po-side"><p class="po-cap">XEM TRƯỚC</p>${P.preview()}<div class="po-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn điều chỉnh →', 'po-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('po-plan',
      `<fieldset class="po-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="po-orders">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'po-o', (id, l, on) => `<span class="po-no" aria-hidden="true">${on ? '✓' : 'Lệnh ' + (i + 1)}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="po-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="po-kpis">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'po-k', (id, l, on) => `<span class="po-sw" aria-hidden="true"><i></i></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="po-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'po-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="po-split">${K.handoff('po-card po-final', `<header class="po-sh"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="po-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="po-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'po-btn')}`)}
      <aside class="po-card po-side po-memo"><p class="po-cap">PHIẾU ĐỐI SOÁT</p><h3>${esc(S.post || 'Chưa có tiêu đề email')}</h3>${[['Phát hiện', S.picks], ['Điều chỉnh', S.channels], ['Chỉ số theo dõi', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? v.map(x => `<p>${esc(x)}</p>`).join('') : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    payout: { css: '/workspace/skins/payout.css', render: M => `<div class="po">${top(M)}${nav(M)}<div class="po-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
