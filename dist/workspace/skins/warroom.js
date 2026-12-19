// Giao diện riêng nghề PR: phòng điều phối khủng hoảng (war room) với đồng hồ đếm ngược, bàn tin, bảng nhận định,
// thư gửi báo chí, dòng thời gian phản hồi 24 giờ và kênh chat khủng hoảng. Dùng ràng buộc của mission-engine.js.
(() => {
  const ic = d => `<svg class="wr-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    brief: '<path d="M4 5h16v11H9l-5 4z"/>',
    data: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6"/>',
    evp: '<path d="M12 3v9M8 8l4 4 4-4"/><rect x="4" y="14" width="16" height="6" rx="1"/>',
    post: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
    plan: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    handoff: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    pin: '<path d="M9 3h6l-1 6 4 4H6l4-4z"/><path d="M12 13v8"/>'
  };
  const NAV = { brief: ['Chỉ đạo', 'brief'], data: ['Bàn tin', 'data'], evp: ['Bảng nhận định', 'evp'], post: ['Thư gửi báo chí', 'post'], plan: ['Kế hoạch 24 giờ', 'plan'], handoff: ['#xu-ly-khung-hoang', 'handoff'] };
  let timer = null;

  // Đồng hồ giả lập: phòng điều phối bắt đầu lúc 09:00 giờ trong case, thời gian trôi theo thời gian thật kể từ lần đầu mở.
  function deadlineAt(M) {
    const m = String(M.CASE.deadline).match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    const key = `vv-wr-start-${M.CASE.id}`;
    let start = +localStorage.getItem(key);
    if (!start) { start = Date.now(); try { localStorage.setItem(key, String(start)); } catch {} }
    return start + ((+m[1] * 60 + +m[2]) - 9 * 60) * 60000;
  }
  function clockText(ms) {
    if (ms <= 0) return 'QUÁ HẠN';
    const t = Math.floor(ms / 1000), h = Math.floor(t / 3600), mi = Math.floor(t % 3600 / 60), se = t % 60;
    return [h, mi, se].map(x => String(x).padStart(2, '0')).join(':');
  }

  function topbar(M) {
    const { CASE, esc } = M;
    const metric = CASE.sources.find(x => x.rows && (x.head?.length ?? 2) === 2);
    return `<header class="wr-top">
      <span class="wr-live"><i></i>TRỰC SỰ CỐ</span>
      <b class="wr-title">${esc(CASE.brief.subject)}</b>
      <div class="wr-ticker" aria-label="Chỉ số theo dõi">${(metric?.rows ?? []).slice(0, 3).map(([k, v]) => `<span><small>${esc(k)}</small><strong>${esc(v)}</strong></span>`).join('')}</div>
      <div class="wr-clock" role="timer" aria-label="Thời gian còn lại tới hạn ${esc(CASE.deadline)}"><small>Hạn ${esc(CASE.deadline)}</small><strong data-wr-clock>--:--:--</strong></div>
    </header>`;
  }
  function nav(M) {
    const { s, TABS, done, esc } = M;
    return `<nav class="wr-nav" aria-label="Các bước xử lý">${TABS.map(([id, label]) => `<button type="button" data-do="tab" data-id="${id}" class="${s.tab === id ? 'on' : ''}" ${s.tab === id ? 'aria-current="step"' : ''} title="${esc(label)}">${ic(I[NAV[id][1]])}<span>${esc(NAV[id][0])}</span>${done[id]() ? '<i class="wr-done">✓</i>' : ''}</button>`).join('')}
      <div class="wr-nav-foot"><small>Người phụ trách</small><b>${esc(M.CASE.manager)}</b></div></nav>`;
  }

  // ---- Chỉ đạo ----
  function briefView(M) {
    const { CASE, esc } = M, b = CASE.brief;
    return `<section class="wr-pinned"><p class="wr-kicker">${ic(I.pin)} TIN GHIM · ${esc(b.from)} · 08:45</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}
      <button class="wr-btn" data-do="tab" data-id="data">Mở bàn tin →</button></section><div class="wr-extras">${M.handoffExtras()}</div>`;
  }

  // ---- Bàn tin: mỗi nguồn một loại thẻ ----
  function kind(src) {
    if (src.quotes) return 'folder';
    if (src.rows && (src.head?.length ?? 2) === 2) return 'metrics';
    if (src.facts?.some(f => /^Tiêu đề:/.test(f))) return 'paper';
    return 'dossier';
  }
  function cardBody(M, src) {
    const { esc } = M, k = kind(src);
    if (k === 'paper') {
      const head = src.facts.find(f => /^Tiêu đề:/.test(f)).replace(/^Tiêu đề:\s*/, '').replace(/^["“]|["”.]+$/g, '');
      return `<div class="wr-paper"><div class="wr-mast">TIN NHANH <small>Báo điện tử · giả lập</small></div><h3>${esc(head)}</h3>
        <div class="wr-video">${ic(I.play)}<span>Clip 40 giây · lượt xem tăng nhanh</span></div>${src.facts.filter(f => !/^Tiêu đề:/.test(f)).map(f => `<p>${esc(f)}</p>`).join('')}</div>`;
    }
    if (k === 'metrics') return `<div class="wr-metrics">${src.rows.map(([a, b], i) => `<div><small>${esc(a)}</small><strong>${esc(b)}</strong><svg viewBox="0 0 100 24" aria-hidden="true"><polyline points="${[0, 1, 2, 3, 4, 5, 6].map(x => `${x * 16},${20 - Math.min(18, x * (2 + i) + (x % 2) * 3)}`).join(' ')}"/></svg></div>`).join('')}</div>`;
    if (k === 'folder') return `<ul class="wr-folder">${src.quotes.map(q => `<li><b>${esc(q.name)}</b><small>${esc(q.role)}</small><p>${esc(q.text)}</p><span class="${q.consent ? 'ok' : 'no'}">${q.consent ? 'Có thể công bố' : 'Không công bố'}</span></li>`).join('')}</ul>`;
    return `<ol class="wr-dossier">${src.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ol>`;
  }
  function dataView(M) {
    const { s, CASE, esc } = M;
    const LABEL = { paper: 'BÀI BÁO', metrics: 'MẠNG XÃ HỘI', folder: 'TÀI LIỆU', dossier: 'HỒ SƠ NỘI BỘ' };
    return `${M.errorBox('data')}<div class="wr-head"><h2>Bàn tin</h2><p>Mở từng nguồn để đọc đầy đủ. Đã đọc ${M.readCount()}/${CASE.sources.length}.</p></div>
      <div class="wr-desk">${CASE.sources.map(src => {
        const open = s.srcSel === src.id, seen = !!s.read[src.id], k = kind(src);
        return `<article class="wr-card k-${k} ${open ? 'open' : ''}" data-source="${src.id}">
          <button type="button" class="wr-card-head" data-do="src" data-id="${src.id}" aria-expanded="${open}"><span class="wr-label">${LABEL[k]}</span>${seen ? '<span class="wr-seen">ĐÃ ĐỌC</span>' : '<span class="wr-new">MỚI</span>'}<b>${esc(src.title)}</b><small>${esc(src.meta)}</small></button>
          ${open ? `<div class="wr-card-body">${cardBody(M, src)}</div>` : ''}</article>`;
      }).join('')}</div>
      <div class="wr-actions"><button class="wr-btn" data-do="next" data-id="evp">Lên bảng nhận định →</button></div>`;
  }

  // ---- Bảng nhận định (bảng ghim) ----
  function evpView(M) {
    const { s, CASE, PICK, MIN_EVIDENCE, UI, esc } = M, n = M.chosen().length;
    const note = (p, i) => {
      const st = s.pillars[p.id] ?? {}, off = !st.on && n >= PICK, len = (st.evidence ?? '').trim().length;
      return `<div class="wr-note t${i % 4} ${st.on ? 'on' : ''}"><label><input type="checkbox" data-bind="pillar" data-id="${p.id}" ${st.on ? 'checked' : ''} ${off ? 'disabled' : ''}><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small><em>${st.on ? '📌 Đã ghim' : 'Ghim làm thông điệp'}</em></label>
        ${st.on ? `<textarea data-bind="evidence" data-id="${p.id}" rows="2" aria-label="Bằng chứng cho ${esc(p.label)}" placeholder="${esc(UI.pick.placeholder)}">${esc(st.evidence ?? '')}</textarea><small class="wr-len ${len >= MIN_EVIDENCE ? 'ok' : ''}">${len >= MIN_EVIDENCE ? '✓ Có bằng chứng' : `${len}/${MIN_EVIDENCE} ký tự`}</small>` : ''}</div>`;
    };
    const idx = p => CASE.pillars.indexOf(p);
    return `${M.errorBox('evp')}<div class="wr-head"><h2>Bảng nhận định</h2><p>${esc(UI.pick.lead)}</p></div>
      <div class="wr-cork eb-pillars"><div class="wr-cork-col"><h3>Ý kiến & nhận định trên bàn <small>${CASE.pillars.length - n}</small></h3>${CASE.pillars.filter(p => !s.pillars[p.id]?.on).map(p => note(p, idx(p))).join('')}</div>
        <div class="wr-cork-col key"><h3>Thông điệp chính <small>${n}/${PICK}</small></h3>${M.chosen().map(p => note(p, idx(p))).join('') || '<p class="wr-drop">Ghim đúng 3 nhận định có bằng chứng vào đây</p>'}</div></div>
      <div class="wr-actions"><button class="wr-btn" data-do="next" data-id="post">Soạn thư gửi báo chí →</button></div>`;
  }

  // ---- Thư gửi báo chí ----
  function postView(M) {
    const { s, CASE, UI, MIN_POST, esc } = M, p = s.post, W = UI.write;
    const quotes = CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? [];
    const len = p.body.trim().length;
    return `${M.errorBox('post')}<div class="wr-press">
      <div class="wr-letter eb-form">
        <div class="wr-lh"><b>NOVA COMMERCE</b><span>Phòng Truyền thông · Thư gửi cơ quan báo chí</span></div>
        <fieldset><legend>Gửi tới</legend><select data-bind="post-channel" aria-label="${esc(W.channelLegend)}"><option value="">Chọn người nhận…</option>${CASE.postChannels.map(([id, l]) => `<option value="${id}" ${p.channel === id ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></fieldset>
        <label class="wr-row"><span>Tiêu đề</span><input data-bind="post-title" maxlength="120" value="${esc(p.title)}" placeholder="${esc(W.titlePlaceholder)}"></label>
        <div class="wr-tools cx-tools" role="toolbar" aria-label="Định dạng"><button type="button" data-do="fmt" data-id="bold"><b>B</b></button><button type="button" data-do="fmt" data-id="ul">• Ý</button><button type="button" data-do="fmt" data-id="ol">1. Mục</button>${M.quickDataBtn()}</div>
        <textarea class="wr-body" data-bind="post-body" rows="13" maxlength="2000" aria-label="${esc(W.bodyLabel)}" placeholder="${esc(W.bodyPlaceholder)}">${esc(p.body)}</textarea>
        ${M.tableEditor()}
        <label class="wr-row"><span>Đính kèm</span><select data-bind="post-quote" aria-label="${esc(W.quoteLabel)}"><option value="">Không đính kèm</option>${quotes.map(q => `<option value="${q.id}" ${p.quote === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></label>
      </div>
      <aside class="wr-side"><h3>Trước khi gửi</h3>
        <div class="wr-meter"><span style="--p:${Math.min(100, Math.round(len / MIN_POST * 100))}%"></span></div><p><b>${len}</b>/${MIN_POST} ký tự tối thiểu</p>
        <ul class="wr-check"><li class="${p.channel ? 'ok' : ''}">Đã chọn người nhận</li><li class="${p.title.trim().length >= 10 ? 'ok' : ''}">Tiêu đề nêu điểm cần cập nhật</li><li class="${len >= MIN_POST ? 'ok' : ''}">Nội dung đủ dài</li><li class="${p.quote ? 'ok' : ''}">Đã chọn tệp đính kèm (nếu cần)</li></ul>
        <h3>Phóng viên sẽ nhận</h3><div class="wr-mini">${M.postPreview()}</div>
        <button class="wr-btn" data-do="next" data-id="plan">Lên kế hoạch 24 giờ →</button></aside></div>`;
  }

  // ---- Kế hoạch 24 giờ ----
  function planView(M) {
    const { s, CASE, UI, MAX_CH, KPI_N, esc } = M, pl = s.plan, P = UI.plan;
    const SLOTS = ['0–2 giờ', '2–6 giờ', '6–24 giờ'];
    const chip = ([id, l]) => { const on = pl.channels.includes(id); return `<label class="wr-chip ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-channel" value="${id}" ${on ? 'checked' : ''} ${!on && pl.channels.length >= MAX_CH ? 'disabled' : ''}><span>${esc(l)}</span></label>`; };
    return `${M.errorBox('plan')}<div class="wr-head"><h2>Kế hoạch phản hồi 24 giờ</h2><p>${esc(P.lead)}</p></div><div class="wr-plan eb-plan">
      <fieldset class="wr-timeline"><legend>${esc(P.channelLegend)} <small>${pl.channels.length}/${MAX_CH}</small></legend>
        <ol class="wr-slots">${SLOTS.map((t, i) => { const id = pl.channels[i]; return `<li><span class="wr-slot-t">${t}</span>${id ? chip(CASE.planChannels.find(c => c[0] === id)) : '<span class="wr-slot-empty">Chọn hành động bên dưới</span>'}</li>`; }).join('')}</ol>
        <div class="wr-pool">${CASE.planChannels.filter(([id]) => !pl.channels.includes(id)).map(chip).join('')}</div>
      </fieldset>
      <fieldset class="wr-monitors"><legend>${esc(P.kpiLegend)} <small>${pl.kpis.length}/${KPI_N}</small></legend>
        <div class="wr-screens">${CASE.kpis.map(([id, l], i) => { const on = pl.kpis.includes(id); return `<label class="wr-screen ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-kpi" value="${id}" ${on ? 'checked' : ''} ${!on && pl.kpis.length >= KPI_N ? 'disabled' : ''}><span>${esc(l)}</span><svg viewBox="0 0 120 30" aria-hidden="true"><polyline points="${[0, 1, 2, 3, 4, 5, 6].map(x => `${x * 20},${16 + Math.round(Math.sin(x + i) * 9)}`).join(' ')}"/></svg><em>${on ? 'ĐANG THEO DÕI' : 'Bật màn hình'}</em></label>`; }).join('')}</div>
        <label class="wr-row wr-target"><span>${esc(P.targetLabel)}</span><input data-bind="plan-target" maxlength="160" value="${esc(pl.target)}" placeholder="${esc(P.targetPlaceholder)}"></label>
      </fieldset></div>
      <div class="wr-actions"><button class="wr-btn" data-do="next" data-id="handoff">Báo cáo trong kênh →</button></div>`;
  }

  // ---- Kênh chat khủng hoảng ----
  function handoffView(M) {
    const { s, CASE, UI, EV, EV_MIN, esc, errors } = M, nEv = (s.event?.answer ?? '').trim().length;
    const msg = (who, at, html, cls = '') => `<div class="wr-msg ${cls}"><span class="wr-av">${esc(who.trim().split(/\s+/).pop()[0])}</span><div><b>${esc(who)}</b> <time>${esc(at)}</time><div>${html}</div></div></div>`;
    const missing = M.TABS.slice(2, 5).filter(([id]) => !M.done[id]());
    return `<form class="wr-channel eb-handoff" data-form="handoff" novalidate>
      <header><b># xu-ly-khung-hoang</b><span>${esc(CASE.handoff.subject)}</span></header>
      <div class="wr-msgs">
        ${msg(CASE.managerShort, '08:45', `<p>📌 ${esc(CASE.brief.subject)}: mọi cập nhật gửi trong kênh này.</p>`)}
        ${msg('Bạn', 'vừa xong', `<div class="wr-sum"><b>Cập nhật xử lý</b><ul>
          <li><strong>${esc(UI.pick.summary)}:</strong> ${M.chosen().map(p => esc(p.label)).join(' · ') || '<em>chưa có</em>'}</li>
          <li><strong>${esc(UI.write.summary)}:</strong> ${s.post.title ? esc(s.post.title) : '<em>chưa có</em>'}</li>
          <li><strong>${esc(UI.plan.summaryChannels)}:</strong> ${s.plan.channels.map(id => esc(CASE.planChannels.find(c => c[0] === id)[1])).join('; ') || '<em>chưa chọn</em>'}</li>
          <li><strong>${esc(UI.plan.summaryKpis)}:</strong> ${s.plan.kpis.map(id => esc(CASE.kpis.find(c => c[0] === id)[1])).join('; ') || '<em>chưa chọn</em>'}</li></ul></div>`, 'me')}
        ${missing.length ? `<div class="eb-warning">Còn thiếu: ${missing.map(([id, l]) => `<button type="button" class="link" data-do="tab" data-id="${id}">${esc(l)}</button>`).join(', ')}.</div>` : ''}
        ${msg(CASE.managerShort, '11:00', `<p>${esc(CASE.handoff.question)}</p>`)}
        ${EV && s.event?.shownAt ? `<div class="wr-breaking"><span>KHẨN</span>${esc(EV.subject)} · ${esc(EV.at)}</div>${msg(EV.from, EV.at, EV.body.map(x => `<p>${esc(x)}</p>`).join(''), 'hot')}
          <div class="eb-event wr-field"><label for="eb-ev">${esc(EV.prompt)} *</label><textarea id="eb-ev" data-bind="event-answer" rows="3" maxlength="1000" aria-describedby="eb-ev-hint">${esc(s.event.answer ?? '')}</textarea><small id="eb-ev-hint" class="${nEv >= EV_MIN ? 'ok' : ''}">${esc(EV.hint)} · ${nEv}/${EV_MIN} ký tự tối thiểu</small>${errors.event ? `<p class="eb-error" role="alert">${esc(errors.event)}</p>` : ''}</div>` : ''}
      </div>
      <div class="wr-compose wr-field"><label for="eb-rec">Trả lời ${esc(CASE.managerShort)} trong kênh *</label><textarea id="eb-rec" data-bind="recommendation" rows="3" maxlength="1200" aria-describedby="eb-rec-hint" placeholder="Nhắn # xu-ly-khung-hoang">${esc(s.recommendation)}</textarea><small id="eb-rec-hint">${esc(CASE.handoff.hint)}</small>${errors.handoff ? `<p class="eb-error" role="alert">${esc(errors.handoff)}</p>` : ''}
        ${s.submission ? '<button type="button" class="wr-btn wr-ghost" data-do="feedback">Xem kết quả AI chấm</button>' : ''}<button type="submit" class="wr-btn">${s.submission ? 'Gửi bản cập nhật mới' : 'Gửi vào kênh'}</button></div>
    </form>`;
  }

  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    warroom: {
      css: '/workspace/skins/warroom.css',
      render(M) {
        const v = { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView }[M.s.tab];
        return `<div class="wr">${topbar(M)}<div class="wr-body-grid">${nav(M)}<main class="wr-main" data-tab="${M.s.tab}">${v(M)}</main></div></div>`;
      },
      after(M, app) {
        clearInterval(timer);
        const el = app.querySelector('[data-wr-clock]'), end = deadlineAt(M);
        if (!el || !end) return;
        const tick = () => { const left = end - Date.now(); el.textContent = clockText(left); el.classList.toggle('late', left < 30 * 60 * 1000); };
        tick(); timer = setInterval(tick, 1000);
        if (M.s.tab === 'handoff') { const box = app.querySelector('.wr-msgs'); if (box) box.scrollTop = box.scrollHeight; }
      }
    }
  });
})();
