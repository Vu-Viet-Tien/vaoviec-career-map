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
    if (!a) return null;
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
  const ui = { busy: false, error: "", edit: false, more: {} };

  // ---------- Flow 1 · trang chính ----------
  const el = () => document.querySelector("#matching");
  const chip = (name, id, on, type = "checkbox") => `<label class="cm-chip"><input type="${type}" name="${name}" value="${esc(id)}"${on ? " checked" : ""}><span>${esc(type === "checkbox" && name === "strengths" || name === "grow" ? groupName(id) : id)}</span></label>`;
  const opt = (name, list, sel, type = "checkbox") => list.map(([id, label]) => `<label class="cm-chip"><input type="${type}" name="${name}" value="${esc(id)}"${(Array.isArray(sel) ? sel.includes(id) : sel === id) ? " checked" : ""}><span>${esc(label)}</span></label>`).join("");
  function formHtml() {
    const d = data(), bg = d.input?.bg ?? {}, p = window.vv?.profile?.() ?? {};
    const cv = read(CV_KEY, "");
    const majors = [...new Set(roleList().flatMap(majorsOf))].sort((x, y) => x.localeCompare(y, "vi"));
    return `<form class="ap-form cm-form" data-cm-form>
      <div class="cm-steps" aria-hidden="true"><span class="on">1 · INPUT</span><span>2 · Profile Analysis</span><span>3 · Career Matching</span><span>4 · Personalized Career Map</span></div>
      <fieldset class="cm-set"><legend>CV Scanning <small>không bắt buộc</small></legend>
        <p>Dán nội dung CV hoặc chọn file. Hệ thống đọc ngành học, kinh nghiệm, hoạt động CLB, cuộc thi, dự án, kỹ năng, công cụ và ngoại ngữ. Email và số điện thoại được che trước khi gửi đi.</p>
        <div class="ap-field"><label for="cm-cv">Nội dung CV</label><textarea id="cm-cv" name="cv" rows="7" maxlength="10000" placeholder="Ví dụ: Sinh viên năm 3 Kinh tế đối ngoại. Trưởng ban đối ngoại CLB, phụ trách tìm nhà tài trợ cho sự kiện 200 người...">${esc(cv)}</textarea>
        <label class="ap-file">Hoặc chọn file PDF / TXT <input type="file" accept=".pdf,.txt" data-cm-file></label></div>
        <p class="ref-note">Chưa có CV? Bỏ trống phần này và kể vài trải nghiệm ở ô "Trải nghiệm của bạn" bên dưới.</p>
      </fieldset>
      <fieldset class="cm-set"><legend>Personal Background</legend>
        <div class="cm-grid2">
          <div class="ap-field"><label for="cm-major">Ngành học</label><input id="cm-major" name="major" list="cm-majors" maxlength="120" value="${esc(bg.major ?? p.major ?? "")}" placeholder="Ví dụ: Kinh tế đối ngoại"><datalist id="cm-majors">${majors.map(m => `<option value="${esc(m)}">`).join("")}</datalist></div>
          <div class="ap-field"><label for="cm-year">Năm học</label><select id="cm-year" name="year"><option value="">Chọn</option>${YEARS.map(y => `<option${(bg.year ?? p.cohort) === y ? " selected" : ""}>${y}</option>`).join("")}</select></div>
        </div>
        <div class="cm-q"><p class="cm-ql">Bạn thích làm việc với điều gì? <small>chọn 1–2</small></p><div class="cm-chips">${opt("likes", LIKES, bg.likes ?? [])}</div></div>
        <div class="cm-q"><p class="cm-ql">Thế mạnh bạn tự nhận diện</p><div class="cm-chips">${G.map(([id]) => chip("strengths", id, (bg.strengths ?? []).includes(id))).join("")}</div></div>
        <div class="cm-q"><p class="cm-ql">Loại công việc yêu thích</p><div class="cm-chips">${opt("work", WORK, bg.work ?? [])}</div></div>
        <div class="cm-q"><p class="cm-ql">Môi trường làm việc mong muốn</p><div class="cm-chips">${opt("env", ENV, bg.env ?? "", "radio")}</div></div>
        <div class="cm-q"><p class="cm-ql">Năng lực bạn muốn phát triển thêm</p><div class="cm-chips">${G.map(([id]) => chip("grow", id, (bg.grow ?? []).includes(id))).join("")}</div></div>
        <div class="ap-field"><label for="cm-goal">Mục tiêu nghề nghiệp <small>không bắt buộc</small></label><input id="cm-goal" name="goal" maxlength="400" value="${esc(bg.goal ?? "")}" placeholder="Ví dụ: làm việc trong mảng xuất nhập khẩu hoặc tư vấn sau khi ra trường"></div>
        <div class="ap-field"><label for="cm-story">Trải nghiệm của bạn <small>dành cho bạn chưa có CV</small></label><textarea id="cm-story" name="story" rows="4" maxlength="1500" placeholder="Kể ngắn: việc làm thêm, CLB, cuộc thi, dự án môn học, bạn đã làm gì trong đó">${esc(bg.story ?? "")}</textarea></div>
      </fieldset>
      ${ui.error ? `<p class="ap-error" role="alert">${esc(ui.error)}</p>` : ""}
      <div class="ap-actions"><button class="hub-btn" ${ui.busy ? "disabled" : ""}>${ui.busy ? "Đang phân tích hồ sơ…" : "Phân tích và gợi ý nghề"}</button>${d.analysis ? '<button type="button" class="vv-btn vv-btn-ghost" data-cm="cancel">Huỷ</button>' : ""}</div>
      <p class="ref-note">Bạn có thể bỏ qua bước này và chọn thẳng một nghề trong <a href="#/career-map">Career Map tổng thể</a> để trải nghiệm.</p>
    </form>`;
  }
  const statusLabel = { verified: "Đã kiểm chứng qua mô phỏng", inferred: "Suy luận từ hồ sơ", self: "Tự nhận diện", gap: "Cần bổ sung" };
  function card(x) {
    const ok = x.skills.filter(s => s.status !== "gap").length;
    return `<li><a class="cm-card" href="#/career-matching/${esc(x.role.role_slug)}">
      <strong>${esc(x.role.role_name)}</strong><span class="cm-vi">${esc(x.role.role_name_vi)} · ${esc(industryLabel(x.role))}</span>
      <span class="cm-meters"><span title="Mức độ tương thích của học vấn, kinh nghiệm và năng lực hiện tại với nghề">Profile ${x.profile}%</span>${x.interest != null ? `<span title="Mức độ tương thích với sở thích và mong muốn cá nhân">Interest ${x.interest}%</span>` : ""}</span>
      <span class="cm-meta">${ok}/${x.skills.length} năng lực cốt lõi đã có${x.role.simulation_status === "available" ? " · Có mô phỏng" : ""}</span>
    </a></li>`;
  }
  const industryLabel = role => (typeof industryTabs !== "undefined" && industryTabs[role.industry_id]) || role.industry_group;
  function analysisHtml(r) {
    const items = r.a.items ?? [];
    return `<section class="pr-block cm-analysis"><h2>Profile Analysis</h2>
      <p>${r.a.major ? `Ngành học: <strong>${esc(r.a.major)}</strong>${r.a.year ? ` · ${esc(r.a.year)}` : ""}. ` : ""}Hệ thống chuyển các trải nghiệm thành năng lực có liên quan.${r.a.ai ? "" : " Bản phân tích nhanh theo từ khoá (AI chưa sẵn sàng), nên kiểm tra lại."}</p>
      ${items.length ? `<ol class="cm-items">${items.map(i => `<li><span class="cm-src">${esc(i.source === "CV" ? "Từ CV" : "Từ thông tin bạn kể")}${i.kind && i.kind !== "Khác" ? ` · ${esc(i.kind)}` : ""}</span><p>${esc(i.text)}</p><span class="cm-arrow" aria-hidden="true">↓</span><div class="cm-comp">${(i.competencies ?? []).map(c => `<span>${esc(c)}</span>`).join("")}</div></li>`).join("")}</ol>` : `<p class="vv-empty"><strong>Chưa nhận ra trải nghiệm nào.</strong><span>Thêm nội dung CV hoặc kể vài trải nghiệm để kết quả sát hơn.</span></p>`}
      ${r.a.tools?.length ? `<p class="cm-tools">Công cụ, ngoại ngữ: ${r.a.tools.map(esc).join(", ")}</p>` : ""}
      ${r.ev.skills.size ? `<p class="cm-tools">Đã kiểm chứng qua ${r.ev.done.length} mô phỏng: ${[...r.ev.skills.keys()].slice(0, 8).map(esc).join(", ")}${r.ev.skills.size > 8 ? "…" : ""}</p>` : ""}
      <p class="ref-note"><em>Các năng lực được suy luận từ kinh nghiệm, chưa được kiểm chứng qua thực hành.</em></p></section>`;
  }
  function mapHtml(r) {
    const shown = TIERS.map(([t, label, desc]) => {
      const all = r.list.filter(x => x.tier === t), n = ui.more[t] ? all.length : 4;
      return `<div class="cm-tier cm-${t}"><h3>${label} <small>${all.length}</small></h3><p>${desc}</p>
        ${all.length ? `<ol class="cm-cards">${all.slice(0, n).map(card).join("")}</ol>${all.length > 4 ? `<button type="button" class="hub-link" data-cm-more="${t}">${ui.more[t] ? "Thu gọn" : `Xem thêm ${all.length - 4} nghề`}</button>` : ""}` : `<p class="cm-none">${t === "best" ? "Chưa có nghề nào đủ điều kiện. Bổ sung trải nghiệm hoặc làm một mô phỏng để có thêm minh chứng." : "Chưa có nghề nào trong nhánh này."}</p>`}</div>`;
    }).join("");
    return `<section class="pr-block"><div class="cm-maphead"><div><p class="cm-eyebrow">OUTPUT</p><h2>Your Personalized Career Map</h2></div><a class="hub-link" href="#/career-map">Khám phá Career Map tổng thể →</a></div>
      <p>Chỉ hiện những vị trí liên quan đến hồ sơ của bạn, chia thành ba nhánh. Bấm vào một vị trí để xem thông tin nghề và kết quả đối chiếu năng lực.</p>
      <div class="cm-tiers">${shown}</div>
      <details class="cm-rules"><summary>Cách hệ thống chia nhánh</summary>
        <table class="cm-table"><thead><tr><th>Nhánh</th><th>Profile Match</th><th>Điều kiện bổ sung</th></tr></thead><tbody>
          <tr><td>Best-fit</td><td>Từ 70% trở lên</td><td>Ngành học hợp với nghề, hồ sơ có trải nghiệm đúng nghề, hoặc đã làm tốt mô phỏng của nghề</td></tr>
          <tr><td>Adjacent</td><td>Từ 50% (hoặc từ 70% nhưng chưa có trải nghiệm đúng nghề)</td><td>Đáp ứng chủ yếu nhờ năng lực chuyển đổi</td></tr>
          <tr><td>Stretch</td><td>Từ 30% đến dưới 50%</td><td>Interest Match từ 60%, hoặc nghề cần năng lực bạn muốn phát triển</td></tr>
        </tbody></table>
        <ul class="cm-list"><li>Mỗi nghề chỉ thuộc một nhánh: xét lần lượt Best-fit, Adjacent rồi Stretch.</li><li>Profile Match = 80% mức đáp ứng năng lực cốt lõi + 20% mức phù hợp ngành học. Năng lực có minh chứng (CV, trải nghiệm, mô phỏng) tính 1; tự nhận diện tính 0,5; chỉ có nền tảng gần tính 0,3.</li><li>Interest Match tính từ sở thích, loại việc và môi trường bạn chọn. Market Outlook chỉ dùng để sắp thứ tự trong cùng nhánh.</li></ul>
        <p class="ref-note">Phần trăm không phải xác suất thành công hay mức phù hợp nghề đã được kiểm chứng. Ngưỡng là đề xuất ban đầu, sẽ hiệu chỉnh khi có dữ liệu thực tế.</p>
      </details></section>`;
  }
  function render() {
    const parts = location.hash.split("?")[0].split("/");
    if (parts[2]) return renderDetail(decodeURIComponent(parts[2]));
    const r = compute();
    el().innerHTML = `<div class="hub-hero"><p class="cm-eyebrow">FLOW 1 · CAREER MATCHING</p><h1>Nghề hợp với bạn</h1><p class="hub-lead">Khám phá cơ hội nghề nghiệp dựa trên ngành học, kinh nghiệm, sở thích và mong muốn của bạn.</p></div>
      ${!r || ui.edit ? formHtml() : `<div class="cm-bar"><span>Cập nhật ${new Date(r.at || Date.now()).toLocaleDateString("vi-VN")}${r.ev.done.length ? ` · đã tính ${r.ev.done.length} mô phỏng bạn làm` : ""}</span><button type="button" class="hub-link" data-cm="edit">Sửa thông tin đầu vào</button><a class="hub-link" href="#/hanh-trinh">Hành trình của bạn</a></div>${analysisHtml(r)}${mapHtml(r)}`}`;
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
  function tasksFor(role, purpose) {
    const mid = role.mission_id, mission = missions[mid];
    const crit = Object.entries(SKILL_MAP?.[mid] ?? {});
    const list = [];
    if (purpose === "explore") {
      list.push({ kind: "mission", title: `${mission.caseName}`, sub: `Nhiệm vụ đặc trưng · ${mission.duration}`, focus: crit.map(([, s]) => s), url: workspacePath(mission, role), mid });
      role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(y => y?.simulation_status === "available" && missions[y.mission_id]).slice(0, 2)
        .forEach(y => list.push({ kind: "mission", title: `${y.role_name}: ${missions[y.mission_id].caseName}`, sub: `Nghề gần để so sánh · ${missions[y.mission_id].duration}`, focus: [], url: `#/trai-nghiem/${y.role_slug}`, mid: y.mission_id }));
      return list;
    }
    const gaps = gapsFor(role);
    const gapGroups = new Set(gaps.flatMap(groupsOf));
    const covered = crit.filter(([, s]) => groupsOf(s).some(g => gapGroups.has(g)));
    list.push({ kind: "mission", title: mission.caseName, sub: `Nhiệm vụ của nghề · ${mission.duration}`, focus: (covered.length ? covered : crit).map(([, s]) => s), gap: gaps.filter(s => groupsOf(s).some(g => covered.some(([, c]) => groupsOf(c).includes(g)))).slice(0, 2), url: workspacePath(mission, role), mid });
    const used = new Set();
    for (const skill of gaps) {
      const dr = DRILLS.find(d => !used.has(d.id) && (DRILL_GROUPS[d.id] ?? []).some(g => groupsOf(skill).includes(g)));
      if (!dr) continue;
      used.add(dr.id);
      list.push({ kind: "drill", title: dr.name, sub: `Bài ngắn · ${dr.mins} phút`, gap: [skill], url: drillUrl(dr.id), id: dr.id });
      if (list.length >= 4) break;
    }
    return list;
  }
  const practiceDone = () => new Set((read("vaoviec-user-practice", {}).drills ?? []).map(d => d.id));
  function taskDone(t) { return t.kind === "drill" ? practiceDone().has(t.id) : !!(missions[t.mid] && missionInfo(missions[t.mid]).everSubmitted); }
  function renderTry(slug) {
    const role = bySlug(slug), box = document.querySelector("#journey");
    if (!role) { box.innerHTML = `<div class="hub-hero"><h1>Không tìm thấy nghề</h1><p class="hub-lead"><a href="#/career-map">Mở Career Map</a></p></div>`; return; }
    const mission = role.simulation_status === "available" && missions[role.mission_id];
    const purpose = flow().purpose?.[role.mission_id] ?? "";
    const noFlow1 = !data().analysis;
    const head = `<nav class="vv-crumbs" aria-label="Breadcrumb"><a href="${noFlow1 ? `#/roles/${esc(role.role_slug)}` : `#/career-matching/${esc(role.role_slug)}`}">${esc(role.role_name)}</a><span aria-hidden="true">/</span><span>Trải nghiệm</span></nav>
      <div class="hub-hero"><p class="cm-eyebrow">FLOW 2 · CAREER SIMULATION</p><h1>Trải nghiệm ${esc(role.role_name)}</h1><p class="hub-lead">Bạn muốn trải nghiệm với mục đích gì?</p></div>`;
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
    const tasks = purpose ? tasksFor(role, purpose) : [];
    box.innerHTML = `${head}
      <div class="cm-purpose" role="radiogroup" aria-label="Mục đích trải nghiệm">${opts.map(([id, en, vi, need, logic, focus]) => `<button type="button" role="radio" aria-checked="${purpose === id}" class="cm-pcard${purpose === id ? " on" : ""}" data-cm-purpose="${id}" data-mid="${esc(role.mission_id)}">
        <strong>${en}</strong><span class="cm-vi">${vi}</span><span class="cm-need">“${need}”</span><span class="cm-logic"><b>Logic đề xuất</b>${logic}</span><span class="cm-logic"><b>Trọng tâm</b>${focus}</span></button>`).join("")}</div>
      ${noFlow1 ? `<p class="ref-note cm-skip">Bạn đang vào thẳng Flow 2, chưa làm Career Matching. Skill Gaps được tính theo năng lực cốt lõi của nghề. <a href="#/career-matching">Làm Career Matching</a> để đề xuất sát hồ sơ hơn.</p>` : ""}
      ${purpose ? `<section class="pr-block"><h2>Nhiệm vụ đề xuất</h2><p>Dùng chung thư viện nhiệm vụ; khác nhau ở cách đề xuất, mục tiêu và kết quả đầu ra.</p>
        <ol class="pr-next cm-tasks">${tasks.map((t, i) => `<li><div><span class="cm-src">Task ${String(i + 1).padStart(2, "0")} · ${esc(t.sub)}${taskDone(t) ? " · Đã làm" : ""}</span><strong>${esc(t.title)}</strong>${t.focus?.length ? `<p>Năng lực trọng tâm: ${t.focus.map(esc).join(", ")}</p>` : ""}${t.gap?.length ? `<p class="cm-gap">Gap: ${t.gap.map(esc).join(", ")}</p>` : ""}</div><a class="hub-btn" href="${esc(t.url)}"${t.kind === "mission" && t.mid === role.mission_id ? ` data-cm-start="${esc(role.mission_id)}"` : ""}>${t.kind === "drill" ? "Luyện ngay" : t.mid === role.mission_id ? "Bắt đầu" : "Xem"}</a></li>`).join("")}</ol>
        <p class="ref-note">Khi vào nhiệm vụ, bạn chọn <strong>Làm quen</strong> (Guided Mode: kiến thức nền, hướng dẫn từng bước, gợi ý) hoặc <strong>Thử sức</strong> (Independent Mode: tự làm theo yêu cầu và tài liệu). Hai chế độ dùng được cho cả hai mục đích.</p>
        <p><a class="hub-link" href="#/hanh-trinh?m=${esc(role.mission_id)}">Xem kết quả và hồ sơ năng lực sau nhiệm vụ →</a></p></section>` : ""}`;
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
      ${sec("01", "Performance Evaluation", `<p><strong>Đạt ${latest.pass}/${latest.total} tiêu chí</strong>${latest.effort ? ` · Mức độ đầu tư: ${esc(latest.effort)}` : ""}</p><ul class="cm-crit">${crit.map(c => `<li class="${c.ok ? "ok" : "no"}"><span aria-hidden="true">${c.ok ? "✓" : "!"}</span>${esc(c.title)}<small>${c.ok ? "Đạt" : "Cần bổ sung"}</small></li>`).join("")}</ul>${latest.priority ? `<p><strong>Nên sửa trước:</strong> ${esc(latest.priority)}</p>` : ""}<a class="hub-link" href="${esc(resultUrl)}">Xem bài làm và nhận xét chi tiết →</a>`, "Áp dụng chung cho cả hai nhóm người dùng")}
      ${sec("02", "Competency Update", `<p>Ở Flow 1, năng lực chủ yếu được suy luận từ CV và Background. Ở Flow 2, hệ thống có thêm minh chứng từ bài làm mô phỏng.</p><div class="cm-scroll"><table class="cm-table"><thead><tr><th>Năng lực</th><th>Flow 1</th><th>Sau Flow 2</th></tr></thead><tbody>${rows.map(([s, f1, f2, ok]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(f1)}</td><td class="${ok ? "ok" : ok === false ? "no" : ""}">${esc(f2)}</td></tr>`).join("")}</tbody></table></div><p class="ref-note">Hồ sơ năng lực không còn chỉ dựa trên những gì bạn tự khai, mà được bổ sung bằng những gì bạn đã thực hiện. Đây là kết quả AI chấm bài mô phỏng, không phải chứng chỉ.</p>`)}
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

  async function submit(form) {
    const f = new FormData(form);
    const bg = { major: f.get("major")?.trim() ?? "", year: f.get("year") ?? "", likes: f.getAll("likes"), strengths: f.getAll("strengths"), work: f.getAll("work"), env: f.get("env") ?? "", grow: f.getAll("grow"), goal: f.get("goal")?.trim() ?? "", story: f.get("story")?.trim() ?? "" };
    const cv = (f.get("cv") ?? "").trim();
    if (cv.length < 40 && bg.story.length < 20 && !bg.major) { ui.error = "Cần nội dung CV, ngành học hoặc vài dòng kể về trải nghiệm của bạn."; render(); el().querySelector(".ap-error")?.scrollIntoView({ block: "center" }); return; }
    write(CV_KEY, cv);
    ui.busy = true; ui.error = ""; render();
    let analysis;
    try {
      const res = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step: "profile", cv: redact(cv), background: bg, skills: [...new Set(roleList().flatMap(r => r.required_skills))] }) });
      const out = await res.json().catch(() => ({}));
      if (res.status === 400) throw Object.assign(new Error(out.error), { user: true });
      if (!res.ok) throw new Error(out.error);
      analysis = out;
    } catch (e) {
      if (e.user && bg.story.length < 20 && !bg.major) { ui.busy = false; ui.error = e.message; render(); return; }
      analysis = localAnalysis(cv, bg);
    }
    if (!analysis.major) analysis.major = bg.major;
    if (!analysis.year) analysis.year = bg.year;
    put({ input: { bg }, analysis: { ...analysis, at: Date.now() } });
    ui.busy = false; ui.edit = false;
    window.vvToast?.(analysis.ai ? "Đã phân tích hồ sơ và cập nhật Career Map của bạn." : "Đã tạo Career Map bằng phân tích nhanh. AI sẽ phân tích kỹ hơn khi sẵn sàng.", "success", 4200);
    render(); scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Sự kiện ----------
  document.addEventListener("submit", e => { if (e.target.matches("[data-cm-form]")) { e.preventDefault(); submit(e.target); } });
  document.addEventListener("change", async e => {
    if (!e.target.matches("[data-cm-file]")) return;
    const file = e.target.files?.[0];
    if (!file) return;
    try { el().querySelector("#cm-cv").value = await readFile(file); window.vvToast?.("Đã đọc nội dung CV. Kiểm tra lại trước khi phân tích.", "success"); }
    catch (err) { window.vvToast?.(err.message || "Không đọc được file này. Thử dán nội dung CV.", "error"); }
  });
  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest('[data-cm="edit"]')) { ui.edit = true; render(); return; }
    if (t.closest('[data-cm="cancel"]')) { ui.edit = false; ui.error = ""; render(); return; }
    const more = t.closest("[data-cm-more]");
    if (more) { ui.more[more.dataset.cmMore] = !ui.more[more.dataset.cmMore]; render(); return; }
    const p = t.closest("[data-cm-purpose]");
    if (p) { setPurpose(p.dataset.mid, p.dataset.cmPurpose); route(); return; }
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
    if (base[1] === "trai-nghiem") renderTry(decodeURIComponent(base[2] ?? ""));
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
    ui.edit = true;
    window.vvToast?.("Đã điền sẵn sở thích từ trắc nghiệm. Thêm ngành học, trải nghiệm hoặc CV rồi bấm Phân tích.", "success", 4200);
  }
  // Thẻ trong trang Hồ sơ (hub.js): lối vào Hành trình nghề nghiệp và Career Map riêng.
  function profileCard() {
    const ev = evidence(), r = cached();
    const n = r ? r.list.filter(x => x.tier).length : 0;
    const best = r?.list.filter(x => x.tier === "best").slice(0, 2).map(x => x.role.role_name) ?? [];
    return `<section class="hub-section cm-pcard-profile pf-noprint" aria-labelledby="cm-prof-h">
      <h2 id="cm-prof-h">Hành trình nghề nghiệp</h2>
      <ul class="hub-stats"><li><b>${ev.done.length}</b> nhiệm vụ có kết quả</li><li><b>${ev.skills.size}</b> kỹ năng đã thể hiện</li><li><b>${n}</b> nghề trong Career Map của bạn</li></ul>
      <p>${r ? `${best.length ? `Hợp nhất lúc này: <strong>${best.map(esc).join(", ")}</strong>. ` : ""}Career Map được tính lại sau mỗi nhiệm vụ bạn làm.` : "Bạn chưa có Career Map riêng. Dán CV hoặc kể vài trải nghiệm để biết nghề nào hợp và năng lực nào cần bổ sung."}</p>
      <div class="hub-actions">${ev.done.length ? '<a class="hub-btn" href="#/hanh-trinh">Xem năng lực được cập nhật</a>' : ""}<a class="${ev.done.length ? "hub-link" : "hub-btn"}" href="#/career-matching">${r ? "Mở Career Map của bạn" : "Tìm nghề hợp với bạn"}</a></div>
    </section>`;
  }
  return { render: route, renderTry, renderJourney, roleBanner, compute, tierOf, tierClass, paintMap, prefill, profileCard };
})();
window.flows = flows;
