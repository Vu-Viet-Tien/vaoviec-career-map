// Giao diện Phân tích dữ liệu: sổ phân tích (notebook). Mỗi nguồn là một ô có câu truy vấn và kết quả:
// biểu đồ cột theo tuần, bảng nhiệt theo kênh, phễu ngang có điểm rơi; phát hiện thành ô ghi chú, email, việc tiếp theo và dashboard theo dõi.
(() => {
  const K = window.VVKit;
  const v = t => { const s = String(t).trim(); if (!/\d/.test(s)) return null; const m = s.match(/-?\d{1,3}(?:\.\d{3})+|-?\d+(?:,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') * (/tỷ/.test(s) ? 1000 : 1) : null; };
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 24);
  function viz(M, src) {
    const h = src.head ?? [], R = src.rows ?? [];
    if (!R.length || h.length < 2) return '';
    if (/^bước/i.test(h[0])) { // phễu
      const cols = h.slice(1).map((x, j) => j).filter(j => R.every(r => v(r[j + 1]) != null || !r[j + 1]));
      const fun = R.filter(r => cols.every(j => v(r[j + 1]) != null) && !/%/.test(r[1]));
      const max = Math.max(...fun.map(r => v(r[1])));
      return `<div class="nb-funnel">${fun.map(r => `<div class="nb-fr"><span>${M.esc(r[0])}</span><div>${cols.map(j => `<i class="c${j}" style="width:${v(r[j + 1]) / max * 100}%" title="${M.esc(h[j + 1])}">${M.esc(r[j + 1])}</i>`).join('')}</div>${r[cols.length + 1] ? `<em>${M.esc(r[cols.length + 1])}</em>` : ''}</div>`).join('')}<p class="nb-leg">${cols.map(j => `<span class="c${j}">${M.esc(h[j + 1])}</span>`).join('')}</p></div>`;
    }
    if (/^tuần/i.test(h[0])) { // cột theo tuần
      const vals = R.map(r => v(r[1])), max = Math.max(...vals);
      return `<div class="nb-cols">${R.map((r, i) => `<div class="nb-col ${i === R.length - 1 ? 'last' : ''}"><b>${M.esc(r[1])}</b><i style="height:${vals[i] / max * 100}%"></i><small>${M.esc(r[0])}</small></div>`).join('')}</div>`;
    }
    if (h.length >= 3 && R.every(r => r.slice(1).every(c => v(c) != null))) { // bảng nhiệt
      return `<div class="nb-heat"><div class="nb-hr head"><span>${M.esc(h[0])}</span>${h.slice(1).map(x => `<span>${M.esc(x)}</span>`).join('')}</div>${R.map(r => { const vs = r.slice(1).map(v), base = vs[0] || 1;
        return `<div class="nb-hr ${/^\s/.test(r[0]) ? 'sub' : ''}"><span>${M.esc(r[0].trim())}</span>${vs.map((x, j) => { const d = (x - base) / base; return `<span style="--h:${d > 0 ? 150 : 0};--a:${Math.min(Math.abs(d) * 1.6, .9)}">${M.esc(r[j + 1])}</span>`; }).join('')}</div>`; }).join('')}<p class="nb-leg">Màu so với cột đầu tiên: xanh là tăng, đỏ là giảm.</p></div>`;
    }
    return '';
  }
  const top = M => `<header class="nb-top"><div class="nb-file"><span class="nb-logo">◧</span><div><b>${M.esc(slug(M.CASE.brief.subject))}.ipynb</b><small>${M.esc(M.CASE.brief.subject)}</small></div></div><div class="nb-kern"><i></i>Sẵn sàng</div><span class="nb-due">Hạn ${M.esc(M.CASE.deadline)}</span></header>`;
  const nav = M => `<nav class="nb-nav" aria-label="Các bước">${K.steps(M, 'nb-step', (id, l, i, ok) => `<span>${ok ? '✓' : `[${i + 1}]`}</span>${M.esc(l)}`)}</nav>`;

  function briefView(M) {
    const b = M.CASE.brief, { esc } = M;
    return `<div class="nb-two"><section class="nb-card nb-md"><p class="nb-kick"># Yêu cầu từ ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}${K.next(M, 'data', 'Chạy các ô dữ liệu ▶', 'nb-btn')}</section>
      <aside class="nb-card nb-check"><p class="nb-kick"># Trước khi kết luận</p><ul><li>Số liệu có bị ghi trùng, thiếu không?</li><li>Thay đổi đến từ kênh nào, nhóm nào?</li><li>Có sự kiện gì trong tuần (khuyến mãi, lỗi, phát hành)?</li><li>Chỉ số đo có còn đúng không?</li></ul></aside></div><div class="nb-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { CASE, esc } = M, cur = K.current(M);
    return `${M.errorBox('data')}<div class="nb-desk"><aside class="nb-tree" aria-label="Nguồn dữ liệu"><p>📁 data/</p>${CASE.sources.map(s => K.srcBtn(M, s, `<span>${K.kind(s) === 'table' ? '▦' : K.kind(s) === 'files' ? '📎' : '≡'}</span><span>${esc(slug(s.title))}${K.kind(s) === 'table' ? '.csv' : '.txt'}</span>${M.s.read[s.id] ? '<i>●</i>' : ''}`, 'nb-f')).join('')}</aside>
      <section class="nb-cell">${cur ? `<div class="nb-in"><span>In [${CASE.sources.indexOf(cur) + 1}]:</span><code>${K.kind(cur) === 'table' ? `df = load("${esc(slug(cur.title))}.csv")  # ${esc(cur.meta)}` : `print(open("${esc(slug(cur.title))}.txt").read())  # ${esc(cur.meta)}`}</code></div>
        <div class="nb-out"><span>Out:</span><div><p class="nb-title">${esc(cur.title)}</p>${viz(M, cur)}${K.srcBody(M, cur)}</div></div>` : `<div class="nb-empty"><span>▶</span><p>Chọn một tệp bên trái để chạy ô (${M.readCount()}/${CASE.sources.length}).</p></div>`}</section></div>
      <div class="nb-actions">${K.next(M, 'evp', 'Ghi phát hiện →', 'nb-btn')}</div>`;
  }
  function evpView(M) {
    const { CASE, UI, PICK, esc } = M, c = M.chosen().length;
    return `${M.errorBox('evp')}<section class="nb-card nb-md"><p class="nb-kick"># ${esc(UI.pick.summary)} · ${c}/${PICK}</p><p class="nb-sub">${esc(UI.pick.lead)}</p>
      ${K.pillars(M, 'nb-finds', CASE.pillars.map((p, i) => K.pick(M, p, i, 'nb-find', (p, i, on) => `<span class="nb-bul">${on ? '■' : '□'}</span><span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></span>`)).join(''))}</section>
      <div class="nb-actions">${K.next(M, 'post', 'Viết email →', 'nb-btn')}</div>`;
  }
  function postView(M) {
    const P = K.post(M), { esc } = M;
    return `${M.errorBox('post')}<div class="nb-two">${K.form('nb-card nb-mail', `<p class="nb-kick"># Email báo cáo</p><p class="nb-sub">${esc(M.UI.write.lead)}</p>
      ${P.channel('Gửi cho', 'Chọn người nhận…')}${P.title('Tiêu đề')}${P.quote('Đính kèm')}${P.tools()}${P.body(12)}${P.len()}${P.table()}`)}
      <aside class="nb-card nb-side"><p class="nb-kick"># Xem trước</p>${P.preview()}<div class="nb-bar"><span style="width:${P.pct}%"></span></div>${K.next(M, 'plan', 'Lên bước tiếp theo →', 'nb-btn')}</aside></div>`;
  }
  function planView(M) {
    const { CASE, UI, MAX_CH, KPI_N, esc, s } = M, P = UI.plan;
    return `${M.errorBox('plan')}${K.plan('nb-plan',
      `<fieldset class="nb-card"><legend>${esc(P.channelLegend)} <small>${s.plan.channels.length}/${MAX_CH}</small></legend><div class="nb-todo">${CASE.planChannels.map(c => K.planOpt(M, 'plan-channel', c, 'nb-t', (id, l, on) => `<code>${on ? '- [x]' : '- [ ]'}</code><span>${esc(l)}</span>`)).join('')}</div></fieldset>`,
      `<fieldset class="nb-card"><legend>${esc(P.kpiLegend)} <small>${s.plan.kpis.length}/${KPI_N}</small></legend><div class="nb-dash">${CASE.kpis.map((c, i) => K.planOpt(M, 'plan-kpi', c, 'nb-tile', (id, l, on) => `<svg viewBox="0 0 60 22" aria-hidden="true"><polyline points="${['0,18 12,14 24,16 36,8 48,10 60,4', '0,6 12,10 24,8 36,14 48,12 60,18', '0,12 12,10 24,14 36,10 48,12 60,10', '0,16 12,16 24,10 36,12 48,6 60,8', '0,10 12,6 24,12 36,8 48,14 60,12'][i % 5]}"/></svg><span>${esc(l)}</span>`)).join('')}</div>${K.target(M)}</fieldset>`)}
      <div class="nb-actions">${K.next(M, 'handoff', 'Gửi kết luận →', 'nb-btn')}</div>`;
  }
  function handoffView(M) {
    const { CASE, esc } = M, S = K.summary(M), ev = K.eventMsg(M);
    return K.missing(M) + `<div class="nb-two">${K.handoff('nb-card nb-final', `<p class="nb-kick"># Kết luận gửi ${esc(CASE.managerShort)}</p><p class="nb-sub">${esc(CASE.handoff.subject)}</p>
        <p class="nb-q">${esc(CASE.handoff.question)}</p>
        ${ev ? `<div class="nb-alert"><b>⚠ ${esc(ev.from)} · ${esc(ev.at)} · ${esc(ev.subject)}</b>${ev.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>${K.event(M)}` : ''}
        ${K.rec(M, 'Đề xuất của bạn')}${K.submit(M, 'Gửi ' + CASE.managerShort, 'nb-btn')}`)}
      <aside class="nb-card nb-side nb-sum"><p class="nb-kick"># summary.md</p><pre>${esc([...S.picks.map(x => '- ' + x), '', ...S.channels.map(x => '- [x] ' + x), '', ...S.kpis.map(x => '* theo dõi: ' + x)].join('\n').trim() || '—')}</pre></aside></div>`;
  }
  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    notebook: { css: '/workspace/skins/notebook.css', render: M => `<div class="nb">${top(M)}${nav(M)}<div class="nb-stage">${K.views(M, { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView })}</div></div>` }
  });
})();
