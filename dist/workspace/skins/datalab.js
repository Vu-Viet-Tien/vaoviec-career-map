// Giao diện riêng nghề BI: phòng dữ liệu kiểu IDE/notebook (cây tệp, ô truy vấn chạy được, biểu đồ, console,
// bộ kiểm thử dữ liệu, email soạn kiểu markdown, sơ đồ pipeline, luồng review). Dùng ràng buộc của mission-engine.js.
(() => {
  const FILES = {
    brief: ['00_yeu_cau.md', 'md'], data: ['01_kiem_tra.ipynb', 'nb'], evp: ['02_data_tests.py', 'py'],
    post: ['03_email.md', 'md'], plan: ['04_pipeline.yml', 'yml'], handoff: ['05_review.thread', 'th']
  };
  const num = v => +String(v).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.') || 0;

  function tree(M) {
    const { s, TABS, done, esc, CASE } = M;
    return `<nav class="dl-tree" aria-label="Tệp trong dự án">
      <p class="dl-proj">▾ ${esc(CASE.id.toLowerCase())}_doanh_thu_tuan</p>
      ${TABS.map(([id, label]) => { const [f, k] = FILES[id]; return `<button type="button" data-do="tab" data-id="${id}" class="${s.tab === id ? 'on' : ''}" ${s.tab === id ? 'aria-current="step"' : ''} title="${esc(label)}"><i class="dl-ft ${k}">${k}</i><span>${f}</span>${done[id]() ? '<em class="dl-ok" aria-label="xong">●</em>' : ''}</button>`; }).join('')}
      <p class="dl-proj sub">▸ nguon_du_lieu</p>
      ${CASE.sources.map(src => `<span class="dl-src ${s.read[src.id] ? 'seen' : ''}">${s.read[src.id] ? '✓' : '·'} ${esc(src.id)}.${src.rows ? 'csv' : src.quotes ? 'zip' : 'log'}</span>`).join('')}
    </nav>`;
  }
  function tabs(M) {
    const [f, k] = FILES[M.s.tab];
    return `<div class="dl-tabs"><span class="on"><i class="dl-ft ${k}">${k}</i>${f}</span><span class="dl-crumb">${M.esc(M.CASE.brief.subject)}</span></div>`;
  }
  function status(M) {
    const { CASE, readCount, chosen, PICK, esc } = M;
    return `<footer class="dl-status"><span>⎇ main</span><span>${readCount()}/${CASE.sources.length} nguồn đã chạy</span><span>${chosen().length}/${PICK} kiểm thử ghi nhận</span><span class="dl-due">Hạn ${esc(CASE.deadline)}</span></footer>`;
  }

  // ---- Yêu cầu: markdown ----
  function briefView(M) {
    const { CASE, esc } = M, b = CASE.brief;
    return `<article class="dl-md"><p class="dl-gutter-line"># ${esc(b.subject)}</p><p class="dl-meta">&gt; Từ: ${esc(b.from)}</p>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}
      <button class="dl-run" data-do="tab" data-id="data">▶ Mở notebook kiểm tra</button></article><div class="dl-extras">${M.handoffExtras()}</div>`;
  }

  // ---- Notebook: mỗi nguồn là một ô ----
  function chart(M, src) {
    const { esc } = M, h = src.head ?? [], col = h.findIndex((x, i) => i > 0 && /doanh thu|giá trị|tiền/i.test(x));
    if (col < 0) return '';
    const rows = src.rows.filter(r => !/^tổng/i.test(r[0])), vals = rows.map(r => num(r[col])), max = Math.max(...vals) * 1.1, noteCol = h.findIndex(x => /ghi chú/i.test(x));
    const W = 560, H = 190, bw = W / rows.length;
    return `<figure class="dl-chart"><figcaption>${esc(h[col])} theo ${esc(h[0].toLowerCase())}</figcaption>
      <svg viewBox="0 0 ${W} ${H + 40}" role="img" aria-label="Biểu đồ ${esc(h[col])}">
        ${[0.25, 0.5, 0.75, 1].map(t => `<line x1="0" x2="${W}" y1="${H - H * t}" y2="${H - H * t}" class="dl-grid"/>`).join('')}
        ${rows.map((r, i) => { const bh = vals[i] / max * H, x = i * bw + bw * .18, flag = noteCol > 0 && r[noteCol]; return `<g class="${flag ? 'flag' : ''}"><rect x="${x}" y="${H - bh}" width="${bw * .64}" height="${bh}" rx="3"><title>${esc(r[0])}: ${esc(r[col])}${flag ? ` · ${esc(r[noteCol])}` : ''}</title></rect><text x="${x + bw * .32}" y="${H - bh - 6}" class="v">${esc(r[col])}</text><text x="${x + bw * .32}" y="${H + 18}">${esc(r[0])}</text>${flag ? `<text x="${x + bw * .32}" y="${H + 34}" class="n">▲</text>` : ''}</g>`; }).join('')}
      </svg></figure>`;
  }
  function output(M, src) {
    const { esc } = M;
    if (src.rows) return `${chart(M, src)}<div class="dl-df"><table><thead><tr><th></th>${(src.head ?? []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${src.rows.map((r, i) => `<tr><th>${i}</th>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${src.rows.length} dòng × ${(src.head ?? []).length} cột</p></div>`;
    if (src.quotes) return `<ul class="dl-att">${src.quotes.map(q => `<li><b>${esc(q.name)}</b> <small>${esc(q.role)}</small><p>${esc(q.text)}</p><code>${q.consent ? 'shareable=True' : 'shareable=False'}</code></li>`).join('')}</ul>`;
    if (/log/i.test(src.id)) return `<pre class="dl-console">${src.facts.map((f, i) => `<span class="${/trùng|lỗi|không nằm/i.test(f) ? 'warn' : 'info'}">[${/trùng|lỗi|không nằm/i.test(f) ? 'WARN' : 'INFO'}] ${esc(f)}</span>`).join('\n')}</pre>`;
    if (/calc|tinh|recalc/i.test(src.id)) return `<pre class="dl-console calc">${src.facts.map(f => `<span>&gt;&gt;&gt; ${esc(f)}</span>`).join('\n')}</pre>`;
    return `<div class="dl-doc">${src.facts.map(f => `<p>${esc(f)}</p>`).join('')}</div>`;
  }
  function code(src) {
    if (src.rows) return `<span class="k">SELECT</span> *\n<span class="k">FROM</span> ${src.id}_tuan_50\n<span class="k">ORDER BY</span> 1;`;
    if (src.quotes) return `<span class="f">open</span>(<span class="s">"${src.id}/"</span>).ls()`;
    if (/log/i.test(src.id)) return `<span class="f">!tail</span> -n 50 /var/log/etl/${src.id}.log`;
    if (/calc|tinh|recalc/i.test(src.id)) return `<span class="f">recompute</span>(week=<span class="n">50</span>, drop=[<span class="s">"huy"</span>, <span class="s">"trung"</span>])`;
    return `<span class="f">print</span>(docs[<span class="s">"${src.id}"</span>])`;
  }
  function dataView(M) {
    const { s, CASE, esc } = M;
    return `${M.errorBox('data')}<div class="dl-nb">${CASE.sources.map((src, i) => {
      const ran = !!s.read[src.id], open = s.srcSel === src.id || (ran && s.srcSel !== src.id && false);
      return `<section class="dl-cell ${ran ? 'ran' : ''} ${s.srcSel === src.id ? 'focus' : ''}" data-source="${src.id}">
        <div class="dl-in"><span class="dl-count">[${ran ? i + 1 : ' '}]</span><button type="button" class="dl-play" data-do="src" data-id="${src.id}" aria-label="Chạy ô ${esc(src.title)}">▶</button>
          <div><p class="dl-ctitle"># ${esc(src.title)} <small>${esc(src.meta)}</small></p><pre class="dl-code">${code(src)}</pre></div></div>
        ${s.srcSel === src.id ? `<div class="dl-out">${output(M, src)}</div>` : ran ? `<button type="button" class="dl-collapsed" data-do="src" data-id="${src.id}">… kết quả đã ẩn, bấm để xem lại</button>` : ''}
      </section>`;
    }).join('')}</div>
    <div class="dl-actions"><button class="dl-run" data-do="next" data-id="evp">Viết kiểm thử dữ liệu →</button></div>`;
  }

  // ---- Bộ kiểm thử dữ liệu ----
  function evpView(M) {
    const { s, CASE, PICK, MIN_EVIDENCE, UI, esc } = M, n = M.chosen().length;
    return `${M.errorBox('evp')}<div class="dl-tests"><p class="dl-cmt"># ${esc(UI.pick.lead)}</p><p class="dl-cmt"># Đánh dấu đúng ${PICK} kiểm thử giải thích sai lệch, ghi số liệu làm bằng chứng.</p>
      <div class="dl-suite eb-pillars">${CASE.pillars.map((p, i) => {
        const st = s.pillars[p.id] ?? {}, off = !st.on && n >= PICK, len = (st.evidence ?? '').trim().length;
        return `<div class="dl-test ${st.on ? 'on' : ''}"><label><input type="checkbox" data-bind="pillar" data-id="${p.id}" ${st.on ? 'checked' : ''} ${off ? 'disabled' : ''}><span class="dl-badge">${st.on ? (len >= MIN_EVIDENCE ? 'PASS' : 'TODO') : 'SKIP'}</span><code>def test_${String(i + 1).padStart(2, '0')}():</code><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small></label>
          ${st.on ? `<div class="dl-ev"><span>assert</span><textarea data-bind="evidence" data-id="${p.id}" rows="2" aria-label="Bằng chứng cho ${esc(p.label)}" placeholder="${esc(UI.pick.placeholder)}">${esc(st.evidence ?? '')}</textarea><small class="${len >= MIN_EVIDENCE ? 'ok' : ''}">${len >= MIN_EVIDENCE ? '✓ đủ bằng chứng' : `${len}/${MIN_EVIDENCE} ký tự`}</small></div>` : ''}</div>`;
      }).join('')}</div>
      <pre class="dl-console run">$ pytest 02_data_tests.py\n<span class="${n === PICK ? 'ok' : 'warn'}">${n} passed, ${CASE.pillars.length - n} skipped${n === PICK ? '' : ` · cần đúng ${PICK}`}</span></pre></div>
      <div class="dl-actions"><button class="dl-run" data-do="next" data-id="post">Soạn email →</button></div>`;
  }

  // ---- Email: soạn markdown, xem trước bên phải ----
  function postView(M) {
    const { s, CASE, UI, MIN_POST, esc } = M, p = s.post, W = UI.write;
    const quotes = CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? [];
    return `${M.errorBox('post')}<div class="dl-split"><div class="dl-editor eb-form">
      <fieldset><legend>to:</legend><select data-bind="post-channel" aria-label="${esc(W.channelLegend)}"><option value="">chọn người nhận</option>${CASE.postChannels.map(([id, l]) => `<option value="${id}" ${p.channel === id ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></fieldset>
      <label class="dl-kv"><span>subject:</span><input data-bind="post-title" maxlength="120" value="${esc(p.title)}" placeholder="${esc(W.titlePlaceholder)}"></label>
      <label class="dl-kv"><span>attach:</span><select data-bind="post-quote" aria-label="${esc(W.quoteLabel)}"><option value="">none</option>${quotes.map(q => `<option value="${q.id}" ${p.quote === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></label>
      <div class="dl-sep">---</div>
      <div class="dl-tools cx-tools" role="toolbar" aria-label="Định dạng"><button type="button" data-do="fmt" data-id="bold">**B**</button><button type="button" data-do="fmt" data-id="ul">- list</button><button type="button" data-do="fmt" data-id="ol">1. list</button>${M.quickDataBtn()}</div>
      <textarea class="dl-body" data-bind="post-body" rows="14" maxlength="2000" aria-label="${esc(W.bodyLabel)}" placeholder="${esc(W.bodyPlaceholder)}">${esc(p.body)}</textarea>
      <small class="dl-len ${p.body.trim().length >= MIN_POST ? 'ok' : ''}">Ln ${p.body.split('\n').length} · ${p.body.trim().length}/${MIN_POST} ký tự</small>
      ${M.tableEditor()}
    </div><aside class="dl-preview"><p class="dl-ptitle">XEM TRƯỚC</p>${M.postPreview()}<button class="dl-run" data-do="next" data-id="plan">Cấu hình pipeline →</button></aside></div>`;
  }

  // ---- Pipeline ----
  function planView(M) {
    const { s, CASE, UI, MAX_CH, KPI_N, esc } = M, pl = s.plan, P = UI.plan;
    const node = ([id, l]) => { const on = pl.channels.includes(id); return `<label class="dl-node ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-channel" value="${id}" ${on ? 'checked' : ''} ${!on && pl.channels.length >= MAX_CH ? 'disabled' : ''}><code>${on ? 'step' : '#'}: ${esc(id)}</code><span>${esc(l)}</span></label>`; };
    return `${M.errorBox('plan')}<div class="dl-pipe eb-plan">
      <fieldset class="dl-dag"><legend>${esc(P.channelLegend)} <small>${pl.channels.length}/${MAX_CH}</small></legend>
        <div class="dl-flow"><span class="dl-io">raw_orders</span>${pl.channels.map(id => `<span class="dl-arrow">→</span>${node(CASE.planChannels.find(c => c[0] === id))}`).join('') || '<span class="dl-arrow">→</span><span class="dl-hole">chọn bước sửa bên dưới</span>'}<span class="dl-arrow">→</span><span class="dl-io">dashboard</span></div>
        <div class="dl-pool">${CASE.planChannels.filter(([id]) => !pl.channels.includes(id)).map(node).join('')}</div>
      </fieldset>
      <fieldset class="dl-mon"><legend>${esc(P.kpiLegend)} <small>${pl.kpis.length}/${KPI_N}</small></legend>
        ${CASE.kpis.map(([id, l]) => { const on = pl.kpis.includes(id); return `<label class="dl-alert ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-kpi" value="${id}" ${on ? 'checked' : ''} ${!on && pl.kpis.length >= KPI_N ? 'disabled' : ''}><span class="dl-sw" aria-hidden="true"></span><span>${esc(l)}</span></label>`; }).join('')}
        <label class="dl-kv dl-target"><span>${esc(P.targetLabel)}:</span><input data-bind="plan-target" maxlength="160" value="${esc(pl.target)}" placeholder="${esc(P.targetPlaceholder)}"></label>
      </fieldset></div>
      <div class="dl-actions"><button class="dl-run" data-do="next" data-id="handoff">Mở review →</button></div>`;
  }

  // ---- Review ----
  function handoffView(M) {
    const { s, CASE, UI, EV, EV_MIN, esc, errors } = M, nEv = (s.event?.answer ?? '').trim().length;
    const missing = M.TABS.slice(2, 5).filter(([id]) => !M.done[id]());
    const c = (who, at, html, cls = '') => `<div class="dl-com ${cls}"><header><b>${esc(who)}</b> <span>${esc(at)}</span></header><div>${html}</div></div>`;
    return `<form class="dl-review eb-handoff" data-form="handoff" novalidate>
      <header class="dl-pr"><span class="dl-pill">Open</span><b>Sửa số doanh thu tuần 50 · ${esc(CASE.handoff.subject)}</b></header>
      <div class="dl-diff"><p>Thay đổi đề xuất</p>
        ${M.chosen().map(p => `<div class="add">+ ${esc(p.label)}</div>`).join('') || '<div class="ctx">  (chưa có kiểm thử)</div>'}
        ${s.post.title ? `<div class="add">+ email: ${esc(s.post.title)}</div>` : ''}
        ${s.plan.channels.map(id => `<div class="add">+ step: ${esc(CASE.planChannels.find(c => c[0] === id)[1])}</div>`).join('')}
        ${s.plan.kpis.map(id => `<div class="ctx">  monitor: ${esc(CASE.kpis.find(c => c[0] === id)[1])}</div>`).join('')}</div>
      ${missing.length ? `<div class="eb-warning">Còn thiếu: ${missing.map(([id, l]) => `<button type="button" class="link" data-do="tab" data-id="${id}">${esc(l)}</button>`).join(', ')}.</div>` : ''}
      ${c(CASE.managerShort, 'review', `<p>${esc(CASE.handoff.question)}</p>`)}
      ${EV && s.event?.shownAt ? c(`${EV.from} · ${EV.at}`, 'yêu cầu thay đổi', `<p class="dl-ev-sub">${esc(EV.subject)}</p>${EV.body.map(x => `<p>${esc(x)}</p>`).join('')}`, 'hot') + `<div class="eb-event dl-field"><label for="eb-ev">${esc(EV.prompt)} *</label><textarea id="eb-ev" data-bind="event-answer" rows="3" maxlength="1000" aria-describedby="eb-ev-hint">${esc(s.event.answer ?? '')}</textarea><small id="eb-ev-hint" class="${nEv >= EV_MIN ? 'ok' : ''}">${esc(EV.hint)} · ${nEv}/${EV_MIN} ký tự tối thiểu</small>${errors.event ? `<p class="eb-error" role="alert">${esc(errors.event)}</p>` : ''}</div>` : ''}
      <div class="dl-field"><label for="eb-rec">Trả lời ${esc(CASE.managerShort)} *</label><textarea id="eb-rec" data-bind="recommendation" rows="4" maxlength="1200" aria-describedby="eb-rec-hint">${esc(s.recommendation)}</textarea><small id="eb-rec-hint">${esc(CASE.handoff.hint)}</small>${errors.handoff ? `<p class="eb-error" role="alert">${esc(errors.handoff)}</p>` : ''}</div>
      <div class="dl-actions">${s.submission ? '<button type="button" class="dl-run dl-ghost" data-do="feedback">Xem kết quả AI chấm</button>' : ''}<button type="submit" class="dl-run">${s.submission ? 'Gửi bản sửa mới' : 'Gửi review'}</button></div>
    </form>`;
  }

  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    datalab: {
      css: '/workspace/skins/datalab.css',
      render(M) {
        const v = { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView }[M.s.tab];
        return `<div class="dl">${tree(M)}<div class="dl-main">${tabs(M)}<div class="dl-pane" data-tab="${M.s.tab}">${v(M)}</div></div>${status(M)}</div>`;
      }
    }
  });
})();
