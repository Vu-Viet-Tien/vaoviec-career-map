// Workspace dùng chung cho các nhiệm vụ 6 bước (MISSION_002 Employer Branding, MISSION_003 Business Development B2B…).
// Luồng: Brief → Dữ liệu → Chọn (kèm bằng chứng) → Soạn nội dung có xem trước → Kế hoạch & chỉ số → Bàn giao → AI chấm → sửa và nộp lại.
// Mọi chữ riêng của từng nghề nằm trong CASE.ui (case.js của nhiệm vụ). Tên khoá state giữ như bản đầu (pillars/post/plan) để không mất tiến độ cũ.
const UI = CASE.ui;
const KEY = UI.storageKey;
const MODES = {
  guided: { label: 'Làm quen', summary: `Phù hợp khi bạn mới tìm hiểu ${UI.topic}.`, points: ['Giải thích thuật ngữ và cách làm từng bước', 'Có thể xem phương án mẫu khi hỏi trợ lý', 'Phù hợp để hình dung công việc hằng ngày'] },
  self: { label: 'Thử sức', summary: 'Phù hợp khi bạn muốn tự xử lý như một nhân viên thật.', points: ['Có hạn chót do bạn chọn, đếm khi trang đang mở', 'Tin nhắn chen ngang và đồng nghiệp trái ý như ở chỗ làm thật', 'Trợ lý chỉ đưa câu hỏi định hướng, không có phương án mẫu'] }
};
const TABS = ['brief', 'data', 'evp', 'post', 'plan', 'handoff'].map(id => [id, UI.tabs[id]]);
const MIN_EVIDENCE = 20, MIN_POST = UI.write.min ?? 150, MIN_REC = 40;
const PICK = UI.pick.count ?? 3, MAX_CH = UI.plan.maxChannels ?? 3, KPI_N = UI.plan.kpiCount ?? 2;

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = sel => document.querySelector(sel);
const initial = () => ({ v: 1, tab: 'brief', read: {}, pillars: {}, post: { channel: '', title: '', body: '', quote: '' }, plan: { channels: [], kpis: [], target: '' }, recommendation: '', history: [] });

let s = Object.assign(initial(), read(KEY, {}));
let overlay = '', viewVersion = null, errors = {};
// Mỗi lần lưu kèm thời điểm và tiến độ để Trang chủ, trang Workspace và Hồ sơ biết case nào làm gần nhất, đang ở bước nào.
const save = () => {
  s.updatedAt = Date.now();
  const next = nextStep();
  s.progress = { done: TABS.filter(([id]) => done[id]()).length, total: TABS.length, label: s.submission ? 'Đã gửi đề xuất' : next ? next[1] : `Gửi đề xuất cho ${CASE.managerShort}` };
  write(KEY, s);
};

// ---------- Theo dõi hành vi (feedback 18/11) ----------
// attempt_id = một lượt chơi; đổi khi bấm Làm lại từ đầu. Bài nộp mang attempt_id để phân biệt nộp lần đầu và nộp lại.
const track = (name, extra = {}) => window.vvTrack?.(name, { mission_id: CASE.id, attempt_id: s.attemptId ?? '', mode: s.mode || '', ...extra });
function startAttempt() {
  s.attemptId = window.vvNewId?.() ?? String(Date.now());
  save();
  track('mission_started');
}
// Làm lại từ đầu: các bản đã nộp vẫn giữ trong lịch sử (Hồ sơ trải nghiệm), bài đang làm được xoá.
function restart() {
  s = Object.assign(initial(), { introSeen: s.introSeen, mode: s.mode, history: allSubs() });
  overlay = ''; viewVersion = null; errors = {};
  if (s.introSeen) startAttempt(); else save();
}
const app = $('#app'), modal = $('#dialog');

renderSiteHeader({ active: 'workspace', exploreUrl: `/#/roles/${UI.slug}`, inCase: true });
$('.case-position').textContent = CASE.role;
$('.case-name').textContent = UI.caseName;
$('.case-return').href = `/#/roles/${UI.slug}`;

// ---------- Tiến độ ----------
const chosen = () => CASE.pillars.filter(p => s.pillars[p.id]?.on);
const readCount = () => CASE.sources.filter(x => s.read[x.id]).length;
const done = {
  brief: () => !!s.read.brief,
  data: () => readCount() === CASE.sources.length,
  evp: () => chosen().length === PICK && chosen().every(p => (s.pillars[p.id].evidence ?? '').trim().length >= MIN_EVIDENCE),
  post: () => !!s.post.channel && s.post.title.trim().length >= 10 && s.post.body.trim().length >= MIN_POST,
  plan: () => s.plan.channels.length >= 1 && s.plan.kpis.length === KPI_N,
  handoff: () => !!s.submission
};
function stage() {
  if (s.submission) return 3;
  if (done.evp() || done.post()) return done.post() && done.evp() ? 2 : 1;
  return done.data() ? 1 : 0;
}
function assistKey() {
  if (s.submission && !overlay) return 'feedback';
  return { brief: 'research', data: 'research', evp: 'evp', post: 'post', plan: 'plan', handoff: 'handoff' }[s.tab];
}
function nextStep() {
  for (const [id, label] of TABS) if (!done[id]()) return [id, label];
  return null;
}
// Bước chưa xong gần nhất SAU bước đang mở (vòng lại từ đầu nếu phía sau đã xong hết).
function nextAfter(tab) {
  const i = TABS.findIndex(([id]) => id === tab);
  return [...TABS.slice(i + 1), ...TABS.slice(0, i)].find(([id]) => !done[id]()) ?? null;
}

// Thanh 3 giai đoạn: giai đoạn sáng = giai đoạn của bước đang mở (khớp danh sách 6 bước bên trái);
// dấu ✓ = giai đoạn đã làm xong, không phụ thuộc bước đang mở.
const TAB_STAGE = { brief: 0, data: 0, evp: 1, post: 1, plan: 2, handoff: 2 };
const stageDone = [() => done.brief() && done.data(), () => done.evp() && done.post(), () => !!s.submission];

// ---------- Kiểm tra trước khi sang bước sau ----------
// Mỗi mục: ô cần sửa (selector trong .eb-main) + thông báo cụ thể. Không chặn điều hướng tự do bằng danh sách bước bên trái.
let marks = {};
function issues(tab) {
  const W = UI.write, list = [];
  if (tab === 'data') for (const src of CASE.sources) if (!s.read[src.id]) list.push({ sel: `[data-source="${src.id}"]`, msg: `Chưa mở “${src.title}”.` });
  if (tab === 'evp') {
    const n = chosen().length;
    if (n < PICK) list.push({ sel: '.eb-pillars', msg: `Chọn đủ ${PICK} mục (đang chọn ${n}).` });
    for (const p of chosen()) {
      const len = (s.pillars[p.id].evidence ?? '').trim().length;
      if (len < MIN_EVIDENCE) list.push({ sel: `[data-bind="evidence"][data-id="${p.id}"]`, msg: `“${p.label}”: phần ${UI.pick.placeholder.split(':')[0].toLowerCase()} cần tối thiểu ${MIN_EVIDENCE} ký tự (đang có ${len}).` });
    }
  }
  if (tab === 'post') {
    if (!s.post.channel) list.push({ sel: '.eb-form fieldset', msg: `Chưa chọn “${W.channelLegend}”.` });
    const t = s.post.title.trim().length, b = s.post.body.trim().length;
    if (t < 10) list.push({ sel: '[data-bind="post-title"]', msg: `${W.titleLabel} cần tối thiểu 10 ký tự (đang có ${t}).` });
    if (b < MIN_POST) list.push({ sel: '[data-bind="post-body"]', msg: `${W.bodyLabel} cần tối thiểu ${MIN_POST} ký tự (đang có ${b}).` });
  }
  if (tab === 'plan') {
    if (!s.plan.channels.length) list.push({ sel: '.eb-plan fieldset:nth-of-type(1)', msg: `Chọn ít nhất 1 mục trong “${UI.plan.channelLegend}”.` });
    if (s.plan.kpis.length !== KPI_N) list.push({ sel: '.eb-plan fieldset:nth-of-type(2)', msg: `Chọn đúng ${KPI_N} mục trong “${UI.plan.kpiLegend}” (đang chọn ${s.plan.kpis.length}).` });
  }
  if (tab === 'handoff' && errors.handoff && s.recommendation.trim().length < MIN_REC) list.push({ sel: '#eb-rec', msg: errors.handoff });
  return list;
}
// Hộp lỗi cụ thể của một bước: hiện khi vừa bấm "Sang bước sau" (marks) hoặc khi gửi bài còn thiếu (errors).
function errorBox(tab) {
  if (!marks[tab] && !errors[tab]) return '';
  const list = issues(tab);
  if (!list.length) return '';
  const next = TABS[TABS.findIndex(([id]) => id === tab) + 1];
  return `<div class="eb-error" role="alert"><strong>${marks[tab] ? 'Chưa đủ để sang bước sau:' : 'Cần hoàn thành trước khi gửi:'}</strong><ul>${list.map(x => `<li>${esc(x.msg)}</li>`).join('')}</ul>
    ${marks[tab] && next ? `<button type="button" class="link" data-do="tab" data-id="${next[0]}">Vẫn sang ${esc(next[1])}, làm phần này sau</button>` : ''}</div>`;
}
function applyMarks() {
  if (!marks[s.tab] && !errors[s.tab]) return;
  for (const x of issues(s.tab)) app.querySelectorAll(x.sel).forEach(el => { el.classList.add('is-invalid'); el.setAttribute('aria-invalid', 'true'); });
}

// ---------- Khung chung ----------
function stagesBar() {
  const now = TAB_STAGE[s.tab] ?? 0;
  $('.case-stages').innerHTML = CASE.stages.map(([, label], i) => {
    const ok = stageDone[i]?.() ?? false;
    return `<li class="${[ok ? 'done' : '', i === now ? 'current' : ''].join(' ').trim()}"${i === now ? ' aria-current="step"' : ''}><span>${ok ? '✓' : i + 1}</span>${esc(label)}</li>`;
  }).join('');
  const chip = $('.case-mode');
  chip.hidden = !s.mode;
  chip.textContent = s.mode ? `Chế độ: ${MODES[s.mode].label}` : '';
}
function sidebar() {
  return `<nav class="eb-nav" aria-label="Các bước nhiệm vụ">${TABS.map(([id, label], i) => `
    <button type="button" data-do="tab" data-id="${id}" class="${s.tab === id ? 'on' : ''}" ${s.tab === id ? 'aria-current="step"' : ''}>
      <span class="eb-dot ${done[id]() ? 'ok' : ''}">${done[id]() ? '✓' : i + 1}</span><span>${esc(label)}</span>
      ${id === 'data' ? `<small>${readCount()}/${CASE.sources.length}</small>` : id === 'evp' ? `<small>${chosen().length}/${PICK}</small>` : ''}
    </button>`).join('')}
    <div class="eb-deadline"><span>Hạn gửi</span><strong>${esc(CASE.deadline)}</strong></div>
  </nav>`;
}
// Thanh "Việc tiếp theo": bám theo bước đang mở. Bước này chưa xong → nói đang làm gì và việc sau đó;
// đã xong → gợi ý bước chưa xong gần nhất phía sau.
function taskBar() {
  if (s.submission) return `<footer class="eb-task"><span>Đã gửi đề xuất. Xem nhận xét, sửa và nộp lại nếu cần.</span><button class="primary" data-do="feedback">Xem kết quả</button></footer>`;
  const cur = TABS.find(([id]) => id === s.tab);
  const next = nextAfter(s.tab);
  let text, action = '';
  if (s.tab === 'handoff') {
    const missing = TABS.slice(0, 5).find(([id]) => !done[id]());
    text = missing ? `Còn thiếu: ${missing[1]}` : `Sẵn sàng gửi đề xuất cho ${CASE.managerShort}.`;
    if (missing) action = `<button class="primary" data-do="tab" data-id="${missing[0]}">Mở ${esc(missing[1])} →</button>`;
  } else if (!done[s.tab]()) {
    text = `Đang làm: ${cur[1]}${next ? ` · Sau đó: ${next[1]}` : ''}`;
  } else {
    text = next ? `Việc tiếp theo: ${next[1]}` : `Sẵn sàng gửi đề xuất cho ${CASE.managerShort}.`;
    action = `<button class="primary" data-do="tab" data-id="${next ? next[0] : 'handoff'}">Mở ${esc(next ? next[1] : UI.tabs.handoff)} →</button>`;
  }
  return `<footer class="eb-task"><span>${esc(text)}</span>${action}</footer>`;
}

// ---------- Các màn ----------
function briefView() {
  const b = CASE.brief;
  return `<article class="eb-card eb-mail">
    <header><span class="eb-avatar">${esc(b.from.trim().split(/\s+/).pop()[0])}</span><div><strong>${esc(b.from)}</strong><small>${esc(CASE.manager)}</small></div><time>08:45</time></header>
    <h2>${esc(b.subject)}</h2>${b.body.map(p => `<p>${esc(p)}</p>`).join('')}
    <div class="eb-actions"><button class="primary" data-do="tab" data-id="data">Mở ${esc(UI.tabs.data)} →</button></div>
  </article>${caseX.handoff(CASE.id)}${caseX.criteria(CASE.id)}`;
}
function bars(rows, total) {
  return `<ul class="eb-bars">${rows.map(([label, n]) => `<li><span>${esc(label)}</span><b>${n}/${total}</b><i style="--w:${Math.round(n / total * 100)}%"></i></li>`).join('')}</ul>`;
}
function sourceBody(src) {
  if (src.items) {
    const total = src.total ?? (src.id === 'survey' ? 14 : 12);
    return src.items.map(([h, rows]) => `<h4>${esc(h)}</h4>${bars(rows, total)}`).join('') + (src.note ? `<p class="eb-note">${esc(src.note)}</p>` : '');
  }
  if (src.quotes) return src.quotes.map(q => `<blockquote class="eb-quote"><p>“${esc(q.text)}”</p><footer>${esc(q.name)} · ${esc(q.role)} ${q.consent ? `<span class="tag ok">${esc(src.tags?.[0] ?? 'Đã đồng ý dùng tên')}</span>` : `<span class="tag warn">${esc(src.tags?.[1] ?? 'Chưa xác nhận')}</span>`}</footer></blockquote>`).join('') + `<p class="eb-note">${esc(src.note)}</p>`;
  if (src.facts) return `<ul class="eb-facts">${src.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${src.not?.length ? `<h4>Không có / chưa có</h4><ul class="eb-facts no">${src.not.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}`;
  if (src.posts) return src.posts.map(p => `<div class="eb-social mini"><p>${esc(p)}</p></div>`).join('') + `<p class="eb-note">${esc(src.note)}</p>`;
  if (src.rows) return `<table class="eb-table"><thead><tr>${(src.head ?? ['Kênh', 'Số liệu', 'Ghi chú']).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${src.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return '';
}
function dataView() {
  return `<div class="eb-head"><h2>${esc(UI.tabs.data)}</h2><p>${esc(UI.dataLead)} Đã đọc ${readCount()}/${CASE.sources.length}.</p></div>
    ${errorBox('data')}
    <div class="eb-sources">${CASE.sources.map(src => `<details class="eb-card eb-source" data-source="${src.id}" ${s.read[src.id] ? '' : ''}>
      <summary><span class="eb-dot ${s.read[src.id] ? 'ok' : ''}">${s.read[src.id] ? '✓' : ''}</span><span><strong>${esc(src.title)}</strong><small>${esc(src.meta)}</small></span></summary>
      <div class="eb-source-body">${sourceBody(src)}</div></details>`).join('')}</div>
    <div class="eb-actions"><button class="primary" data-do="next" data-id="evp">Sang ${esc(UI.tabs.evp)} →</button></div>`;
}
function evpView() {
  const n = chosen().length;
  return `<div class="eb-head">${quickDataBtn()}<h2>${esc(UI.tabs.evp)}</h2><p>${esc(UI.pick.lead)} Đã chọn ${n}/${PICK}.</p></div>
    ${errorBox('evp')}
    <div class="eb-pillars">${CASE.pillars.map(p => {
      const st = s.pillars[p.id] ?? {};
      const off = !st.on && n >= PICK;
      return `<div class="eb-pillar ${st.on ? 'on' : ''}">
        <label><input type="checkbox" data-bind="pillar" data-id="${p.id}" ${st.on ? 'checked' : ''} ${off ? 'disabled' : ''}><span>${esc(p.label)}${p.meta ? `<small class="eb-meta">${esc(p.meta)}</small>` : ''}</span></label>
        ${st.on ? `<textarea data-bind="evidence" data-id="${p.id}" rows="2" placeholder="${esc(UI.pick.placeholder)}">${esc(st.evidence ?? '')}</textarea>
        <small class="${(st.evidence ?? '').trim().length >= MIN_EVIDENCE ? 'ok' : ''}">${(st.evidence ?? '').trim().length >= MIN_EVIDENCE ? '✓ Đủ để chấm' : `Tối thiểu ${MIN_EVIDENCE} ký tự`}</small>` : ''}
      </div>`;
    }).join('')}</div>
    <div class="eb-actions"><button class="primary" data-do="next" data-id="post">Sang ${esc(UI.tabs.post)} →</button></div>`;
}
function previewBody(text) {
  return esc(text).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}
// ---------- Soạn thảo trên web (góp ý của Nhi): chữ đậm, gạch đầu dòng, đánh số, bảng số liệu ----------
function formatBody(kind) {
  const el = app.querySelector('[data-bind="post-body"]');
  if (!el) return;
  const { value: v, selectionStart: a, selectionEnd: b } = el;
  let from = a, to = b, text;
  if (kind === 'bold') text = `**${v.slice(a, b) || 'chữ đậm'}**`;
  else {
    from = a ? v.lastIndexOf('\n', a - 1) + 1 : 0;
    const end = v.indexOf('\n', b);
    to = end < 0 ? v.length : end;
    text = v.slice(from, to).split('\n').map((l, i) => (kind === 'ul' ? '- ' : `${i + 1}. `) + l.replace(/^(- |\d+\. )/, '')).join('\n');
  }
  const next = v.slice(0, from) + text + v.slice(to);
  if (next.length > 2000) return;
  s.post.body = next; save(); render();
  const again = app.querySelector('[data-bind="post-body"]');
  again.focus(); again.setSelectionRange(from + text.length, from + text.length);
}
// Tổng từng cột: chỉ hiện khi cột có từ 2 số trở lên và mọi ô đã điền đều là số. Nhận kiểu viết Việt Nam (1.290.000 · 4,5).
function cellNum(raw) {
  let v = String(raw).trim().replace(/−/g, '-').replace(/[\sđ]/g, '');
  if (!/^[+-]?\d[\d.,]*$/.test(v)) return NaN;
  v = /^[+-]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(v) ? v.replace(/\./g, '').replace(',', '.') : v.replace(',', '.');
  return Number(v);
}
function tableTotals(cells) {
  return cells[0].map((_, c) => {
    const nums = cells.slice(1).map(r => r[c]).filter(x => x.trim()).map(cellNum);
    return c > 0 && nums.length > 1 && nums.every(Number.isFinite) ? nums.reduce((x, y) => x + y, 0).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : '';
  });
}
function tablePreview() {
  const cells = s.post.table?.cells;
  if (!cells) return '';
  const rows = cells.slice(1).filter(r => r.some(x => x.trim())), totals = tableTotals(cells);
  return `<div class="cx-tprev"><table class="eb-table"><thead><tr>${cells[0].map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}${totals.some(Boolean) ? `<tr class="cx-total">${totals.map((x, i) => `<td>${i ? x : 'Tổng'}</td>`).join('')}</tr>` : ''}</tbody></table></div>`;
}
function tableEditor() {
  const cells = s.post.table?.cells;
  if (!cells) return '<button type="button" class="cx-tadd" data-do="table-add">+ Thêm bảng số liệu</button>';
  return `<div class="cx-table"><strong>Bảng số liệu kèm theo</strong><div class="cx-tscroll"><table>${cells.map((r, i) => `<tr>${r.map((x, c) => `<td><input data-bind="post-cell" data-id="${i}-${c}" maxlength="60" value="${esc(x)}" aria-label="${i ? `Dòng ${i}` : 'Tiêu đề'}, cột ${c + 1}"${i ? '' : ' class="h"'}></td>`).join('')}</tr>`).join('')}</table></div>
    <div><button type="button" data-do="table-row" ${cells.length >= 9 ? 'disabled' : ''}>+ Dòng</button><button type="button" data-do="table-col" ${cells[0].length >= 5 ? 'disabled' : ''}>+ Cột</button><button type="button" data-do="table-del">Xoá bảng</button><small>Cột toàn số được cộng tổng ở phần xem trước.</small></div></div>`;
}
function postView() {
  const p = s.post, W = UI.write;
  const quotes = CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? [];
  const preview = postPreview();
  return `<div class="eb-head">${quickDataBtn()}<h2>${esc(UI.tabs.post)}</h2><p>${esc(W.lead)}</p></div>
    ${errorBox('post')}
    <div class="eb-post">
      <div class="eb-card eb-form">
        <fieldset><legend>${esc(W.channelLegend)}</legend>${CASE.postChannels.map(([id, label]) => `<label class="eb-radio"><input type="radio" name="post-channel" data-bind="post-channel" value="${id}" ${p.channel === id ? 'checked' : ''}><span>${esc(label)}</span></label>`).join('')}</fieldset>
        <label>${esc(W.titleLabel)}<input data-bind="post-title" maxlength="120" value="${esc(p.title)}" placeholder="${esc(W.titlePlaceholder)}"></label>
        <div class="cx-tools" role="toolbar" aria-label="Định dạng"><button type="button" data-do="fmt" data-id="bold"><b>Đậm</b></button><button type="button" data-do="fmt" data-id="ul">• Gạch đầu dòng</button><button type="button" data-do="fmt" data-id="ol">1. Đánh số</button></div>
        <label>${esc(W.bodyLabel)}<textarea data-bind="post-body" rows="9" maxlength="2000" placeholder="${esc(W.bodyPlaceholder)}">${esc(p.body)}</textarea></label>
        <small class="eb-count ${p.body.trim().length >= MIN_POST ? 'ok' : ''}">${p.body.trim().length} ký tự · tối thiểu ${MIN_POST}</small>
        ${tableEditor()}
        <label>${esc(W.quoteLabel)}<select data-bind="post-quote"><option value="">Không dùng</option>${quotes.map(q => `<option value="${q.id}" ${p.quote === q.id ? 'selected' : ''}>${esc(q.name)} — ${esc(q.role)}</option>`).join('')}</select></label>
      </div>
      <div class="eb-preview" aria-label="Xem trước">${preview}</div>
    </div>
    <div class="eb-actions"><button class="primary" data-do="next" data-id="plan">Sang ${esc(UI.tabs.plan)} →</button></div>`;
}
// Bản xem trước thư / bài đăng, dùng cho cả khung 6 bước và chế độ bàn làm việc.
function postPreview() {
  const p = s.post, W = UI.write;
  const quote = (CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? []).find(q => q.id === p.quote);
  const ch = CASE.postChannels.find(c => c[0] === p.channel);
  return W.preview === 'email'
    ? `<div class="eb-social eb-email">
        <dl><dt>Từ</dt><dd>${esc(W.sender)}</dd><dt>Đến</dt><dd>${ch ? esc(ch[1]) : '<span class="ph">Chọn người nhận</span>'}</dd><dt>Tiêu đề</dt><dd><strong>${p.title ? esc(p.title) : '<span class="ph">Tiêu đề email</span>'}</strong></dd></dl>
        <p>${p.body ? previewBody(p.body) : '<span class="ph">Nội dung email sẽ hiện ở đây…</span>'}</p><div class="cx-tslot">${tablePreview()}</div>
        ${quote ? `<div class="eb-attach">📎 ${esc(quote.name)}<small>${esc(quote.role)}</small></div>` : ''}
        <footer><span>↩ Trả lời</span><span>↪ Chuyển tiếp</span></footer>
      </div>`
    : `<div class="eb-social">
        <header><span class="eb-avatar n">N</span><div><strong>${esc(W.sender)}</strong><small>${ch ? esc(ch[1]) : 'Chọn kênh'} · Vừa xong</small></div></header>
        <h3>${p.title ? esc(p.title) : '<span class="ph">Tiêu đề bài đăng</span>'}</h3>
        <p>${p.body ? previewBody(p.body) : '<span class="ph">Nội dung sẽ hiện ở đây…</span>'}</p><div class="cx-tslot">${tablePreview()}</div>
        ${quote ? `<blockquote>“${esc(quote.text)}”<cite>— ${esc(quote.name)}, ${esc(quote.role)}</cite></blockquote>` : ''}
        <footer><span>👍 Thích</span><span>💬 Bình luận</span><span>↗ Chia sẻ</span></footer>
      </div>`;
}
function planView() {
  const pl = s.plan, P = UI.plan;
  return `<div class="eb-head">${quickDataBtn()}<h2>${esc(UI.tabs.plan)}</h2><p>${esc(P.lead)}</p></div>
    ${errorBox('plan')}
    <div class="eb-plan">
      <fieldset class="eb-card"><legend>${esc(P.channelLegend)} <small>${pl.channels.length}/${MAX_CH}</small></legend>${CASE.planChannels.map(([id, label]) => `<label class="eb-check"><input type="checkbox" data-bind="plan-channel" value="${id}" ${pl.channels.includes(id) ? 'checked' : ''} ${!pl.channels.includes(id) && pl.channels.length >= MAX_CH ? 'disabled' : ''}><span>${esc(label)}</span></label>`).join('')}</fieldset>
      <fieldset class="eb-card"><legend>${esc(P.kpiLegend)} <small>${pl.kpis.length}/${KPI_N}</small></legend>${CASE.kpis.map(([id, label]) => `<label class="eb-check"><input type="checkbox" data-bind="plan-kpi" value="${id}" ${pl.kpis.includes(id) ? 'checked' : ''} ${!pl.kpis.includes(id) && pl.kpis.length >= KPI_N ? 'disabled' : ''}><span>${esc(label)}</span></label>`).join('')}
        <label class="eb-target">${esc(P.targetLabel)}<input data-bind="plan-target" maxlength="160" value="${esc(pl.target)}" placeholder="${esc(P.targetPlaceholder)}"></label></fieldset>
    </div>
    <div class="eb-actions"><button class="primary" data-do="next" data-id="handoff">Sang ${esc(UI.tabs.handoff)} →</button></div>`;
}
// ---------- Biến cố giữa nhiệm vụ (đề xuất 3) ----------
// Case nào khai báo CASE.event thì khi mở bước Bàn giao lần đầu, Inbox nhận thêm 1 email thay đổi yêu cầu.
// Người học phải trả lời "Em điều chỉnh gì?"; phần này được chấm cùng tiêu chí khuyến nghị (C4) ở server.
const EV = CASE.event ?? null;
const EV_MIN = EV?.min ?? 40;
function maybeEvent() {
  if (!EV || s.event?.shownAt) return;
  s.event = { id: EV.id, shownAt: Date.now(), answer: '' };
  save();
  // Chế độ bàn làm việc: tin mới hiện ngay trong Chat (và có bản trong Mail), không bật hộp thoại.
  if (DESK || SKIN) { window.vvToast?.(`${EV.from} vừa nhắn thêm: ${EV.subject}`, 'info'); return; }
  open('event');
}
function eventMail() {
  return `<article class="eb-event-mail"><header><span class="eb-avatar">${esc(EV.from.trim().split(/\s+/).pop()[0])}</span><div><strong>${esc(EV.from)}</strong><small>${esc(CASE.manager)}</small></div><time>${esc(EV.at)}</time></header>
    <h3>${esc(EV.subject)}</h3>${EV.body.map(x => `<p>${esc(x)}</p>`).join('')}</article>`;
}
function eventView() {
  return `<p class="eb-event-flag">📩 Tin mới trong lúc bạn đang hoàn thiện bài</p>${eventMail()}
    <p class="eb-note">Ở chỗ làm thật, yêu cầu hay thay đổi giữa chừng. Bạn trả lời phần “Em điều chỉnh gì?” ngay trong bước Bàn giao; phần này được xét cùng tiêu chí khuyến nghị.</p>
    <div class="actions"><button class="primary" data-do="close">Về bước Bàn giao</button></div>`;
}
function eventBox() {
  if (!EV || !s.event?.shownAt) return '';
  const n = (s.event.answer ?? '').trim().length;
  return `<div class="eb-event"><h3>📩 Thay đổi từ ${esc(CASE.managerShort)} lúc ${esc(EV.at)}</h3>
    <details><summary>${esc(EV.subject)}</summary>${eventMail()}</details>
    <label for="eb-ev">${esc(EV.prompt)} <span aria-hidden="true">*</span></label>
    <textarea id="eb-ev" data-bind="event-answer" rows="4" maxlength="1000" aria-describedby="eb-ev-hint">${esc(s.event.answer ?? '')}</textarea>
    <small id="eb-ev-hint" class="${n >= EV_MIN ? 'ok' : ''}">${esc(EV.hint)} · ${n}/${EV_MIN} ký tự tối thiểu</small>
    ${errors.event ? `<p class="eb-error" role="alert">${esc(errors.event)}</p>` : ''}
  </div>`;
}

function handoffView() {
  const missing = TABS.slice(2, 5).filter(([id]) => !done[id]());
  return `<div class="eb-head">${quickDataBtn()}<h2>Bàn giao đề xuất</h2><p>Kiểm tra lại rồi gửi cho ${esc(CASE.managerShort)}.</p></div>
    ${missing.length ? `<div class="eb-warning">Còn thiếu: ${missing.map(([id, label]) => `<button class="link" data-do="tab" data-id="${id}">${esc(label)}</button>`).join(', ')}.</div>` : ''}
    <form class="eb-card eb-handoff" data-form="handoff" novalidate>
      <dl><dt>Người nhận</dt><dd>${esc(CASE.manager)}</dd><dt>Tiêu đề</dt><dd>${esc(CASE.handoff.subject)}</dd></dl>
      <h3>Tóm tắt</h3>
      <ul class="eb-summary">
        <li><strong>${esc(UI.pick.summary)}:</strong> ${chosen().map(p => esc(p.label)).join(' · ') || '<em>chưa chọn</em>'}</li>
        <li><strong>${esc(UI.write.summary)}:</strong> ${s.post.title ? esc(s.post.title) : '<em>chưa có tiêu đề</em>'} ${s.post.channel ? `(${esc(CASE.postChannels.find(c => c[0] === s.post.channel)[1])})` : ''}</li>
        <li><strong>${esc(UI.plan.summaryChannels)}:</strong> ${s.plan.channels.map(id => esc(CASE.planChannels.find(c => c[0] === id)[1])).join(', ') || '<em>chưa chọn</em>'}</li>
        <li><strong>${esc(UI.plan.summaryKpis)}:</strong> ${s.plan.kpis.map(id => esc(CASE.kpis.find(c => c[0] === id)[1])).join('; ') || '<em>chưa chọn</em>'}</li>
      </ul>
      ${eventBox()}
      <div class="eb-question"><h3>💬 Câu hỏi từ ${esc(CASE.managerShort)}</h3><p>“${esc(CASE.handoff.question)}”</p>
        <label for="eb-rec">Khuyến nghị của em <span aria-hidden="true">*</span></label>
        <textarea id="eb-rec" data-bind="recommendation" rows="5" maxlength="1200" aria-describedby="eb-rec-hint">${esc(s.recommendation)}</textarea>
        <small id="eb-rec-hint">${esc(CASE.handoff.hint)}</small>
        ${errors.handoff ? `<p class="eb-error" role="alert">${esc(errors.handoff)}</p>` : ''}
      </div>
      <div class="eb-actions"><button type="submit" class="primary">${s.submission ? 'Nộp lại phiên bản mới' : `Gửi đề xuất cho ${esc(CASE.managerShort)}`}</button></div>
    </form>`;
}

// ---------- Chấm bài ----------
function payload() {
  return {
    mission: CASE.id, mode: s.mode,
    pillars: chosen().map(p => ({ id: p.id, label: p.label, evidence: s.pillars[p.id].evidence })),
    post: { ...s.post, channelLabel: CASE.postChannels.find(c => c[0] === s.post.channel)?.[1] ?? '' },
    plan: { channels: s.plan.channels, kpis: s.plan.kpis, target: s.plan.target },
    recommendation: s.recommendation,
    ...(EV && s.event?.shownAt ? { event: { id: EV.id, answer: s.event.answer ?? '' } } : {})
  };
}
// Nhận xét nhanh dựng sẵn khi không gọi được AI: nhiệm vụ nào có CASE.report thì dùng hàm đó.
function report(p) {
  if (typeof CASE.report === 'function') return CASE.report(p);
  const f = CASE.fallback, notes = [];
  for (const id of ['nostress', 'remote', 'toppay']) if (p.pillars.some(x => x.id === id)) notes.push(f[id]);
  const text = `${p.post.title}\n${p.post.body}`.toLowerCase();
  if (!/(\d+\s*(–|-|đến)\s*\d+\s*(triệu|tr))|triệu/.test(text)) notes.push(f.income);
  if (!/(tối|19h|21h|13h|ca chiều)/.test(text)) notes.push(f.night);
  if (p.post.quote === 'maianh') notes.push(f.consent);
  if (p.plan.kpis.every(k => ['likes', 'followers'].includes(k))) notes.push(f.vanity);
  if (p.post.channel === 'linkedin' || (p.plan.channels.length === 1 && p.plan.channels[0] === 'linkedin')) notes.push(f.linkedin);
  return notes.length ? notes : ['Bài làm không mắc các lỗi phổ biến mà bộ kiểm tra nhanh tìm được. Khi AI chấm hoạt động lại, bạn sẽ nhận nhận xét chi tiết theo 4 tiêu chí.'];
}
async function aiReview(sub) {
  sub.ai = { status: 'pending' }; save();
  let result;
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 58000);
  try {
    const res = await fetch('/api/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sub.payload), signal: ctrl.signal });
    const data = await res.json().catch(() => ({}));
    result = res.ok ? { status: 'done', review: data } : { status: 'error', message: data.error || 'Dịch vụ đánh giá chưa phản hồi.' };
  } catch { result = { status: 'error', message: 'Không kết nối được dịch vụ đánh giá.' }; }
  finally { clearTimeout(t); }
  if (s.submission?.id !== sub.id) return;
  s.submission.ai = result; save();
  // mission_completed: lần đầu lượt chơi này nhận được kết quả AI.
  if (result.status === 'done' && s.completedAttempt !== s.attemptId) {
    s.completedAttempt = s.attemptId; save();
    track('mission_completed', { version: sub.version, passed: result.review.criteria.filter(c => c.status === 'Đạt').length, total: result.review.criteria.length });
  }
  if (overlay === 'feedback') renderModal();
  render();
  if (result.status === 'done' && result.review.criteria.filter(c => c.status === 'Đạt').length >= 3) dispatchEvent(new CustomEvent('nova:react', { detail: 'excited' }));
}
const allSubs = () => [...(s.history ?? []), ...(s.submission ? [s.submission] : [])];
const passCount = sub => sub?.ai?.status === 'done' ? sub.ai.review.criteria.filter(c => c.status === 'Đạt').length : null;
function cvGate(sub) {
  const r = sub?.ai?.status === 'done' ? sub.ai.review : null;
  if (!r) return { open: false, why: 'Gợi ý ghi vào CV mở khi AI chấm xong bài làm.' };
  if (r.effort_level === 'Làm cho có') return { open: false, why: 'Bài được đánh giá "Làm cho có". Hãy sửa bài nghiêm túc để mở gợi ý ghi vào CV.' };
  if (passCount(sub) < 2) return { open: false, why: 'Cần đạt ít nhất 2/4 tiêu chí để mở gợi ý ghi vào CV.' };
  return { open: true };
}
// ---------- Từ nhận xét tới chỗ cần sửa (sheet "tính năng", mục 16) ----------
const CRIT_TAB = { C1: 'evp', C2: 'post', C3: 'plan', C4: 'handoff' };
const CRIT_FIELD = { evp: '[data-bind="evidence"]', post: '[data-bind="post-body"]', plan: '[data-bind="plan-target"]', handoff: '#eb-rec' };
function jumpHtml(c, title) {
  return `<p class="cx-jump"><button type="button" class="link" data-do="jump" data-id="${esc(c.id)}">Đến chỗ cần sửa</button><button type="button" class="link" data-do="explain" data-id="${esc(c.id)}" data-title="${esc(title)}">Nhờ VaVi giải thích</button><a href="/#/luyen-tap?tab=ngan&m=${CASE.id}&c=${esc(c.id)}">Luyện bài ngắn về phần này</a></p>`;
}
function jumpTo(id) {
  const tab = CRIT_TAB[id] ?? 'evp', quote = s.submission?.ai?.review?.criteria.find(c => c.id === id)?.evidence ?? '';
  overlay = ''; renderModal(); goTab(tab);
  const fields = [...app.querySelectorAll(tab === 'evp' ? '[data-bind="evidence"]' : tab === 'post' ? '[data-bind="post-body"], [data-bind="post-title"]' : CRIT_FIELD[tab])];
  // Nhận xét có trích đoạn thì bôi đúng đoạn đó; không thì mở ô đầu tiên của phần.
  const bits = quote.split(/["“”…]|\.\.\./).map(x => x.trim()).filter(x => x.length >= 8);
  for (const el of fields) for (const b of bits) {
    const at = el.value.indexOf(b);
    if (at >= 0) { el.focus(); el.setSelectionRange(at, at + b.length); el.scrollIntoView({ block: 'center' }); return; }
  }
  fields[0]?.focus(); fields[0]?.scrollIntoView({ block: 'center' });
}
// Các phần chữ của một bài nộp, để so sánh hai bản và xuất file.
function parts(p) {
  const kpi = id => CASE.kpis.find(c => c[0] === id)?.[1] ?? id, ch = id => CASE.planChannels.find(c => c[0] === id)?.[1] ?? id;
  return [['evp', UI.tabs.evp, p.pillars.map(x => `${x.label}: ${x.evidence}`).join('\n')], ['post', UI.tabs.post, `${p.post.title}\n\n${p.post.body}`],
    ['plan', UI.tabs.plan, [...p.plan.channels.map(ch), ...p.plan.kpis.map(kpi), p.plan.target].filter(Boolean).join('\n')], ['handoff', `Khuyến nghị cho ${CASE.managerShort}`, [p.recommendation, p.event?.answer].filter(Boolean).join('\n\n')]];
}
// So với bản liền trước: tiêu chí nào đổi, phần nào đã sửa, sửa có thêm căn cứ (số liệu mới) hay chỉ đổi cách viết.
function changesHtml(sub) {
  const list = allSubs(), prev = list.slice(0, list.findIndex(x => x.id === sub.id)).reverse().find(x => x.ai?.status === 'done');
  if (!prev || sub.ai?.status !== 'done') return '';
  const r = sub.ai.review, was = Object.fromEntries(prev.ai.review.criteria.map(c => [c.id, c.status])), title = c => r.criteria_titles?.[c.id] ?? c.id;
  const up = r.criteria.filter(c => c.status === 'Đạt' && was[c.id] !== 'Đạt'), down = r.criteria.filter(c => c.status !== 'Đạt' && was[c.id] === 'Đạt'), left = r.criteria.filter(c => c.status !== 'Đạt' && was[c.id] !== 'Đạt');
  const nums = t => new Set(t.match(/\d+(?:[.,]\d+)*/g) ?? []), A = parts(prev.payload), B = parts(sub.payload);
  const edits = B.map(([id, name, now], i) => {
    const old = A[i][2];
    if (now.trim() === old.trim()) return '';
    const fresh = [...nums(now)].filter(n => !nums(old).has(n));
    return `<li><strong>${esc(name)}</strong>: ${fresh.length ? `đã sửa, có thêm dữ kiện (${fresh.slice(0, 4).map(esc).join('; ')})` : id === 'plan' ? 'đã đổi lựa chọn hoặc mục tiêu' : 'đã sửa câu chữ, chưa thấy thêm số liệu'}</li>`;
  }).filter(Boolean);
  const line = (l, label) => l.length ? `<li>${label}: ${l.map(c => esc(title(c))).join('; ')}</li>` : '';
  return `<section class="cx-diff"><h3>So với bản ${prev.version}</h3><ul>${line(up, 'Đã cải thiện')}${line(down, 'Kém hơn bản trước')}${line(left, 'Vẫn cần bổ sung')}${!up.length && !down.length && !left.length ? '<li>Tất cả tiêu chí vẫn Đạt.</li>' : ''}</ul>
    ${edits.length ? `<p>Bạn đã sửa:</p><ul>${edits.join('')}</ul>` : '<p>Nội dung không đổi so với bản trước.</p>'}</section>`;
}
// Phương án tham khảo sau khi đã nộp (mục 15). Dùng lại phần mẫu của trợ lý trong case.js.
function referenceHtml(sub) {
  const mine = parts(sub.payload).filter(([id]) => CASE.assistant[id]?.sample);
  if (!mine.length) return '';
  return `<details class="cx-ref"><summary>So với một phương án tham khảo</summary>
    <p class="eb-note">Phương án do nhóm VAOVIEC. soạn, đang chờ người làm nghề rà soát. Đây là một cách làm hợp lý, không phải đáp án duy nhất.</p>
    ${mine.map(([id, name, text]) => `<section><h4>${esc(name)}</h4><div class="cx-cols"><div><small>Bài của bạn</small>${esc(text)}</div><div><small>Tham khảo</small>${esc(CASE.assistant[id].sample)}</div></div></section>`).join('')}
    <section><h4><label for="cx-defend">Bạn giữ cách làm riêng ở điểm nào, vì sao?</label></h4><textarea id="cx-defend" data-bind="defend" rows="3" maxlength="1000" placeholder="Viết ra giúp bạn trả lời tốt hơn khi bị hỏi lại.">${esc(s.defend ?? '')}</textarea></section></details>`;
}
// Xuất sản phẩm (mục 18): Word mở được file .doc dạng HTML; bảng số liệu ra CSV.
function download(name, type, text) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob(['\ufeff' + text], { type })), download: name });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function exportDoc(sub) {
  const cells = sub.payload.post.table?.cells, para = t => esc(t).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').split(/\n/).map(l => `<p>${l || '&nbsp;'}</p>`).join('');
  download(`${UI.slug}-ban-${sub.version}.doc`, 'application/msword', `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>${esc(UI.caseName)}</title><style>body{font:11pt/1.5 Arial,sans-serif}h1{font-size:18pt}h2{font-size:13pt;margin-top:16pt}p{margin:3pt 0}td,th{border:1px solid #999;padding:4pt 8pt;text-align:left}table{border-collapse:collapse}</style></head><body><h1>${esc(UI.caseName)}</h1><p>${esc(CASE.role)} · ${esc(CASE.company)} (công ty giả lập) · Bản ${sub.version}, ${new Date(sub.at).toLocaleDateString('vi-VN')}</p><p><i>Bài mô phỏng công việc trên VAOVIEC., không phải kinh nghiệm làm việc thật.</i></p>${parts(sub.payload).map(([id, n, t]) => `<h2>${esc(n)}</h2>${para(t)}${id === 'post' && cells ? `<table>${cells.map((row, i) => `<tr>${row.map(c => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>` : ''}`).join('')}</body></html>`);
}
// Ô bắt đầu bằng = + - @ có thể bị Excel hiểu là công thức: thêm dấu nháy, trừ khi là số.
const exportCsv = sub => download(`${UI.slug}-bang-ban-${sub.version}.csv`, 'text/csv', sub.payload.post.table.cells.map(row => row.map(c => `"${(/^[=+\-@]/.test(c) && !/^[+-]?[\d.,\s]+%?$/.test(c) ? "'" : '') + c.replace(/"/g, '""')}"`).join(',')).join('\r\n'));
function reviewHtml(sub) {
  const ai = sub.ai ?? {};
  if (ai.status === 'pending' || !ai.status) return `<div role="status"><p class="vv-skeleton-label">AI đang đọc bài của bạn theo 4 tiêu chí… thường mất 5–20 giây.</p><div class="vv-skeleton" aria-hidden="true"><i></i><i></i><i></i><i class="card"></i><i class="card"></i></div></div>`;
  if (ai.status === 'error') return `<div class="eb-warning"><strong>Chưa chấm được bằng AI:</strong> ${esc(ai.message)} <button class="link" data-do="retry">Thử chấm lại</button></div>
    <h3>Nhận xét nhanh</h3><ul class="eb-quick">${report(sub.payload).map(n => `<li>${esc(n)}</li>`).join('')}</ul>`;
  const r = ai.review;
  const effort = r.effort_level ? `<p class="effort effort-${{ 'Nghiêm túc': 'good', 'Chưa đầy đủ': 'mid' }[r.effort_level] ?? 'low'}"><strong>Mức độ đầu tư: ${esc(r.effort_level)}</strong>${r.effort_note ? ` · ${esc(r.effort_note)}` : ''}</p>` : '';
  return `${effort}<p>${esc(r.overall_summary)}</p><div class="eb-criteria">${r.criteria.map(c => `<article><h4>${esc(r.criteria_titles?.[c.id] ?? c.id)} <span class="pill ${c.status === 'Đạt' ? '' : 'warn'}">${esc(c.status)}</span></h4>${c.evidence ? `<blockquote>${esc(c.evidence)}</blockquote>` : ''}<p>${esc(c.comment)}</p>${c.status === 'Đạt' ? '' : `<p><strong>Gợi ý:</strong> ${esc(c.improvement)}</p>${sub.id === s.submission?.id ? jumpHtml(c, r.criteria_titles?.[c.id] ?? c.id) : ''}`}</article>`).join('')}</div>
    ${r.strengths?.length ? `<h4>Điểm làm tốt</h4><ul>${r.strengths.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <div class="eb-callout"><strong>Ưu tiên sửa:</strong> ${esc(r.priority_action)}</div>`;
}
// ---------- Thẻ "Hợp nghề" (đề xuất 2) + Career Fit Reflection theo từng việc (case-extras.js) ----------
// Loại việc chung cho mọi nghề (hub.js tổng hợp theo loại) kèm tên việc cụ thể của case này.
const FIT_TASKS = [['data', `Đọc & phân tích: ${UI.tabs.data}`], ['pick', `Chọn có căn cứ: ${UI.tabs.evp}`], ['write', `Viết: ${UI.tabs.post}`], ['plan', `Lên kế hoạch: ${UI.tabs.plan}`], ['advise', `Đưa khuyến nghị cho ${CASE.managerShort}`]];

// ---------- "Sếp hỏi lại" (đề xuất 1): 3 câu hỏi về chính bài vừa nộp ----------
// s.interview = { subId, status: 'loading'|'asking'|'grading'|'done'|'error', questions, answers, result, error, fallback }
const iv = () => (s.interview?.subId === s.submission?.id ? s.interview : null);
function interviewCta() {
  const cur = iv();
  const label = cur?.status === 'done' ? 'Xem lại buổi trao đổi' : cur ? 'Tiếp tục buổi trao đổi' : `${CASE.managerShort[0].toUpperCase()}${CASE.managerShort.slice(1)} muốn hỏi em vài câu (5 phút)`;
  return `<div class="eb-iv-cta"><div><strong>🗣 Bảo vệ bài làm như ở vòng phỏng vấn</strong><p>${esc(CASE.managerShort)} đã đọc bài và sẽ hỏi 3 câu về chính những gì em vừa làm. Xong buổi này, em có sẵn một câu trả lời phỏng vấn mẫu từ bài của mình.</p></div><button class="primary" data-do="interview">${esc(label)}</button></div>`;
}
const KIND_LABEL = { dao_sau: 'Hỏi sâu', phan_bien: 'Phản biện', star: 'Kể lại khi phỏng vấn' };
// Câu hỏi dựng sẵn khi không gọi được AI: vẫn dựa trên bài làm (tiêu chí chưa đạt, khuyến nghị đã gửi).
function fallbackQuestions() {
  const r = s.submission?.ai?.review;
  const weak = r?.criteria?.find(c => c.status !== 'Đạt');
  const title = weak ? (r.criteria_titles?.[weak.id] ?? weak.id) : null;
  return [
    { kind: 'dao_sau', question: weak ? `${CASE.managerShort.split(" ")[0][0].toUpperCase()}${CASE.managerShort.split(" ")[0].slice(1)} thấy phần “${title}” trong bài em còn mỏng. Nếu làm lại, em sẽ dựa vào số liệu hay dữ kiện nào cụ thể?` : `Trong ${UI.pick.summary.toLowerCase()} em chọn, mục nào em chắc nhất và dữ kiện nào làm em chắc như vậy?`, hint: 'Nêu một dữ kiện cụ thể trong dữ liệu đã đọc.' },
    { kind: 'phan_bien', question: `Giả sử có người trong nhóm không đồng ý với khuyến nghị của em và muốn làm theo hướng khác. Em sẽ thuyết phục họ thế nào?`, hint: 'Thừa nhận lo ngại của họ, rồi đưa căn cứ và phương án dự phòng.' },
    { kind: 'star', question: `Nếu nhà tuyển dụng hỏi “Kể về một lần em phải ra quyết định từ dữ liệu chưa đầy đủ”, em sẽ kể nhiệm vụ ${CASE.role} này thế nào?`, hint: 'Tình huống – Nhiệm vụ – Hành động – Kết quả, khoảng 1 phút nói.' }
  ];
}
async function ivCall(body) {
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 45000);
  try {
    const res = await fetch('/api/interview', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mission: CASE.id, payload: s.submission.payload, ...body }), signal: ctrl.signal });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Chưa kết nối được.');
    return data;
  } finally { clearTimeout(t); }
}
async function startInterview() {
  if (iv()) return open('interview');
  s.interview = { subId: s.submission.id, status: 'loading', answers: ['', '', ''] }; save();
  track('interview_started');
  open('interview');
  const r = s.submission.ai?.review;
  try {
    const data = await ivCall({ step: 'questions', review: { criteria: (r?.criteria ?? []).map(c => ({ id: c.id, status: c.status, improvement: c.improvement })) } });
    Object.assign(s.interview, { status: 'asking', questions: data.questions });
  } catch {
    Object.assign(s.interview, { status: 'asking', questions: fallbackQuestions(), fallback: true });
  }
  save(); if (overlay === 'interview') renderModal();
}
// Nhận xét dựng sẵn khi không gọi được AI: kiểm tra các yếu tố một câu trả lời phỏng vấn tốt thường có.
function fallbackFeedback(answers) {
  const items = answers.map(a => {
    const t = a.trim(), notes = [];
    if (t.length < 80) notes.push('câu trả lời còn ngắn, thử nói đủ bối cảnh và lý do');
    if (!/\d/.test(t)) notes.push('chưa có con số hay dữ kiện cụ thể từ dữ liệu');
    if (!/(vì|do|bởi|căn cứ|dựa)/i.test(t)) notes.push('chưa nói rõ "vì sao"');
    return { verdict: notes.length === 0 ? 'Tạm được' : notes.length === 1 ? 'Tạm được' : 'Chưa thuyết phục', comment: notes.length ? `Bộ kiểm tra nhanh thấy ${notes.join('; ')}.` : 'Có dữ kiện và lý do. Khi AI hoạt động lại, bạn sẽ nhận nhận xét chi tiết hơn.', better: 'Mở đầu bằng kết luận, sau đó 1–2 dữ kiện, cuối cùng là việc em sẽ làm tiếp.' };
  });
  return { items, star_answer: '', closing: 'Hôm nay AI chưa phản hồi nên đây là nhận xét nhanh. Bạn có thể thử lại để nhận câu trả lời mẫu theo STAR.', fallback: true };
}
async function gradeInterview() {
  const cur = iv();
  if (!cur) return;
  if (cur.answers.every(a => a.trim().length < 15)) { cur.error = 'Hãy trả lời ít nhất một câu (vài câu ngắn là đủ).'; return renderModal(); }
  cur.status = 'grading'; cur.error = ''; save(); renderModal();
  try {
    cur.result = await ivCall({ step: 'feedback', questions: cur.questions.map(q => q.question), answers: cur.answers });
  } catch {
    cur.result = fallbackFeedback(cur.answers);
  }
  cur.status = 'done'; save();
  track('interview_completed');
  if (overlay === 'interview') renderModal();
}
function interviewView() {
  const cur = iv();
  if (!cur || cur.status === 'loading') return `<div role="status"><p class="vv-skeleton-label">${esc(CASE.managerShort)} đang đọc lại bài của em để chuẩn bị câu hỏi…</p><div class="vv-skeleton" aria-hidden="true"><i></i><i></i><i class="card"></i></div></div>`;
  const qs = cur.questions;
  const who = CASE.manager;
  if (cur.status === 'asking' || cur.status === 'grading') {
    const busy = cur.status === 'grading';
    return `<p class="eb-note">${esc(who)} · trao đổi 1-1 sau khi đọc bài. Trả lời như đang nói chuyện thật, 3–6 câu mỗi ý là đủ.${cur.fallback ? ' <em>(Câu hỏi dựng sẵn vì AI đang bận.)</em>' : ''}</p>
      <ol class="eb-iv">${qs.map((q, i) => `<li><span class="tag">${esc(KIND_LABEL[q.kind] ?? 'Câu hỏi')}</span><p class="eb-iv-q">“${esc(q.question)}”</p>
        <textarea data-bind="iv-answer" data-id="${i}" rows="4" maxlength="1500" ${busy ? 'disabled' : ''} placeholder="Em trả lời…">${esc(cur.answers[i])}</textarea>
        ${q.hint ? `<small>Gợi ý: ${esc(q.hint)}</small>` : ''}</li>`).join('')}</ol>
      ${cur.error ? `<p class="eb-error" role="alert">${esc(cur.error)}</p>` : ''}
      <div class="actions"><button data-do="close">Để sau</button><button class="primary" data-do="interview-send" ${busy ? 'disabled' : ''}>${busy ? 'Đang nhận xét…' : 'Gửi câu trả lời'}</button></div>`;
  }
  const r = cur.result;
  const tone = v => ({ 'Thuyết phục': '', 'Tạm được': 'mid', 'Chưa thuyết phục': 'warn' })[v] ?? 'warn';
  return `<ol class="eb-iv done">${qs.map((q, i) => { const it = r.items?.[i] ?? {}; return `<li><span class="tag">${esc(KIND_LABEL[q.kind] ?? 'Câu hỏi')}</span><p class="eb-iv-q">“${esc(q.question)}”</p>
      <blockquote>${esc(cur.answers[i] || '(bỏ trống)')}</blockquote>
      <p><span class="pill ${tone(it.verdict)}">${esc(it.verdict ?? '')}</span> ${esc(it.comment ?? '')}</p>${it.better ? `<p><strong>Nói tốt hơn:</strong> ${esc(it.better)}</p>` : ''}</li>`; }).join('')}</ol>
    ${r.star_answer ? `<div class="eb-star"><strong>Câu trả lời phỏng vấn mẫu từ bài của bạn</strong><p>${esc(r.star_answer)}</p><button class="link" data-do="copy-star">Sao chép</button></div>` : ''}
    ${r.closing ? `<p class="eb-callout">${esc(r.closing)}</p>` : ''}
    <div class="actions"><button data-do="interview-redo">Trả lời lại</button><button class="primary" data-do="feedback">Về kết quả chấm</button></div>`;
}

function feedbackView() {
  const subs = allSubs();
  const sub = viewVersion != null ? subs.find(x => x.id === viewVersion) ?? s.submission : s.submission;
  if (!sub) return '<p>Bạn chưa gửi đề xuất.</p>';
  const gate = cvGate(sub);
  return `<p class="eyebrow">Phiên bản ${sub.version} · gửi lúc ${new Date(sub.at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
    ${changesHtml(sub)}${reviewHtml(sub)}
    ${sub.ai?.status === 'done' && sub.id === s.submission?.id ? referenceHtml(sub) + caseX.pace.html(sub.pace) + caseX.reflect(KEY, FIT_TASKS) + interviewCta() + (caseX.community?.(CASE.id) ?? '') : ''}
    <div class="eb-cvline">${gate.open ? `<strong>Gợi ý ghi vào CV</strong><p>${esc(CASE.cvLine)}</p>` : `<strong>🔒 Gợi ý ghi vào CV</strong><p>${esc(gate.why)}</p>`}</div>
    ${sub.ai?.status === 'done' && typeof readAccount === 'function' && !readAccount()?.id ? `<div class="eb-login-invite"><span><strong>Lưu bài này vào tài khoản?</strong> Hiện bài và nhận xét chỉ nằm trên trình duyệt này. Đăng nhập để giữ khi đổi máy, tạo link minh chứng gửi nhà tuyển dụng.</span><button type="button" data-do="close" data-account="login">Đăng nhập</button></div>` : ''}
    ${subs.length > 1 ? `<p class="eb-versions">Các phiên bản: ${subs.map(x => `<button class="link ${x.id === sub.id ? 'on' : ''}" data-do="version" data-id="${x.id}">Bản ${x.version}${passCount(x) != null ? ` (${passCount(x)}/4)` : ''}</button>`).join(' · ')}</p>` : ''}
    <div class="actions"><button data-do="export" data-id="${sub.id}">Tải bài (Word)</button>${sub.payload.post.table ? `<button data-do="export-csv" data-id="${sub.id}">Tải bảng (CSV)</button>` : ''}<button data-do="revise">Sửa bài</button><button class="primary" data-do="close">Đóng</button></div>`;
}
function portfolioView() {
  const subs = allSubs();
  return `<p>Các phiên bản bạn đã nộp cho nhiệm vụ ${esc(CASE.role)}. Dữ liệu lưu trên trình duyệt này.</p>
    ${subs.length ? `<table class="eb-table"><thead><tr><th>Bản</th><th>Thời gian</th><th>Kết quả</th><th></th></tr></thead><tbody>${subs.slice().reverse().map(x => `<tr><td>Bản ${x.version}</td><td>${new Date(x.at).toLocaleString('vi-VN')}</td><td>${passCount(x) != null ? `${passCount(x)}/4 tiêu chí Đạt` : x.ai?.status === 'error' ? 'Chưa chấm AI' : 'Đang chấm'}</td><td><button class="link" data-do="version" data-id="${x.id}">Xem</button></td></tr>`).join('')}</tbody></table>` : '<p class="empty">Chưa có bài nộp. Hoàn thành nhiệm vụ và gửi đề xuất, bài làm sẽ tự lưu ở đây kèm nhận xét.</p>'}
    <div class="actions"><button data-do="reset">Chơi lại case</button><button class="primary" data-do="close">Đóng</button></div>`;
}
// Hộp giới thiệu 3 bước, cùng kiểu với Talent Acquisition. Nội dung lấy từ case.js:
// roleIntro = [nghề làm gì, vì sao quan trọng, việc trong nhiệm vụ]; companyIntro = [công ty, bối cảnh, việc được giao].
const INTRO_STEPS = [['intro-role', 'Vai trò'], ['intro-company', 'Về công ty'], ['intro-mode', 'Chế độ']];
const introStep = o => Math.max(0, INTRO_STEPS.findIndex(([id]) => id === o));
let introBusy = false;
function introView() {
  const step = introStep(overlay);
  const brand = /^NOVA\b/.test(CASE.company) ? 'NOVA' : CASE.company.split(' ').slice(-2).join(' ');
  const [does, why, task] = CASE.roleIntro, [about, context, assigned] = CASE.companyIntro;
  const lead = task.replace(/^Trong nhiệm vụ này, bạn /, 'Bạn ');
  const section = ([title, ...texts], i) => `<section><h2${i ? '' : ' id="intro-heading" tabindex="-1"'}>${esc(title)}</h2>${texts.map(t => `<p>${esc(t)}</p>`).join('')}</section>`;
  const body = [
    () => `<div class="intro-role">
        <div><p>Bạn sẽ vào vai</p><h1 id="intro-heading" tabindex="-1">${esc(CASE.role)}</h1><h2>${esc(CASE.company)}</h2>
        <p class="intro-meta">${esc(CASE.roleVi)} · ${esc(CASE.duration)}</p><p>${esc(lead)}</p></div>
        <div class="intro-badge-scene" aria-hidden="true"><div class="intro-badge"><strong${brand.length > 5 ? ' class="long"' : ''}>${esc(brand)}</strong><div class="intro-badge-photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2z"/></svg></div><i></i><i></i></div></div>
      </div>`,
    () => [[`Về ${CASE.company}`, about], ['Bối cảnh', context], ['Về vị trí này', does, why], ['Nhiệm vụ lần này', assigned]].map(section).join(''),
    () => `<h2 id="intro-heading" tabindex="-1">Bạn muốn trải nghiệm theo cách nào?</h2><p>Hai chế độ dùng chung nhiệm vụ và tiêu chí đánh giá, khác nhau ở mức hỗ trợ và áp lực trong lúc làm.</p>
      <div class="mode-options" role="radiogroup" aria-label="Chế độ trải nghiệm">${Object.entries(MODES).map(([id, m]) => `<button class="mode-option" role="radio" aria-checked="${s.mode === id}" data-do="mode" data-id="${id}"><strong>${m.label}</strong><span>${m.summary}</span><ul>${m.points.map(x => `<li>${x}</li>`).join('')}</ul></button>`).join('')}</div>${s.mode === 'self' ? caseX.minutes() : ''}${caseX.criteria(CASE.id)}`
  ][step]();
  const next = [['Về công ty', 'intro-company'], ['Chọn chế độ', 'intro-mode'], ['Bắt đầu nhiệm vụ', 'intro-enter']][step], locked = step === 2 && !s.mode;
  return `<nav class="intro-steps" aria-label="Giới thiệu nhiệm vụ">${INTRO_STEPS.map(([id, label], i) => `<button data-do="${id}" aria-current="${i === step ? 'step' : 'false'}"><span>${i + 1}</span> ${label}</button>`).join('')}</nav>
    <div class="intro-content">${body}</div>
    <div class="intro-footer">${locked ? '<p class="intro-hint">Chọn một chế độ để bắt đầu.</p>' : ''}<button class="primary" data-do="${next[1]}"${locked ? ' disabled' : ''}>${next[0]} <span aria-hidden="true">→</span></button></div>`;
}
// Chuyển bước giới thiệu: mờ nhanh rồi trượt nhẹ theo hướng đi, như Talent Acquisition.
async function goIntro(o) {
  if (introBusy || overlay === o) return;
  introBusy = true;
  try {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, forward = introStep(o) > introStep(overlay);
    if (!reduced) await fade([{ opacity: 1 }, { opacity: 0 }], { duration: 80, fill: 'forwards' });
    open(o);
    introBusy = false;
    modal.querySelector('#intro-heading')?.focus({ preventScroll: true });
    if (!reduced) await fade([{ opacity: 0, transform: `translateX(${forward ? 8 : -8}px)` }, { opacity: 1, transform: 'none' }], { duration: 120, easing: 'ease-out' });
  } finally { introBusy = false; }
}
// Không chờ quá 300 ms: trình duyệt ngừng cấp khung hình thì vẫn chuyển bước.
const fade = (frames, opts) => Promise.race([modal.querySelector('.intro-content').animate(frames, opts).finished.catch(() => {}), new Promise(r => setTimeout(r, 300))]);
function assistantView() {
  const tip = CASE.assistant[assistKey()];
  const guided = s.mode !== 'self';
  return `<p class="eyebrow">Chế độ ${esc(MODES[s.mode]?.label ?? 'Làm quen')} · ${esc(tip.title)}</p>
    ${guided ? `<ul class="assistant-tips">${tip.guided.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${tip.sample ? `<details class="assistant-sample"><summary>Xem phương án mẫu</summary><p>${esc(tip.sample)}</p></details>` : ''}`
      : `<p>Trong chế độ Thử sức, trợ lý không đưa đáp án. Hãy tự trả lời các câu hỏi sau:</p><ul class="assistant-tips">${tip.self.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`}
    <p class="eb-note">Muốn hỏi thêm? Bấm VaVi ở góc phải dưới.</p>`;
}

// ---------- Cầu nối cho công cụ hỗ trợ (case-tools.js): ngăn kéo dữ liệu, sổ nháp, đồng hồ ----------
const quickDataBtn = () => `<button type="button" class="ct-quick" data-ct="data" aria-haspopup="dialog">Xem nhanh dữ liệu</button>`;
window.caseTools = Object.assign(window.caseTools ?? {}, {
  id: CASE.id,
  mode: () => s.mode,
  dataHtml: () => CASE.sources.filter(src => src.id !== UI.write.quoteSource).map(src => `<section class="ct-src"><h3>${esc(src.title)}</h3><p class="ct-meta">${esc(src.meta)}</p>${sourceBody(src)}</section>`).join('')
});

// ---------- Chế độ bàn làm việc (desk) ----------
// Bật khi case.js khai báo CASE.ui.desk. Cùng state, cùng ràng buộc data-bind và cùng bài nộp với khung 6 bước,
// chỉ đổi cách trình bày: bàn làm việc → laptop → các ứng dụng như thật (Mail, ứng dụng nghiệp vụ, Planner, Chat).
const DESK = UI.desk ?? null;
if (DESK) {
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/workspace/desk.css'; document.head.append(l);
  document.body.classList.add('dk-page');
}
const DK_ICON = {
  mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
  app: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  board: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="11" rx="1"/><rect x="17" y="4" width="4" height="7" rx="1"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  back: '<path d="M15 5 8 12l7 7"/>',
  sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  clip: '<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  send: '<path d="m3 11 18-8-8 18-2-8z"/>',
  pin: '<path d="M9 3h6l-1 6 4 4H6l4-4z"/><path d="M12 13v8"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>'
};
const dkIcon = name => `<svg class="dk-ic" viewBox="0 0 24 24" aria-hidden="true">${DK_ICON[name] ?? DK_ICON.app}</svg>`;
const dkInitial = name => esc((String(name).replace(/\([^)]*\)/g, '').trim().split(/\s+/).pop()?.[0] ?? 'N').toUpperCase());
const dkClock = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' });
// Ứng dụng trên laptop, mỗi ứng dụng ứng với một bước của nhiệm vụ.
function dkApps() {
  const a = DESK.app, social = UI.write.preview !== 'email';
  return [
    ['brief', 'mail', 'NOVA Mail', `mail.${DESK.domain}/inbox`],
    ['data', DESK.appIcon ?? 'app', a.name, `${a.host}/${a.dataPath ?? 'reports'}`],
    ['evp', 'flag', a.flagTab ?? `${a.name} · Rà soát`, `${a.host}/${a.flagPath ?? 'review'}`],
    ['post', 'edit', social ? (DESK.composer ?? 'NOVA Social Studio') : 'NOVA Mail · Thư mới', social ? `studio.${DESK.domain}/compose` : `mail.${DESK.domain}/compose`],
    ['plan', 'board', 'NOVA Planner', `planner.${DESK.domain}/board`],
    ['handoff', 'chat', `Chat · ${CASE.managerShort}`, `chat.${DESK.domain}/${(CASE.managerShort.split(' ').pop() ?? 'team').toLowerCase()}`]
  ];
}
function dkStepIndex() { const n = nextStep(); return n ? TABS.findIndex(([id]) => id === n[0]) : TABS.length - 1; }

function deskScene() {
  const n = nextStep(), i = dkStepIndex();
  const cta = s.submission
    ? `<p class="dk-eyebrow">Đã gửi bàn giao</p><strong>Bài của bạn đã gửi cho ${esc(CASE.managerShort)}</strong><span>Xem nhận xét, sửa và nộp lại nếu cần.</span>`
    : `<p class="dk-eyebrow">Bước ${i + 1}/${TABS.length}</p><strong>${esc(n ? n[1] : `Gửi bàn giao cho ${CASE.managerShort}`)}</strong><i class="dk-progress" style="--p:${Math.round(TABS.filter(([id]) => done[id]()).length / TABS.length * 100)}%"></i>`;
  const unread = !s.read.mailSeen;
  return `<section class="dk-scene" aria-label="Bàn làm việc tại ${esc(CASE.company)}">
    <svg class="dk-art" viewBox="0 0 2048 731" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Bàn làm việc">
      <image href="/workspace/talent-acquisition-assets/office-pov.png" width="2048" height="731" preserveAspectRatio="none" aria-hidden="true"/>
      <g class="dk-target" role="button" tabindex="0" data-do="laptop" aria-label="Mở laptop">
        <path d="M806 398V120Q806 101 824 101H1258Q1276 101 1276 121L1278 398 1331 489Q1338 505 1320 507H771Q753 507 757 492Z"/>
        <text class="dk-label" x="1041" y="88">Laptop</text>
      </g>
      <g class="dk-target" role="button" tabindex="0" data-do="assistant" aria-label="Sổ tay gợi ý">
        <path d="M372 437 652 430 620 531 347 531Z"/>
        <text class="dk-label" x="500" y="415">Sổ tay gợi ý</text>
      </g>
      <g aria-hidden="true"><text class="dk-clock" x="562" y="374">${dkClock.format(new Date())}</text></g>
    </svg>
    ${unread ? `<div class="dk-notify"><button type="button" data-do="laptop" data-id="brief">${dkIcon('mail')}<span><small>${esc(CASE.brief.from)} · Email mới</small><b>${esc(CASE.brief.subject)}</b></span></button></div>` : ''}
    <div class="dk-cta${s.submission ? ' done' : ''}"><span class="dk-cta-icon">${dkIcon(s.submission ? 'chat' : 'app')}</span><div class="dk-cta-copy">${cta}</div>
      ${s.submission ? `<button class="primary" data-do="feedback">Xem kết quả →</button><button class="dk-ghost" data-do="laptop">Mở laptop</button>` : `<button class="primary" data-do="laptop">Mở laptop →</button>`}</div>
    <p class="dk-hint">Hạn gửi: <b>${esc(CASE.deadline)}</b> · Bấm vào laptop để bắt đầu làm việc.</p>
  </section>`;
}

function dkChrome(body) {
  const apps = dkApps(), cur = apps.find(([id]) => id === s.tab) ?? apps[0];
  return `<div class="dk-laptop" style="--dk-app:${esc(DESK.color ?? '#123a7a')}">
    <header class="dk-browser">
      <div class="dk-tabs" role="tablist" aria-label="Ứng dụng trên laptop">${apps.map(([id, ic, name], i) => `<button type="button" role="tab" class="dk-tab" data-do="tab" data-id="${id}" aria-selected="${s.tab === id}"><span class="dk-step ${done[id]() ? 'ok' : ''}">${done[id]() ? '✓' : i + 1}</span>${dkIcon(ic)}<span class="dk-tab-name">${esc(name)}</span></button>`).join('')}</div>
      <div class="dk-address"><button type="button" class="dk-iconbtn" data-do="desk" title="Về bàn làm việc">${dkIcon('back')}<span class="sr-only">Về bàn làm việc</span></button><div class="dk-url">${dkIcon('lock')}<span>${esc(cur[3])}</span></div>${quickDataBtn()}<button type="button" class="dk-desk" data-do="desk">Về bàn làm việc</button></div>
    </header>
    <div class="dk-screen" data-app="${s.tab}">${body}</div>
  </div>`;
}

// 1 · Hộp thư
function dkMails() {
  const list = [{ id: 'brief', from: CASE.brief.from, role: CASE.manager, subject: CASE.brief.subject, at: '08:45', body: CASE.brief.body, star: true }];
  if (EV && s.event?.shownAt) list.unshift({ id: 'event', from: EV.from, role: CASE.manager, subject: EV.subject, at: EV.at, body: EV.body, star: true });
  for (const [i, m] of (DESK.mails ?? []).entries()) list.push({ id: 'x' + i, from: m[0], role: m[1], subject: m[2], at: m[3], body: m[4] });
  return list;
}
function mailView() {
  const mails = dkMails(), sel = mails.find(m => m.id === (s.mailSel ?? 'brief')) ?? mails[0];
  return `<div class="dk-mail">
    <aside class="dk-folders"><button type="button" class="dk-compose" data-do="tab" data-id="post">${dkIcon('edit')} Thư mới</button>
      <ul><li class="on">Hộp thư đến <b>${mails.filter(m => !(s.mailRead ?? {})[m.id]).length || ''}</b></li><li>Có gắn sao</li><li>Đã gửi</li><li>Thư nháp</li></ul></aside>
    <ul class="dk-mlist" aria-label="Danh sách thư">${mails.map(m => `<li><button type="button" data-do="mail" data-id="${m.id}" class="${m.id === sel.id ? 'on' : ''} ${(s.mailRead ?? {})[m.id] ? '' : 'unread'}"><span class="dk-av">${dkInitial(m.from)}</span><span class="dk-mmeta"><b>${esc(m.from)}</b><span>${esc(m.subject)}</span><small>${esc(m.body[1] ?? m.body[0] ?? '')}</small></span><time>${esc(m.at)}</time></button></li>`).join('')}</ul>
    <article class="dk-read eb-mail" aria-live="polite"><h2>${esc(sel.subject)}</h2>
      <header><span class="dk-av lg">${dkInitial(sel.from)}</span><div><strong>${esc(sel.from)}</strong><small>${esc(sel.role)} · gửi tới Bạn</small></div><time>${esc(sel.at)}</time></header>
      <div class="dk-mbody">${sel.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      ${sel.id === 'brief' ? `<div class="dk-mactions"><button class="primary" data-do="tab" data-id="data">Mở ${esc(DESK.app.name)} →</button><button type="button" class="dk-ghost" data-do="tab" data-id="post">↩ Trả lời sau</button></div>${caseX.handoff(CASE.id)}${caseX.criteria(CASE.id)}` : ''}
      ${sel.id === 'event' ? `<div class="dk-mactions"><button class="primary" data-do="tab" data-id="handoff">Trả lời trong Chat →</button></div>` : ''}
    </article>
  </div>`;
}

// 2 · Ứng dụng nghiệp vụ: mỗi nguồn dữ liệu là một báo cáo / chứng từ / tệp
const COLS = 'ABCDEFGH';
function srcIcon(src) { return src.rows ? 'sheet' : src.quotes ? 'clip' : src.items ? 'chart' : 'doc'; }
function appSource(src) {
  if (src.rows) {
    const head = src.head ?? ['Kênh', 'Số liệu', 'Ghi chú'], w = Math.max(head.length, ...src.rows.map(r => r.length));
    return `<div class="dk-sheet"><div class="dk-fx"><b>fx</b><span>${esc(src.meta)}</span></div><div class="dk-grid-wrap"><table class="dk-grid"><thead><tr><th></th>${Array.from({ length: w }, (_, i) => `<th>${COLS[i]}</th>`).join('')}</tr></thead><tbody>
      <tr class="h"><th>1</th>${head.map(h => `<td>${esc(h)}</td>`).join('')}</tr>
      ${src.rows.map((r, i) => `<tr><th>${i + 2}</th>${r.map(c => `<td class="${/^[−\-+]?[\d.,]+\s*(%|đ|triệu|tỷ)?$/.test(String(c).trim()) ? 'num' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>${src.note ? `<p class="dk-sheetnote">${esc(src.note)}</p>` : ''}</div>`;
  }
  if (src.quotes) return `<div class="dk-files">${src.quotes.map(q => `<div class="dk-file"><span class="dk-fileic">${dkIcon('doc')}</span><div><strong>${esc(q.name)}</strong><small>${esc(q.role)}</small><p>${esc(q.text)}</p></div>${q.consent ? `<span class="tag ok">${esc(src.tags?.[0] ?? 'Được phép gửi')}</span>` : `<span class="tag warn">${esc(src.tags?.[1] ?? 'Không gửi ra ngoài')}</span>`}</div>`).join('')}${src.note ? `<p class="dk-sheetnote">${esc(src.note)}</p>` : ''}</div>`;
  return `<div class="dk-page-doc">${sourceBody(src)}</div>`;
}
function dataAppView() {
  const sel = CASE.sources.find(x => x.id === s.srcSel) ?? null;
  return `<div class="dk-app">
    ${dkAppBar()}
    <div class="dk-app-body">
      <nav class="dk-side" aria-label="Báo cáo và chứng từ"><p>${esc(DESK.app.section ?? 'Báo cáo & chứng từ')} <b>${readCount()}/${CASE.sources.length}</b></p>
        ${CASE.sources.map(x => `<button type="button" data-do="src" data-id="${x.id}" data-source="${x.id}" class="${sel?.id === x.id ? 'on' : ''}">${dkIcon(srcIcon(x))}<span><b>${esc(x.title)}</b><small>${esc(x.meta)}</small></span>${s.read[x.id] ? '<i class="dk-seen" aria-label="Đã xem">✓</i>' : '<i class="dk-new" aria-label="Chưa xem"></i>'}</button>`).join('')}</nav>
      <section class="dk-main">${errorBox('data')}${sel
        ? `<header class="dk-doc-head">${dkIcon(srcIcon(sel))}<div><h2>${esc(sel.title)}</h2><small>${esc(sel.meta)}</small></div></header>${appSource(sel)}`
        : `<div class="dk-empty">${dkIcon('search')}<h2>${esc(UI.tabs.data)}</h2><p>${esc(UI.dataLead)}</p><button class="primary" data-do="src" data-id="${CASE.sources[0].id}">Mở mục đầu tiên</button></div>`}
        <div class="dk-foot"><span>Đã xem ${readCount()}/${CASE.sources.length} mục</span><button class="primary" data-do="next" data-id="evp">Sang ${esc(UI.tabs.evp)} →</button></div>
      </section>
    </div>
  </div>`;
}
function dkAppBar() {
  return `<div class="dk-appbar"><span class="dk-logo">${dkIcon(DESK.appIcon ?? 'app')}</span><b>${esc(DESK.app.name)}</b><span class="dk-search">${dkIcon('search')}<span>${esc(DESK.app.search ?? 'Tìm kiếm…')}</span></span><span class="dk-me" title="Bạn">B</span></div>`;
}

// 3 · Rà soát: gắn cờ đúng các mục cần xử lý, ghi căn cứ như ghi chú trên phiếu
function flagView() {
  const n = chosen().length, F = DESK.flag ?? {};
  return `<div class="dk-app">${dkAppBar()}
    <section class="dk-main dk-flagmain">
      <header class="dk-doc-head">${dkIcon('flag')}<div><h2>${esc(F.title ?? UI.tabs.evp)}</h2><small>${esc(UI.pick.lead)}</small></div><span class="dk-counter ${n === PICK ? 'ok' : ''}">Đã gắn cờ ${n}/${PICK}</span></header>
      ${errorBox('evp')}
      <div class="dk-queue eb-pillars" role="list">
        <div class="dk-qhead" aria-hidden="true"><span>Mã</span><span>${esc(F.colItem ?? 'Mục')}</span><span>${esc(F.colMeta ?? 'Ghi nhận')}</span><span>${esc(F.colAction ?? 'Gắn cờ')}</span></div>
        ${CASE.pillars.map((p, i) => {
          const st = s.pillars[p.id] ?? {}, off = !st.on && n >= PICK, len = (st.evidence ?? '').trim().length;
          return `<div class="dk-qrow ${st.on ? 'on' : ''}" role="listitem">
            <span class="dk-qid">${esc(F.prefix ?? 'MỤC')}-${String(i + 1).padStart(2, '0')}</span>
            <span class="dk-qtext">${esc(p.label)}</span>
            <span class="dk-qmeta">${esc(p.meta ?? '')}</span>
            <label class="dk-flag"><input type="checkbox" data-bind="pillar" data-id="${p.id}" ${st.on ? 'checked' : ''} ${off ? 'disabled' : ''}><span>${dkIcon('flag')}${st.on ? 'Đã gắn' : 'Gắn cờ'}</span></label>
            ${st.on ? `<div class="dk-note"><label for="ev-${p.id}">${esc(F.noteLabel ?? 'Ghi chú căn cứ (có số liệu)')}</label><textarea id="ev-${p.id}" data-bind="evidence" data-id="${p.id}" rows="2" placeholder="${esc(UI.pick.placeholder)}">${esc(st.evidence ?? '')}</textarea><small class="${len >= MIN_EVIDENCE ? 'ok' : ''}">${len >= MIN_EVIDENCE ? '✓ Đủ căn cứ' : `Tối thiểu ${MIN_EVIDENCE} ký tự · đang có ${len}`}</small></div>` : ''}
          </div>`;
        }).join('')}
      </div>
      <div class="dk-foot"><span>${n < PICK ? `Gắn cờ thêm ${PICK - n} mục` : 'Đã đủ mục, kiểm tra ghi chú rồi sang bước sau'}</span><button class="primary" data-do="next" data-id="post">Sang ${esc(UI.tabs.post)} →</button></div>
    </section>
  </div>`;
}

// 4 · Soạn thư / bài đăng
function composeView() {
  const p = s.post, W = UI.write, social = W.preview !== 'email';
  const quotes = CASE.sources.find(x => x.id === W.quoteSource)?.quotes ?? [];
  const quote = quotes.find(q => q.id === p.quote);
  const toField = `<fieldset class="dk-to"><legend>${social ? 'Đăng lên' : 'Đến'}</legend><select data-bind="post-channel" aria-label="${esc(W.channelLegend)}"><option value="">${esc(W.channelLegend)}…</option>${CASE.postChannels.map(([id, label]) => `<option value="${id}" ${p.channel === id ? 'selected' : ''}>${esc(label)}</option>`).join('')}</select></fieldset>`;
  const editor = `<div class="dk-compose-win eb-form">
      <div class="dk-cw-head"><b>${social ? 'Tạo bài viết' : 'Thư mới'}</b><span>${esc(W.sender)}</span></div>
      ${toField}
      <label class="dk-subject"><span>${social ? 'Tiêu đề' : 'Tiêu đề'}</span><input data-bind="post-title" maxlength="120" value="${esc(p.title)}" placeholder="${esc(W.titlePlaceholder)}"></label>
      <div class="dk-toolbar cx-tools" role="toolbar" aria-label="Định dạng"><button type="button" data-do="fmt" data-id="bold"><b>B</b></button><button type="button" data-do="fmt" data-id="ul">• Danh sách</button><button type="button" data-do="fmt" data-id="ol">1. Đánh số</button>
        <label class="dk-attach">${dkIcon('clip')}<select data-bind="post-quote" aria-label="${esc(W.quoteLabel)}"><option value="">${social ? 'Trích đánh giá…' : 'Đính kèm tệp…'}</option>${quotes.map(q => `<option value="${q.id}" ${p.quote === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></label></div>
      <textarea class="dk-body" data-bind="post-body" rows="11" maxlength="2000" aria-label="${esc(W.bodyLabel)}" placeholder="${esc(W.bodyPlaceholder)}">${esc(p.body)}</textarea>
      ${quote ? `<div class="dk-chip">${dkIcon(social ? 'chat' : 'doc')}<span><b>${esc(quote.name)}</b><small>${esc(quote.role)}</small></span><button type="button" data-do="unquote" aria-label="Bỏ tệp đính kèm">×</button></div>` : ''}
      ${tableEditor()}
      <div class="dk-cw-foot"><small class="eb-count ${p.body.trim().length >= MIN_POST ? 'ok' : ''}">${p.body.trim().length}/${MIN_POST} ký tự tối thiểu</small><button class="primary" data-do="next" data-id="plan">${dkIcon('send')} ${social ? 'Lên lịch & sang Planner' : 'Lưu thư & sang Planner'}</button></div>
    </div>`;
  return `<div class="dk-composer ${social ? 'social' : 'mail'}">${errorBox('post')}<div class="dk-compose-grid">${editor}<aside class="dk-preview" aria-label="Xem trước">${social ? `<div class="dk-phone"><div class="dk-phone-bar">9:41</div>${postPreview()}</div>` : postPreview()}</aside></div></div>`;
}

// 5 · Planner: kéo việc vào kế hoạch, ghim chỉ số lên bảng theo dõi
function plannerView() {
  const pl = s.plan, P = UI.plan;
  const card = ([id, label]) => { const on = pl.channels.includes(id); return `<label class="dk-card ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-channel" value="${id}" ${on ? 'checked' : ''} ${!on && pl.channels.length >= MAX_CH ? 'disabled' : ''}><span>${esc(label)}</span><em>${on ? '✓ Trong kế hoạch' : '+ Đưa vào kế hoạch'}</em></label>`; };
  return `<div class="dk-planner"><div class="dk-appbar" style="--dk-app:#3c4a63"><span class="dk-logo">${dkIcon('board')}</span><b>NOVA Planner · ${esc(UI.tabs.plan)}</b><span class="dk-search">${dkIcon('search')}<span>Tìm việc, chỉ số…</span></span><span class="dk-me" title="Bạn">B</span></div>${errorBox('plan')}
    <div class="eb-plan">
      <fieldset class="dk-board"><legend>${esc(P.channelLegend)} <small>${pl.channels.length}/${MAX_CH}</small></legend>
        <div class="dk-cols"><div class="dk-col"><h3>Đề xuất <b>${CASE.planChannels.length - pl.channels.length}</b></h3>${CASE.planChannels.filter(([id]) => !pl.channels.includes(id)).map(card).join('')}</div>
        <div class="dk-col plan"><h3>Kế hoạch tuần này <b>${pl.channels.length}</b></h3>${pl.channels.map(id => card(CASE.planChannels.find(c => c[0] === id))).join('') || '<p class="dk-dropzone">Chọn việc ở cột bên trái để đưa vào kế hoạch</p>'}</div></div>
      </fieldset>
      <fieldset class="dk-dash"><legend>${esc(P.kpiLegend)} <small>Ghim ${pl.kpis.length}/${KPI_N}</small></legend>
        <div class="dk-widgets">${CASE.kpis.map(([id, label], i) => { const on = pl.kpis.includes(id); return `<label class="dk-widget ${on ? 'on' : ''}"><input type="checkbox" data-bind="plan-kpi" value="${id}" ${on ? 'checked' : ''} ${!on && pl.kpis.length >= KPI_N ? 'disabled' : ''}><span class="dk-wtitle">${esc(label)}</span><svg viewBox="0 0 100 30" aria-hidden="true"><polyline points="${[0, 1, 2, 3, 4, 5].map(x => `${x * 20},${22 - ((x * 7 + i * 5) % 14)}`).join(' ')}"/></svg><em>${dkIcon('pin')}${on ? 'Đã ghim' : 'Ghim lên bảng'}</em></label>`; }).join('')}</div>
        <label class="dk-target">${esc(P.targetLabel)}<input data-bind="plan-target" maxlength="160" value="${esc(pl.target)}" placeholder="${esc(P.targetPlaceholder)}"></label>
      </fieldset>
    </div>
    <div class="dk-foot"><span>Kế hoạch ${pl.channels.length}/${MAX_CH} việc · ${pl.kpis.length}/${KPI_N} chỉ số</span><button class="primary" data-do="next" data-id="handoff">Sang Chat với ${esc(CASE.managerShort)} →</button></div>
  </div>`;
}

// 6 · Chat bàn giao
function chatView() {
  const missing = TABS.slice(2, 5).filter(([id]) => !done[id]());
  const nEv = (s.event?.answer ?? '').trim().length;
  const me = (html, at = '') => `<div class="dk-msg me"><div class="dk-bubble">${html}</div>${at ? `<time>${at}</time>` : ''}</div>`;
  const boss = (html, at) => `<div class="dk-msg"><span class="dk-av">${dkInitial(CASE.managerShort)}</span><div><b>${esc(CASE.managerShort[0].toUpperCase() + CASE.managerShort.slice(1))}</b> <time>${esc(at)}</time><div class="dk-bubble">${html}</div></div></div>`;
  return `<div class="dk-chat">
    <aside class="dk-chatlist"><p>Trò chuyện</p><button type="button" class="on"><span class="dk-av">${dkInitial(CASE.managerShort)}</span><span><b>${esc(CASE.manager)}</b><small>Đang hoạt động</small></span></button><button type="button" disabled><span class="dk-av g">N</span><span><b>Nhóm ${esc(UI.topic)}</b><small>3 thành viên</small></span></button></aside>
    <form class="dk-thread eb-handoff" data-form="handoff" novalidate>
      <header><span class="dk-av">${dkInitial(CASE.managerShort)}</span><div><b>${esc(CASE.manager)}</b><small>${esc(CASE.handoff.subject)}</small></div></header>
      <div class="dk-msgs">
        ${boss(`Chị đã gửi email yêu cầu lúc sáng. Làm xong em nhắn chị kết quả ở đây nhé.`, '08:46')}
        ${me(`<div class="dk-sumcard"><b>Tóm tắt công việc</b><ul>
          <li><strong>${esc(UI.pick.summary)}:</strong> ${chosen().map(p => esc(p.label)).join(' · ') || '<em>chưa có</em>'}</li>
          <li><strong>${esc(UI.write.summary)}:</strong> ${s.post.title ? esc(s.post.title) : '<em>chưa có</em>'}</li>
          <li><strong>${esc(UI.plan.summaryChannels)}:</strong> ${s.plan.channels.map(id => esc(CASE.planChannels.find(c => c[0] === id)[1])).join('; ') || '<em>chưa chọn</em>'}</li>
          <li><strong>${esc(UI.plan.summaryKpis)}:</strong> ${s.plan.kpis.map(id => esc(CASE.kpis.find(c => c[0] === id)[1])).join('; ') || '<em>chưa chọn</em>'}</li></ul></div>`)}
        ${missing.length ? `<div class="eb-warning">Còn thiếu: ${missing.map(([id, label]) => `<button type="button" class="link" data-do="tab" data-id="${id}">${esc(label)}</button>`).join(', ')}.</div>` : ''}
        ${boss(esc(CASE.handoff.question), '13:30')}
        ${EV && s.event?.shownAt ? `${boss(`<b>${esc(EV.subject)}</b><br>${EV.body.map(esc).join('<br>')}`, EV.at)}
          <div class="dk-reply eb-event"><label for="eb-ev">${esc(EV.prompt)} <span aria-hidden="true">*</span></label>
            <textarea id="eb-ev" data-bind="event-answer" rows="3" maxlength="1000" aria-describedby="eb-ev-hint">${esc(s.event.answer ?? '')}</textarea>
            <small id="eb-ev-hint" class="${nEv >= EV_MIN ? 'ok' : ''}">${esc(EV.hint)} · ${nEv}/${EV_MIN} ký tự tối thiểu</small>
            ${errors.event ? `<p class="eb-error" role="alert">${esc(errors.event)}</p>` : ''}</div>` : ''}
      </div>
      <div class="dk-composebar"><label for="eb-rec">Khuyến nghị của em gửi ${esc(CASE.managerShort)} <span aria-hidden="true">*</span></label>
        <textarea id="eb-rec" data-bind="recommendation" rows="3" maxlength="1200" aria-describedby="eb-rec-hint" placeholder="Nhập tin nhắn…">${esc(s.recommendation)}</textarea>
        <small id="eb-rec-hint">${esc(CASE.handoff.hint)}</small>
        ${errors.handoff ? `<p class="eb-error" role="alert">${esc(errors.handoff)}</p>` : ''}
        <button type="submit" class="primary">${dkIcon('send')} ${s.submission ? 'Gửi phiên bản mới' : `Gửi cho ${esc(CASE.managerShort)}`}</button></div>
    </form>
  </div>`;
}
function deskRender() {
  if (s.atDesk !== false) return deskScene();
  const views = { brief: mailView, data: dataAppView, evp: flagView, post: composeView, plan: plannerView, handoff: chatView };
  return dkChrome(views[s.tab]());
}

// ---------- Giao diện riêng theo nghề (skin) ----------
// Case khai báo CASE.ui.skin = 'tên'; trang nạp /workspace/skins/<tên>.js trước engine, file đó đăng ký window.VVSkins[tên].
// Skin chỉ vẽ lại màn hình: vẫn dùng data-bind / data-do và các lớp kiểm tra lỗi của engine nên state, bài nộp và AI chấm không đổi.
const SKIN = UI.skin ? window.VVSkins?.[UI.skin] ?? null : null;
const M = SKIN ? {
  get s() { return s; }, CASE, UI, TABS, PICK, MAX_CH, KPI_N, MIN_EVIDENCE, MIN_POST, MIN_REC, EV, EV_MIN, esc,
  done, chosen, readCount, nextStep, errorBox, sourceBody, postPreview, tableEditor, quickDataBtn, eventMail,
  get errors() { return errors; }, save, render: () => render(), toast: (m, t) => window.vvToast?.(m, t ?? 'info'),
  handoffExtras: () => caseX.handoff(CASE.id) + caseX.criteria(CASE.id)
} : null;
if (SKIN) { document.body.classList.add('sk-page', `sk-${UI.skin}`); if (SKIN.css) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = SKIN.css; document.head.append(l); } }

// ---------- Render ----------
function render() {
  stagesBar();
  const views = { brief: briefView, data: dataView, evp: evpView, post: postView, plan: planView, handoff: handoffView };
  const focus = document.activeElement?.dataset?.bind ? { bind: document.activeElement.dataset.bind, id: document.activeElement.dataset.id, start: document.activeElement.selectionStart } : null;
  app.innerHTML = SKIN ? SKIN.render(M) : DESK ? deskRender() : `<div class="eb-app">${sidebar()}<section class="eb-main" aria-live="polite">${views[s.tab]()}</section></div>${taskBar()}`;
  applyMarks();
  SKIN?.after?.(M, app);
  if (DESK && s.atDesk === false && s.tab === 'handoff') { const m = app.querySelector('.dk-msgs'); if (m) m.scrollTop = m.scrollHeight; }
  window.caseTools?.refresh?.();
  if (focus) {
    const el = app.querySelector(`[data-bind="${focus.bind}"]${focus.id ? `[data-id="${focus.id}"]` : ''}`);
    if (el && el.type !== 'checkbox' && el.type !== 'radio') { el.focus(); try { el.setSelectionRange(focus.start, focus.start); } catch { /* select */ } }
  }
}
function renderModal() {
  if (!overlay) { if (modal.open) modal.close(); return; }
  if (overlay.startsWith('intro')) {
    modal.className = 'case-intro';
    modal.setAttribute('aria-labelledby', 'intro-heading');
    modal.innerHTML = introView();
    if (!modal.open) modal.showModal();
    return;
  }
  modal.removeAttribute('aria-labelledby');
  const titles = { feedback: `Phản hồi từ ${CASE.managerShort} · AI`, portfolio: 'Hồ sơ trải nghiệm', assistant: 'Trợ lý công việc', interview: `${CASE.managerShort[0].toUpperCase()}${CASE.managerShort.slice(1)} hỏi lại`, event: 'Email mới' };
  const body = { feedback: feedbackView, portfolio: portfolioView, assistant: assistantView, interview: interviewView, event: eventView }[overlay]();
  modal.className = overlay === 'feedback' || overlay === 'interview' ? 'wide' : '';
  modal.innerHTML = `<div class="modal-head"><h2>${esc(titles[overlay])}</h2><button data-do="close" aria-label="Đóng">×</button></div><div class="modal-body">${body}</div>`;
  if (!modal.open) modal.showModal();
}
function open(o) { overlay = o; renderModal(); }
modal.addEventListener('cancel', e => { if (overlay.startsWith('intro')) e.preventDefault(); });

// ---------- Sự kiện ----------
function goTab(id) { s.tab = id; if (DESK) s.atDesk = false; if (id === 'brief') s.read.brief = true; errors = {}; marks = {}; overlay = ''; renderModal(); save(); render(); scrollTo({ top: 0, behavior: 'smooth' }); caseX.pace.step(PACE_STEP[id] ?? 0); if (id === 'handoff') { maybeEvent(); if (s.event?.shownAt) render(); } }
document.addEventListener('click', e => {
  const el = e.target.closest('[data-do]');
  if (!el) return;
  const { do: action, id } = el.dataset;
  if (SKIN?.onAction?.(action, id, el, M)) return;
  switch (action) {
    case 'tab': goTab(id); return;
    case 'laptop': s.atDesk = false; s.read.mailSeen = true; if (id) { s.tab = id; s.mailSel = id; (s.mailRead ??= {})[id] = true; } save(); render(); scrollTo({ top: 0 }); return;
    case 'desk': s.atDesk = true; save(); render(); scrollTo({ top: 0 }); return;
    case 'mail': s.mailSel = id; (s.mailRead ??= {})[id] = true; if (id === 'brief') s.read.brief = true; save(); render(); return;
    case 'src': s.srcSel = id; s.read[id] = true; save(); render(); app.querySelector('.dk-main')?.scrollTo({ top: 0 }); return;
    case 'unquote': s.post.quote = ''; save(); render(); return;
    case 'next': {
      // Bấm "Sang bước sau": bước hiện tại chưa đủ thì giữ nguyên, tô đỏ ô thiếu và nói rõ thiếu gì.
      const list = issues(s.tab);
      if (!list.length) return goTab(id);
      marks = { [s.tab]: true }; render();
      const first = app.querySelector('.is-invalid');
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (first?.matches('input, textarea, select') ? first : first?.querySelector('input:not([disabled]), textarea, summary'))?.focus({ preventScroll: true });
      return;
    }
    case 'intro-role': case 'intro-company': case 'intro-mode': goIntro(action); return;
    case 'mode': s.mode = id; save(); renderModal(); stagesBar(); return;
    case 'intro-enter': s.introSeen = true; s.read.brief = true; if (!s.attemptId) startAttempt(); save(); overlay = location.hash === '#profile' ? 'portfolio' : ''; renderModal(); render(); return;
    case 'assistant': (s.assistUses ??= {})[assistKey()] = (s.assistUses[assistKey()] ?? 0) + 1; save(); open('assistant'); return;
    case 'feedback': viewVersion = null; open('feedback'); return;
    case 'portfolio': open('portfolio'); return;
    case 'workspace': case 'close': overlay = ''; renderModal(); return;
    case 'version': viewVersion = id; open('feedback'); return;
    case 'retry': if (s.submission) aiReview(s.submission); renderModal(); return;
    case 'fmt': formatBody(id); return;
    case 'table-add': s.post.table = { cells: [['Hạng mục', 'Giá trị'], ['', ''], ['', '']] }; save(); render(); app.querySelector('[data-id="1-0"]')?.focus(); return;
    case 'table-row': if (s.post.table.cells.length < 9) s.post.table.cells.push(s.post.table.cells[0].map(() => '')); save(); render(); return;
    case 'table-col': if (s.post.table.cells[0].length < 5) s.post.table.cells.forEach(r => r.push('')); save(); render(); return;
    case 'table-del': delete s.post.table; save(); render(); return;
    case 'interview': if (s.submission) startInterview(); return;
    case 'interview-send': gradeInterview(); return;
    case 'interview-redo': { const cur = iv(); if (cur) { cur.status = 'asking'; cur.result = null; save(); renderModal(); } return; }
    case 'copy-star': { const t = iv()?.result?.star_answer; if (t) navigator.clipboard?.writeText(t).then(() => window.vvToast?.('Đã sao chép câu trả lời mẫu.', 'success')); return; }
    case 'jump': jumpTo(id); return;
    case 'explain': {
      const c = s.submission?.ai?.review?.criteria.find(x => x.id === id);
      overlay = ''; renderModal();
      dispatchEvent(new CustomEvent('nova:ask', { detail: `Giải thích giúp mình tiêu chí “${el.dataset.title}” và nhận xét này: “${(c?.comment ?? '').slice(0, 220)}”. Mình nên xem lại dữ kiện nào?` }));
      return;
    }
    case 'export': case 'export-csv': { const sub = allSubs().find(x => x.id === id); if (sub) (action === 'export' ? exportDoc : exportCsv)(sub); return; }
    case 'revise': overlay = ''; renderModal(); s.tab = 'evp'; save(); render(); return;
    case 'reset': {
      const ask = window.vvConfirm
        ? window.vvConfirm({ title: 'Bắt đầu lại nhiệm vụ?', message: 'Bài đang làm sẽ được xoá. Các phiên bản đã nộp vẫn được giữ trong Hồ sơ trải nghiệm.', confirmLabel: 'Bắt đầu lại', tone: 'danger' })
        : Promise.resolve(confirm('Bắt đầu lại nhiệm vụ? Các phiên bản đã nộp vẫn được giữ trong Hồ sơ trải nghiệm.'));
      ask.then(ok => {
        if (!ok) return;
        restart(); renderModal(); render();
        window.vvToast?.('Đã bắt đầu lại nhiệm vụ.', 'success');
      });
      return;
    }
  }
});
document.addEventListener('toggle', e => {
  const src = e.target.closest?.('[data-source]');
  if (src && src.open && !s.read[src.dataset.source]) { s.read[src.dataset.source] = true; save(); stagesBar(); const nav = app.querySelector('.eb-nav'); if (nav) nav.outerHTML = sidebar(); app.querySelector('.eb-head p').textContent = `${UI.dataLead} Đã đọc ${readCount()}/${CASE.sources.length}.`; app.querySelector('.eb-task').outerHTML = taskBar(); }
}, true);
document.addEventListener('input', e => {
  const el = e.target, b = el.dataset.bind;
  if (!b) return;
  if (b === 'defend') { s.defend = el.value; save(); return; }
  if (b === 'iv-answer') { const cur = iv(); if (cur) { cur.answers[+el.dataset.id] = el.value; cur.error = ''; save(); } return; }
  const rerender = ['pillar', 'post-channel', 'plan-channel', 'plan-kpi', 'post-quote'].includes(b);
  if (b === 'pillar') { const p = (s.pillars[el.dataset.id] ??= {}); p.on = el.checked; }
  if (b === 'evidence') s.pillars[el.dataset.id].evidence = el.value;
  if (b === 'post-channel') s.post.channel = el.value;
  if (b === 'post-title') s.post.title = el.value;
  if (b === 'post-body') s.post.body = el.value;
  if (b === 'post-quote') s.post.quote = el.value;
  if (b === 'post-cell') { const [i, c] = el.dataset.id.split('-'); s.post.table.cells[i][c] = el.value; app.querySelector('.cx-tslot').innerHTML = tablePreview(); }
  if (b === 'plan-channel' || b === 'plan-kpi') { const list = b === 'plan-channel' ? s.plan.channels : s.plan.kpis; const i = list.indexOf(el.value); if (el.checked && i < 0) list.push(el.value); if (!el.checked && i >= 0) list.splice(i, 1); }
  if (b === 'plan-target') s.plan.target = el.value;
  if (b === 'recommendation') { s.recommendation = el.value; delete errors.handoff; }
  if (b === 'event-answer' && s.event) {
    s.event.answer = el.value; delete errors.event;
    const hint = app.querySelector('#eb-ev-hint'), n = el.value.trim().length;
    if (hint) { hint.textContent = `${EV.hint} · ${n}/${EV_MIN} ký tự tối thiểu`; hint.classList.toggle('ok', n >= EV_MIN); }
  }
  save();
  if (rerender || b === 'evidence' || b === 'post-title' || b === 'post-body') render(); else stagesBar();
});
let submitting = false;
document.addEventListener('submit', async e => {
  if (e.target.dataset.form !== 'handoff') return;
  e.preventDefault();
  errors = {};
  if (!done.evp()) errors.evp = UI.pick.error.replace('{min}', MIN_EVIDENCE);
  if (!done.post()) errors.post = UI.write.error.replace('{min}', MIN_POST);
  if (!done.plan()) errors.plan = UI.plan.error;
  if (EV && s.event?.shownAt && (s.event.answer ?? '').trim().length < EV_MIN) errors.event = `Trả lời phần “${EV.prompt}” (tối thiểu ${EV_MIN} ký tự) trước khi gửi.`;
  if (s.recommendation.trim().length < MIN_REC) errors.handoff = `Viết khuyến nghị cho ${CASE.managerShort} (tối thiểu ${MIN_REC} ký tự): việc ưu tiên, căn cứ và con số theo dõi.`;
  if (Object.keys(errors).length) {
    const first = ['evp', 'post', 'plan'].find(k => errors[k]);
    if (first && !errors.handoff && !errors.event) s.tab = first;
    render();
    (app.querySelector('.is-invalid') ?? (errors.event ? app.querySelector('#eb-ev') : null))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (submitting) return;
  submitting = true;
  const ok = await (caseX.confirmSubmit?.((s.history?.length ?? 0) + (s.submission ? 2 : 1)) ?? true);
  submitting = false;
  if (!ok) return;
  if (!s.attemptId) s.attemptId = window.vvNewId?.() ?? String(Date.now());
  const pace = caseX.pace.snapshot();
  const inAttempt = allSubs().filter(x => x.attemptId === s.attemptId).length;
  if (s.submission) (s.history ??= []).push(s.submission);
  const sub = { id: 'v' + Date.now(), version: (s.history?.length ?? 0) + 1, at: Date.now(), attemptId: s.attemptId, payload: structuredClone(payload()), ...(pace ? { pace } : {}) };
  s.submission = sub; save(); render();
  track(inAttempt ? 'mission_resubmitted' : 'mission_submitted', { version: sub.version, attempt_version: inAttempt + 1 });
  viewVersion = null; open('feedback');
  aiReview(sub);
});
// Vùng bấm trên ảnh bàn làm việc (role="button") dùng được bằng bàn phím.
document.addEventListener('keydown', e => {
  const el = e.target.closest?.('[role="button"][data-do]');
  if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
addEventListener('hashchange', () => { if (location.hash === '#profile' && s.introSeen) open('portfolio'); });

// VaVi đọc ngữ cảnh và gợi ý soạn sẵn qua hai hàm này.
window.novaContext = () => ({ page: 'workspace', mission: CASE.id, mode: s.mode || '', task: assistKey(), submitted: !!s.submission });
window.novaTips = () => {
  const k = assistKey(), tip = CASE.assistant[k];
  (s.assistUses ??= {})[k] = (s.assistUses[k] ?? 0) + 1; save();
  return s.mode === 'self' ? { label: `Câu hỏi định hướng · ${tip.title}`, items: tip.self } : { label: `Gợi ý · ${tip.title}`, items: tip.guided, sample: tip.sample };
};

// Nút "Làm lại từ đầu" cạnh "Quay lại Career Map" (feedback 18/11).
{
  const ret = $('.case-return'), box = document.createElement('div');
  box.className = 'case-actions';
  ret.replaceWith(box);
  box.innerHTML = `<button type="button" class="case-restart" data-do="reset"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4.5h4.5"/></svg>Làm lại từ đầu</button>`;
  box.append(ret);
}
// Đến từ nút Làm lại ở Career Map / Workspace / Hồ sơ (đã xác nhận ở trang trước).
if (location.hash === '#restart') {
  restart();
  history.replaceState(null, '', location.pathname + location.search);
  setTimeout(() => window.vvToast?.('Đã bắt đầu lại nhiệm vụ. Các bản đã nộp vẫn ở Hồ sơ trải nghiệm.', 'success'), 300);
}
// Mở lại một lượt đang làm (kể cả lượt kéo về từ tài khoản): báo mission_started nếu lượt đó chưa từng báo.
// analytics.js chỉ gửi một lần cho mỗi attempt_id nên mở lại nhiều lần không bị đếm trùng.
if (s.introSeen && s.attemptId) track('mission_started');
// Chế độ Thử sức: đồng hồ hạn chót + tin nhắn chen ngang (case-extras.js). Dừng khi đã nộp.
const PACE_STEP = { evp: 1, post: 2, plan: 3 };
caseX.pace.init({ id: CASE.id, manager: CASE.managerShort, minutes: CASE.minutes ?? 25, attempt: () => s.attemptId, active: () => s.mode === 'self' && !!s.introSeen && !s.submission });
// Chế độ chọn sẵn ở trang Thử công việc (?mode=guided|self): ghi vào lượt làm, không hỏi lại (20/12).
const MODE_Q = new URLSearchParams(location.search).get('mode');
if (MODE_Q && Object.hasOwn(MODES, MODE_Q) && s.mode !== MODE_Q) { s.mode = MODE_Q; save(); }
caseX.pace.step(PACE_STEP[s.tab] ?? 0);
render();
if (location.hash.startsWith('#result=') && s.introSeen) {
  viewVersion = decodeURIComponent(location.hash.slice(8));
  open('feedback');
}
else if (!s.introSeen) open('intro-role');
else if (!s.mode) open('intro-mode');
else if (location.hash === '#profile') open('portfolio');
else if (location.hash === '#result' && s.submission) open('feedback');
// Từ trang Ứng tuyển (vòng phỏng vấn): mở thẳng buổi trao đổi nếu bài đã có kết quả AI.
else if (location.hash === '#interview' && s.submission) { if (s.submission.ai?.status === 'done') startInterview(); else open('feedback'); }
else if (s.tab === 'handoff' && !s.submission && EV && !s.event?.shownAt) { maybeEvent(); render(); }
// Bài đã nộp nhưng tải lại trang khi đang chấm: chấm lại.
if (s.submission && (!s.submission.ai || s.submission.ai.status === 'pending')) aiReview(s.submission);
