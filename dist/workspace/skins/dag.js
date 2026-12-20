// Giao diện Data Engineer: bảng điều khiển đường ống dữ liệu. Sơ đồ chạy theo giờ (các bước, mốc hạn), nhật ký sự cố dạng log,
// nhận định dạng thẻ task, email, cải tiến dạng pull request và màn hình theo dõi.
(() => {
  const K = window.VVKit;
  const mins = t => { const s = String(t); const h = +(s.match(/(\d+)\s*giờ/) ?? [0, 0])[1], m = +(s.match(/(\d+)\s*phút/) ?? [0, 0])[1]; return h * 60 + m; };
  const hm = x => `${Math.floor(x / 60) % 24}:${String(Math.round(x % 60)).padStart(2, '0')}`;
  function timeline(M, src) {
    const h = src.head ?? [];
    if (!/thời gian/i.test(h[1] ?? '')) return '';
    const start = (src.meta.match(/bắt đầu\s*(\d+):(\d+)/i) ?? []).slice(1).map(Number), due = (src.meta.match(/trước\s*(\d+):(\d+)/i) ?? []).slice(1).map(Number);
    if (start.length < 2) return '';
    const st0 = start[0] * 60 + start[1], steps = src.rows.filter(r => !/^tổng/i.test(r[0])).map(r => ({ n: r[0], d: mins(r[1]), note: r[2] ?? '' }));
    let end = 0; steps.forEach(s => { s.at = /chờ/i.test(s.note) ? end : 0; end = Math.max(end, s.at + s.d); });
    const span = Math.max(end, due.length ? due[0] * 60 + due[1] - st0 : 0, 8 * 60 - st0) + 45, x = v => v / span * 100;
    const marks = [due.length ? [due[0] * 60 + due[1] - st0, 'Hạn ' + hm(due[0] * 60 + due[1])] : null, [8 * 60 - st0, 'Họp 8:00']].filter(Boolean);
    return `<div class="dg-tl"><div class="dg-axis">${Array.from({ length: Math.floor(span / 60) + 1 }, (_, i) => marks.some(([v]) => Math.abs(v - i * 60) < 45) ? '' : `<span style="left:${x(i * 60)}%">${hm(st0 + i * 60)}</span>`).join('')}</div>
      ${steps.map(s => `<div class="dg-row"><span class="dg-nm">${M.esc(s.n)}</span><div class="dg-lane"><i style="left:${x(s.at)}%;width:${x(s.d)}%"><b>${hm(st0 + s.at)}–${hm(st0 + s.at + s.d)}</b></i></div></div>`).join('')}
      ${marks.map(([v, l]) => `<s class="dg-mark" style="left:calc(184px + (100% - 198px) * ${x(v) / 100})"><em>${l}</em></s>`).join('')}</div>`;
  }
  function log(M, src) {
    if (!src.facts || !/sự cố|nhật ký/i.test(src.title)) return '';
    return `<pre class="dg-log">${src.facts.map((f, i) => `<span class="lv${i}">[${['WARN', 'INFO', 'INFO', 'INFO'][i] ?? 'INFO'}]</span> ${M.esc(f)}`).join('\n')}</pre>`;
  }
  const top = M => `<header class="dg-top"><span class="dg-logo" aria-hidden="true">⟿</span><div><small>NỀN TẢNG DỮ LIỆU · ĐƯỜNG ỐNG BÁO CÁO</small><b>${M.esc(M.CASE.brief.subject)}</b></div><code class="dg-env">env: production</code><span class="dg-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="dg-nav" aria-label="Các bước">${K.steps(M, 'dg-step', (id, l, i, ok) => `<span class="dg-st ${ok ? 'ok' : ''}" aria-hidden="true"></span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="dg-two"><section class="dg-card"><p class="dg-kick">${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Mở bảng điều khiển →', 'dg-btn')}</section>
      <aside class="dg-card dg-flow"><p class="dg-kick">ĐƯỜNG ỐNG</p><div class="dg-nodes"><span>Nguồn</span><i></i><span>Nạp</span><i></i><span>Biến đổi</span><i></i><span>Báo cáo</span></div><p>Nhanh hơn chưa đủ: số liệu cũng phải đúng và có kiểm tra tự động.</p></aside></div><div class="dg-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    const viz = cur ? (cur.rows ? timeline(M, cur) : log(M, cur)) : '';
    return `${M.errorBox('data')}<div class="dg-desk"><aside class="dg-side-nav" aria-label="Nguồn">${CASE.sources.map(s => K.srcBtn(M, s, `<span class="dg-st ${M.s.read[s.id] ? 'ok' : ''}" aria-hidden="true"></span><span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>`, 'dg-src')).join('')}</aside>
      <section class="dg-card">${cur ? `<header class="dg-h"><b>${esc(cur.title)}</b><small>${esc(cur.meta)}</small></header>${viz}${viz && !cur.rows ? '' : K.srcBody(M, cur)}` : `<div class="dg-empty"><span>⟿</span><p>Chọn một mục bên trái (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="dg-actions">${K.next(M, 'evp', 'Chọn nhận định →', 'dg-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="dg-card"><header class="dg-h"><b>${esc(UI.pick.summary)} · ${c}/${PICK}</b><small>${esc(UI.pick.lead)}</small></header>
      ${K.pillars(M, 'dg-tasks', CASE.pillars.map((p, i) => K.pick(M, p, i, 'dg-task', (p, i, on) => `<code class="dg-id">#${String(i + 1).padStart(3, '0')}</code><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="dg-actions">${K.next(M, 'post', 'Viết email →', 'dg-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="dg-two">${K.form('dg-card dg-mail', `<header class="dg-h"><b>Email cho người dùng báo cáo</b><small>${esc(M.UI.write.lead)}</small></header>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="dg-card dg-side"><p class="dg-kick">XEM TRƯỚC</p>${P.preview()}<div class="dg-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Chọn cải tiến →', 'dg-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('dg-plan',
      `<fieldset class="dg-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="dg-prs">${CASE.planChannels.map((c, i) => K.planOpt(M, 'plan-channel', c, 'dg-pr', (id, l, on) => `<span class="dg-tag ${on ? 'on' : ''}">${on ? 'Đã chọn' : 'Nháp'}</span><span>${esc(l)}</span><code>pr/${String(i + 41)}</code>`)).join('')}</div></fieldset>`,
      `<fieldset class="dg-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="dg-mons">${CASE.kpis.map(c => K.planOpt(M, 'plan-kpi', c, 'dg-mon', (id, l, on) => `<span class="dg-st ${on ? 'ok' : ''}" aria-hidden="true"></span><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="dg-actions">${K.next(M, 'handoff', 'Gửi đề xuất →', 'dg-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="dg-two">${K.handoff('dg-card dg-rfc', `<header class="dg-h"><b>Đề xuất thay đổi gửi ${esc(CASE.managerShort)}</b><small>${esc(CASE.handoff.subject)}</small></header>
        <p class="dg-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="dg-alert"><b>⚠ ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'dg-btn')}`)}
      <aside class="dg-card dg-side"><p class="dg-kick">CHANGELOG</p><pre class="dg-cl">${esc(['## Nhận định', ...S.picks.map(x => '- ' + x), '', '## Thay đổi', ...S.channels.map(x => '+ ' + x), '', '## Theo dõi', ...S.kpis.map(x => '* ' + x)].join('\n'))}</pre></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    dag: { css: '/workspace/skins/dag.css', render: M => `<div class="dg">${top(M)}${nav(M)}<div class="dg-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
