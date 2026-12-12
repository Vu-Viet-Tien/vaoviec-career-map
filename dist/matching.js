// Flow 1 · Career Matching và Flow 2 · Career Simulation (tài liệu VAOVIEC_Flow_1_2, 12/12).
// Trang:
//   #/career-matching          INPUT (CV + Personal Background) → Profile Analysis → Personalized Career Map 3 nhánh
//   #/career-matching/<slug>   Career Details 5 phần: Why this career, Job Brief, Competency Matching, Career Opportunities, Try this career
//   #/trai-nghiem/<slug>       Flow 2: chọn mục đích (Career Exploration / Skill Development) → nhiệm vụ đề xuất
//   #/hanh-trinh?m=MISSION_x   Sau mô phỏng: Performance Evaluation, Competency Update, Career Reflection / Skill Progress, Next Steps
// Dữ liệu:
//   vaoviec-user-matching  { input: { bg }, analysis }   đồng bộ theo tài khoản (không chứa nguyên văn CV)
//   vaoviec-matching-cv    nguyên văn CV, chỉ lưu trên máy này
//   vaoviec-user-flow      { purpose: { MISSION_x: "explore" | "develop" } }
// Có thể bỏ qua Flow 1: trang #/trai-nghiem và #/hanh-trinh vẫn chạy khi chưa có kết quả Career Matching.
const flows = (() => {
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = v => String(v ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { window.vvToast?.("Trình duyệt không cho lưu dữ liệu.", "error"); } };
  const KEY = "vaoviec-user-matching", CV_KEY = "vaoviec-matching-cv", FLOW_KEY = "vaoviec-user-flow";
  const data = () => read(KEY, {});
  const put = patch => write(KEY, { ...data(), ...patch, updatedAt: Date.now() });
  const flow = () => read(FLOW_KEY, { purpose: {} });
  const setPurpose = (mid, p) => { const f = flow(); write(FLOW_KEY, { ...f, purpose: { ...(f.purpose ?? {}), [mid]: p }, updatedAt: Date.now() }); };

  const roleList = () => careerData.roles;
  const bySlug = slug => roleList().find(r => r.role_slug === slug);
  const groupsOf = s => window.mapX?.groupsOf(s) ?? [];
  const G = typeof SKILL_GROUPS !== "undefined" ? SKILL_GROUPS : [];
  const groupName = id => G.find(g => g[0] === id)?.[1] ?? id;
  const M = typeof MARKET_DATA !== "undefined" ? MARKET_DATA : { roles: {}, majorsByIndustry: {}, majorsByRole: {} };
  const majorsOf = role => M.majorsByRole?.[role.role_slug] ?? M.majorsByIndustry?.[role.industry_id] ?? [];
  const DRILLS = typeof PRACTICE !== "undefined" ? PRACTICE.drills : [];
  // Bài luyện ngắn ở #/luyen-tap luyện nhóm năng lực nào.
  const DRILL_GROUPS = { kpi: ["data", "marketing"], bang: ["data", "research", "finance"], email: ["writing", "comms"], ungvien: ["research", "people", "risk"], story: ["product", "writing"], phandoi: ["comms", "sales"] };
  const drillUrl = id => `#/luyen-tap?tab=ngan&bai=${encodeURIComponent(id)}`;

  // ---------- Personal Background: câu hỏi và trọng số sở thích ----------
  const LIKES = [
    ["people", "Con người: trò chuyện, hỗ trợ, kết nối", { ind: { HR: 3, OPS: 1 }, grp: { people: 2, comms: 2, sales: 1 } }],
    ["numbers", "Con số: tính toán, so sánh, tìm quy luật", { ind: { FIN: 2, DATA: 3 }, grp: { data: 3, finance: 2 } }],
    ["ideas", "Ý tưởng: nội dung, hình ảnh, thông điệp", { ind: { MKT: 3 }, grp: { marketing: 3, writing: 2 } }],
    ["flow", "Hàng hoá và quy trình: làm mọi thứ chạy trơn tru", { ind: { SC: 3, OPS: 2 }, grp: { supply: 3, process: 2 } }]
  ];
  const WORK = [
    ["persuade", "Thuyết phục, đàm phán, chốt thoả thuận", { ind: { OPS: 2 }, grp: { sales: 3, comms: 2 } }],
    ["dig", "Đào sâu dữ liệu để tìm nguyên nhân", { ind: { DATA: 2, FIN: 1 }, grp: { data: 2, research: 3 } }],
    ["write", "Viết và trình bày cho người khác hiểu", { ind: { MKT: 1, HR: 1 }, grp: { writing: 3, comms: 1 } }],
    ["plan", "Lên kế hoạch, sắp xếp, theo dõi tiến độ", { ind: { SC: 1, OPS: 1 }, grp: { process: 3, product: 1 } }],
    ["check", "Kiểm tra, đối chiếu để không sai sót", { ind: { FIN: 1 }, grp: { risk: 3, finance: 1 } }],
    ["build", "Cải tiến sản phẩm, công cụ số", { ind: { DATA: 1 }, grp: { product: 3 } }]
  ];
  const ENV = [
    ["stable", "Rõ quy trình, chính xác, ổn định", { ind: { FIN: 1 }, grp: { risk: 2, finance: 1, process: 1 } }],
    ["fast", "Nhịp nhanh, nhiều thử nghiệm", { ind: { MKT: 1, DATA: 1 }, grp: { marketing: 1, product: 2, data: 1 } }],
    ["social", "Gặp gỡ nhiều người, nhiều tương tác", { ind: { HR: 1, OPS: 1 }, grp: { sales: 2, people: 1, comms: 1 } }],
    ["money", "Gần với tài chính, đầu tư, doanh nghiệp", { ind: { FIN: 3 }, grp: { finance: 3, research: 1 } }]
  ];
  const YEARS = ["Năm 1", "Năm 2", "Năm 3", "Năm 4", "Mới tốt nghiệp"];

  // ---------- Bằng chứng từ mô phỏng (Flow 2 cập nhật hồ sơ) ----------
  // Kỹ năng có tiêu chí "Đạt" ở bất kỳ bản nộp nào = đã có minh chứng qua thực hành.
  function evidence() {
    const out = { skills: new Map(), groups: new Map(), byRole: new Map(), passedRoles: new Set(), done: [] };
    if (typeof missions === "undefined" || typeof missionInfo !== "function") return out;
    for (const role of roleList()) {
      const mission = role.mission_id && missions[role.mission_id];
      if (!mission) continue;
      const info = missionInfo(mission);
      const all = [...info.past, ...info.versions].filter(v => v.score);
      if (!all.length) continue;
      out.done.push({ role, mission, info, all });
      const best = Math.max(...all.map(v => v.score.pass));
      if (best >= 2) out.passedRoles.add(role.role_id);
      for (const v of all) for (const c of v.score.criteria) {
        const skill = SKILL_MAP?.[role.mission_id]?.[c.id];
        if (!c.ok || !skill || out.skills.has(skill)) continue;
        const src = `Mô phỏng ${role.role_name} · ${c.title}`;
        out.skills.set(skill, src);
        if (!out.byRole.has(role.role_id)) out.byRole.set(role.role_id, new Map());
        groupsOf(skill).forEach(g => {
          if (!out.groups.has(g)) out.groups.set(g, { skill, src });
          if (!out.byRole.get(role.role_id).has(g)) out.byRole.get(role.role_id).set(g, { skill, src });
        });
      }
    }
    return out;
  }

  // ---------- Profile Analysis dự phòng (không có AI) ----------
  function localAnalysis(cv, bg) {
    const text = [cv, bg.story].filter(Boolean).join("\n");
    const parts = text.split(/\n|•|·|;|(?<=[.!?])\s+|^\s*[-*]\s+/m).map(s => s.replace(/^[\s\-*•·]+/, "").trim()).filter(s => s.length >= 15 && s.length <= 240);
    const items = [];
    for (const p of parts) {
      const gs = groupsOf(p);
      if (!gs.length) continue;
      items.push({ source: cv && cv.includes(p) ? "CV" : "Background", kind: "Khác", text: p, competencies: gs.slice(0, 3).map(groupName), groups: gs.slice(0, 3) });
      if (items.length >= 10) break;
    }
    return { major: bg.major ?? "", year: bg.year ?? "", items, tools: [], ai: false };
  }

  // ---------- Career Matching ----------
  // Ngành gần nhau nhưng khác tên gọi giữa các trường.
  const MAJOR_ALIAS = { "kinh te doi ngoai": ["ngoai thuong", "kinh doanh quoc te"], "kinh te quoc te": ["ngoai thuong", "kinh doanh quoc te"], "thuong mai quoc te": ["ngoai thuong", "kinh doanh quoc te"], "logistics": ["logistics & quan ly chuoi cung ung"], "quan tri nhan su": ["quan tri nhan luc"], "tai chinh": ["tai chinh – ngan hang"], "ngan hang": ["tai chinh – ngan hang"], "ke toan": ["ke toan – kiem toan"], "kiem toan": ["ke toan – kiem toan"], "thong ke": ["toan – thong ke"], "khoa hoc may tinh": ["cong nghe thong tin"], "bao chi": ["truyen thong – bao chi"], "truyen thong": ["truyen thong – bao chi"], "quan he cong chung": ["truyen thong – bao chi", "marketing"] };
  // 1 = đúng nhóm ngành thường tuyển, 0.5 = cùng khối rộng (ví dụ "Kinh tế"), 0 = khác, null = chưa nhập ngành.
  const majorFit = (major, role) => {
    const m = norm(major);
    if (!m) return null;
    const mine = [m, ...Object.entries(MAJOR_ALIAS).filter(([k]) => m.includes(k)).flatMap(([, v]) => v)];
    let best = 0;
    for (const x of majorsOf(role)) {
      const y = norm(x);
      if (mine.some(a => a === y || a.includes(y) && y.split(" ").length >= 3 || y.includes(a) && a.length >= 5)) return 1;
      if (m.startsWith(y) || y.startsWith(m)) best = 0.5;
    }
    return best;
  };
  function interestWeights(bg) {
    const ind = {}, grp = {};
    const add = w => { for (const [k, v] of Object.entries(w.ind ?? {})) ind[k] = (ind[k] ?? 0) + v; for (const [k, v] of Object.entries(w.grp ?? {})) grp[k] = (grp[k] ?? 0) + v; };
    (bg.likes ?? []).forEach(id => { const x = LIKES.find(l => l[0] === id); if (x) add(x[2]); });
    (bg.work ?? []).forEach(id => { const x = WORK.find(l => l[0] === id); if (x) add(x[2]); });
    const env = ENV.find(l => l[0] === bg.env); if (env) add(env[2]);
    (bg.grow ?? []).forEach(g => { grp[g] = (grp[g] ?? 0) + 2; });
    return Object.keys(ind).length || Object.keys(grp).length ? { ind, grp } : null;
  }
  // Năng lực suy ra từ hồ sơ (Flow 1), chưa tính mô phỏng.
  function inferSkill(skill, items, strengths) {
    const gs = groupsOf(skill), key = norm(skill);
    const item = items.find(i => i.skills?.includes(skill) || [i.text, ...(i.competencies ?? [])].some(t => key.length > 4 && norm(t).includes(key)));
    if (item) return { skill, status: "inferred", src: item.text, from: item.source, comp: item.competencies };
    const self = gs.find(g => strengths.has(g));
    if (self) return { skill, status: "self", src: `Bạn tự nhận thế mạnh ${groupName(self)}` };
    const near = items.find(i => i.groups?.some(g => gs.includes(g)));
    return near ? { skill, status: "gap", near: near.text, groups: gs } : { skill, status: "gap", groups: gs };
  }
  function compute() {
    const d = data(), bg = d.input?.bg ?? {}, a = d.analysis, ev = evidence();
    if (!a || a.confirmed === false) return null;
    const items = a.items ?? [];
    const strengths = new Set(bg.strengths ?? []);
    const iw = interestWeights(bg);
    const raw = new Map();
    const out = roleList().map(role => {
      // Năng lực cốt lõi: đã kiểm chứng (mô phỏng) > suy luận từ hồ sơ > tự nhận diện > cần bổ sung.
      // Đã kiểm chứng: đúng tên kỹ năng đạt trong mô phỏng, hoặc cùng nhóm năng lực với tiêu chí đạt trong mô phỏng CỦA CHÍNH NGHỀ NÀY.
      // Suy luận từ hồ sơ: AI chọn đúng tên năng lực, hoặc tên năng lực xuất hiện trong mô tả trải nghiệm.
      // Chỉ cùng nhóm năng lực (với trải nghiệm hoặc mô phỏng nghề khác): có nền tảng gần, vẫn tính là cần bổ sung.
      const own = ev.byRole.get(role.role_id);
      const skills = role.required_skills.map(skill => {
        const gs = groupsOf(skill);
        const ver = ev.skills.has(skill) ? { skill, src: ev.skills.get(skill) } : own && gs.map(g => own.get(g)).find(Boolean);
        if (ver) return { skill, status: "verified", src: ver.src };
        const inf = inferSkill(skill, items, strengths);
        if (inf.status !== "gap" || inf.near) return inf;
        const sim = gs.map(g => ev.groups.get(g)).find(Boolean);
        return sim ? { ...inf, near: sim.src } : inf;
      });
      const cov = skills.reduce((s, x) => s + ({ verified: 1, inferred: 1, self: 0.5 }[x.status] ?? (x.near ? 0.3 : 0)), 0) / Math.max(1, skills.length);
      const mf = majorFit(a.major || bg.major, role);
      const profile = Math.round(100 * (0.8 * cov + 0.2 * (mf ?? 0.5)));
      const words = [role.role_name, role.role_name_vi, ...role.search_aliases].map(norm).filter(w => w.length >= 4);
      const hay = items.map(i => norm(i.text)).join(" | ");
      const direct = mf === 1 || ev.passedRoles.has(role.role_id) || words.some(w => hay.includes(w));
      if (iw) {
        const gs = role.required_skills.map(groupsOf);
        const sk = gs.reduce((s, g) => s + Math.max(0, ...g.map(x => iw.grp[x] ?? 0)), 0) / Math.max(1, gs.length);
        raw.set(role.role_id, (iw.ind[role.industry_id] ?? 0) * 1.2 + sk * 1.5);
      }
      return { role, skills, cov, profile, mf, direct };
    });
    const max = Math.max(0, ...raw.values());
    const grow = new Set(bg.grow ?? []);
    for (const x of out) {
      x.interest = iw && max > 0 ? Math.round((raw.get(x.role.role_id) ?? 0) / max * 100) : null;
      // Quy tắc chia nhánh: mỗi nghề chỉ thuộc một nhánh, xét Best-fit → Adjacent → Stretch.
      x.tier = x.profile >= 70 && x.direct ? "best"
        : x.profile >= 50 ? "adjacent"
        : x.profile >= 30 && (x.interest != null ? x.interest >= 60 : x.role.required_skills.some(s => groupsOf(s).some(g => grow.has(g)))) ? "stretch"
        : null;
      const demand = { "Cao": 2, "Trung bình": 1 }[M.roles?.[x.role.role_slug]?.demand] ?? 0;
      x.rank = x.profile * 0.6 + (x.interest ?? 50) * 0.4 + demand;
    }
    return { list: out.sort((p, q) => q.rank - p.rank), a, bg, ev, at: d.updatedAt };
  }
  const TIERS = [
    ["best", "Best-fit", "Những nghề tương thích cao với hồ sơ hiện tại."],
    ["adjacent", "Adjacent", "Những nghề có thể tận dụng năng lực chuyển đổi."],
    ["stretch", "Stretch", "Những nghề có thể hướng tới nếu phát triển thêm năng lực."]
  ];
  const tierName = t => TIERS.find(x => x[0] === t)?.[1] ?? "";
  const GOALS = [["find", "Tìm hướng nghề phù hợp"], ["intern", "Chuẩn bị thực tập, việc làm đầu tiên"], ["switch", "Chuyển sang lĩnh vực mới"], ["unsure", "Chưa xác định"]];
  // step: info (S02) → review (xác nhận dữ liệu gửi AI) → confirm (S03) → interest (S02b) → bản đồ (S04).
  const ui = { busy: false, error: "", step: null, more: {}, q: "", ind: "", sim: false, editing: null, adding: false };
  const SHARE_KEY = "vaoviec-user-share";

  // ---------- Flow 1 · trang chính ----------
  const el = () => document.querySelector("#matching");
  const chip = (name, id, on, type = "checkbox") => `<label class="cm-chip"><input type="${type}" name="${name}" value="${esc(id)}"${on ? " checked" : ""}><span>${esc(groupName(id))}</span></label>`;
  const opt = (name, list, sel, type = "checkbox") => list.map(([id, label]) => `<label class="cm-chip"><input type="${type}" name="${name}" value="${esc(id)}"${(Array.isArray(sel) ? sel.includes(id) : sel === id) ? " checked" : ""}><span>${esc(label)}</span></label>`).join("");
  const stepper = n => `<ol class="cm-stepper" aria-label="Các bước tạo hồ sơ">${["Thông tin", "Xác nhận", "Sở thích"].map((t, i) => `<li${i + 1 === n ? ' aria-current="step"' : ""}${i + 1 < n ? ' class="done"' : ""}><b>${i + 1}</b>${t}</li>`).join("")}</ol>`;
  const errorBox = () => ui.error ? `<p class="ap-error" role="alert">${esc(ui.error)}</p>` : "";
  // Gộp phần "Kinh nghiệm / dự án" + "Bạn đã trực tiếp làm gì" + trải nghiệm khác thành đoạn kể gửi cho AI.
  const storyOf = bg => [bg.exp && bg.did ? `${bg.exp}: ${bg.did}` : bg.exp || bg.did, bg.more].filter(Boolean).join("\n").slice(0, 1500);

  function infoHtml() {
    const d = data(), bg = d.input?.bg ?? {}, p = window.vv?.profile?.() ?? {};
    const cv = read(CV_KEY, "");
    const majors = [...new Set(roleList().flatMap(majorsOf))].sort((x, y) => x.localeCompare(y, "vi"));
    return `${stepper(1)}<form class="cm-form" data-cm-form="info" novalidate>
      <div class="cm-start">
        <section class="cm-box"><h2>Bắt đầu bằng CV</h2>
          <label class="cm-drop" data-cm-drop><input type="file" accept=".pdf,.txt" data-cm-file><strong>Kéo thả CV vào đây</strong><span>PDF hoặc TXT, tối đa 5 MB</span><span class="hub-btn" aria-hidden="true">Chọn tệp CV</span></label>
          <div class="ap-field"><label for="cm-cv">Hoặc dán nội dung CV</label><textarea id="cm-cv" name="cv" rows="6" maxlength="10000" placeholder="Ví dụ: Sinh viên năm 3 Kinh tế đối ngoại. Trưởng ban đối ngoại CLB, phụ trách tìm nhà tài trợ cho sự kiện 200 người...">${esc(cv)}</textarea></div>
          <p class="ref-note">Email và số điện thoại được che trước khi gửi đi. CV gốc chỉ lưu trên máy này.</p>
        </section>
        <section class="cm-box"><h2>Hoặc kể về trải nghiệm của bạn</h2>
          <div class="cm-grid2">
            <div class="ap-field"><label for="cm-major">Ngành học</label><input id="cm-major" name="major" list="cm-majors" maxlength="120" value="${esc(bg.major ?? p.major ?? "")}" placeholder="Ví dụ: Quản trị kinh doanh"><datalist id="cm-majors">${majors.map(m => `<option value="${esc(m)}">`).join("")}</datalist></div>
            <div class="ap-field"><label for="cm-year">Năm học</label><select id="cm-year" name="year"><option value="">Chọn</option>${YEARS.map(y => `<option${(bg.year ?? p.cohort) === y ? " selected" : ""}>${y}</option>`).join("")}</select></div>
          </div>
          <div class="ap-field"><label for="cm-exp">Kinh nghiệm / dự án</label><input id="cm-exp" name="exp" maxlength="160" value="${esc(bg.exp ?? "")}" placeholder="Ví dụ: Nghiên cứu thị trường trong cuộc thi"></div>
          <div class="ap-field"><label for="cm-did">Bạn đã trực tiếp làm gì?</label><input id="cm-did" name="did" maxlength="240" value="${esc(bg.did ?? "")}" placeholder="Ví dụ: Thiết kế khảo sát và phân tích kết quả"></div>
          <div class="ap-field"><label for="cm-more">Trải nghiệm khác <small>không bắt buộc</small></label><textarea id="cm-more" name="more" rows="3" maxlength="1200" placeholder="Việc làm thêm, CLB, cuộc thi, dự án môn học... mỗi dòng một trải nghiệm">${esc(bg.more ?? (bg.exp || bg.did ? "" : bg.story ?? ""))}</textarea></div>
        </section>
      </div>
      ${errorBox()}
      <div class="cm-foot"><a class="vv-btn vv-btn-ghost" href="#/career-map?linh-vuc">Bỏ qua, khám phá các lĩnh vực</a>${d.analysis ? '<button type="button" class="hub-link" data-cm-step="map">Huỷ</button>' : ""}<button class="hub-btn">Tiếp tục</button></div>
    </form>`;
  }
  // Xác nhận trước khi gửi cho AI (tab "chỗ tick đồng ý" mục 2): xem dữ liệu sắp gửi, Quay lại sửa / Đồng ý và phân tích.
  function reviewHtml() {
    const d = data(), bg = d.input?.bg ?? {}, cv = redact(read(CV_KEY, "")), story = storyOf(bg);
    const rows = [["Ngành học", bg.major], ["Năm học", bg.year], ["Trải nghiệm bạn kể", story]].filter(([, v]) => v);
    return `${stepper(1)}<section class="cm-box cm-review" aria-labelledby="cm-rv-h"><h2 id="cm-rv-h">Kiểm tra dữ liệu sắp gửi cho AI</h2>
      <p>VAOVIEC. gửi nội dung dưới đây tới <strong>Gemini của Google</strong> để trích xuất kinh nghiệm và chuyển thành năng lực có liên quan. Email và số điện thoại đã được che. Máy chủ VAOVIEC. không lưu nguyên văn CV; kết quả phân tích được lưu cùng hồ sơ của bạn và bạn sẽ kiểm tra lại ở bước sau.</p>
      <dl class="cm-sent">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
        ${cv ? `<div><dt>CV <small>${cv.length.toLocaleString("vi-VN")} ký tự</small></dt><dd><details><summary>${esc(cv.slice(0, 220))}${cv.length > 220 ? "…" : ""}</summary><pre>${esc(cv)}</pre></details></dd></div>` : ""}</dl>
      ${errorBox()}
      <div class="cm-foot"><button type="button" class="vv-btn vv-btn-ghost" data-cm-step="info">Quay lại sửa</button><a class="hub-link" href="#/dieu-khoan?muc=du-lieu" target="_blank" rel="noopener">Chính sách dữ liệu và AI</a><button type="button" class="hub-btn" data-cm="send" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang phân tích hồ sơ…" : "Đồng ý và phân tích"}</button></div>
      ${ui.busy ? '<div role="status"><p class="vv-skeleton-label">Đang đọc hồ sơ và nhận diện năng lực… thường mất 5–20 giây.</p><div class="vv-skeleton" aria-hidden="true"><i></i><i></i><i class="card"></i></div></div>' : ""}
    </section>`;
  }
  // S03: sửa từng kinh nghiệm; năng lực luôn ghi nguồn và trạng thái chưa kiểm chứng. Xác nhận xong mới matching.
  function confirmHtml() {
    const a = data().analysis, items = a.items ?? [];
    const comps = new Map();
    items.forEach((it, i) => (it.competencies ?? []).forEach(c => { if (!comps.has(c)) comps.set(c, { src: it.text, i }); }));
    const itemCard = (it, i) => ui.editing === i
      ? `<li class="cm-exp editing"><form data-cm-form="item" data-i="${i}"><label class="sr-only" for="cm-it-${i}">Sửa trải nghiệm</label><textarea id="cm-it-${i}" name="text" rows="3" maxlength="240">${esc(it.text)}</textarea><div class="cm-foot"><button type="button" class="hub-link" data-cm-item="cancel">Huỷ</button><button class="hub-btn">Lưu</button></div></form></li>`
      : `<li class="cm-exp"><div><span class="cm-src">${esc(it.source === "CV" ? "Từ CV" : it.kind === "Bạn thêm" ? "Bạn thêm" : "Từ thông tin bạn kể")}${it.kind && !["Khác", "Bạn thêm"].includes(it.kind) ? ` · ${esc(it.kind)}` : ""}</span><p>${esc(it.text)}</p></div><span class="cm-exp-act"><button type="button" class="hub-link" data-cm-item="edit" data-i="${i}">Sửa</button><button type="button" class="hub-link" data-cm-item="del" data-i="${i}" aria-label="Xoá trải nghiệm ${i + 1}">Xoá</button></span></li>`;
    return `${stepper(2)}<div class="cm-confirm">
      <section class="cm-box"><h2>Kinh nghiệm đã ghi nhận</h2>
        <p>${a.major ? `Ngành học: <strong>${esc(a.major)}</strong>${a.year ? ` · ${esc(a.year)}` : ""}. ` : ""}Sửa lại nếu hệ thống hiểu sai vai trò bạn thực sự đảm nhận.${a.ai ? "" : " Đây là bản phân tích nhanh theo từ khoá (AI chưa sẵn sàng), nên kiểm tra kỹ."}</p>
        ${items.length ? `<ol class="cm-exps">${items.map(itemCard).join("")}</ol>` : '<p class="vv-empty"><strong>Chưa nhận ra trải nghiệm nào.</strong><span>Thêm một trải nghiệm để kết quả sát hơn.</span></p>'}
        ${ui.adding ? `<form class="cm-exp editing" data-cm-form="add"><label for="cm-add">Trải nghiệm mới</label><textarea id="cm-add" name="text" rows="3" maxlength="240" placeholder="Ví dụ: Tổ chức sự kiện 200 người cho CLB, phụ trách hậu cần"></textarea><div class="cm-foot"><button type="button" class="hub-link" data-cm-item="cancel">Huỷ</button><button class="hub-btn">Thêm</button></div></form>` : items.length < 12 ? '<button type="button" class="vv-btn vv-btn-ghost" data-cm-item="add">+ Thêm kinh nghiệm</button>' : ""}
        ${a.tools?.length ? `<p class="cm-tools">Công cụ, ngoại ngữ: ${a.tools.map(esc).join(", ")}</p>` : ""}
      </section>
      <section class="cm-box"><h2>Năng lực có liên quan</h2>
        ${comps.size ? `<ul class="cm-comps">${[...comps].slice(0, 12).map(([c, x]) => `<li><strong>${esc(c)}</strong><span>Suy luận từ: ${esc(x.src.length > 80 ? x.src.slice(0, 78) + "…" : x.src)}</span><em>Chưa kiểm chứng</em></li>`).join("")}</ul>` : '<p class="cm-none">Chưa có năng lực nào được suy luận.</p>'}
        <p class="ref-note"><em>Các năng lực được suy luận từ kinh nghiệm, chưa được kiểm chứng qua thực hành.</em></p>
        <div class="cm-foot"><button type="button" class="vv-btn vv-btn-ghost" data-cm-step="info">Quay lại sửa thông tin</button><button type="button" class="hub-btn" data-cm="confirm" ${ui.editing != null || ui.adding ? "disabled" : ""}>Xác nhận và tiếp tục</button></div>
      </section>
    </div>`;
  }
  // S02b: chọn nhiều hoạt động, một môi trường, một mục tiêu; không chọn sẵn; được bỏ qua.
  function interestHtml() {
    const bg = data().input?.bg ?? {};
    const q = (title, hint, body) => `<div class="cm-q"><p class="cm-ql">${title}${hint ? ` <small>${hint}</small>` : ""}</p><div class="cm-chips">${body}</div></div>`;
    return `${stepper(3)}<form class="cm-form cm-box" data-cm-form="interest"><h2>Sở thích và mục tiêu</h2><p>Dùng để tính Interest Match, tách riêng với mức đáp ứng năng lực. Bạn có thể bỏ qua bước này.</p>
      ${q("Hoạt động bạn thích", "chọn nhiều", opt("likes", LIKES, bg.likes ?? []) + opt("work", WORK, bg.work ?? []))}
      ${q("Môi trường làm việc mong muốn", "chọn một", opt("env", [...ENV, ["", "Chưa xác định"]], bg.env ?? null, "radio"))}
      ${q("Mục tiêu hiện tại", "chọn một", opt("goalType", GOALS, bg.goalType ?? null, "radio"))}
      <div class="ap-field"><label for="cm-goal">Mục tiêu cụ thể <small>không bắt buộc</small></label><input id="cm-goal" name="goal" maxlength="400" value="${esc(bg.goal ?? "")}" placeholder="Ví dụ: làm trong mảng xuất nhập khẩu hoặc tư vấn sau khi ra trường"></div>
      <details class="cm-more"${(bg.strengths ?? []).length || (bg.grow ?? []).length ? " open" : ""}><summary>Thế mạnh và năng lực muốn phát triển <small>không bắt buộc</small></summary>
        ${q("Thế mạnh bạn tự nhận diện", "", G.map(([id]) => chip("strengths", id, (bg.strengths ?? []).includes(id))).join(""))}
        ${q("Năng lực bạn muốn phát triển thêm", "", G.map(([id]) => chip("grow", id, (bg.grow ?? []).includes(id))).join(""))}</details>
      <div class="cm-foot"><button type="button" class="vv-btn vv-btn-ghost" data-cm="skip-interest">Bỏ qua bước này</button><button class="hub-btn">Xem bản đồ dành cho bạn</button></div>
    </form>`;
  }

  const statusLabel = { verified: "Đã kiểm chứng qua mô phỏng", inferred: "Suy luận từ hồ sơ", self: "Tự nhận diện", gap: "Cần bổ sung" };
  const industryLabel = role => (typeof industryTabs !== "undefined" && industryTabs[role.industry_id]) || role.industry_group;
  // Một dòng lý do ngắn trên thẻ nghề (S04).
  function reason(x) {
    const p = x.skills.find(s => s.status === "verified") ?? x.skills.find(s => s.status === "inferred");
    if (p?.status === "verified") return `Đã thể hiện ${p.skill} trong mô phỏng.`;
    if (p) return `Trải nghiệm của bạn gần với ${p.skill}.`;
    if (x.mf === 1) return "Ngành học của bạn thường được tuyển cho nghề này.";
    const gap = x.skills.find(s => s.status === "gap");
    return gap ? `Cần tìm hiểu thêm ${gap.skill}.` : "Có năng lực chuyển đổi từ hồ sơ của bạn.";
  }
  function card(x) {
    const ok = x.skills.filter(s => s.status !== "gap").length;
    return `<li><a class="cm-card" href="#/career-matching/${esc(x.role.role_slug)}">
      <strong>${esc(x.role.role_name)}</strong><span class="cm-vi">${esc(x.role.role_name_vi)} · ${esc(industryLabel(x.role))}</span>
      <span class="cm-reason">${esc(reason(x))}</span>
      <span class="cm-meta">${ok}/${x.skills.length} năng lực cốt lõi đã có${x.role.simulation_status === "available" ? ' · <b class="cm-sim">Có mô phỏng</b>' : ""}</span>
      <span class="cm-meters"><span title="Mức độ tương thích của học vấn, kinh nghiệm và năng lực hiện tại với nghề">Profile ${x.profile}%</span>${x.interest != null ? `<span title="Mức độ tương thích với sở thích và mong muốn cá nhân">Interest ${x.interest}%</span>` : ""}</span>
      <span class="cm-go">Xem nghề và lý do →</span>
    </a></li>`;
  }
  function analysisHtml(r) {
    const items = r.a.items ?? [];
    return `<details class="pr-block cm-analysis"><summary><h2>Hồ sơ đã xác nhận</h2><span>${items.length} trải nghiệm${r.ev.done.length ? ` · ${r.ev.done.length} mô phỏng` : ""}</span></summary>
      <p>${r.a.major ? `Ngành học: <strong>${esc(r.a.major)}</strong>${r.a.year ? ` · ${esc(r.a.year)}` : ""}. ` : ""}Hệ thống chuyển các trải nghiệm thành năng lực có liên quan.</p>
      ${items.length ? `<ol class="cm-items">${items.map(i => `<li><span class="cm-src">${esc(i.source === "CV" ? "Từ CV" : i.kind === "Bạn thêm" ? "Bạn thêm" : "Từ thông tin bạn kể")}${i.kind && !["Khác", "Bạn thêm"].includes(i.kind) ? ` · ${esc(i.kind)}` : ""}</span><p>${esc(i.text)}</p><span class="cm-arrow" aria-hidden="true">↓</span><div class="cm-comp">${(i.competencies ?? []).map(c => `<span>${esc(c)}</span>`).join("")}</div></li>`).join("")}</ol>` : ""}
      ${r.a.tools?.length ? `<p class="cm-tools">Công cụ, ngoại ngữ: ${r.a.tools.map(esc).join(", ")}</p>` : ""}
      ${r.ev.skills.size ? `<p class="cm-tools">Đã kiểm chứng qua ${r.ev.done.length} mô phỏng: ${[...r.ev.skills.keys()].slice(0, 8).map(esc).join(", ")}${r.ev.skills.size > 8 ? "…" : ""}</p>` : ""}
      <p class="ref-note"><em>Các năng lực được suy luận từ kinh nghiệm, chưa được kiểm chứng qua thực hành.</em> <button type="button" class="hub-link" data-cm-step="confirm">Sửa kinh nghiệm</button></p></details>`;
  }
  const rulesHtml = () => `<details class="cm-rules" open><summary>Quy tắc phân nhóm Best-fit / Adjacent / Stretch</summary>
      <div class="cm-scroll"><table class="cm-table"><thead><tr><th>Nhánh</th><th>Profile Match</th><th>Điều kiện bổ sung</th></tr></thead><tbody>
        <tr><td>Best-fit</td><td>Từ 70% trở lên</td><td>Có ít nhất một liên hệ trực tiếp với nghề: ngành học thường được tuyển, hồ sơ có trải nghiệm đúng nghề, hoặc đã đạt từ 2 tiêu chí trong mô phỏng của nghề</td></tr>
        <tr><td>Adjacent</td><td>Từ 50% (gồm cả nghề từ 70% nhưng chưa có liên hệ trực tiếp)</td><td>Đáp ứng chủ yếu nhờ năng lực chuyển đổi</td></tr>
        <tr><td>Stretch</td><td>Từ 30% đến dưới 50%</td><td>Interest Match từ 60%, hoặc nghề cần năng lực bạn muốn phát triển. Hồ sơ thiếu dữ liệu không tự động xếp Stretch.</td></tr>
      </tbody></table></div>
      <ul class="cm-list"><li>Mỗi nghề chỉ thuộc một nhánh: xét lần lượt Best-fit, Adjacent rồi Stretch, nên không có chồng lấn.</li><li>Profile Match = 80% mức đáp ứng năng lực cốt lõi + 20% mức phù hợp ngành học. Năng lực có minh chứng (CV, trải nghiệm, mô phỏng) tính 1; tự nhận diện tính 0,5; chỉ có nền tảng gần tính 0,3.</li><li>Interest Match tính từ sở thích, loại việc và môi trường bạn chọn. Market Outlook chỉ dùng để sắp thứ tự trong cùng nhánh.</li></ul>
      <p class="ref-note">Phần trăm không phải xác suất thành công hay mức phù hợp nghề đã được kiểm chứng. Ngưỡng là đề xuất ban đầu, sẽ hiệu chỉnh khi có dữ liệu thực tế.</p>
    </details>`;
  // Công tắc chia sẻ hồ sơ với nhà tuyển dụng (tab "chỗ tick đồng ý" mục 3): mặc định tắt, dùng chung trạng thái ở mọi nơi.
  const shareOn = () => !!read(SHARE_KEY, {})?.on;
  function shareToggle() {
    const on = shareOn(), signed = typeof readAccount === "function" && !!readAccount()?.id;
    return `<div class="cm-share"><button type="button" role="switch" aria-checked="${on}" class="cm-switch" data-cm="share" aria-labelledby="cm-share-l" aria-describedby="cm-share-d"><i aria-hidden="true"></i></button>
      <div><strong id="cm-share-l">Chia sẻ hồ sơ với nhà tuyển dụng</strong><p id="cm-share-d">Cho phép nhà tuyển dụng đối tác xem hồ sơ tuyển dụng của bạn để liên hệ về cơ hội phù hợp.</p>
      <small>${on ? "Đang bật cho nhóm đối tác. " : ""}Chỉ chia sẻ hồ sơ tuyển dụng đã lập; bài vừa làm và điểm AI không tự được gửi.${on && !signed ? " Đăng nhập để lựa chọn này gắn với tài khoản của bạn." : ""} <a href="#/dieu-khoan?muc=chia-se">Họ thấy những gì?</a></small></div></div>`;
  }
  function mapHtml(r) {
    const inds = [...new Set(r.list.filter(x => x.tier).map(x => x.role.industry_id))];
    const q = norm(ui.q);
    const keep = x => (!q || norm(`${x.role.role_name} ${x.role.role_name_vi} ${x.role.search_aliases.join(" ")}`).includes(q)) && (!ui.ind || x.role.industry_id === ui.ind) && (!ui.sim || x.role.simulation_status === "available");
    const shown = TIERS.map(([t, label, desc]) => {
      const all = r.list.filter(x => x.tier === t && keep(x)), n = ui.more[t] ? all.length : 4;
      return `<div class="cm-tier cm-${t}"><h3><span class="cm-tag-tier">${label}</span> <small>${all.length} nghề</small></h3><p>${desc}</p>
        ${all.length ? `<ol class="cm-cards">${all.slice(0, n).map(card).join("")}</ol>${all.length > 4 ? `<button type="button" class="hub-link" data-cm-more="${t}">${ui.more[t] ? "Thu gọn" : `Xem thêm ${all.length - 4} nghề`}</button>` : ""}` : `<p class="cm-none">${q || ui.ind || ui.sim ? "Không có nghề nào khớp bộ lọc." : t === "best" ? "Chưa có nghề nào đủ điều kiện. Bổ sung trải nghiệm hoặc làm một mô phỏng để có thêm minh chứng." : "Chưa có nghề nào trong nhánh này."}</p>`}</div>`;
    }).join("");
    return `<section class="pr-block cm-mapsec" aria-labelledby="cm-map-h"><h2 id="cm-map-h" class="sr-only">Nghề dành cho bạn</h2>
      <div class="cm-views"><div class="vv-seg" role="group" aria-label="Cách xem"><button type="button" aria-pressed="true">Dành cho bạn</button><a href="#/career-map">Tất cả nghề</a><button type="button" data-cm="mapview">Xem bản đồ</button></div>
        <details class="cm-update"><summary class="vv-btn vv-btn-ghost">Cập nhật hồ sơ</summary><div><button type="button" data-cm-step="info">Sửa thông tin và CV</button><button type="button" data-cm-step="confirm">Sửa kinh nghiệm đã ghi nhận</button><button type="button" data-cm-step="interest">Sửa sở thích và mục tiêu</button></div></details></div>
      <div class="cm-filter"><label class="sr-only" for="cm-q">Tìm nghề</label><input id="cm-q" type="search" placeholder="Tìm nghề…" value="${esc(ui.q)}" data-cm-filter="q">
        <label class="sr-only" for="cm-ind">Lĩnh vực</label><select id="cm-ind" data-cm-filter="ind"><option value="">Mọi lĩnh vực</option>${inds.map(i => `<option value="${esc(i)}"${ui.ind === i ? " selected" : ""}>${esc((typeof industryTabs !== "undefined" && industryTabs[i]) || i)}</option>`).join("")}</select>
        <label class="cm-chip"><input type="checkbox" data-cm-filter="sim"${ui.sim ? " checked" : ""}><span>Có mô phỏng</span></label></div>
      ${fallbackHtml(r)}<div class="cm-tiers">${shown}</div>
      ${rulesHtml()}</section>`;
  }
  // Phase 0: cả ba nhánh đều trống thì không để người dùng đứng yên. Gợi ý nghề nên thử tiếp theo lĩnh vực đã làm
  // và nói rõ còn thiếu gì để vào nhánh Adjacent (hồ sơ khớp từ 50%) hoặc Best-fit (từ 70% và có minh chứng trực tiếp).
  function fallbackHtml(r) {
    if (r.list.some(x => x.tier)) return "";
    const tried = new Set(r.ev.done.map(x => x.role.industry_id));
    const pool = r.list.filter(x => !tried.size || tried.has(x.role.industry_id));
    const picks = [...pool.filter(x => x.role.simulation_status === "available"), ...pool].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
    if (!picks.length) return "";
    const missing = x => { const gap = x.skills.filter(k => k.status === "gap").slice(0, 2).map(k => k.skill); return `Hồ sơ khớp ${Math.round(x.profile)}%, cần từ 50% để vào Adjacent.${gap.length ? ` Còn thiếu minh chứng: ${gap.map(esc).join(", ")}.` : ""}`; };
    return `<div class="cm-fallback" role="region" aria-labelledby="cm-fb-h"><h3 id="cm-fb-h">Nghề nên thử tiếp</h3>
      <p>Chưa nghề nào đủ điều kiện vào ba nhánh bên dưới${tried.size ? ", nên mình gợi ý theo lĩnh vực bạn đã thử" : ""}. Làm thêm một mô phỏng hoặc bổ sung trải nghiệm vào hồ sơ để Career Map chính xác hơn.</p>
      <ol class="cm-cards">${picks.map(x => `<li><a class="cm-card cm-fbcard" href="#/career-matching/${esc(x.role.role_slug)}"><strong>${esc(x.role.role_name)}</strong><small>${esc(x.role.industry_group)}${x.role.simulation_status === "available" ? " · Có mô phỏng" : ""}</small><span class="cm-reason">${missing(x)}</span></a></li>`).join("")}</ol></div>`;
  }
  function render() {
    const parts = location.hash.split("?")[0].split("/");
    // Refactor Khám phá 12/12: Career Details cũ của Flow 1 chuyển thành cửa sổ chi tiết trên Bản đồ nghề nghiệp.
    if (parts[2]) { location.replace(`#/roles/${encodeURIComponent(decodeURIComponent(parts[2]))}?chi-tiet`); return; }
    // #/career-matching?buoc=info|review|confirm|interest: mở thẳng một bước (nút "Cập nhật hồ sơ" trên Bản đồ nghề nghiệp).
    const want = new URLSearchParams(location.hash.split("?")[1] ?? "").get("buoc");
    if (want) { ui.step = ["info", "review", "confirm", "interest"].includes(want) ? want : null; ui.error = ""; history.replaceState(null, "", "#/career-matching"); }
    const d = data(), a = d.analysis;
    let step = ui.step ?? (!a ? "info" : a.confirmed === false ? "confirm" : "map");
    if ((step === "confirm" || step === "interest") && !a) step = "info";
    if (step === "review" && !d.input) step = "info";
    const r = step === "map" ? compute() : null;
    if (step === "map" && !r) step = "info";
    // Kết quả không còn hiện thành ba cột ở đây: chuyển về Bản đồ nghề nghiệp, lựa chọn "Dành cho bạn".
    if (step === "map") { location.replace("#/career-map?for-you"); return; }
    const head = step === "map"
      ? `<div class="hub-hero cm-head"><h1>Nghề dành cho bạn</h1><p class="hub-lead">Đề xuất để khám phá, dựa trên thông tin bạn đã xác nhận${r.ev.done.length ? ` và ${r.ev.done.length} mô phỏng bạn đã làm` : ""}. Cập nhật ${new Date(r.at || Date.now()).toLocaleDateString("vi-VN")}.</p></div>`
      : `<div class="hub-hero cm-head"><h1>${{ info: "Tạo hồ sơ nền tảng", review: "Tạo hồ sơ nền tảng", confirm: "Xác nhận thông tin của bạn", interest: "Sở thích và mục tiêu" }[step]}</h1><p class="hub-lead">${{ info: "Tải CV hoặc kể vài trải nghiệm. Có thể bỏ qua và chọn nghề để thử ngay.", review: "Kiểm tra trước khi gửi cho AI phân tích.", confirm: "Kiểm tra thông tin trước khi dùng để đề xuất nghề.", interest: "Giúp đề xuất sát với điều bạn muốn. Không bắt buộc." }[step]}</p></div>`;
    el().innerHTML = head + (step === "map" ? `${mapHtml(r)}${shareToggle()}${analysisHtml(r)}` : { info: infoHtml, review: reviewHtml, confirm: confirmHtml, interest: interestHtml }[step]());
  }

  // ---------- Flow 1 · Career Details ----------
  function whyList(x, r) {
    const out = [];
    if (x.mf === 1) out.push(`Ngành <strong>${esc(r.a.major || r.bg.major)}</strong> nằm trong nhóm ngành thường tuyển cho nghề này.`);
    const proofs = x.skills.filter(s => s.status === "inferred" || s.status === "verified").slice(0, 3);
    proofs.forEach(s => out.push(s.status === "verified" ? `Bạn đã thể hiện <strong>${esc(s.skill)}</strong> trong ${esc(s.src)}.` : `Trải nghiệm “${esc(s.src)}” cho thấy năng lực gần với <strong>${esc(s.skill)}</strong>.`));
    const iw = interestWeights(r.bg);
    if (iw && (iw.ind[x.role.industry_id] ?? 0) >= 2) out.push(`Bạn chọn sở thích gần với lĩnh vực ${esc(x.role.industry_group)}.`);
    const grow = (r.bg.grow ?? []).filter(g => x.role.required_skills.some(s => groupsOf(s).includes(g)));
    if (grow.length) out.push(`Nghề cần ${grow.map(g => esc(groupName(g))).join(", ")}, đúng năng lực bạn muốn phát triển.`);
    if (r.bg.goal) out.push(`Mục tiêu bạn ghi: “${esc(r.bg.goal)}”.`);
    return out.length ? out : ["Nghề có một số năng lực cốt lõi gần với hồ sơ của bạn."];
  }
  function gapTasks(skill, role) {
    const gs = groupsOf(skill), tasks = [];
    const mid = role.mission_id && missions[role.mission_id] ? role.mission_id : null;
    if (mid && Object.values(SKILL_MAP?.[mid] ?? {}).some(s => groupsOf(s).some(g => gs.includes(g)))) tasks.push({ label: `Mô phỏng ${role.role_name}`, url: rolePathFor(role, true) });
    const dr = DRILLS.find(d => (DRILL_GROUPS[d.id] ?? []).some(g => gs.includes(g)));
    if (dr) tasks.push({ label: `Bài ngắn: ${dr.name} (${dr.mins} phút)`, url: drillUrl(dr.id) });
    return tasks;
  }
  const rolePathFor = (role, flow2) => flow2 ? `#/trai-nghiem/${role.role_slug}` : `#/roles/${role.role_slug}`;
  function competencyHtml(x) {
    const have = x.skills.filter(s => s.status !== "gap"), gap = x.skills.filter(s => s.status === "gap");
    return `<div class="cm-two">
      <div><h4>Năng lực đã có phù hợp</h4>${have.length ? `<ul class="cm-list">${have.map(s => `<li><strong>${esc(s.skill)}</strong> <span class="cm-tag ${s.status}">${statusLabel[s.status]}</span><small>${esc(s.status === "inferred" ? `${s.from === "CV" ? "CV" : "Bạn kể"}: ${s.src}` : s.src)}</small></li>`).join("")}</ul>` : '<p class="cm-none">Chưa nhận ra năng lực nào trong hồ sơ.</p>'}</div>
      <div><h4>Năng lực cần bổ sung</h4>${gap.length ? `<ol class="cm-list">${gap.map((s, i) => `<li><strong>${esc(s.skill)}</strong>${i < 2 ? ' <span class="cm-tag gap">Ưu tiên</span>' : ""}<small>${s.near ? `Có nền tảng gần: ${esc(s.near.replace(/[.\s]+$/, ""))}. Chưa đủ minh chứng cho đúng năng lực này.` : "Còn thiếu minh chứng."}${gapTasks(s.skill, x.role).map(t => ` <a href="${esc(t.url)}">${esc(t.label)}</a>`).join(" ·")}</small></li>`).join("")}</ol>` : '<p class="cm-none">Bạn đã có minh chứng cho mọi năng lực cốt lõi trong dữ liệu.</p>'}</div>
    </div>`;
  }
  function renderDetail(slug) {
    const role = bySlug(slug);
    if (!role) { el().innerHTML = `<div class="hub-hero"><h1>Không tìm thấy nghề</h1><p class="hub-lead"><a href="#/career-matching">Quay lại Career Map của bạn</a></p></div>`; return; }
    const r = compute();
    if (!r) { location.replace("#/career-matching"); return; }
    const x = r.list.find(y => y.role === role);
    const mission = role.simulation_status === "available" && missions[role.mission_id];
    const related = role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(Boolean);
    const sec = (n, title, body) => `<section class="cm-sec"><h3><span>${n}</span>${title}</h3>${body}</section>`;
    el().innerHTML = `<nav class="vv-crumbs" aria-label="Breadcrumb"><a href="#/career-matching">Personalized Career Map</a><span aria-hidden="true">/</span><span>Career Details</span></nav>
      <div class="hub-hero cm-dhead"><h1>${esc(role.role_name)}</h1><p class="hub-lead">${esc(role.role_name_vi)} · ${esc(role.function)}</p>
        <p class="cm-meters">${x.tier ? `<span class="cm-tier-badge cm-${x.tier}">${tierName(x.tier)}</span>` : '<span class="cm-tier-badge">Ngoài danh sách đề xuất</span>'}<span>Profile Match ${x.profile}%</span>${x.interest != null ? `<span>Interest Match ${x.interest}%</span>` : ""}</p></div>
      ${sec("01", "Why this career?", `<ul class="cm-list">${whyList(x, r).map(t => `<li>${t}</li>`).join("")}</ul>`)}
      ${sec("02", "Job Brief", `<p>${esc(role.role_description)}</p><div class="cm-two"><div><h4>Nhiệm vụ chính</h4><ul class="cm-list">${role.daily_tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div><div><h4>Công cụ thường dùng</h4><ul class="cm-list">${role.common_tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div>`)}
      ${sec("03", "Competency Matching", `<p>Đối chiếu yêu cầu năng lực của công việc với hồ sơ của bạn.</p>${competencyHtml(x)}`)}
      ${sec("04", "Career Opportunities", `${(role.reference_titles ?? []).length ? `<p><strong>Chức danh tương ứng:</strong> ${role.reference_titles.map(esc).join(", ")}</p>` : ""}<p><strong>Lĩnh vực làm việc:</strong> ${esc(role.industry_group)} · ${esc(role.function)}</p>${role.experience_note ? `<p class="ref-note">${esc(role.experience_note)}</p>` : ""}${window.mapX?.marketHtml(role) ?? ""}${related.length ? `<h4>Lộ trình và nghề liên quan</h4><div class="related">${related.map(y => `<a class="text-link" href="#/career-matching/${esc(y.role_slug)}">${esc(y.role_name)}</a>`).join("")}</div>` : ""}<p><a class="hub-link" href="#/roles/${esc(role.role_slug)}">Xem trang nghề đầy đủ và nguồn tham khảo →</a></p>`)}
      ${sec("05", "Try this career", mission ? `<p>Trải nghiệm nhiệm vụ thực tế để hiểu nghề và kiểm chứng năng lực của bản thân.</p><a class="hub-btn" href="#/trai-nghiem/${esc(role.role_slug)}">Trải nghiệm công việc →<small>Chuyển sang Flow 2</small></a>` : `<p>Nghề này chưa có mô phỏng. Bạn vẫn có thể luyện các năng lực còn thiếu bằng bài ngắn ở trên, hoặc đề xuất để nhóm VAOVIEC. ưu tiên xây mô phỏng.</p>${window.mapX?.voteHtml(role) ?? ""}`)}`;
    if (!mission) window.mapX?.loadCount(role.role_slug);
  }

  // ---------- Flow 2 · chọn mục đích trải nghiệm ----------
  function gapsFor(role) {
    const r = compute();
    if (r) return r.list.find(x => x.role === role).skills.filter(s => s.status === "gap").map(s => s.skill);
    const ev = evidence();
    return role.required_skills.filter(s => !ev.skills.has(s) && !groupsOf(s).some(g => ev.groups.has(g)));
  }
  const practiceDone = () => new Set((read("vaoviec-user-practice", {}).drills ?? []).map(d => d.id));
  function taskDone(t) { return t.kind === "drill" ? practiceDone().has(t.id) : !!(missions[t.mid] && missionInfo(missions[t.mid]).everSubmitted); }
  function taskState(t) {
    if (t.kind === "drill") return practiceDone().has(t.id) ? ["done", "Đã làm"] : ["new", "Chưa làm"];
    const st = missions[t.mid] ? missionInfo(missions[t.mid]).status : "new";
    return st === "submitted" ? ["done", "Đã nộp"] : st === "progress" ? ["progress", "Đang làm"] : ["new", "Chưa làm"];
  }
  const playable = () => roleList().filter(r => r.simulation_status === "available" && missions[r.mission_id]);
  // S07: thẻ nhiệm vụ hiển thị kỹ năng, thời lượng, loại bài, lý do đề xuất, trạng thái.
  function taskCard(t, i, role) {
    const [st, stLabel] = taskState(t);
    const skills = (t.gap?.length ? t.gap : t.focus ?? []).slice(0, 3);
    const own = t.kind === "mission" && t.mid === role?.mission_id;
    return `<li class="cm-task"><div>
        ${skills.length ? `<p class="cm-skilltags">${skills.map(s => `<span>${esc(s)}</span>`).join("")}</p>` : ""}
        <strong>${i != null ? `<span class="cm-tnum">Task ${String(i + 1).padStart(2, "0")}</span> ` : ""}${esc(t.title)}</strong>
        <p class="cm-tmeta">${esc([t.mins, t.kind === "drill" ? "Bài ngắn" : "Nhiệm vụ đầy đủ", t.why].filter(Boolean).join(" / "))}</p></div>
      <span class="cm-state ${st}">${stLabel}</span>
      <a class="hub-btn" href="${esc(t.url)}"${own ? ` data-cm-start="${esc(role.mission_id)}"` : ""}>${t.kind === "drill" ? "Luyện ngay" : st === "progress" ? "Tiếp tục" : own ? "Xem nhiệm vụ" : "Xem nghề"}</a></li>`;
  }
  function tasksFor(role, purpose) {
    const mid = role.mission_id, mission = missions[mid];
    const crit = Object.entries(SKILL_MAP?.[mid] ?? {});
    const list = [];
    if (purpose === "explore") {
      list.push({ kind: "mission", title: mission.caseName, mins: mission.duration, why: "Nhiệm vụ đặc trưng của nghề", focus: crit.map(([, s]) => s), url: workspacePath(mission, role), mid });
      role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(y => y?.simulation_status === "available" && missions[y.mission_id]).slice(0, 2)
        .forEach(y => list.push({ kind: "mission", title: `${y.role_name}: ${missions[y.mission_id].caseName}`, mins: missions[y.mission_id].duration, why: "Nghề gần để so sánh", focus: Object.values(SKILL_MAP?.[y.mission_id] ?? {}).slice(0, 2), url: `#/trai-nghiem/${y.role_slug}`, mid: y.mission_id }));
      return list;
    }
    const gaps = gapsFor(role);
    const gapGroups = new Set(gaps.flatMap(groupsOf));
    const covered = crit.filter(([, s]) => groupsOf(s).some(g => gapGroups.has(g)));
    const gapHit = gaps.filter(s => groupsOf(s).some(g => covered.some(([, c]) => groupsOf(c).includes(g)))).slice(0, 2);
    list.push({ kind: "mission", title: mission.caseName, mins: mission.duration, why: gapHit.length ? `Chưa có minh chứng về ${gapHit[0]}` : "Nhiệm vụ của nghề", focus: (covered.length ? covered : crit).map(([, s]) => s), gap: gapHit, url: workspacePath(mission, role), mid });
    const used = new Set();
    for (const skill of gaps) {
      const dr = DRILLS.find(d => !used.has(d.id) && (DRILL_GROUPS[d.id] ?? []).some(g => groupsOf(skill).includes(g)));
      if (!dr) continue;
      used.add(dr.id);
      list.push({ kind: "drill", title: dr.name, mins: `${dr.mins} phút`, why: `Gap: ${skill}`, gap: [skill], url: drillUrl(dr.id), id: dr.id });
      if (list.length >= 4) break;
    }
    return list;
  }
  // Toàn bộ thư viện: nhiệm vụ của nghề này trước, rồi các nghề khác, rồi bài ngắn.
  function allTasks(role) {
    const ms = playable().sort((a, b) => (b === role) - (a === role) || (b.industry_id === role.industry_id) - (a.industry_id === role.industry_id))
      .map(y => ({ kind: "mission", title: y === role ? missions[y.mission_id].caseName : `${y.role_name}: ${missions[y.mission_id].caseName}`, mins: missions[y.mission_id].duration, why: y === role ? "Nhiệm vụ của nghề này" : industryLabel(y), focus: Object.values(SKILL_MAP?.[y.mission_id] ?? {}).slice(0, 2), url: y === role ? workspacePath(missions[y.mission_id], y) : `#/trai-nghiem/${y.role_slug}`, mid: y.mission_id }));
    const ds = DRILLS.map(d => ({ kind: "drill", title: d.name, mins: `${d.mins} phút`, why: (DRILL_GROUPS[d.id] ?? []).map(groupName).join(", "), url: drillUrl(d.id), id: d.id }));
    return [...ms, ...ds];
  }
  // #/trai-nghiem không kèm nghề: chọn nghề để thử (cho phép bỏ qua Flow 1).
  function renderPicker(box) {
    const r = data().analysis ? compute() : null;
    const rank = new Map(r?.list.map((x, i) => [x.role, { i, tier: x.tier }]) ?? []);
    const list = playable().sort((a, b) => r ? rank.get(a).i - rank.get(b).i : a.industry_id.localeCompare(b.industry_id));
    box.innerHTML = `<div class="hub-hero cm-head"><h1>Thử công việc</h1><p class="hub-lead">Chọn một nghề để trải nghiệm nhiệm vụ thực tế. Không cần làm Career Matching trước.</p></div>
      ${r ? "" : '<p class="cm-banner">Chưa biết chọn nghề nào? <a href="#/career-map?for-you">Tìm nghề phù hợp với bạn</a> trước, hoặc cứ thử một nghề bên dưới.</p>'}
      <ul class="cm-picks">${list.map(role => {
        const m = missions[role.mission_id], [st, stLabel] = taskState({ kind: "mission", mid: role.mission_id }), tier = rank.get(role)?.tier;
        return `<li><a class="cm-card" href="#/trai-nghiem/${esc(role.role_slug)}"><strong>${esc(role.role_name)}</strong><span class="cm-vi">${esc(role.role_name_vi)} · ${esc(industryLabel(role))}</span>
          <span class="cm-reason">${esc(m.caseName)}</span><span class="cm-meta">${esc(m.duration)}${tier ? ` · <b class="cm-tag-tier cm-${tier}">${tierName(tier)}</b>` : ""}</span>
          <span class="cm-state ${st}">${stLabel}</span><span class="cm-go">Chọn nghề này →</span></a></li>`;
      }).join("")}</ul>`;
  }
  function renderTry(slug) {
    const box = document.querySelector("#journey");
    if (!slug) return renderPicker(box);
    const role = bySlug(slug);
    if (!role) { box.innerHTML = `<div class="hub-hero"><h1>Không tìm thấy nghề</h1><p class="hub-lead"><a href="#/trai-nghiem">Chọn nghề để thử</a></p></div>`; return; }
    const mission = role.simulation_status === "available" && missions[role.mission_id];
    const purpose = flow().purpose?.[role.mission_id] ?? "";
    const noFlow1 = !compute();
    const head = `<nav class="vv-crumbs" aria-label="Breadcrumb"><a href="#/trai-nghiem">Thử công việc</a><span aria-hidden="true">/</span><a href="${noFlow1 ? `#/roles/${esc(role.role_slug)}` : `#/career-matching/${esc(role.role_slug)}`}">${esc(role.role_name)}</a><span aria-hidden="true">/</span><span>Trải nghiệm</span></nav>
      <div class="hub-hero cm-head"><h1>${purpose && !ui.pickPurpose ? "Nhiệm vụ cho mục tiêu của bạn" : `Trải nghiệm ${esc(role.role_name)}`}</h1><p class="hub-lead">${purpose && !ui.pickPurpose ? `${esc(role.role_name)} / ${purpose === "explore" ? "Khám phá công việc" : "Phát triển năng lực"}` : "Bạn muốn trải nghiệm với mục đích gì?"}</p></div>`;
    if (!mission) {
      const alt = role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(y => y?.simulation_status === "available");
      box.innerHTML = `${head}<p>Nghề này chưa có mô phỏng.</p>${window.mapX?.voteHtml(role) ?? ""}${alt.length ? `<p>Nghề gần đã có mô phỏng: ${alt.map(y => `<a class="hub-link" href="#/trai-nghiem/${esc(y.role_slug)}">${esc(y.role_name)}</a>`).join(" · ")}</p>` : ""}`;
      window.mapX?.loadCount(role.role_slug);
      return;
    }
    const opts = [
      ["explore", "Career Exploration", "Khám phá công việc", "Tôi muốn trải nghiệm công việc này để hiểu rõ hơn về nghề và xác định liệu mình có muốn theo đuổi hay không.", "Đề xuất các task điển hình, bao phủ những nhiệm vụ đặc trưng của nghề.", "Hiểu nghề và khám phá mức độ hứng thú, khả năng của bản thân."],
      ["develop", "Skill Development", "Phát triển năng lực", "Tôi muốn theo đuổi nghề này và phát triển thêm những kỹ năng cần thiết để đáp ứng yêu cầu công việc.", `Đề xuất các task dựa trên năng lực hiện tại và Skill Gaps${noFlow1 ? " theo năng lực cốt lõi của nghề" : " từ Flow 1"}.`, "Rèn luyện kỹ năng, cải thiện năng lực và tích lũy minh chứng."]
    ];
    if (!purpose || ui.pickPurpose) {
      box.innerHTML = `${head}
        <div class="cm-purpose" role="radiogroup" aria-label="Mục đích trải nghiệm">${opts.map(([id, en, vi, need, logic, focus]) => `<button type="button" role="radio" aria-checked="${purpose === id}" class="cm-pcard${purpose === id ? " on" : ""}" data-cm-purpose="${id}" data-mid="${esc(role.mission_id)}">
          <strong>${en}</strong><span class="cm-vi">${vi}</span><span class="cm-need">“${need}”</span><span class="cm-logic"><b>Logic đề xuất</b>${logic}</span><span class="cm-logic"><b>Trọng tâm</b>${focus}</span></button>`).join("")}</div>
        <p class="ref-note">Mục đích quyết định thứ tự nhiệm vụ và phần kết quả được ưu tiên, không phải độ khó. Đổi mục đích bất cứ lúc nào mà không mất bài nháp.</p>
        ${noFlow1 ? `<p class="ref-note cm-skip">Bạn chưa tạo hồ sơ nền tảng. <a href="#/career-matching">Tạo hồ sơ nền tảng</a> để đề xuất sát với bạn hơn.</p>` : ""}`;
      return;
    }
    const lib = ui.lib === "all" ? "all" : "pick";
    const tasks = lib === "all" ? allTasks(role) : tasksFor(role, purpose);
    box.innerHTML = `${head}
      <div class="cm-views"><div class="vv-seg" role="group" aria-label="Thư viện nhiệm vụ"><button type="button" data-cm-lib="pick" aria-pressed="${lib === "pick"}">Được gợi ý</button><button type="button" data-cm-lib="all" aria-pressed="${lib === "all"}">Tất cả nhiệm vụ</button></div>
        <button type="button" class="vv-btn vv-btn-ghost" data-cm="purpose-change">Đổi mục đích</button></div>
      ${noFlow1 && purpose === "develop" ? `<p class="ref-note cm-skip">Skill Gaps đang tính theo năng lực cốt lõi của nghề vì bạn chưa tạo hồ sơ nền tảng. <a href="#/career-matching">Tạo hồ sơ nền tảtching</a> để gợi ý sát hồ sơ hơn.</p>` : ""}
      <ol class="cm-tasklist">${tasks.map((t, i) => taskCard(t, lib === "pick" ? i : null, role)).join("")}</ol>
      <p class="ref-note">Dùng chung thư viện nhiệm vụ cho cả hai mục đích. Khi vào nhiệm vụ, bạn chọn <strong>Làm quen</strong> (có hướng dẫn: kiến thức nền, hướng dẫn từng bước, gợi ý) hoặc <strong>Thử sức</strong> (tự thực hiện theo yêu cầu và tài liệu). Chế độ không phụ thuộc mục đích.</p>
      <p><a class="hub-link" href="#/hanh-trinh?m=${esc(role.mission_id)}">Xem kết quả và hồ sơ năng lực sau nhiệm vụ →</a></p>`;
  }

  // ---------- Flow 2 · sau khi hoàn thành Simulation ----------
  const LEVELS = ["Rất hứng thú", "Khá hứng thú", "Muốn tìm hiểu thêm", "Chưa phù hợp với mình"];
  const MATRIX = [
    ["good-low", "Làm tốt, ít hứng thú", "Cân nhắc tính phù hợp về lâu dài"],
    ["good-high", "Làm tốt, hứng thú cao", "Ưu tiên khám phá sâu hơn"],
    ["weak-low", "Chưa tốt, ít hứng thú", "Cân nhắc trải nghiệm nghề khác"],
    ["weak-high", "Chưa tốt, hứng thú cao", "Tiếp tục phát triển năng lực"]
  ];
  function renderJourney() {
    const box = document.querySelector("#journey");
    const ev = evidence();
    const q = new URLSearchParams(location.hash.split("?")[1] ?? "");
    const ts = v => typeof v.at === "number" ? v.at : Date.parse(v.at) || 0;
    const done = ev.done.sort((a, b) => Math.max(...b.all.map(ts)) - Math.max(...a.all.map(ts)));
    const cur = done.find(x => x.role.mission_id === q.get("m")) ?? done[0];
    const r = compute();
    const head = `<div class="hub-hero"><p class="cm-eyebrow">UPDATED CAREER PROFILE</p><h1>Hành trình nghề nghiệp</h1><p class="hub-lead">Hồ sơ năng lực được cập nhật sau mỗi nhiệm vụ mô phỏng, rồi quay lại điều chỉnh Career Map của bạn.</p>
      <ul class="hub-stats"><li><b>${done.length}</b> nhiệm vụ có kết quả</li><li><b>${ev.skills.size}</b> kỹ năng đã thể hiện</li><li><b>${r ? r.list.filter(x => x.tier).length : 0}</b> nghề trong Career Map của bạn</li></ul></div>`;
    if (!cur) {
      const pending = q.get("m") && missions[q.get("m")];
      box.innerHTML = `${head}<p class="vv-empty"><strong>${pending ? "Nhiệm vụ này chưa có kết quả chấm." : "Bạn chưa có nhiệm vụ nào được chấm."}</strong><span>Nộp bài một nhiệm vụ mô phỏng để thấy đánh giá, cập nhật năng lực và bước tiếp theo.</span><a class="hub-link" href="${r ? "#/career-matching" : "#/workspace"}">${r ? "Mở Career Map của bạn" : "Mở Workspace"}</a></p>`;
      return;
    }
    const { role, mission, info } = cur, mid = role.mission_id;
    const purpose = flow().purpose?.[mid] ?? "explore";
    const sorted = [...cur.all].sort((a, b) => ts(a) - ts(b)), latest = sorted.at(-1).score, first = sorted[0].score;
    const crit = latest.criteria;
    const flow1Of = skill => {
      if (!r) return "Chưa làm Career Matching";
      const f = inferSkill(skill, r.a.items ?? [], new Set(r.bg.strengths ?? []));
      return f.status === "inferred" ? `Suy luận từ ${f.from === "CV" ? "CV" : "thông tin bạn kể"}: ${f.src}`
        : f.status === "self" ? f.src
        : f.near ? `Chưa có đủ minh chứng, có nền tảng gần: ${f.near}` : "Chưa có đủ minh chứng trong CV";
    };
    const mapped = Object.entries(SKILL_MAP?.[mid] ?? {});
    const assessed = new Set(mapped.map(([, s]) => s));
    const extra = role.required_skills.filter(s => !mapped.some(([, m]) => groupsOf(m).some(g => groupsOf(s).includes(g)))).slice(0, 2);
    const rows = [
      ...mapped.map(([cid, skill]) => { const c = crit.find(y => y.id === cid); return [skill, flow1Of(skill), c ? (c.ok ? `Có thêm minh chứng: đạt tiêu chí “${c.title}”.` : `Đã thực hành, cần cải thiện tiêu chí “${c.title}”.`) : "Chưa được đánh giá trong task này.", c?.ok]; }),
      ...extra.filter(s => !assessed.has(s)).map(s => [s, flow1Of(s), "Chưa được đánh giá trong task này.", null])
    ];
    const perfGood = latest.pass / latest.total >= 0.5;
    const lvl = info.interest, high = lvl === "Rất hứng thú" || lvl === "Khá hứng thú";
    const cell = lvl ? `${perfGood ? "good" : "weak"}-${high ? "high" : "low"}` : "";
    const score = s => Math.round(s.pass / s.total * 100);
    const devTasks = tasksFor(role, "develop"), doneN = devTasks.filter(taskDone).length;
    const weak = crit.filter(c => !c.ok);
    const related = role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(y => y?.simulation_status === "available" && missions[y.mission_id]);
    const weakDrill = weak.map(c => SKILL_MAP?.[mid]?.[c.id]).filter(Boolean).flatMap(s => DRILLS.filter(d => (DRILL_GROUPS[d.id] ?? []).some(g => groupsOf(s).includes(g))))[0] ?? DRILLS[0];
    const nextGap = gapsFor(role)[0];
    const sec = (n, title, body, sub = "") => `<section class="cm-sec"><h3><span>${n}</span>${title}${sub ? `<small>${sub}</small>` : ""}</h3>${body}</section>`;
    const resultUrl = workspacePath(mission, role) + "#result";
    box.innerHTML = `${head}
      ${done.length > 1 ? `<div class="vv-seg cm-pick" role="group" aria-label="Chọn nhiệm vụ">${done.map(d => `<a href="#/hanh-trinh?m=${esc(d.role.mission_id)}"${d === cur ? ' aria-current="true"' : ""}>${esc(d.role.role_name)}</a>`).join("")}</div>` : ""}
      <div class="cm-bar"><span><strong>${esc(role.role_name)}</strong> · ${esc(mission.caseName)}</span>
        <span class="vv-seg" role="group" aria-label="Mục đích trải nghiệm"><button type="button" data-cm-purpose="explore" data-mid="${esc(mid)}" aria-pressed="${purpose === "explore"}">Career Exploration</button><button type="button" data-cm-purpose="develop" data-mid="${esc(mid)}" aria-pressed="${purpose === "develop"}">Skill Development</button></span></div>
      ${sec("01", "Performance Evaluation", `<p><strong>Đạt ${latest.pass}/${latest.total} tiêu chí</strong>${latest.effort ? ` · Mức độ đầu tư: ${esc(latest.effort)}` : ""}</p><ul class="cm-crit">${crit.map(c => `<li class="${c.ok ? "ok" : "no"}"><span aria-hidden="true">${c.ok ? "✓" : "!"}</span>${esc(c.title)}<small>${c.ok ? "Đạt" : "Cần bổ sung"}</small></li>`).join("")}</ul>${latest.priority ? `<p><strong>Nên sửa trước:</strong> ${esc(latest.priority)}</p>` : ""}<a class="hub-link" href="${esc(resultUrl)}">Xem bài làm và nhận xét chi tiết →</a>${shareToggle()}`, "Áp dụng chung cho cả hai nhóm người dùng")}
      ${sec("02", "Competency Update", `<p>Trước khi làm mô phỏng, năng lực chủ yếu được suy luận từ CV và thông tin bạn kể. Sau mô phỏng, hệ thống có thêm minh chứng từ bài làm.</p><div class="cm-scroll"><table class="cm-table"><thead><tr><th>Năng lực</th><th>Flow 1</th><th>Sau Flow 2</th></tr></thead><tbody>${rows.map(([s, f1, f2, ok]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(f1)}</td><td class="${ok ? "ok" : ok === false ? "no" : ""}">${esc(f2)}</td></tr>`).join("")}</tbody></table></div><p class="ref-note">Hồ sơ năng lực không còn chỉ dựa trên những gì bạn tự khai, mà được bổ sung bằng những gì bạn đã thực hiện. Đây là kết quả AI chấm bài mô phỏng, không phải chứng chỉ.</p>`)}
      ${purpose === "explore" ? sec("03", "Career Reflection", `<p>Hệ thống ghi nhận riêng hai yếu tố: Performance (kết quả bài) và Interest (mức hứng thú bạn tự chọn).</p>
          <div class="cm-interest" role="radiogroup" aria-label="Mức hứng thú với ${esc(role.role_name)}">${LEVELS.map(l => `<button type="button" role="radio" aria-checked="${lvl === l}" data-cm-interest="${esc(l)}" data-key="${esc(mission.storageKey)}">${esc(l)}</button>`).join("")}</div>
          <p class="cm-axis">Hàng trên: làm tốt · hàng dưới: chưa tốt · cột trái: ít hứng thú · cột phải: hứng thú cao</p>
          <div class="cm-matrix">${MATRIX.map(([id, t, a]) => `<div class="${cell === id ? "on" : ""}"><strong>${t}</strong><span>${a}</span>${cell === id ? '<em>Bạn đang ở đây</em>' : ""}</div>`).join("")}</div>
          ${lvl ? "" : '<p class="ref-note">Chọn mức hứng thú để thấy vị trí của bạn trên ma trận.</p>'}
          <p class="ref-note"><em>Ma trận hỗ trợ định hướng hành động, không phải công cụ kết luận bạn phù hợp hay không phù hợp với nghề.</em></p>`, "Dành cho nhánh khám phá công việc")
        : sec("03", "Skill Progress", `<p>Theo dõi quá trình cải thiện qua các lần thực hành và chỉnh sửa bài làm.</p>
          <div class="cm-progress"><div><small>Kết quả ban đầu</small><b>${score(first)}/100</b></div><div><small>Hiện tại</small><b>${score(latest)}/100</b></div><div><small>Tiến bộ</small><b>${score(latest) - score(first) >= 0 ? "+" : ""}${score(latest) - score(first)}</b></div></div>
          ${weak.length ? `<h4>Năng lực cần tiếp tục cải thiện</h4><ul class="cm-list">${weak.map(c => `<li>${esc(c.title)}</li>`).join("")}</ul>` : "<p>Bài mới nhất đã đạt mọi tiêu chí.</p>"}
          <div class="cm-road"><strong>Tiến độ lộ trình</strong><span>Task đã hoàn thành: ${doneN}/${devTasks.length}</span><span class="cm-bars" aria-hidden="true">${"■".repeat(Math.round(doneN / Math.max(1, devTasks.length) * 10))}${"□".repeat(10 - Math.round(doneN / Math.max(1, devTasks.length) * 10))}</span></div>
          <p class="ref-note"><em>Điểm quy đổi từ số tiêu chí Đạt (${sorted.length} lần nộp). Chỉ so sánh tiến bộ khi các bài có tiêu chí và độ khó tương đương.</em></p>`, "Dành cho nhánh phát triển năng lực")}
      ${sec("04", "Next Steps", `<ul class="pr-next cm-tasks">${(purpose === "explore" ? [
          related[0] && ["Trải nghiệm thêm task khác", `${related[0].role_name}: ${missions[related[0].mission_id].caseName}`, `#/trai-nghiem/${related[0].role_slug}`],
          ["Khám phá và so sánh nghề khác", r ? "Mở Personalized Career Map của bạn" : "Làm Career Matching để có danh sách nghề riêng", "#/career-matching"],
          ["Chuyển sang phát triển năng lực", "Nhận task theo Skill Gaps của nghề này", `#/trai-nghiem/${role.role_slug}`, "develop"]
        ] : [
          weak.length && ["Chỉnh sửa bài làm theo feedback", `Sửa phần “${weak[0].title}” rồi nộp lại`, resultUrl],
          weakDrill && ["Luyện thêm task cùng kỹ năng", `${weakDrill.name} · ${weakDrill.mins} phút`, drillUrl(weakDrill.id)],
          ["Phát triển kỹ năng tiếp theo", nextGap ? `Kỹ năng còn thiếu: ${nextGap}` : "Xem lộ trình task theo Skill Gaps", `#/trai-nghiem/${role.role_slug}`]
        ]).filter(Boolean).map(([t, s, u, p]) => `<li><div><strong>${esc(t)}</strong><p>${esc(s)}</p></div><a class="hub-btn" href="${esc(u)}"${p ? ` data-cm-purpose-go="${p}" data-mid="${esc(mid)}"` : ""}>Mở</a></li>`).join("")}</ul>`)}
      <section class="cm-sec cm-final"><h3>Updated Career Profile</h3><p>Minh chứng năng lực, cảm nhận nghề nghiệp và tiến độ phát triển được dùng để điều chỉnh các đề xuất nghề nghiệp và Skill Gaps.</p><a class="hub-btn" href="#/career-matching">Cập nhật lại Personalized Career Map →</a></section>`;
  }

  // ---------- Đọc file CV ----------
  async function readFile(file) {
    if (file.size > 5 * 1024 * 1024) throw new Error("File lớn hơn 5 MB.");
    if (/\.pdf$/i.test(file.name)) {
      const pdf = await import("/workspace/talent-acquisition-assets/pdfjs/pdf.min.mjs");
      pdf.GlobalWorkerOptions.workerSrc = "/workspace/talent-acquisition-assets/pdfjs/pdf.worker.min.mjs";
      const doc = await pdf.getDocument({ data: await file.arrayBuffer() }).promise, pages = [];
      for (let i = 1; i <= Math.min(doc.numPages, 6); i++) pages.push((await (await doc.getPage(i)).getTextContent()).items.map(x => x.str).join(" "));
      return pages.join("\n").slice(0, 10000);
    }
    return (await file.text()).slice(0, 10000);
  }
  const redact = t => t.replace(/[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/g, "[email]").replace(/(?:\+?84|0)(?:[ .()-]{0,2}\d){8,10}(?!\d)/g, "[số điện thoại]");

  const setStep = (step, focus = true) => {
    ui.step = step === "map" ? null : step; ui.error = ""; ui.editing = null; ui.adding = false;
    if (step === "map" && data().analysis?.confirmed === false) { const d = data(); put({ analysis: { ...d.analysis, confirmed: true } }); }
    render();
    if (focus) { scrollTo({ top: 0, behavior: "smooth" }); el().querySelector("h1")?.focus?.(); }
  };
  // Bước 1: lưu thông tin, sang bước xác nhận dữ liệu gửi AI.
  function saveInfo(form) {
    const f = new FormData(form), d = data();
    const prev = d.input?.bg ?? {};
    const bg = { ...prev, major: f.get("major")?.trim() ?? "", year: f.get("year") ?? "", exp: f.get("exp")?.trim() ?? "", did: f.get("did")?.trim() ?? "", more: f.get("more")?.trim() ?? "" };
    bg.story = storyOf(bg);
    const cv = (f.get("cv") ?? "").trim();
    write(CV_KEY, cv);
    write(KEY, { ...d, input: { ...(d.input ?? {}), bg }, updatedAt: Date.now() });
    if (cv.length < 40 && bg.story.length < 20 && !bg.major) { ui.error = "Cần nội dung CV, ngành học hoặc vài dòng kể về trải nghiệm của bạn."; render(); el().querySelector(".ap-error")?.scrollIntoView({ block: "center" }); return; }
    setStep("review");
  }
  // Chỉ gửi sau khi người dùng bấm "Đồng ý và phân tích".
  async function send() {
    if (ui.busy) return;
    const d = data(), bg = d.input?.bg ?? {}, cv = read(CV_KEY, "");
    ui.busy = true; ui.error = ""; render();
    let analysis;
    try {
      const res = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step: "profile", cv: redact(cv), background: { major: bg.major, year: bg.year, strengths: bg.strengths ?? [], goal: bg.goal ?? "", story: bg.story ?? "" }, skills: [...new Set(roleList().flatMap(r => r.required_skills))] }) });
      const out = await res.json().catch(() => ({}));
      if (res.status === 400) throw Object.assign(new Error(out.error), { user: true });
      if (!res.ok) throw new Error(out.error);
      analysis = out;
    } catch (e) {
      if (e.user && (bg.story ?? "").length < 20 && !bg.major) { ui.busy = false; ui.error = e.message; render(); return; }
      analysis = localAnalysis(cv, bg);
    }
    if (!analysis.major) analysis.major = bg.major;
    if (!analysis.year) analysis.year = bg.year;
    put({ analysis: { ...analysis, at: Date.now(), confirmed: false } });
    ui.busy = false;
    if (!location.hash.startsWith("#/career-matching")) return;
    window.vvToast?.(analysis.ai ? "Đã phân tích hồ sơ. Kiểm tra lại trước khi xem nghề." : "Đã phân tích nhanh theo từ khoá (AI chưa sẵn sàng). Kiểm tra kỹ trước khi xem nghề.", "success", 4200);
    setStep("confirm");
  }
  // S03: sửa, xoá, thêm trải nghiệm trước khi matching.
  function editItems(fn) {
    const d = data(), items = [...(d.analysis.items ?? [])];
    fn(items);
    put({ analysis: { ...d.analysis, items } });
    ui.editing = null; ui.adding = false; render();
  }
  const newItem = text => { const gs = groupsOf(text).slice(0, 3); return { source: "Background", kind: "Bạn thêm", text, competencies: gs.map(groupName), groups: gs, skills: [] }; };
  function saveInterest(form, skip) {
    const d = data(), bg = { ...(d.input?.bg ?? {}) };
    if (!skip) {
      const f = new FormData(form);
      Object.assign(bg, { likes: f.getAll("likes"), work: f.getAll("work"), env: f.get("env") ?? "", goalType: f.get("goalType") ?? "", goal: f.get("goal")?.trim() ?? "", strengths: f.getAll("strengths"), grow: f.getAll("grow") });
    }
    write(KEY, { ...d, input: { ...(d.input ?? {}), bg }, analysis: { ...d.analysis, confirmed: true }, updatedAt: Date.now() });
    window.vvToast?.("Đã cập nhật Career Map của bạn.", "success");
    setStep("map");
  }

  // ---------- Sự kiện ----------
  document.addEventListener("submit", e => {
    const kind = e.target.dataset.cmForm;
    if (!kind) return;
    e.preventDefault();
    if (kind === "info") saveInfo(e.target);
    if (kind === "interest") saveInterest(e.target, false);
    if (kind === "item") { const text = e.target.elements.text.value.trim(), i = +e.target.dataset.i; if (text.length >= 4) editItems(items => { const gs = [...new Set([...(items[i].groups ?? []), ...groupsOf(text)])].slice(0, 4); items[i] = { ...items[i], text, groups: gs }; }); }
    if (kind === "add") { const text = e.target.elements.text.value.trim(); if (text.length >= 4) editItems(items => items.push(newItem(text))); else e.target.elements.text.focus(); }
  });
  document.addEventListener("change", async e => {
    const t = e.target;
    if (t.matches("[data-cm-filter]")) { const k = t.dataset.cmFilter; ui[k] = t.type === "checkbox" ? t.checked : t.value; if (k !== "q") { render(); el().querySelector(`[data-cm-filter="${k}"]`)?.focus(); } return; }
    if (!t.matches("[data-cm-file]")) return;
    const file = t.files?.[0];
    if (file) loadCv(file);
  });
  document.addEventListener("input", e => {
    if (!e.target.matches('[data-cm-filter="q"]')) return;
    ui.q = e.target.value;
    clearTimeout(ui.qt);
    ui.qt = setTimeout(() => { const pos = e.target.selectionStart; render(); const box = el().querySelector("#cm-q"); box?.focus(); box?.setSelectionRange(pos, pos); }, 180);
  });
  async function loadCv(file) {
    try { el().querySelector("#cm-cv").value = await readFile(file); window.vvToast?.("Đã đọc nội dung CV. Kiểm tra lại rồi bấm Tiếp tục.", "success"); }
    catch (err) { window.vvToast?.(err.message || "Không đọc được file này. Thử dán nội dung CV.", "error"); }
  }
  // Kéo thả CV vào ô (S02).
  document.addEventListener("dragover", e => { const z = e.target.closest?.("[data-cm-drop]"); if (z) { e.preventDefault(); z.classList.add("over"); } });
  document.addEventListener("dragleave", e => e.target.closest?.("[data-cm-drop]")?.classList.remove("over"));
  document.addEventListener("drop", e => { const z = e.target.closest?.("[data-cm-drop]"); if (!z) return; e.preventDefault(); z.classList.remove("over"); const f = e.dataTransfer?.files?.[0]; if (f) loadCv(f); });
  document.addEventListener("click", e => {
    const t = e.target;
    const step = t.closest("[data-cm-step]");
    if (step) { setStep(step.dataset.cmStep); return; }
    const cm = t.closest("[data-cm]")?.dataset.cm;
    if (cm === "send") { send(); return; }
    if (cm === "confirm") { const d = data(); put({ analysis: { ...d.analysis, confirmed: true } }); setStep("interest"); return; }
    if (cm === "skip-interest") { saveInterest(null, true); return; }
    if (cm === "mapview") { window.mapX?.setMine(true); location.hash = "#/career-map"; return; }
    if (cm === "share") {
      const on = !shareOn();
      write(SHARE_KEY, { on, at: Date.now() });
      document.querySelectorAll('[data-cm="share"]').forEach(b => b.setAttribute("aria-checked", String(on)));
      window.vvToast?.(on ? "Đã bật chia sẻ hồ sơ tuyển dụng với nhóm nhà tuyển dụng đối tác." : "Đã tắt chia sẻ. Đối tác không còn xem được hồ sơ của bạn trên VAOVIEC.", "success", 4200);
      const box = t.closest(".cm-share"); if (box) { box.outerHTML = shareToggle(); document.querySelector('.cm-share [data-cm="share"]')?.focus(); }
      return;
    }
    const it = t.closest("[data-cm-item]");
    if (it) {
      const k = it.dataset.cmItem, i = +it.dataset.i;
      if (k === "edit") { ui.editing = i; ui.adding = false; render(); el().querySelector(`#cm-it-${i}`)?.focus(); }
      if (k === "add") { ui.adding = true; ui.editing = null; render(); el().querySelector("#cm-add")?.focus(); }
      if (k === "cancel") { ui.editing = null; ui.adding = false; render(); }
      if (k === "del") editItems(items => items.splice(i, 1));
      return;
    }
    const more = t.closest("[data-cm-more]");
    if (more) { ui.more[more.dataset.cmMore] = !ui.more[more.dataset.cmMore]; render(); return; }
    const p = t.closest("[data-cm-purpose]");
    if (p) { setPurpose(p.dataset.mid, p.dataset.cmPurpose); ui.pickPurpose = false; route(); return; }
    if (t.closest('[data-cm="purpose-change"]')) { ui.pickPurpose = true; route(); return; }
    const lib = t.closest("[data-cm-lib]");
    if (lib) { ui.lib = lib.dataset.cmLib; route(); return; }
    const go = t.closest("[data-cm-purpose-go]");
    if (go) setPurpose(go.dataset.mid, go.dataset.cmPurposeGo);
    const start = t.closest("[data-cm-start]");
    if (start && !flow().purpose?.[start.dataset.cmStart]) setPurpose(start.dataset.cmStart, "explore");
    const lv = t.closest("[data-cm-interest]");
    if (lv) {
      const k = lv.dataset.key + "-interest", cur = read(k, {}) ?? {};
      const next = { ...cur, level: cur.level === lv.dataset.cmInterest ? "" : lv.dataset.cmInterest, at: Date.now() };
      write(k, next); renderJourney();
    }
  });
  function route() {
    const base = location.hash.split("?")[0].split("/");
    if (base[1] === "trai-nghiem") {
      const slug = decodeURIComponent(base[2] ?? "");
      if (ui.trySlug !== slug) { ui.trySlug = slug; ui.lib = "pick"; ui.pickPurpose = false; }
      renderTry(slug);
    }
    else if (base[1] === "hanh-trinh") renderJourney();
    else render();
  }

  // Banner trên trang nghề của Career Map: nhánh, Profile Match, lối vào Career Details.
  function roleBanner(role) {
    const r = data().analysis ? compute() : null;
    const x = r?.list.find(y => y.role === role);
    if (!x) return `<p class="cm-banner">Muốn biết nghề này hợp với bạn tới đâu? <a href="#/career-matching">Làm Career Matching</a></p>`;
    return `<p class="cm-banner">${x.tier ? `Nhánh <strong>${tierName(x.tier)}</strong> trong Career Map của bạn` : "Ngoài danh sách đề xuất của bạn"} · Profile Match ${x.profile}%${x.interest != null ? ` · Interest ${x.interest}%` : ""}. <a href="#/career-matching/${esc(role.role_slug)}">Xem đối chiếu năng lực →</a></p>`;
  }
  // ---------- Career Map tổng thể: nhãn nhánh, bộ lọc "Nghề của bạn", dải mời ----------
  // compute() đọc localStorage nên lưu tạm kết quả trong lúc vẽ cả cây nghề.
  let memo = { at: 0, r: null };
  const cached = () => {
    if (Date.now() - memo.at > 800) memo = { at: Date.now(), r: data().analysis ? compute() : null };
    return memo.r;
  };
  const tierOf = role => cached()?.list.find(x => x.role === role)?.tier ?? null;
  const tierClass = role => { const t = tierOf(role); return t ? ` tier-${t}` : ""; };
  function paintMap() {
    const r = cached(), band = document.querySelector("#map-match"), chip = document.querySelector("#mine-filter");
    const n = r ? r.list.filter(x => x.tier).length : 0;
    if (chip) {
      chip.hidden = !n;
      chip.querySelector("b").textContent = n;
      chip.setAttribute("aria-pressed", String(!!window.mapX?.mine()));
    }
    if (!band) return;
    band.hidden = false;
    band.innerHTML = r
      ? `<span>Career Map của bạn có <strong>${n} nghề</strong>: ${TIERS.map(([t, label]) => `<i class="cm-dot tier-${t}" aria-hidden="true"></i>${label} ${r.list.filter(x => x.tier === t).length}`).join(" · ")}. Nghề có viền màu là nghề trong Career Map của bạn.</span><a class="hub-link" href="#/career-matching">Xem chi tiết →</a>`
      : `<span><strong>Chưa biết bắt đầu từ đâu?</strong> Dán CV hoặc kể vài trải nghiệm để thấy nghề nào hợp với bạn nhất.</span><a class="hub-btn" href="#/career-matching">Tìm nghề hợp với bạn</a>`;
  }
  // Trắc nghiệm nhanh 2 phút (map-extras.js) điền sẵn phần sở thích của Flow 1. Câu 1, 2, 4 ↔ LIKES, WORK, ENV.
  function prefill(answers) {
    const d = data(), bg = { ...(d.input?.bg ?? {}) };
    if (LIKES[answers[0]]) bg.likes = [LIKES[answers[0]][0]];
    if (WORK[answers[1]]) bg.work = [...new Set([...(bg.work ?? []), WORK[answers[1]][0]])];
    if (ENV[answers[3]]) bg.env = ENV[answers[3]][0];
    write(KEY, { ...d, input: { ...(d.input ?? {}), bg }, updatedAt: Date.now() });
    ui.step = d.analysis && d.analysis.confirmed !== false ? "interest" : "info";
    window.vvToast?.(ui.step === "interest" ? "Đã điền sẵn sở thích từ trắc nghiệm. Kiểm tra rồi bấm Xem nghề dành cho bạn." : "Đã điền sẵn sở thích từ trắc nghiệm. Thêm CV hoặc vài trải nghiệm để phân tích.", "success", 4200);
  }
  // Thẻ trong trang Hồ sơ (hub.js): lối vào Hành trình nghề nghiệp và Career Map riêng.
  // S13 (bản thiết kế 12/12): tách rõ ba nguồn để người xem không nhầm điều tự khai hay AI đoán với điều đã làm được.
  function sourcesHtml(ev) {
    const d = data(), a = d.analysis?.confirmed === false ? null : d.analysis, bg = d.input?.bg ?? {};
    const self = [...(a?.items ?? []).map(i => i.text), ...(bg.strengths ?? []).map(g => `Thế mạnh: ${groupName(g)}`)].filter(Boolean);
    const inferred = [...new Set((a?.items ?? []).flatMap(i => i.competencies ?? []))];
    const done = [...ev.skills.entries()];
    if (!self.length && !inferred.length && !done.length) return "";
    const list = (xs, f, empty) => xs.length ? `<ul>${xs.slice(0, 5).map(f).join("")}</ul>${xs.length > 5 ? `<small>+${xs.length - 5} mục khác</small>` : ""}` : `<p class="cm-src-empty">${empty}</p>`;
    return `<div class="cm-sources" role="list">
      <div role="listitem" class="cm-srccol"><h3><span class="cm-dot self" aria-hidden="true"></span>Bạn tự khai</h3>${list(self, t => `<li>${esc(t)}</li>`, "Chưa có. Thêm ở Khám phá nghề.")}</div>
      <div role="listitem" class="cm-srccol"><h3><span class="cm-dot ai" aria-hidden="true"></span>AI suy luận <span class="cm-unv">Chưa kiểm chứng</span></h3>${list(inferred, t => `<li>${esc(t)}</li>`, "Chưa có. AI suy ra năng lực sau khi bạn xác nhận hồ sơ.")}</div>
      <div role="listitem" class="cm-srccol"><h3><span class="cm-dot ok" aria-hidden="true"></span>Minh chứng thực hành</h3>${list(done, ([k, src]) => `<li><strong>${esc(k)}</strong><small>${esc(src)}</small></li>`, "Chưa có. Làm một nhiệm vụ để có minh chứng đầu tiên.")}</div>
    </div>`;
  }
  function profileCard() {
    const ev = evidence(), r = cached();
    const n = r ? r.list.filter(x => x.tier).length : 0;
    const best = r?.list.filter(x => x.tier === "best").slice(0, 2).map(x => x.role.role_name) ?? [];
    return `<section class="hub-section cm-pcard-profile pf-noprint" aria-labelledby="cm-prof-h">
      <h2 id="cm-prof-h">Hành trình nghề nghiệp</h2>
      <ul class="hub-stats"><li><b>${ev.done.length}</b> nhiệm vụ có kết quả</li><li><b>${ev.skills.size}</b> kỹ năng đã thể hiện</li><li><b>${n}</b> nghề trong Career Map của bạn</li></ul>
      <p>${r ? `${best.length ? `Hợp nhất lúc này: <strong>${best.map(esc).join(", ")}</strong>. ` : ""}Career Map được tính lại sau mỗi nhiệm vụ bạn làm.` : "Bạn chưa có Career Map riêng. Dán CV hoặc kể vài trải nghiệm để biết nghề nào hợp và năng lực nào cần bổ sung."}</p>
      ${sourcesHtml(ev)}
      <div class="hub-actions">${ev.done.length ? '<a class="hub-btn" href="#/hanh-trinh">Xem năng lực được cập nhật</a>' : ""}<a class="${ev.done.length ? "hub-link" : "hub-btn"}" href="#/career-map?for-you">${r ? "Mở bản đồ nghề dành cho bạn" : "Tìm nghề phù hợp với bạn"}</a></div>
    </section>`;
  }
  // Bản đồ nghề nghiệp · Dành cho bạn (app.js) dùng chung dữ liệu và cách giải thích của Career Matching.
  function status() {
    const d = data();
    if (d.analysis) return d.analysis.confirmed === false ? "unconfirmed" : "ready";
    return d.input?.bg && (d.input.bg.major || d.input.bg.story || read(CV_KEY, "")) ? "input" : "none";
  }
  const forYou = () => status() === "ready" ? cached() : null;
  const fitOf = role => forYou()?.list.find(x => x.role === role) ?? null;
  return { status, forYou, fitOf, whyList, competencyHtml, rulesHtml, tierName, TIERS, statusLabel, majorsOf, render: route, renderTry, renderJourney, roleBanner, compute, tierOf, tierClass, paintMap, prefill, profileCard, shareToggle };
})();
window.flows = flows;
