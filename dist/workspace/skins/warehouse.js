// Giao diện riêng nghề Kho vận: sàn kho nhìn từ trên + máy quét cầm tay (PDA) + biên bản giấy + bảng trắng ca.
// Dùng ràng buộc data-bind / data-do của mission-engine.js nên state, kiểm tra lỗi và bài nộp giữ nguyên.
(() => {
  // Vị trí từng nguồn dữ liệu trên sơ đồ kho (toạ độ trong viewBox 640×430).
  const SPOTS = {
    count: { x: 250, y: 150, name: 'Khu A · Kệ A-01 → A-12', short: 'Khu A' },
    docs: { x: 520, y: 360, name: 'Cửa dock 2 · Bàn phiếu nhập/xuất', short: 'Dock 2' },
    layout: { x: 428, y: 215, name: 'Kệ A-12 (mất nhãn)', short: 'A-12' },
    policy: { x: 95, y: 250, name: 'Bảng tin kho', short: 'Bảng tin' },
    files: { x: 95, y: 370, name: 'Văn phòng kho · Tủ hồ sơ', short: 'Văn phòng' }
  };
  const HOME = { x: 120, y: 395 };
  let lastPos = null;
  const ic = (d, cls = '') => `<svg class="wh-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    scan: '<path d="M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3"/><path d="M7 12h10"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    radio: '<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 14h4"/>',
    flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
    check: '<path d="m5 12 4 4 10-10"/>',
    paper: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>'
  };

  function spotOf(M, id, i) { return SPOTS[id] ?? { x: 160 + i * 90, y: 300, name: M.CASE.sources[i]?.title ?? id, short: `Điểm ${i + 1}` }; }

  // ---- Thanh lệnh việc (6 bước) ----
  function rail(M) {
    const { s, TABS, done, esc } = M;
    return `<nav class="wh-rail" aria-label="Các bước của lệnh việc">${TABS.map(([id, label], i) => `<button type="button" data-do="tab" data-id="${id}" class="${s.tab === id ? 'on' : ''} ${done[id]() ? 'ok' : ''}" ${s.tab === id ? 'aria-current="step"' : ''}><span>${done[id]() ? '✓' : String(i + 1).padStart(2, '0')}</span>${esc(label)}</button>`).join('')}</nav>`;
  }

  // ---- Sơ đồ sàn kho ----
  function floor(M, interactive) {
    const { s, CASE, esc } = M;
    const racks = Array.from({ length: 12 }, (_, i) => {
      const x = 170 + (i % 6) * 42, y = i < 6 ? 60 : 175, id = `A-${String(i + 1).padStart(2, '0')}`;
      return `<g class="wh-rack ${id === 'A-12' ? 'warn' : ''}"><rect x="${x}" y="${y}" width="30" height="90" rx="3"/><text x="${x + 15}" y="${y + 50}">${id}</text></g>`;
    }).join('');
    const at = s.srcSel && interactive ? spotOf(M, s.srcSel, CASE.sources.findIndex(x => x.id === s.srcSel)) : HOME;
    const pins = CASE.sources.map((src, i) => {
      const p = spotOf(M, src.id, i), seen = !!s.read[src.id];
      return `<g class="wh-spot ${seen ? 'seen' : ''} ${s.srcSel === src.id ? 'here' : ''}" ${interactive ? `role="button" tabindex="0" data-do="src" data-id="${src.id}" data-source="${src.id}" aria-label="Đi tới ${esc(p.name)}${seen ? ', đã xem' : ''}"` : 'aria-hidden="true"'} transform="translate(${p.x} ${p.y})">
        <circle class="wh-pulse" r="17"/><circle class="wh-dot" r="11"/><text class="wh-mark" y="4">${seen ? '✓' : i + 1}</text>
        <text class="wh-tag" y="-20">${esc(p.short)}</text></g>`;
    }).join('');
    return `<section class="wh-floor" aria-label="Sơ đồ sàn kho Bắc Ninh">
      <header><b>Kho Bắc Ninh · Tầng 1</b><span>${interactive ? 'Bấm vào điểm trên sơ đồ để đi tới và xem' : 'Sơ đồ sàn kho'}</span><em>${M.readCount()}/${CASE.sources.length} điểm đã kiểm</em></header>
      <svg viewBox="0 0 640 430" class="wh-map">
        <defs><pattern id="wh-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#f4c20d"/></pattern></defs>
        <rect class="wh-ground" x="8" y="8" width="624" height="414" rx="10"/>
        <rect class="wh-zone" x="150" y="40" width="290" height="245" rx="6"/><text class="wh-zone-t" x="160" y="34">KHU A · ĐỒ GIA DỤNG</text>
        ${racks}
        <path class="wh-lane" d="M40 310 H600 M470 40 V300"/>
        <rect class="wh-office" x="30" y="330" width="135" height="80" rx="6"/><text class="wh-zone-t" x="40" y="324">VĂN PHÒNG</text>
        <rect class="wh-board" x="40" y="230" width="90" height="40" rx="3"/>
        <g class="wh-docks">${[0, 1, 2].map(i => `<rect x="${420 + i * 70}" y="398" width="54" height="24" fill="url(#wh-hatch)"/><text x="${447 + i * 70}" y="392">DOCK ${i + 1}</text>`).join('')}</g>
        <rect class="wh-desk" x="495" y="330" width="60" height="34" rx="3"/>
        ${pins}
        <g class="wh-me" style="--x:${at.x}px;--y:${at.y + 26}px"><circle r="9"/><path d="M-4 -2 0 -7 4 -2" /></g>
      </svg>
      ${interactive ? `<div class="wh-chips">${CASE.sources.map((src, i) => `<button type="button" data-do="src" data-id="${src.id}" class="${s.read[src.id] ? 'seen' : ''} ${s.srcSel === src.id ? 'here' : ''}">${s.read[src.id] ? '✓' : i + 1} ${esc(spotOf(M, src.id, i).short)}</button>`).join('')}</div>` : ''}
    </section>`;
  }

  // ---- Máy quét cầm tay ----
  function pda(M, title, body, foot = '') {
    const { s, EV, esc, CASE } = M;
    const alert = EV && s.event?.shownAt && s.tab !== 'handoff'
      ? `<button type="button" class="wh-alert" data-do="tab" data-id="handoff">${ic(I.radio)}<span><b>${esc(EV.from)} · ${esc(EV.at)}</b>${esc(EV.subject)}</span></button>` : '';
    return `<section class="wh-pda" aria-label="Máy quét cầm tay">
      <div class="wh-pda-top"><span class="wh-led"></span><b>NOVA-WMS</b><span>${esc(CASE.deadline)}</span></div>
      <div class="wh-pda-screen"><div class="wh-pda-head">${ic(I.scan)}<b>${esc(title)}</b></div>${alert}<div class="wh-pda-body">${body}</div>${foot ? `<div class="wh-pda-foot">${foot}</div>` : ''}</div>
      <div class="wh-pda-keys" aria-hidden="true"><i></i><i class="big"></i><i></i></div>
    </section>`;
  }

  // Nội dung một điểm trên PDA
  function scanContent(M, src) {
    const { esc } = M;
    if (src.rows) {
      const head = src.head ?? [], diffCol = head.findIndex(h => /chênh/i.test(h));
      if (diffCol > 0) {
        return `<ul class="wh-scan">${src.rows.map(r => {
          const d = String(r[diffCol]).trim(), tone = /^[−-]/.test(d) ? 'neg' : /^\+/.test(d) ? 'pos' : 'zero', total = /^tổng/i.test(r[0]);
          return `<li class="${total ? 'total' : ''}"><span class="wh-bar" aria-hidden="true"></span><div><b>${esc(r[0])}</b><small>${head.slice(1, diffCol).map((h, i) => `${esc(h)}: <strong>${esc(r[i + 1])}</strong>`).join(' · ')}${r[diffCol + 1] ? ` · ${esc(head[diffCol + 1])}: ${esc(r[diffCol + 1])}` : ''}</small></div><em class="${tone}">${esc(d)}</em></li>`;
        }).join('')}</ul>`;
      }
      return `<ul class="wh-docs">${src.rows.map(r => `<li><code>${esc(r[0])}</code><div>${r.slice(1).map((c, i) => `<p><small>${esc(head[i + 1] ?? '')}</small>${esc(c)}</p>`).join('')}</div></li>`).join('')}</ul>`;
    }
    if (src.quotes) return `<ul class="wh-docs">${src.quotes.map(q => `<li><code>${ic(I.paper)}</code><div><p><b>${esc(q.name)}</b></p><p><small>${esc(q.role)}</small>${esc(q.text)}</p><p>${q.consent ? '<span class="wh-ok">Được gửi kèm</span>' : '<span class="wh-no">Không gửi ra ngoài</span>'}</p></div></li>`).join('')}</ul>`;
    return `<ul class="wh-notes">${(src.facts ?? []).map(f => `<li>${esc(f)}</li>`).join('')}</ul>`;
  }

  function briefView(M) {
    const { CASE, esc } = M, b = CASE.brief;
    return `<div class="wh-split">${floor(M, false)}${pda(M, 'Lệnh việc mới', `<article class="wh-order"><p class="wh-code">LỆNH #KK-${CASE.id.slice(-3)} · ${esc(b.from)}</p><h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}</article>`,
      `<button class="wh-go" data-do="tab" data-id="data">${ic(I.pin)} Nhận lệnh, đi kiểm hiện trường</button>`)}</div><div class="wh-extras">${M.handoffExtras()}</div>`;
  }
  function dataView(M) {
    const { s, CASE, esc } = M, src = CASE.sources.find(x => x.id === s.srcSel);
    const p = src ? spotOf(M, src.id, CASE.sources.indexOf(src)) : null;
    return `${M.errorBox('data')}<div class="wh-split">${floor(M, true)}${pda(M, src ? p.name : 'Chưa quét điểm nào',
      src ? `<p class="wh-sub">${esc(src.title)} · ${esc(src.meta)}</p>${scanContent(M, src)}` : `<p class="wh-empty">${ic(I.pin)}Đi tới từng điểm trên sơ đồ để xem số đếm, phiếu nhập xuất, ghi chú kệ và quy định. Cần xem đủ ${CASE.sources.length} điểm.</p>`,
      `<span>${M.readCount()}/${CASE.sources.length} điểm</span><button class="wh-go" data-do="next" data-id="evp">Lập phiếu chênh lệch →</button>`)}</div>`;
  }
  function evpView(M) {
    const { s, CASE, PICK, MIN_EVIDENCE, UI, esc } = M, n = M.chosen().length;
    const list = `<div class="wh-cl eb-pillars">${CASE.pillars.map((p, i) => {
      const st = s.pillars[p.id] ?? {}, off = !st.on && n >= PICK, len = (st.evidence ?? '').trim().length;
      return `<div class="wh-clcard ${st.on ? 'on' : ''}"><label><input type="checkbox" data-bind="pillar" data-id="${p.id}" ${st.on ? 'checked' : ''} ${off ? 'disabled' : ''}><span class="wh-clid">CL-${String(i + 1).padStart(2, '0')}</span><b>${esc(p.label)}</b><small>${esc(p.meta ?? '')}</small><em>${st.on ? '✓ Ghi vào phiếu' : 'Chạm để ghi vào phiếu'}</em></label>
        ${st.on ? `<textarea data-bind="evidence" data-id="${p.id}" rows="2" aria-label="Căn cứ cho ${esc(p.label)}" placeholder="${esc(UI.pick.placeholder)}">${esc(st.evidence ?? '')}</textarea><small class="wh-len ${len >= MIN_EVIDENCE ? 'ok' : ''}">${len >= MIN_EVIDENCE ? '✓ Đủ căn cứ' : `${len}/${MIN_EVIDENCE} ký tự`}</small>` : ''}</div>`;
    }).join('')}</div>`;
    return `${M.errorBox('evp')}<div class="wh-split">${floor(M, true)}${pda(M, `Phiếu chênh lệch · ${n}/${PICK}`, `<p class="wh-sub">${esc(UI.pick.lead)}</p>${list}`,
      `<span>Đã ghi ${n}/${PICK}</span><button class="wh-go" data-do="next" data-id="post">Lập biên bản →</button>`)}</div>`;
  }
  function postView(M) {
    const { s, CASE, UI, MIN_POST, esc } = M, p = s.post, W = UI.write;
    const quotes = CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? [];
    return `${M.errorBox('post')}<div class="wh-clipboard"><div class="wh-clip" aria-hidden="true"></div>
      <div class="wh-paper eb-form">
        <header><div><b>NOVA COMMERCE · KHO BẮC NINH</b><small>Mẫu KK-02 · Báo cáo kiểm kê</small></div><span class="wh-stamp">${p.channel ? 'ĐÃ GHI NGƯỜI NHẬN' : 'BẢN NHÁP'}</span></header>
        <fieldset><legend>${esc(W.channelLegend)}</legend><select data-bind="post-channel" aria-label="${esc(W.channelLegend)}"><option value="">Chọn người nhận…</option>${CASE.postChannels.map(([id, l]) => `<option value="${id}" ${p.channel === id ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></fieldset>
        <label class="wh-line"><span>${esc(W.titleLabel)}</span><input data-bind="post-title" maxlength="120" value="${esc(p.title)}" placeholder="${esc(W.titlePlaceholder)}"></label>
        <div class="wh-tools cx-tools" role="toolbar" aria-label="Định dạng"><button type="button" data-do="fmt" data-id="bold"><b>B</b></button><button type="button" data-do="fmt" data-id="ul">• Ý</button><button type="button" data-do="fmt" data-id="ol">1. Bước</button>${M.quickDataBtn()}</div>
        <textarea class="wh-ruled" data-bind="post-body" rows="12" maxlength="2000" aria-label="${esc(W.bodyLabel)}" placeholder="${esc(W.bodyPlaceholder)}">${esc(p.body)}</textarea>
        <small class="wh-len ${p.body.trim().length >= MIN_POST ? 'ok' : ''}">${p.body.trim().length}/${MIN_POST} ký tự tối thiểu</small>
        ${M.tableEditor()}
        <label class="wh-line"><span>Đính kèm</span><select data-bind="post-quote" aria-label="${esc(W.quoteLabel)}"><option value="">Không đính kèm</option>${quotes.map(q => `<option value="${q.id}" ${p.quote === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></label>
        <footer><div><small>Người lập</small><b>Bạn · Nhân viên kho</b></div><div><small>Người nhận</small><b>${esc(CASE.postChannels.find(c => c[0] === p.channel)?.[1] ?? '…')}</b></div></footer>
      </div>
      <div class="wh-next"><button class="wh-go" data-do="next" data-id="plan">Ghim lên bảng ca →</button></div></div>`;
  }
  function planView(M) {
    const { s, CASE, UI, MAX_CH, KPI_N, esc } = M, pl = s.plan, P = UI.plan;
    const magnet = ([id, l], i) => { const on = pl.channels.includes(id); return `<label class="wh-mag c${i % 4} ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-channel" value="${id}" ${on ? 'checked' : ''} ${!on && pl.channels.length >= MAX_CH ? 'disabled' : ''}><span>${esc(l)}</span></label>`; };
    return `${M.errorBox('plan')}<div class="wh-board eb-plan">
      <fieldset class="wh-wb"><legend>${esc(P.channelLegend)} <small>${pl.channels.length}/${MAX_CH}</small></legend>
        <div class="wh-wbcols"><div><h3>Việc đề xuất</h3>${CASE.planChannels.map((c, i) => [c, i]).filter(([c]) => !pl.channels.includes(c[0])).map(([c, i]) => magnet(c, i)).join('')}</div>
        <div class="wh-today"><h3>Ca này làm ngay</h3>${pl.channels.map(id => { const i = CASE.planChannels.findIndex(c => c[0] === id); return magnet(CASE.planChannels[i], i); }).join('') || '<p>Chạm vào nam châm bên trái để chuyển sang đây</p>'}</div></div>
      </fieldset>
      <fieldset class="wh-wb wh-kpi"><legend>${esc(P.kpiLegend)} <small>${pl.kpis.length}/${KPI_N}</small></legend>
        ${CASE.kpis.map(([id, l]) => { const on = pl.kpis.includes(id); return `<label class="wh-sticker ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-kpi" value="${id}" ${on ? 'checked' : ''} ${!on && pl.kpis.length >= KPI_N ? 'disabled' : ''}><span>${esc(l)}</span></label>`; }).join('')}
        <label class="wh-marker">${esc(P.targetLabel)}<input data-bind="plan-target" maxlength="160" value="${esc(pl.target)}" placeholder="${esc(P.targetPlaceholder)}"></label>
      </fieldset>
      <div class="wh-next"><button class="wh-go" data-do="next" data-id="handoff">Báo anh ${esc(CASE.managerShort.split(' ').pop())} qua bộ đàm →</button></div>
    </div>`;
  }
  function handoffView(M) {
    const { s, CASE, UI, EV, EV_MIN, esc, errors } = M;
    const nEv = (s.event?.answer ?? '').trim().length;
    const sum = `<section class="wh-paper wh-sum"><header><div><b>PHIẾU TỔNG HỢP CA</b><small>${esc(CASE.handoff.subject)}</small></div></header>
      <dl><dt>${esc(UI.pick.summary)}</dt><dd>${M.chosen().map(p => esc(p.label)).join('<br>') || '<em>chưa có</em>'}</dd>
      <dt>${esc(UI.write.summary)}</dt><dd>${s.post.title ? esc(s.post.title) : '<em>chưa có</em>'}</dd>
      <dt>${esc(UI.plan.summaryChannels)}</dt><dd>${s.plan.channels.map(id => esc(CASE.planChannels.find(c => c[0] === id)[1])).join('<br>') || '<em>chưa chọn</em>'}</dd>
      <dt>${esc(UI.plan.summaryKpis)}</dt><dd>${s.plan.kpis.map(id => esc(CASE.kpis.find(c => c[0] === id)[1])).join('<br>') || '<em>chưa chọn</em>'}</dd></dl></section>`;
    const chat = `<form class="wh-radio eb-handoff" data-form="handoff" novalidate>
      <div class="wh-msg"><b>${esc(CASE.managerShort)} · 13:30</b><p>${esc(CASE.handoff.question)}</p></div>
      ${EV && s.event?.shownAt ? `<div class="wh-msg urgent"><b>${esc(EV.from)} · ${esc(EV.at)} · ${esc(EV.subject)}</b>${EV.body.map(x => `<p>${esc(x)}</p>`).join('')}</div>
        <div class="eb-event wh-field"><label for="eb-ev">${esc(EV.prompt)} *</label><textarea id="eb-ev" data-bind="event-answer" rows="3" maxlength="1000" aria-describedby="eb-ev-hint">${esc(s.event.answer ?? '')}</textarea><small id="eb-ev-hint" class="${nEv >= EV_MIN ? 'ok' : ''}">${esc(EV.hint)} · ${nEv}/${EV_MIN} ký tự tối thiểu</small>${errors.event ? `<p class="eb-error" role="alert">${esc(errors.event)}</p>` : ''}</div>` : ''}
      <div class="wh-field"><label for="eb-rec">Trả lời ${esc(CASE.managerShort)} *</label><textarea id="eb-rec" data-bind="recommendation" rows="4" maxlength="1200" aria-describedby="eb-rec-hint">${esc(s.recommendation)}</textarea><small id="eb-rec-hint">${esc(CASE.handoff.hint)}</small>${errors.handoff ? `<p class="eb-error" role="alert">${esc(errors.handoff)}</p>` : ''}</div>
      ${s.submission ? '<button type="button" class="wh-go wh-ghost" data-do="feedback">Xem kết quả AI chấm</button>' : ''}<button type="submit" class="wh-go">${ic(I.radio)} ${s.submission ? 'Gửi bản mới' : `Gửi ${esc(CASE.managerShort)}`}</button></form>`;
    const missing = M.TABS.slice(2, 5).filter(([id]) => !M.done[id]());
    return `${missing.length ? `<div class="eb-warning">Còn thiếu: ${missing.map(([id, l]) => `<button type="button" class="link" data-do="tab" data-id="${id}">${esc(l)}</button>`).join(', ')}.</div>` : ''}<div class="wh-split">${sum}${pda(M, `Bộ đàm · ${CASE.manager}`, chat)}</div>`;
  }

  window.VVSkins = Object.assign(window.VVSkins ?? {}, {
    warehouse: {
      css: '/workspace/skins/warehouse.css',
      render(M) {
        const v = { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView }[M.s.tab];
        return `<div class="wh">${rail(M)}<div class="wh-stage" data-tab="${M.s.tab}">${v(M)}</div></div>`;
      },
      // Người đi trên sơ đồ: vẽ ở vị trí cũ rồi trượt sang vị trí mới.
      after(M, app) {
        const me = app.querySelector('.wh-me');
        if (!me) return;
        const to = [me.style.getPropertyValue('--x'), me.style.getPropertyValue('--y')];
        if (lastPos && (lastPos[0] !== to[0] || lastPos[1] !== to[1])) {
          me.style.setProperty('--x', lastPos[0]); me.style.setProperty('--y', lastPos[1]);
          requestAnimationFrame(() => requestAnimationFrame(() => { me.style.setProperty('--x', to[0]); me.style.setProperty('--y', to[1]); }));
        }
        lastPos = to;
      }
    }
  });
})();
