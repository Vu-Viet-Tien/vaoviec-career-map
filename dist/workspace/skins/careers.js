// Giao diện Employer Branding: bàn dựng trang tuyển dụng. Thanh bước dạng tiến trình chấm tròn, dữ liệu nghiên cứu dạng bảng phiếu bầu,
// tin đăng nơi khác dạng thẻ bài, kênh dạng thẻ khán giả; EVP là thẻ giá trị; bài đăng có bản xem trước như khi đăng thật.
(() => {
  const K = window.VVKit;

  // items: [[tiêu đề nhóm, [[nhãn, số người], ...]], ...] → thanh phiếu bầu, mỗi nhóm so với số lớn nhất trong nhóm.
  function votes(M, src) {
    if (!Array.isArray(src.items) || !src.items.length) return '';
    return `<div class="ca-votes">${src.items.map(([h, rows]) => { const mx = Math.max(...rows.map(r => +r[1] || 0), 1);
      return `<section class="ca-vg"><h4>${M.esc(h)}</h4>${rows.map(([l, n]) => `<div class="ca-v"><p>${M.esc(l)}</p><div class="ca-bar" aria-hidden="true"><i style="width:${(+n || 0) / mx * 100}%"></i></div><b>${M.esc(String(n))}<small> người</small></b></div>`).join('')}</section>`; }).join('')}</div>`;
  }
  const posts = (M, src) => Array.isArray(src.posts) && src.posts.length ? `<div class="ca-posts">${src.posts.map((p, i) => `<article class="ca-post"><header><span aria-hidden="true">${String.fromCharCode(65 + i)}</span><b>Tin đăng ${String.fromCharCode(65 + i)}</b></header><p>${M.esc(p)}</p></article>`).join('')}</div>` : '';
  // Bảng không có tiêu đề, cột 1 là tên kênh → thẻ kênh.
  const channels = (M, src) => !src.head && src.rows?.length && src.rows.every(r => r.length >= 2) ? `<div class="ca-chs">${src.rows.map(r => `<article class="ca-chc"><b>${M.esc(r[0])}</b><p>${M.esc(r[1])}</p>${r[2] ? `<small>${M.esc(r[2])}</small>` : ''}</article>`).join('')}</div>` : '';
  const facts = (M, src) => src.facts ? `<ul class="ca-facts">${src.facts.map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>${src.not?.length ? `<p class="ca-sub">Không có / chưa có</p><ul class="ca-facts ca-not">${src.not.map(f => `<li>${M.esc(f)}</li>`).join('')}</ul>` : ''}` : '';
  function body(M, src) {
    const note = src.note ? `<p class="ca-note">${M.esc(src.note)}</p>` : '';
    if (src.items) return (votes(M, src) || K.srcBody(M, src)) + note;
    if (src.posts) return posts(M, src) + note;
    if (src.rows) return (channels(M, src) || K.srcBody(M, src)) + note;
    if (src.quotes) return K.srcBody(M, src) + note;
    return (facts(M, src) || K.srcBody(M, src)) + note;
  }

  const top = M => `<header class="ca-top"><div class="ca-url" aria-hidden="true"><i></i><i></i><i></i><span>tuyendung.nova.vn / dựng trang</span></div><div class="ca-hd"><div><small>TRANG TUYỂN DỤNG · BẢN NHÁP</small><b>${M.esc(M.CASE.brief.subject)}</b></div><span class="ca-due">Hạn ${M.esc(M.CASE.deadline)}</span></div></header>`;
  const nav = M => `<nav class="ca-nav" aria-label="Các bước">${K.steps(M, 'ca-step', (id, l, i, ok) => `<span class="ca-dot">${ok ? '✓' : i + 1}</span><span class="ca-lb">${M.esc(l)}</span>`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="ca-two"><section class="ca-card"><div class="ca-from"><span aria-hidden="true">${esc(b.from.trim().split(/\s+/).pop()[0])}</span><div><b>${esc(b.from)}</b><small>${esc(M.CASE.manager)}</small></div></div><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở dữ liệu nghiên cứu →', 'ca-btn')}</section>
      <aside class="ca-card ca-wire" aria-label="Khung trang tuyển dụng"><p class="ca-kick">KHUNG TRANG</p><div class="ca-hero"></div><div class="ca-row"><span></span><span></span><span></span></div><div class="ca-lines"><i></i><i></i><i></i></div><p class="ca-mini">Giá trị · Công việc · Thu nhập · Cách ứng tuyển</p></aside></div><div class="ca-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="ca-srcs" role="tablist" aria-label="Dữ liệu">${CASE.sources.map(s => K.srcBtn(M, s, `<b>${esc(s.title)}</b><small>${esc(s.meta ?? '')}</small>`, 'ca-src')).join('')}</div>
      <section class="ca-card">${cur ? `<header class="ca-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta ?? '')}</small></header>${body(M, cur)}` : `<div class="ca-empty"><span aria-hidden="true">☺</span><p>Chọn một tài liệu ở trên (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section>
      <div class="ca-actions">${K.next(M, 'evp', 'Dựng bảng giá trị →', 'ca-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="ca-card"><header class="ca-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'ca-vals', CASE.pillars.map((p, i) => K.pick(M, p, i, 'ca-p', (p, i, on) => `<span class="ca-ic ca-i${i % 5}" aria-hidden="true">${on ? '✓' : '♦'}</span><span><b>${esc(p.label)}</b>${p.meta ? `<small>${esc(p.meta)}</small>` : ''}</span>`)).join(''))}</section>
      <div class="ca-actions">${K.next(M, 'post', 'Viết bài đăng →', 'ca-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="ca-two">${K.form('ca-card ca-ed', `<header class="ca-eh"><b>Soạn bài đăng</b><small>${esc(M.UI.write.sender ?? '')}</small></header>
      ${P.channel('Kênh', 'Chọn kênh…')}${P.title('Tiêu đề')}${P.quote('Trích dẫn')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="ca-card ca-side"><p class="ca-kick">XEM TRƯỚC KHI ĐĂNG</p>${P.preview()}<div class="ca-prog" aria-hidden="true"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn kênh & chỉ số →', 'ca-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('ca-plan',
      `<fieldset class="ca-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="ca-tiles">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'ca-t', (id, l, on) => `<span class="ca-tk" aria-hidden="true">${on ? '✓' : '+'}</span><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="ca-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="ca-ks">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'ca-k', (id, l, on) => `<span class="ca-rd" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="ca-actions">${K.next(M, 'handoff', 'Sang bàn giao →', 'ca-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="ca-two">${K.handoff('ca-card ca-final', `<header class="ca-h"><b>Gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="ca-qq">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="ca-alert" role="note"><b>${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'ca-btn')}`)}
      <aside class="ca-card ca-side ca-sum"><p class="ca-kick">TÓM TẮT CHIẾN DỊCH</p><h3>${esc(S.post || 'Chưa có tiêu đề bài')}</h3>${[['Giá trị (EVP)', S.picks], ['Kênh', S.channels], ['Chỉ số', S.kpis]].map(([k, v]) => `<div><small>${k}</small>${v.length ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p>—</p>'}</div>`).join('')}</aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    careers: { css: '/workspace/skins/careers.css', render: M => `<div class="ca">${top(M)}${nav(M)}<div class="ca-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
