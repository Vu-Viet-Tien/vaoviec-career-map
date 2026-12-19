// Bộ khung chung cho giao diện riêng theo nghề (skin). Cung cấp các ô nhập giữ đúng data-bind / id / lớp kiểm tra lỗi
// của mission-engine.js, để mỗi skin chỉ lo phần hình ảnh. Nạp trước skin và trước mission-engine.js.
(() => {
  if (window.VVKit) return;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/workspace/skins/kit.css'; document.head.append(css);
  const K = {};
  K.views = (M, map) => (map[M.s.tab] ?? map.brief)(M);
  // Nút chuyển bước: mỗi skin tự quyết định nhãn và lớp.
  K.steps = (M, cls, fmt) => M.TABS.map(([id, label], i) => `<button type="button" data-do="tab" data-id="${id}" class="${cls} ${M.s.tab === id ? 'on' : ''} ${M.done[id]() ? 'ok' : ''}" ${M.s.tab === id ? 'aria-current="step"' : ''}>${fmt ? fmt(id, label, i, M.done[id]()) : M.esc(label)}</button>`).join('');
  K.next = (M, id, label, cls) => `<button type="button" class="${cls}" data-do="next" data-id="${id}">${label}</button>`;

  // ---- Nguồn dữ liệu ----
  K.srcBody = (M, src, o = {}) => {
    const { esc } = M;
    if (src.rows) return `<div class="kt-tablewrap ${o.tableCls ?? ''}"><table class="kt-table"><thead><tr>${(src.head ?? []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${src.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (src.quotes) return `<ul class="kt-quotes ${o.quoteCls ?? ''}">${src.quotes.map(q => `<li><b>${esc(q.name)}</b><small>${esc(q.role)}</small><p>${esc(q.text)}</p><em class="${q.consent ? 'ok' : 'no'}">${q.consent ? 'Được dùng / gửi kèm' : 'Không dùng ra ngoài'}</em></li>`).join('')}</ul>`;
    return `<ul class="kt-facts ${o.factCls ?? ''}">${(src.facts ?? []).map(f => `<li>${esc(f)}</li>`).join('')}</ul>`;
  };
  K.kind = src => src.rows ? 'table' : src.quotes ? 'files' : 'notes';
  // Nút mở một nguồn: đánh dấu đã đọc qua data-do="src"; data-source để engine tô lỗi.
  K.srcBtn = (M, src, inner, cls = '') => `<button type="button" class="${cls} ${M.s.srcSel === src.id ? 'here' : ''} ${M.s.read[src.id] ? 'seen' : ''}" data-do="src" data-id="${src.id}" data-source="${src.id}" aria-pressed="${M.s.srcSel === src.id}">${inner}</button>`;
  K.current = M => M.CASE.sources.find(x => x.id === M.s.srcSel);

  // ---- Chọn mục (pillar) + bằng chứng ----
  K.pickState = (M, p) => { const st = M.s.pillars[p.id] ?? {}; return { st, on: !!st.on, off: !st.on && M.chosen().length >= M.PICK, len: (st.evidence ?? '').trim().length }; };
  K.pick = (M, p, i, cls, inner) => {
    const { on, off, st, len } = K.pickState(M, p), { esc, UI, MIN_EVIDENCE } = M;
    return `<div class="kt-pick ${cls} ${on ? 'on' : ''}"><label><input type="checkbox" data-bind="pillar" data-id="${p.id}" ${on ? 'checked' : ''} ${off ? 'disabled' : ''}>${inner(p, i, on)}</label>
      ${on ? `<div class="kt-ev"><textarea data-bind="evidence" data-id="${p.id}" rows="2" aria-label="${esc(UI.pick.placeholder.split(':')[0])} cho ${esc(p.label)}" placeholder="${esc(UI.pick.placeholder)}">${esc(st.evidence ?? '')}</textarea><small class="${len >= MIN_EVIDENCE ? 'ok' : ''}">${len >= MIN_EVIDENCE ? '✓ Đủ căn cứ' : `${len}/${MIN_EVIDENCE} ký tự`}</small></div>` : ''}</div>`;
  };
  // Vỏ của danh sách chọn: phải có lớp eb-pillars để engine tô lỗi.
  K.pillars = (M, cls, inner) => `<div class="eb-pillars kt-pillars ${cls}">${inner}</div>`;

  // ---- Viết (post) ----
  K.post = M => {
    const { s, CASE, UI, esc, MIN_POST } = M, p = s.post, W = UI.write;
    const quotes = CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? [];
    const len = p.body.trim().length;
    return {
      channel: (legend = W.channelLegend, ph = 'Chọn…') => `<fieldset class="kt-to"><legend>${esc(legend)}</legend><select data-bind="post-channel" aria-label="${esc(W.channelLegend)}"><option value="">${esc(ph)}</option>${CASE.postChannels.map(([id, l]) => `<option value="${id}" ${p.channel === id ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></fieldset>`,
      channelName: () => CASE.postChannels.find(c => c[0] === p.channel)?.[1] ?? '',
      title: (label = W.titleLabel) => `<label class="kt-line"><span>${esc(label)}</span><input data-bind="post-title" maxlength="120" value="${esc(p.title)}" placeholder="${esc(W.titlePlaceholder)}"></label>`,
      tools: () => `<div class="kt-tools cx-tools" role="toolbar" aria-label="Định dạng"><button type="button" data-do="fmt" data-id="bold"><b>B</b></button><button type="button" data-do="fmt" data-id="ul">• Ý</button><button type="button" data-do="fmt" data-id="ol">1. Bước</button>${M.quickDataBtn()}</div>`,
      body: (rows = 12, cls = '') => `<textarea class="kt-body ${cls}" data-bind="post-body" rows="${rows}" maxlength="2000" aria-label="${esc(W.bodyLabel)}" placeholder="${esc(W.bodyPlaceholder)}">${esc(p.body)}</textarea>`,
      len: () => `<small class="kt-len ${len >= MIN_POST ? 'ok' : ''}">${len}/${MIN_POST} ký tự tối thiểu</small>`,
      pct: Math.min(100, Math.round(len / MIN_POST * 100)),
      table: () => M.tableEditor(),
      quote: (label = 'Đính kèm', none = 'Không đính kèm') => quotes.length ? `<label class="kt-line"><span>${esc(label)}</span><select data-bind="post-quote" aria-label="${esc(W.quoteLabel)}"><option value="">${esc(none)}</option>${quotes.map(q => `<option value="${q.id}" ${p.quote === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></label>` : '',
      preview: () => M.postPreview()
    };
  };
  // Vỏ form viết: lớp eb-form để engine tô lỗi ô "Gửi cho".
  K.form = (cls, inner) => `<div class="eb-form kt-form ${cls}">${inner}</div>`;

  // ---- Kế hoạch ----
  K.planOpt = (M, kind, [id, l], cls, inner) => {
    const list = kind === 'plan-channel' ? M.s.plan.channels : M.s.plan.kpis, max = kind === 'plan-channel' ? M.MAX_CH : M.KPI_N, on = list.includes(id);
    return `<label class="kt-opt ${cls} ${on ? 'on' : ''}"><input type="checkbox" data-bind="${kind}" value="${id}" ${on ? 'checked' : ''} ${!on && list.length >= max ? 'disabled' : ''}>${inner ? inner(id, l, on) : `<span>${M.esc(l)}</span>`}</label>`;
  };
  K.chLabel = (M, id) => M.CASE.planChannels.find(c => c[0] === id)?.[1] ?? id;
  K.kpiLabel = (M, id) => M.CASE.kpis.find(c => c[0] === id)?.[1] ?? id;
  K.target = (M, label) => `<label class="kt-line kt-target"><span>${M.esc(label ?? M.UI.plan.targetLabel)}</span><input data-bind="plan-target" maxlength="160" value="${M.esc(M.s.plan.target)}" placeholder="${M.esc(M.UI.plan.targetPlaceholder)}"></label>`;
  // Vỏ kế hoạch: lớp eb-plan; hai fieldset anh em (hành động rồi chỉ số) để engine tô lỗi đúng ô.
  K.plan = (cls, first, second) => `<div class="eb-plan kt-plan ${cls}">${first}${second}</div>`;

  // ---- Bàn giao ----
  K.summary = M => ({
    picks: M.chosen().map(p => p.label),
    post: M.s.post.title,
    channels: M.s.plan.channels.map(id => K.chLabel(M, id)),
    kpis: M.s.plan.kpis.map(id => K.kpiLabel(M, id))
  });
  K.missing = M => { const m = M.TABS.slice(2, 5).filter(([id]) => !M.done[id]()); return m.length ? `<div class="eb-warning">Còn thiếu: ${m.map(([id, l]) => `<button type="button" class="link" data-do="tab" data-id="${id}">${M.esc(l)}</button>`).join(', ')}.</div>` : ''; };
  K.eventShown = M => !!(M.EV && M.s.event?.shownAt);
  K.event = (M, cls = '') => {
    if (!K.eventShown(M)) return '';
    const { s, EV, EV_MIN, esc, errors } = M, n = (s.event.answer ?? '').trim().length;
    return `<div class="eb-event kt-field ${cls}"><label for="eb-ev">${esc(EV.prompt)} *</label><textarea id="eb-ev" data-bind="event-answer" rows="3" maxlength="1000" aria-describedby="eb-ev-hint">${esc(s.event.answer ?? '')}</textarea><small id="eb-ev-hint" class="${n >= EV_MIN ? 'ok' : ''}">${esc(EV.hint)} · ${n}/${EV_MIN} ký tự tối thiểu</small>${errors.event ? `<p class="eb-error" role="alert">${esc(errors.event)}</p>` : ''}</div>`;
  };
  K.eventMsg = M => K.eventShown(M) ? { from: M.EV.from, at: M.EV.at, subject: M.EV.subject, body: M.EV.body } : null;
  K.rec = (M, label, cls = '') => {
    const { s, CASE, esc, errors } = M;
    return `<div class="kt-field ${cls}"><label for="eb-rec">${esc(label ?? `Trả lời ${CASE.managerShort}`)} *</label><textarea id="eb-rec" data-bind="recommendation" rows="4" maxlength="1200" aria-describedby="eb-rec-hint">${esc(s.recommendation)}</textarea><small id="eb-rec-hint">${esc(CASE.handoff.hint)}</small>${errors.handoff ? `<p class="eb-error" role="alert">${esc(errors.handoff)}</p>` : ''}</div>`;
  };
  K.submit = (M, label, cls) => `<div class="kt-submit">${M.s.submission ? `<button type="button" class="${cls} kt-ghost" data-do="feedback">Xem kết quả AI chấm</button>` : ''}<button type="submit" class="${cls}">${M.s.submission ? 'Gửi bản mới' : label}</button></div>`;
  // Vỏ form bàn giao: data-form="handoff" để engine nhận bài nộp.
  K.handoff = (cls, inner) => `<form class="eb-handoff kt-handoff ${cls}" data-form="handoff" novalidate>${inner}</form>`;

  // Đồng hồ giả lập: bắt đầu từ giờ start (phút trong ngày), chạy theo thời gian thật kể từ lần đầu mở.
  K.simClock = (M, startMin = 9 * 60) => {
    const key = `vv-sk-start-${M.CASE.id}`; let st = +localStorage.getItem(key);
    if (!st) { st = Date.now(); try { localStorage.setItem(key, String(st)); } catch {} }
    const t = startMin + Math.floor((Date.now() - st) / 60000);
    return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  };
  window.VVKit = K;
})();
