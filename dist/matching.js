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
  const YEARS = ["Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5"];
  const STAGES = [["study", "Đang đi học"], ["grad", "Mới tốt nghiệp"], ["work", "Đang đi làm"]];
  const EXP_TYPES = [["work", "Kinh nghiệm làm việc"], ["project", "Dự án, cuộc thi"], ["activity", "Hoạt động, CLB"]];
  // 5 câu sở thích (tab "SỬA CV + MAP" 13/12). Trọng số {ind, grp} cùng dạng với LIKES/WORK/ENV để Interest Match tính như cũ;
  // câu 3 (làm tốt phần nào) là thế mạnh tự nhận diện, đi vào Profile Match giống mục "Thế mạnh" trước đây.
  const QUESTIONS = [
    { id: "goal", title: "Bạn muốn VAOVIEC. giúp gì lúc này?", max: 1, opts: [["find", "Tìm hướng nghề để bắt đầu"], ["compare", "So sánh những nghề mình đang cân nhắc"], ["intern", "Chuẩn bị cho kỳ thực tập hoặc công việc đầu tiên"], ["switch", "Khám phá một hướng khác với ngành học hoặc công việc hiện tại"], ["unsure", "Mình chưa rõ"]] },
    { id: "act", title: "Nếu được thử, bạn muốn làm những việc nào nhất?", max: 3, opts: [
      ["numbers", "Phân tích số liệu để tìm nguyên nhân", { ind: { DATA: 3, FIN: 1 }, grp: { data: 3, research: 2 } }],
      ["interview", "Phỏng vấn, quan sát để hiểu nhu cầu của người khác", { ind: { MKT: 1, HR: 1 }, grp: { research: 3, people: 1 } }],
      ["create", "Viết, thiết kế hoặc tạo nội dung", { ind: { MKT: 3 }, grp: { writing: 3, marketing: 2 } }],
      ["care", "Hướng dẫn, chăm sóc hoặc hỗ trợ người khác", { ind: { HR: 3 }, grp: { people: 3, comms: 1 } }],
      ["persuade", "Tư vấn, thuyết phục hoặc đàm phán", { ind: { OPS: 2 }, grp: { sales: 3, comms: 2 } }],
      ["plan", "Lên kế hoạch và điều phối công việc", { ind: { SC: 1, OPS: 2 }, grp: { process: 3 } }],
      ["check", "Kiểm tra chi tiết để tìm lỗi", { ind: { FIN: 2 }, grp: { risk: 3, finance: 1 } }],
      ["build", "Tạo công cụ số hoặc tự động hóa việc lặp lại", { ind: { DATA: 2 }, grp: { product: 3, data: 1 } }],
      ["machine", "Lắp ráp, vận hành hoặc sửa thiết bị", { ind: { SC: 2 }, grp: { supply: 2 } }],
      ["field", "Quan sát, đo đạc hoặc thu thập thông tin tại hiện trường", { ind: { SC: 1, MKT: 1 }, grp: { research: 2, supply: 1 } }],
      ["unsure", "Mình chưa rõ"]] },
    { id: "good", title: "Khi học, làm việc nhóm hoặc làm thêm, bạn thường làm tốt phần nào?", max: 2, opts: [
      ["find", "Tìm thông tin và rút ra ý chính", null, ["research"]],
      ["explain", "Giải thích hoặc trình bày để người khác dễ hiểu", null, ["writing"]],
      ["idea", "Nghĩ ra ý tưởng hoặc cách làm mới", null, ["marketing", "product"]],
      ["organize", "Sắp xếp công việc và theo dõi tiến độ", null, ["process"]],
      ["listen", "Lắng nghe và phối hợp với mọi người", null, ["comms", "people"]],
      ["detail", "Kiểm tra chi tiết và phát hiện chỗ sai", null, ["risk"]],
      ["hands", "Dùng công cụ hoặc làm việc thực hành", null, ["supply", "data"]],
      ["unsure", "Mình chưa biết thế mạnh của mình"]] },
    { id: "style", title: "Bạn thích làm việc theo cách nào?", max: 2, opts: [
      ["clear", "Có quy trình và hướng dẫn rõ ràng", { ind: { FIN: 1 }, grp: { risk: 1, process: 1, finance: 1 } }],
      ["free", "Được tự chọn cách giải quyết vấn đề", { grp: { product: 1, research: 1 } }],
      ["team", "Trao đổi và phối hợp với nhiều người", { ind: { HR: 1, OPS: 1 }, grp: { comms: 1, sales: 1, people: 1 } }],
      ["focus", "Có thời gian tập trung làm độc lập", { ind: { DATA: 1, FIN: 1 }, grp: { data: 1, research: 1 } }],
      ["varied", "Được làm nhiều loại nhiệm vụ khác nhau", { ind: { MKT: 1, OPS: 1 }, grp: { marketing: 1, process: 1 } }],
      ["unsure", "Mình chưa rõ"]] },
    { id: "start", title: "Khi thấy một nghề thú vị, bạn muốn bắt đầu bằng gì?", max: 1, opts: [["day", "Xem một ngày làm việc của nghề đó"], ["task", "Thử một nhiệm vụ ngắn"], ["skill", "Học một kỹ năng nền rồi thử thực hành"], ["path", "Xem lộ trình học và điều kiện để theo nghề"], ["unsure", "Mình chưa rõ"]] }
  ];
  const strengthsOf = q => [...new Set([].concat(q?.good ?? []).flatMap(id => QUESTIONS[2].opts.find(o => o[0] === id)?.[3] ?? []))];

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
    // 5 câu sở thích mới: câu 2 (việc muốn thử) và câu 4 (cách làm việc).
    [[1, "act"], [3, "style"]].forEach(([n, k]) => [].concat(bg.q?.[k] ?? []).forEach(id => { const o = QUESTIONS[n].opts.find(x => x[0] === id); if (o?.[2]) add(o[2]); }));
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
    ["adjacent", "Nghề gần", "Những nghề có thể tận dụng năng lực chuyển đổi."],
    ["stretch", "Stretch", "Những nghề có thể hướng tới nếu phát triển thêm năng lực."]
  ];
  const tierName = t => TIERS.find(x => x[0] === t)?.[1] ?? "";
  // ---------- Luồng tạo bản đồ nghề (tab "SỬA CV + MAP" 13/12): Hồ sơ → Sở thích → Gợi ý nghề ----------
  // Bước Hồ sơ gom vào một khung: CV (đọc bằng AI sau khi đồng ý trong popup) + thông tin cơ bản, trải nghiệm, kỹ năng, chứng chỉ.
  // Bước Sở thích: 5 câu, mỗi màn một câu. Xong thì về Khám phá → Dành cho bạn.
  const GOALS = QUESTIONS[0].opts.map(([id, label]) => [id, label]);
  const ui = { busy: false, error: "", step: null, more: {}, q: "", ind: "", sim: false, editing: null, adding: false, errs: {}, open: null, qi: 0, checked: false };
  const SHARE_KEY = "vaoviec-user-share";
  const el = () => document.querySelector("#matching");
  const ICONS = {
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    project: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    activity: '<circle cx="9" cy="8" r="3"/><path d="M3 20c.6-3.3 3-5 6-5s5.4 1.7 6 5M16 4.5a3 3 0 0 1 0 6M18 15c2 .6 3 2.2 3.4 5"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="m8.5 13-1.5 8 5-3 5 3-1.5-8"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    next: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const ic = (k, cls = "") => `<svg class="cm-ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
  const stepper = n => `<nav class="cm-stepper-wrap" aria-label="Tiến trình tạo bản đồ nghề"><ol class="cm-stepper">${["Hồ sơ", "Sở thích", "Gợi ý nghề"].map((t, i) => {
    const cur = i + 1 === n, done = i + 1 < n;
    const inner = `<b>${done ? ic("check") : i + 1}</b>${t}`;
    return `<li class="${cur ? "on" : done ? "done" : ""}"${cur ? ' aria-current="step"' : ""}>${done && i === 0 ? `<button type="button" data-cm-step="info">${inner}</button>` : `<span>${inner}</span>`}</li>`;
  }).join('<li class="cm-sep" aria-hidden="true"></li>')}</ol></nav>`;
  const errorBox = () => ui.error ? `<p class="ap-error" role="alert">${esc(ui.error)}</p>` : "";

  // Bản nháp của bước Hồ sơ: đọc từ dữ liệu đã lưu (kể cả dạng cũ: exp/did/more và kết quả phân tích cũ).
  const uid = () => Math.random().toString(36).slice(2, 9);
  const kindToType = k => /làm việc/i.test(k ?? "") ? "work" : /cuộc thi|dự án/i.test(k ?? "") ? "project" : "activity";
  const monthOf = s => { const m = String(s ?? "").match(/(\d{1,2})\s*[\/.-]\s*(\d{4})/); return m ? `${m[2]}-${m[1].padStart(2, "0")}` : (String(s ?? "").match(/^(\d{4})-(\d{2})$/) ? s : ""); };
  function draft() {
    if (ui.draft) return ui.draft;
    const d = data(), bg = d.input?.bg ?? {}, a = d.analysis, p = window.vv?.profile?.() ?? {};
    let exps = bg.exps;
    if (!exps) {
      exps = (a?.items ?? []).filter(i => !/Học vấn|Chứng chỉ|Công cụ|Kỹ năng/.test(i.kind ?? "")).map(i => ({ id: uid(), type: kindToType(i.kind), role: i.title ?? "", org: i.org ?? "", start: monthOf(i.start), end: monthOf(i.end), now: /hiện tại/i.test(i.end ?? ""), did: i.text ?? "" }));
      if (!exps.length && (bg.exp || bg.did)) exps = [{ id: uid(), type: "work", role: bg.exp ?? "", org: "", start: "", end: "", now: false, did: bg.did ?? "" }];
      if (bg.more) bg.more.split(/\n+/).map(s => s.trim()).filter(Boolean).forEach(s => exps.push({ id: uid(), type: "activity", role: "", org: "", start: "", end: "", now: false, did: s }));
    }
    const year = YEARS.includes(bg.year) ? bg.year : YEARS.includes(p.cohort) ? p.cohort : "";
    ui.draft = {
      stage: bg.stage ?? (bg.year === "Mới tốt nghiệp" ? "grad" : bg.year ? "study" : ""),
      major: bg.major ?? p.major ?? "", noMajor: !!bg.noMajor, year,
      exps: exps.map(x => ({ ...x, id: x.id ?? uid() })), noExp: !!bg.noExp,
      skills: [...(bg.skills ?? a?.tools ?? [])], noSkill: !!bg.noSkill,
      certs: [...(bg.certs ?? (a?.items ?? []).filter(i => /Chứng chỉ/.test(i.kind ?? "")).map(i => i.title || i.text))],
      cvName: bg.cvName ?? "", cvSize: bg.cvSize ?? 0, q: { ...(bg.q ?? {}) }
    };
    if (ui.draft.exps.length) ui.open ??= null;
    return ui.draft;
  }
  const kb = n => n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
  const typeLabel = t => EXP_TYPES.find(x => x[0] === t)?.[1] ?? EXP_TYPES[0][1];
  const expSummary = x => [x.role, x.org].filter(Boolean).join(" · ") || (x.did ? x.did.slice(0, 60) + (x.did.length > 60 ? "…" : "") : "Chưa điền");
  const fmtMonth = m => m ? m.split("-").reverse().join("/") : "";
  // Nội dung gửi AI phân tích (khi người dùng tự điền hoặc sửa sau khi đọc CV). Không gửi nguyên văn CV lần nữa.
  function storyFrom(f) {
    const stage = STAGES.find(s => s[0] === f.stage)?.[1];
    const lines = [`Giai đoạn: ${stage ?? "chưa rõ"}${f.stage === "study" && f.year ? ` (${f.year})` : ""}. Ngành học: ${f.noMajor ? "chưa có chuyên ngành" : f.major || "chưa rõ"}.`];
    const exps = f.noExp ? [] : f.exps.filter(x => x.role || x.did);
    if (exps.length) lines.push("Trải nghiệm:", ...exps.map(x => `- [${typeLabel(x.type)}] ${[x.role, x.org && `tại ${x.org}`].filter(Boolean).join(" ")}${x.start || x.end || x.now ? ` (${fmtMonth(x.start) || "?"} – ${x.now ? "hiện tại" : fmtMonth(x.end) || "?"})` : ""}${x.did ? `: ${x.did}` : ""}`));
    if (!f.noSkill && f.skills.length) lines.push(`Kỹ năng & công cụ: ${f.skills.join(", ")}.`);
    if (f.certs.filter(Boolean).length) lines.push(`Chứng chỉ & giải thưởng: ${f.certs.filter(Boolean).join("; ")}.`);
    return lines.join("\n").slice(0, 6000);
  }
  // Dấu vân tay của hồ sơ: không đổi thì dùng lại kết quả phân tích, không gửi AI lần nữa.
  const sigOf = f => { const s = JSON.stringify([f.stage, f.major, f.noMajor, f.year, f.noExp ? [] : f.exps.map(x => [x.type, x.role, x.org, x.start, x.end, x.now, x.did]), f.noSkill ? [] : f.skills, f.certs]); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h); };
  const needsAi = f => { const d = data(); return !(d.analysis && d.analysis.sig === sigOf(f)) && storyFrom(f).length >= 60 && (!f.noExp && f.exps.some(x => x.role || x.did) || !f.noSkill && f.skills.length >= 2); };
  // Lưu nháp ngay khi sửa để không mất dữ liệu đã nhập (dùng chung với Hồ sơ).
  function saveDraft() {
    const f = draft(), d = data(), prev = d.input?.bg ?? {};
    const bg = { ...prev, stage: f.stage, major: f.noMajor ? "" : f.major.trim(), noMajor: f.noMajor, year: f.stage === "study" ? f.year : "", exps: f.exps, noExp: f.noExp, skills: f.skills, noSkill: f.noSkill, certs: f.certs.filter(Boolean), cvName: f.cvName, cvSize: f.cvSize, q: f.q };
    bg.story = storyFrom(f).slice(0, 1500);
    delete bg.exp; delete bg.did; delete bg.more;
    write(KEY, { ...d, input: { ...(d.input ?? {}), bg }, updatedAt: Date.now() });
  }
  const isEditing = () => data().analysis?.confirmed === true && !!draft().q?.goal;
  const err = k => ui.errs[k] ? `<p class="cm-err" id="cm-e-${k}">${esc(ui.errs[k])}</p>` : "";
  const inv = k => ui.errs[k] ? ` aria-invalid="true" aria-describedby="cm-e-${k}"` : "";
  function expHtml(x, i) {
    const open = ui.open === x.id;
    return `<li class="cm-x${open ? " open" : ""}" data-x="${x.id}">
      <div class="cm-x-head">${ic(x.type)}<button type="button" class="cm-x-toggle" data-cm-x="toggle" aria-expanded="${open}" aria-controls="cm-xb-${x.id}"><strong>${esc(typeLabel(x.type))}</strong><small>${esc(expSummary(x))}</small></button>
        <button type="button" class="cm-icon" data-cm-x="toggle" aria-label="Sửa trải nghiệm ${i + 1}">${ic("edit")}</button><button type="button" class="cm-icon" data-cm-x="del" aria-label="Xoá trải nghiệm ${i + 1}">${ic("trash")}</button><button type="button" class="cm-icon cm-chev" data-cm-x="toggle" aria-hidden="true" tabindex="-1">${ic("chev")}</button></div>
      <div class="cm-x-body" id="cm-xb-${x.id}"${open ? "" : " hidden"}>
        <div class="ap-field"><span class="cm-lbl">Loại trải nghiệm</span><div class="cm-seg" role="radiogroup" aria-label="Loại trải nghiệm">${EXP_TYPES.map(([t, l]) => `<label><input type="radio" name="type-${x.id}" value="${t}" data-xf="type"${x.type === t ? " checked" : ""}><span>${esc(l)}</span></label>`).join("")}</div></div>
        <div class="cm-grid2"><div class="ap-field"><label for="cm-r-${x.id}">${x.type === "work" ? "Vị trí" : "Vai trò"}</label><input id="cm-r-${x.id}" data-xf="role" maxlength="120" value="${esc(x.role)}" placeholder="${x.type === "work" ? "Ví dụ: Thực tập sinh Marketing" : "Ví dụ: Trưởng nhóm nghiên cứu"}"></div>
          <div class="ap-field"><label for="cm-o-${x.id}">${x.type === "work" ? "Nơi làm việc" : "Tổ chức, CLB hoặc cuộc thi"}</label><input id="cm-o-${x.id}" data-xf="org" maxlength="120" value="${esc(x.org)}" placeholder="${x.type === "work" ? "Ví dụ: Studio Mây" : "Ví dụ: CLB Kinh doanh"}"></div></div>
        <div class="cm-grid2"><div class="ap-field"><label for="cm-s-${x.id}">Bắt đầu</label><input id="cm-s-${x.id}" type="month" data-xf="start" value="${esc(x.start)}"></div>
          <div class="ap-field"><label for="cm-n-${x.id}">Kết thúc</label><input id="cm-n-${x.id}" type="month" data-xf="end" value="${esc(x.end)}"${x.now ? " disabled" : ""}><label class="cm-check sm"><input type="checkbox" data-xf="now"${x.now ? " checked" : ""}> Đang làm</label></div></div>
        <div class="ap-field"><label for="cm-d-${x.id}">Bạn đã trực tiếp làm gì?</label><textarea id="cm-d-${x.id}" data-xf="did" rows="2" maxlength="300" placeholder="Ví dụ: Lập lịch nội dung, viết bài và theo dõi lượt tương tác.">${esc(x.did)}</textarea></div>
        <div class="cm-x-foot"><button type="button" class="hub-link" data-cm-x="toggle">Thu gọn</button></div>
      </div></li>`;
  }
  function infoHtml() {
    const f = draft(), d = data();
    const majors = [...new Set(roleList().flatMap(majorsOf))].sort((x, y) => x.localeCompare(y, "vi"));
    const skillList = [...new Set([...roleList().flatMap(r => r.required_skills), "Excel", "Google Sheets", "PowerPoint", "Canva", "SQL", "Power BI", "Python", "Tiếng Anh", "Word", "Figma", "Photoshop", "CapCut"])].sort((x, y) => x.localeCompare(y, "vi"));
    const ai = needsAi(f);
    const cvBox = f.cvName
      ? `<div class="cm-filebar">${ic("file")}<span><strong>${esc(f.cvName)}</strong>${f.cvSize ? `<small>${/\.txt$/i.test(f.cvName) ? "TXT" : "PDF"} · ${kb(f.cvSize)}</small>` : ""}</span><span class="cm-read">${ic("check")}Đã đọc</span><label class="hub-link cm-change">${ic("swap")}Đổi tệp<input type="file" accept=".pdf,.txt,application/pdf,text/plain" data-cm-file class="sr-only"></label></div>`
      : `<label class="cm-drop" data-cm-drop>${ic("upload", "cm-up")}<span><strong>Kéo thả CV vào đây</strong><span>PDF hoặc TXT, tối đa 5 MB</span><span class="hub-btn cm-pick">Chọn tệp CV</span></span><input type="file" accept=".pdf,.txt,application/pdf,text/plain" data-cm-file class="sr-only"></label>`;
    return `${stepper(1)}<form class="cm-form cm-sheet" data-cm-form="info" novalidate>
      <section class="cm-part"><h2>Bắt đầu bằng CV</h2>${cvBox}${err("cv")}<p class="cm-hint">${f.cvName ? "Kiểm tra lại thông tin bên dưới. Trường chưa đọc được để trống cho bạn bổ sung." : "Bạn sẽ xác nhận trước khi CV được gửi để AI đọc. Không có CV thì điền trực tiếp bên dưới."}</p></section>
      <section class="cm-part"><div class="cm-part-h"><h2>Thông tin cơ bản</h2><span class="cm-req-note"><b>*</b> Thông tin cần có</span></div>
        <fieldset class="ap-field cm-fs"><legend>Bạn đang ở giai đoạn nào? <b class="cm-req">*</b></legend><div class="cm-radios"${inv("stage")}>${STAGES.map(([id, l]) => `<label class="cm-radio"><input type="radio" name="stage" value="${id}" data-f="stage"${f.stage === id ? " checked" : ""}><span>${l}</span></label>`).join("")}</div>${err("stage")}</fieldset>
        <div class="cm-grid2"><div class="ap-field"><label for="cm-major">Ngành học <b class="cm-req">*</b></label><input id="cm-major" data-f="major" list="cm-majors" maxlength="120" value="${esc(f.major)}" placeholder="Nhập hoặc chọn ngành học"${f.noMajor ? " disabled" : ""}${inv("major")}><datalist id="cm-majors">${majors.map(m => `<option value="${esc(m)}">`).join("")}</datalist>
            <label class="cm-check"><input type="checkbox" data-f="noMajor"${f.noMajor ? " checked" : ""}> Chưa có chuyên ngành</label>${err("major")}</div>
          ${f.stage === "study" ? `<div class="ap-field"><label for="cm-year">Năm học <b class="cm-req">*</b></label><select id="cm-year" data-f="year"${inv("year")}><option value="">Chọn năm học</option>${YEARS.map(y => `<option${f.year === y ? " selected" : ""}>${y}</option>`).join("")}</select>${err("year")}</div>` : ""}</div>
      </section>
      <section class="cm-part"><div class="cm-part-h"><h2>Trải nghiệm của bạn <b class="cm-req">*</b></h2>${f.noExp ? "" : `<div class="cm-add"><button type="button" class="hub-link" data-cm-x="add" aria-haspopup="true" aria-expanded="${!!ui.addMenu}">${ic("plus")}Thêm trải nghiệm</button>${ui.addMenu ? `<div class="cm-add-menu" role="menu">${EXP_TYPES.map(([t, l]) => `<button type="button" role="menuitem" data-cm-x="new" data-type="${t}">${ic(t)}${esc(l)}</button>`).join("")}</div>` : ""}</div>`}</div>
        ${f.noExp ? "" : f.exps.length ? `<ul class="cm-xs">${f.exps.map(expHtml).join("")}</ul>` : `<button type="button" class="cm-x-empty" data-cm-x="new" data-type="work">${ic("work")}<span><strong>Kinh nghiệm làm việc / dự án / hoạt động</strong><small>Thực tập, làm thêm, CLB, cuộc thi, dự án môn học…</small></span>${ic("plus")}</button>`}
        <label class="cm-check"><input type="checkbox" data-f="noExp"${f.noExp ? " checked" : ""}> Mình chưa có trải nghiệm</label>${err("exps")}</section>
      <section class="cm-part"><div class="cm-part-h"><h2>Kỹ năng &amp; công cụ <b class="cm-req">*</b></h2></div>
        ${f.noSkill ? "" : `${f.skills.length ? `<ul class="cm-tags" aria-label="Kỹ năng đã thêm">${f.skills.map((s, i) => `<li>${esc(s)}<button type="button" data-cm-skill-del="${i}" aria-label="Xoá ${esc(s)}">${ic("x")}</button></li>`).join("")}</ul>` : ""}
        <div class="cm-tag-add"><label class="sr-only" for="cm-skill">Thêm kỹ năng, công cụ hoặc ngoại ngữ</label><input id="cm-skill" list="cm-skills" maxlength="60" placeholder="Chọn kỹ năng, công cụ hoặc ngoại ngữ rồi nhấn Enter"${inv("skills")}><datalist id="cm-skills">${skillList.map(s => `<option value="${esc(s)}">`).join("")}</datalist><button type="button" class="hub-link" data-cm="skill-add">${ic("plus")}Thêm kỹ năng</button></div>
        ${f.cvName && f.skills.length ? '<p class="cm-hint">Kiểm tra lại các kỹ năng được đọc từ CV.</p>' : ""}`}
        <label class="cm-check"><input type="checkbox" data-f="noSkill"${f.noSkill ? " checked" : ""}> Mình chưa rõ thế mạnh</label>${err("skills")}</section>
      <details class="cm-part cm-certs"${f.certs.length ? " open" : ""}><summary>${ic("award")}<strong>Chứng chỉ &amp; giải thưởng</strong><span class="cm-opt-tag">${f.certs.filter(Boolean).length ? `${f.certs.filter(Boolean).length} mục` : "không bắt buộc"}</span>${ic("chev", "cm-chev")}</summary>
        <ul class="cm-certlist">${f.certs.map((c, i) => `<li><label class="sr-only" for="cm-c-${i}">Chứng chỉ hoặc giải thưởng ${i + 1}</label><input id="cm-c-${i}" data-cert="${i}" maxlength="160" value="${esc(c)}" placeholder="Ví dụ: IELTS 7.0, Giải Nhì cuộc thi Marketing Arena 2025"><button type="button" class="cm-icon" data-cm-cert-del="${i}" aria-label="Xoá mục ${i + 1}">${ic("trash")}</button></li>`).join("")}</ul>
        <button type="button" class="hub-link" data-cm="cert-add">${ic("plus")}Thêm minh chứng</button></details>
      ${ai ? `<div class="cm-ai"><strong>Phân tích hồ sơ bằng AI</strong><p>VAOVIEC. dùng Gemini của Google để đọc trải nghiệm và gợi ý hướng nghề. Email, số điện thoại được che trước khi gửi.</p>
        <p class="cm-ai-links"><button type="button" class="hub-link" data-cm="preview-send" aria-expanded="${!!ui.preview}">Xem dữ liệu sẽ gửi</button> · <a class="hub-link" href="#/dieu-khoan?muc=du-lieu" target="_blank" rel="noopener">Cách xử lý dữ liệu</a></p>
        ${ui.preview ? `<pre class="cm-sendpre" tabindex="0" aria-label="Dữ liệu sẽ gửi cho AI">${esc(redact(storyFrom(f)))}</pre><p class="cm-hint">Muốn sửa thì chỉnh trực tiếp các trường phía trên.</p>` : ""}</div>` : ""}
      ${errorBox()}
      <div class="cm-foot"><a class="hub-link" href="#/career-map?linh-vuc">Khám phá nghề</a>${d.analysis?.confirmed ? '<a class="vv-btn vv-btn-ghost" href="#/career-map?for-you">Huỷ</a>' : ""}<button class="hub-btn cm-next"${ui.busy ? " disabled" : ""}>${ui.busy ? "Đang phân tích hồ sơ…" : isEditing() ? (ai ? "Đồng ý và cập nhật bản đồ" : "Lưu và cập nhật bản đồ") : ai ? "Đồng ý và tiếp tục" : "Tiếp tục"}${ui.busy ? "" : ic("next")}</button></div>
      ${ui.busy ? '<p class="sr-only" role="status">Đang phân tích hồ sơ, thường mất 5–20 giây.</p>' : ""}
    </form>`;
  }
  // Bước Sở thích: mỗi màn một câu, giữ đáp án khi quay lại.
  function interestHtml() {
    const f = draft(), i = Math.min(Math.max(ui.qi, 0), QUESTIONS.length - 1), Q = QUESTIONS[i];
    const sel = [].concat(f.q[Q.id] ?? []).filter(Boolean), full = Q.max > 1 && sel.length >= Q.max && !sel.includes("unsure");
    const type = Q.max === 1 ? "radio" : "checkbox";
    return `${stepper(2)}<form class="cm-form cm-sheet cm-qcard" data-cm-form="interest" data-q="${Q.id}" novalidate>
      <div class="cm-qhead"><span>Câu ${i + 1}/${QUESTIONS.length}</span><span>${Q.max === 1 ? "Chọn 1" : `Chọn tối đa ${Q.max}`}</span></div>
      <div class="cm-qbar" aria-hidden="true">${QUESTIONS.map((_, k) => `<i${k <= i ? ' class="on"' : ""}></i>`).join("")}</div>
      <fieldset class="cm-qset"><legend><h2 id="cm-qt">${esc(Q.title)}</h2></legend>
        <div class="cm-opts">${Q.opts.map(([id, label]) => { const on = sel.includes(id); return `<label class="cm-opt${on ? " on" : ""}"><input type="${type}" name="${Q.id}" value="${id}"${on ? " checked" : ""}${full && !on ? " disabled" : ""}><span class="cm-mark" aria-hidden="true">${ic("check")}</span><span>${esc(label)}</span></label>`; }).join("")}</div>
        <p class="cm-hint" aria-live="polite">${full ? `Bạn đã chọn đủ ${Q.max}. Bỏ một lựa chọn để đổi.` : ""}</p></fieldset>
      <div class="cm-foot"><button type="button" class="hub-link cm-back" data-cm="q-back">${ic("back")}Quay lại</button><button class="hub-btn cm-next"${sel.length ? "" : " disabled"}>${i === QUESTIONS.length - 1 ? "Xem bản đồ nghề" : "Tiếp tục"}${ic("next")}</button></div>
    </form>`;
  }

  const statusLabel = { verified: "Đã kiểm chứng qua mô phỏng", inferred: "Suy luận từ hồ sơ", self: "Tự nhận diện", gap: "Cần bổ sung" };
  const industryLabel = role => (typeof industryTabs !== "undefined" && industryTabs[role.industry_id]) || role.industry_group;
  // Một dòng lý do ngắn trên thẻ nghề (S04).
  function reason(x) {
    const p = x.skills.find(s => s.status === "verified") ?? x.skills.find(s => s.status === "inferred");
    const short = t => { t = String(t ?? ""); return t.length > 70 ? t.slice(0, 68).trim() + "…" : t; };
    let out = p?.status === "verified" ? `Bạn đã thể hiện ${p.skill} trong mô phỏng.`
      : p?.src ? `Trải nghiệm “${short(p.src)}” cho thấy năng lực gần với ${p.skill}.`
      : p ? `Trải nghiệm của bạn gần với ${p.skill}.`
      : x.mf === 1 ? "Ngành học của bạn thường được tuyển cho nghề này."
      : x.skills.find(s => s.status === "self") ? `Nghề cần ${x.skills.find(s => s.status === "self").skill}, gần với thế mạnh bạn chọn.`
      : "Có năng lực chuyển đổi từ hồ sơ của bạn.";
    if (x.interest != null && x.interest >= 60) out += " Nghề cũng gần với những việc bạn muốn thử.";
    return out;
  }
  const rulesHtml = () => `<details class="cm-rules" open><summary>Quy tắc phân nhóm Best-fit / Nghề gần / Stretch</summary>
      <div class="cm-scroll"><table class="cm-table"><thead><tr><th>Nhánh</th><th>Profile Match</th><th>Điều kiện bổ sung</th></tr></thead><tbody>
        <tr><td>Best-fit</td><td>Từ 70% trở lên</td><td>Có ít nhất một liên hệ trực tiếp với nghề: ngành học thường được tuyển, hồ sơ có trải nghiệm đúng nghề, hoặc đã đạt từ 2 tiêu chí trong mô phỏng của nghề</td></tr>
        <tr><td>Nghề gần</td><td>Từ 50% (gồm cả nghề từ 70% nhưng chưa có liên hệ trực tiếp)</td><td>Đáp ứng chủ yếu nhờ năng lực chuyển đổi</td></tr>
        <tr><td>Stretch</td><td>Từ 30% đến dưới 50%</td><td>Interest Match từ 60%, hoặc nghề cần năng lực bạn muốn phát triển. Hồ sơ thiếu dữ liệu không tự động xếp Stretch.</td></tr>
      </tbody></table></div>
      <ul class="cm-list"><li>Mỗi nghề chỉ thuộc một nhánh: xét lần lượt Best-fit, Nghề gần rồi Stretch, nên không có chồng lấn.</li><li>Profile Match = 80% mức đáp ứng năng lực cốt lõi + 20% mức phù hợp ngành học. Năng lực có minh chứng (CV, trải nghiệm, mô phỏng) tính 1; tự nhận diện tính 0,5; chỉ có nền tảng gần tính 0,3.</li><li>Interest Match tính từ sở thích, loại việc và môi trường bạn chọn. Market Outlook chỉ dùng để sắp thứ tự trong cùng nhánh.</li></ul>
      <p class="ref-note">Phần trăm không phải xác suất thành công hay mức phù hợp nghề đã được kiểm chứng. Ngưỡng là đề xuất ban đầu, sẽ hiệu chỉnh khi có dữ liệu thực tế.</p>
    </details>`;
  // Công tắc chia sẻ hồ sơ với nhà tuyển dụng (tab "chỗ tick đồng ý" mục 3): mặc định tắt, dùng chung trạng thái ở mọi nơi.
  const shareOn = () => !!read(SHARE_KEY, {})?.on;
  function shareToggle(compact = false) {
    const on = shareOn(), signed = typeof readAccount === "function" && !!readAccount()?.id;
    if (compact) return `<div class="cm-share compact"><svg class="cm-ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS.activity}</svg><strong id="cm-share-l">Chia sẻ hồ sơ với nhà tuyển dụng</strong><p id="cm-share-d">Cho phép nhà tuyển dụng đối tác xem hồ sơ tuyển dụng của bạn để liên hệ về cơ hội phù hợp.${on && !signed ? " Đăng nhập để lựa chọn này gắn với tài khoản." : ""}</p><button type="button" role="switch" aria-checked="${on}" class="cm-switch" data-cm="share" aria-labelledby="cm-share-l" aria-describedby="cm-share-d"><i aria-hidden="true"></i></button></div>`;
    return `<div class="cm-share"><button type="button" role="switch" aria-checked="${on}" class="cm-switch" data-cm="share" aria-labelledby="cm-share-l" aria-describedby="cm-share-d"><i aria-hidden="true"></i></button>
      <div><strong id="cm-share-l">Chia sẻ hồ sơ với nhà tuyển dụng</strong><p id="cm-share-d">Cho phép nhà tuyển dụng đối tác xem hồ sơ tuyển dụng của bạn để liên hệ về cơ hội phù hợp.</p>
      <small>${on ? "Đang bật cho nhóm đối tác. " : ""}Chỉ chia sẻ hồ sơ tuyển dụng đã lập; bài vừa làm và điểm AI không tự được gửi.${on && !signed ? " Đăng nhập để lựa chọn này gắn với tài khoản của bạn." : ""} <a href="#/dieu-khoan?muc=chia-se">Họ thấy những gì?</a></small></div></div>`;
  }
  function render() {
    const parts = location.hash.split("?")[0].split("/");
    // Refactor Khám phá 12/12: Career Details cũ của Flow 1 chuyển thành cửa sổ chi tiết trên Bản đồ nghề nghiệp.
    if (parts[2]) { location.replace(`#/roles/${encodeURIComponent(decodeURIComponent(parts[2]))}?chi-tiet`); return; }
    // #/career-matching?buoc=info|interest: mở thẳng một bước (nút "Cập nhật thông tin" trên bản đồ và trong Hồ sơ).
    // Bước "review" và "confirm" cũ đã gộp vào bước Hồ sơ.
    const want = new URLSearchParams(location.hash.split("?")[1] ?? "").get("buoc");
    if (want) { ui.step = want === "interest" ? "interest" : "info"; ui.qi = 0; ui.error = ""; ui.errs = {}; ui.draft = null; history.replaceState(null, "", "#/career-matching"); }
    const d = data(), a = d.analysis;
    let step = ui.step ?? (!a ? "info" : a.confirmed === false ? "interest" : "map");
    if (step === "interest" && !a) step = "info";
    // Đã có bản đồ: về Khám phá → Dành cho bạn.
    if (step === "map") { location.replace("#/career-map?for-you"); return; }
    const f = draft();
    const head = {
      info: [f.cvName ? "Kiểm tra hồ sơ của bạn" : "Tạo hồ sơ nền tảng", f.cvName ? "Thông tin đã được điền từ CV. Bạn có thể chỉnh sửa hoặc bổ sung." : "Thêm thông tin để nhận gợi ý nghề phù hợp."],
      interest: ["Sở thích & mục tiêu", "Chia sẻ điều bạn muốn để nhận gợi ý nghề phù hợp hơn."]
    }[step];
    el().innerHTML = `<div class="cmo-flow"><div class="cm-head"><h1 tabindex="-1">${head[0]}</h1><p>${head[1]}</p></div>${step === "interest" ? interestHtml() : infoHtml()}</div>`;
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
  // ---------- Thử công việc: danh sách nghề #/trai-nghiem (thiết kế lại 20/12, docs/redesign-thu-cong-viec) ----------
  // Bộ lọc nằm trên URL: ?q=&linh-vuc=DATA&an-da-nop=1&duoi-15=1&sap=ten|phu-hop&trang-thai=da-bat-dau
  const CATS = [["FIN", "fin"], ["MKT", "marketing"], ["HR", "hr"], ["OPS", "ops"], ["DATA", "data"], ["SC", "sc"]];
  const catVar = id => `var(--vv-cat-${CATS.find(c => c[0] === id)?.[1] ?? "ops"})`;
  const catName = id => (typeof industryTabs !== "undefined" && industryTabs[id]) || id;
  const dot = id => `<span class="tc-dot" style="--dot:${catVar(id)}" aria-hidden="true"></span>`;
  const catLabel = id => `<span class="tc-cat">${dot(id)}${esc(catName(id))}</span>`;
  const IC = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
    filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>'
  };
  const stOf = id => SIM_STATUS[getSimulationProgress().statusOf(id)] ?? SIM_STATUS.new;
  const pill = ([k, l]) => `<span class="tc-st ${k}">${l}</span>`;
  const maxMins = d => Math.max(...(String(d ?? "").match(/\d+/g) ?? [99]).map(Number));
  const skillsOf = role => Object.values(SKILL_MAP?.[role.mission_id] ?? {});
  // Chuỗi tìm kiếm: tên nghề (Anh, Việt, tên gọi khác), kỹ năng, công cụ, tình huống; bỏ dấu tiếng Việt.
  const hay = new Map();
  const hayOf = role => hay.get(role) ?? hay.set(role, norm([role.role_name, role.role_name_vi, ...(role.search_aliases ?? []), ...role.required_skills, ...skillsOf(role), ...(role.common_tools ?? []), missions[role.mission_id]?.caseName].join(" | "))).get(role);
  function filters() {
    const q = new URLSearchParams(location.hash.split("?")[1] ?? "");
    const cat = q.get("linh-vuc") ?? "", sort = q.get("sap") ?? "";
    return { q: q.get("q") ?? "", cat: CATS.some(c => c[0] === cat) ? cat : "", hideDone: q.get("an-da-nop") === "1", short: q.get("duoi-15") === "1", sort: ["ten", "phu-hop"].includes(sort) ? sort : "", started: q.get("trang-thai") === "da-bat-dau" };
  }
  function filterUrl(f) {
    const q = new URLSearchParams();
    if (f.q.trim()) q.set("q", f.q.trim());
    if (f.cat) q.set("linh-vuc", f.cat);
    if (f.started) q.set("trang-thai", "da-bat-dau");
    if (f.hideDone) q.set("an-da-nop", "1");
    if (f.short) q.set("duoi-15", "1");
    if (f.sort) q.set("sap", f.sort);
    const s = q.toString();
    return "#/trai-nghiem" + (s ? "?" + s : "");
  }
  function pickerData(f) {
    const r = data().analysis ? compute() : null;
    const rank = new Map(r?.list.map((x, i) => [x.role, { i, tier: x.tier }]) ?? []);
    const sim = getSimulationProgress(), order = { progress: 0, submitted: 1, new: 2 };
    const all = playable();
    const words = norm(f.q).split(" ").filter(Boolean);
    let list = all.filter(role => {
      const st = sim.statusOf(role.mission_id);
      return (!words.length || words.every(w => hayOf(role).includes(w)))
        && (!f.hideDone || st !== "submitted") && (!f.short || maxMins(missions[role.mission_id].duration) <= 15)
        && (!f.started || st !== "new");
    });
    const base = list; // số đếm của chip tính trên các bộ lọc khác, trước khi lọc lĩnh vực
    if (f.cat) list = list.filter(role => role.industry_id === f.cat);
    const byName = (a, b) => a.role_name.localeCompare(b.role_name);
    const sortMode = f.sort === "phu-hop" && !r ? "" : f.sort;
    list.sort(sortMode === "ten" ? byName : sortMode === "phu-hop" ? (a, b) => (rank.get(a)?.i ?? 999) - (rank.get(b)?.i ?? 999)
      : (a, b) => order[sim.statusOf(a.mission_id)] - order[sim.statusOf(b.mission_id)] || (sim.of(b.mission_id)?.info.updatedAt ?? 0) - (sim.of(a.mission_id)?.info.updatedAt ?? 0) || byName(a, b));
    return { r, rank, sim, all, base, list };
  }
  function roleCard(role, rank) {
    const m = missions[role.mission_id], st = stOf(role.mission_id), tier = rank.get(role)?.tier;
    const url = st[0] === "new" ? `#/trai-nghiem/${role.role_slug}` : workspacePath(m, role) + (st[0] === "done" ? "#result" : "");
    const verb = st[0] === "new" ? "Thử nhiệm vụ" : st[0] === "done" ? "Xem kết quả" : "Tiếp tục";
    return `<li class="tc-card"><div class="tc-card-top">${catLabel(role.industry_id)}${pill(st)}</div>
      <div><h3>${esc(role.role_name)}</h3><p class="tc-vi">${esc(role.role_name_vi)}</p></div>
      <p class="tc-case"><span>TÌNH HUỐNG</span>${esc(m.caseName)}</p>
      <div class="tc-card-foot"><span class="tc-meta">${IC.clock}${esc(m.duration)}${tier === "adjacent" ? '<span class="tc-near">Nghề gần</span>' : ""}</span>
        <a class="tc-btn${st[0] === "new" ? " ghost" : ""}" href="${esc(url)}" aria-label="${verb} ${esc(role.role_name)}">${verb}</a></div></li>`;
  }
  function renderPicker(box) {
    const f = filters(), { r, rank, sim, all, base, list } = pickerData(f);
    const grouped = !f.cat && !f.q.trim() && !f.started;
    const count = id => base.filter(x => x.industry_id === id).length;
    const chips = [["", "Tất cả", base.length], ...CATS.map(([id]) => [id, catName(id), count(id)]).sort((a, b) => b[2] - a[2])];
    const cont = sim.started;
    const filtered = f.q || f.cat || f.hideDone || f.short || f.started;
    const groups = CATS.map(([id]) => [id, list.filter(x => x.industry_id === id)]).filter(([, l]) => l.length).sort((a, b) => b[1].length - a[1].length);
    const sec2 = `<div class="tc-sub" id="tc-more">
        <div class="tc-checks"><label><input type="checkbox" data-tc-f="hideDone"${f.hideDone ? " checked" : ""}> Ẩn nghề đã nộp</label>
          <label><input type="checkbox" data-tc-f="short"${f.short ? " checked" : ""}> Dưới 15 phút</label></div>
        <label class="tc-sort">Sắp xếp <select data-tc-f="sort"><option value="">Đang làm lên trước</option><option value="ten"${f.sort === "ten" ? " selected" : ""}>Tên A–Z</option>${r ? `<option value="phu-hop"${f.sort === "phu-hop" ? " selected" : ""}>Phù hợp với tôi</option>` : ""}</select></label>
        <button type="button" class="tc-btn tc-sheet-done" data-tc="sheet-close">Xem ${list.length} nghề</button></div>`;
    box.innerHTML = `<section class="tc-hero"><p class="tc-eyebrow">THỬ CÔNG VIỆC</p>
        <h1>Thử <em>một ngày làm</em> nghề bạn đang tò mò</h1>
        <p class="tc-lead">${all.length} nghề, mỗi nghề một tình huống thật từ doanh nghiệp giả lập, làm trong 15–20 phút. Không cần làm bài định hướng nghề trước.</p>
        <div class="tc-searchrow"><div class="tc-search">${IC.search}<label class="sr-only" for="tc-q">Tìm nghề hoặc kỹ năng</label><input id="tc-q" type="search" autocomplete="off" value="${esc(f.q)}" placeholder="Tìm nghề, kỹ năng hoặc tình huống… (vd: Excel, phỏng vấn, báo cáo)"></div>
          <a class="tc-btn ghost lg" href="#/career-map?for-you">Chưa biết chọn gì? Gợi ý nghề cho tôi</a></div></section>
      ${cont.length ? `<section class="tc-cont" aria-labelledby="tc-cont-h"><div class="tc-h2row"><h2 id="tc-cont-h">Tiếp tục nơi bạn dừng <small>${sim.progress.length} đang làm · ${sim.submitted.length} đã nộp</small></h2><a class="tc-more" href="${esc(filterUrl({ ...f, started: true, cat: "", q: "" }))}" data-tc-push>Xem tất cả →</a></div>
        <ul class="tc-strip">${cont.map(x => { const st = SIM_STATUS[x.info.status]; return `<li><a class="tc-mini" href="${esc(workspacePath(x.mission, x.role))}${x.info.status === "submitted" ? "#result" : ""}"><span class="tc-card-top">${catLabel(x.role.industry_id)}${pill(st)}</span><strong>${esc(x.role.role_name)}</strong><span class="tc-mini-case">${esc(x.mission.caseName)}</span><span class="tc-mini-go">${x.info.status === "submitted" ? "Xem kết quả" : "Tiếp tục"} <span aria-hidden="true">→</span></span></a></li>`; }).join("")}</ul></section>` : ""}
      <section class="tc-main" aria-label="Danh sách nghề">
        <div class="tc-filters"><div class="tc-chips" role="group" aria-label="Lọc theo lĩnh vực">${chips.map(([id, l, n]) => `<button type="button" data-tc-cat="${id}" aria-pressed="${f.cat === id}">${id ? dot(id) : ""}${esc(l)} <span class="tc-n">${n}</span></button>`).join("")}</div>
          <button type="button" class="tc-btn ghost tc-sheet-open" data-tc="sheet-open" aria-expanded="false" aria-controls="tc-more">${IC.filter}Bộ lọc${f.hideDone || f.short || f.sort ? ` <span class="tc-n">${[f.hideDone, f.short, f.sort].filter(Boolean).length}</span>` : ""}</button>
          <div class="tc-sheet-back" data-tc="sheet-close" hidden></div>${sec2}</div>
        ${f.started ? `<p class="tc-active">Đang xem: bài bạn đã bắt đầu <button type="button" data-tc="started-off" aria-label="Bỏ lọc bài đã bắt đầu">${IC.x}</button></p>` : ""}
        <p class="sr-only" aria-live="polite" id="tc-live">Có ${list.length} nghề</p>
        ${!list.length ? `<div class="tc-empty"><h2>Không có nghề nào khớp</h2><p>Thử bỏ bớt điều kiện lọc hoặc tìm bằng từ khoá khác.</p><button type="button" class="tc-btn" data-tc="clear">Xoá bộ lọc</button></div>`
          : grouped ? groups.map(([id, l]) => `<div class="tc-group"><div class="tc-h2row"><h2>${dot(id)}${esc(catName(id))} <small>${l.length} nghề</small></h2>${l.length > 6 ? `<a class="tc-more" href="${esc(filterUrl({ ...f, cat: id }))}" data-tc-push>Xem tất cả ${l.length} →</a>` : ""}</div>
              <ul class="tc-grid">${l.slice(0, 6).map(x => roleCard(x, rank)).join("")}</ul></div>`).join("")
          : `<div class="tc-group">${filtered ? `<div class="tc-h2row"><h2>${f.cat ? `${dot(f.cat)}${esc(catName(f.cat))}` : "Kết quả"} <small>${list.length} nghề</small></h2></div>` : ""}<ul class="tc-grid">${list.map(x => roleCard(x, rank)).join("")}</ul></div>`}
      </section>
      <section class="tc-band" aria-labelledby="tc-how-h"><h2 id="tc-how-h">Một nhiệm vụ diễn ra <em>như thế nào?</em></h2>
        <ol class="tc-how">${[["Đọc tình huống trong Hộp thư", "Sếp hoặc khách hàng giả lập gửi email kèm tài liệu, giống ngày đầu đi làm."], ["Chọn Làm quen hoặc Thử sức", "Làm quen có kiến thức nền và gợi ý từng bước. Thử sức tự làm theo yêu cầu."], ["Nhận phản hồi, ghi vào hồ sơ", "Xem chấm theo tiêu chí, rồi đưa bài đạt chuẩn vào hồ sơ năng lực và CV."]].map(([t, d], i) => `<li><span class="tc-stepno">BƯỚC ${i + 1}</span><strong>${t}</strong><p>${d}</p></li>`).join("")}</ol></section>`;
    box.classList.add("tc-page");
  }
  // Đổi bộ lọc: ghi URL (pushState để nút Back quay lại bộ lọc trước), vẽ lại tại chỗ, giữ focus.
  function setFilters(patch, { push = true, focus } = {}) {
    const url = filterUrl({ ...filters(), ...patch });
    if (url !== location.hash) history[push ? "pushState" : "replaceState"](null, "", url);
    const box = document.querySelector("#journey");
    const y = scrollY, wasOpen = !!box.querySelector("#tc-more.open");
    renderPicker(box);
    scrollTo(0, y);
    if (wasOpen) sheet(true); // đang chỉnh trong bảng Bộ lọc trên điện thoại: giữ bảng mở
    if (focus) box.querySelector(focus)?.focus();
  }
  const sheet = open => {
    const box = document.querySelector("#journey"), more = box.querySelector("#tc-more"), btn = box.querySelector(".tc-sheet-open"), back = box.querySelector(".tc-sheet-back");
    if (!more) return;
    more.classList.toggle("open", open); back.hidden = !open; btn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("tc-lock", open);
    (open ? more.querySelector("input, select") : btn)?.focus();
  };
  let qTimer = 0;
  document.addEventListener("input", e => {
    if (e.target.id !== "tc-q") return;
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { const pos = e.target.selectionStart; setFilters({ q: e.target.value, started: false }, { push: false, focus: "#tc-q" }); const i = document.querySelector("#tc-q"); i?.setSelectionRange(pos, pos); }, 150);
  });
  document.addEventListener("change", e => {
    const k = e.target.closest("#journey [data-tc-f]")?.dataset.tcF;
    if (k) setFilters({ [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }, { focus: `[data-tc-f="${k}"]` });
    const mode = e.target.closest("#journey [data-tc-mode]");
    if (mode) { setMode(mode.dataset.mid, mode.value); renderTry(ui.trySlug); document.querySelector(`#journey [data-tc-mode][value="${mode.value}"]`)?.focus(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector("#tc-more.open")) sheet(false); });
  function pickerClick(t) {
    const cat = t.closest("[data-tc-cat]");
    if (cat) { setFilters({ cat: cat.dataset.tcCat }, { focus: `[data-tc-cat="${cat.dataset.tcCat}"]` }); return true; }
    const push = t.closest("a[data-tc-push]");
    if (push) { const q = new URLSearchParams(push.getAttribute("href").split("?")[1] ?? ""); setFilters({ cat: q.get("linh-vuc") ?? "", started: q.get("trang-thai") === "da-bat-dau", q: q.get("q") ?? "" }); document.querySelector("#journey .tc-main")?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return "prevent"; }
    const a = t.closest("[data-tc]")?.dataset.tc;
    if (a === "clear") { setFilters({ q: "", cat: "", hideDone: false, short: false, started: false }, { focus: "#tc-q" }); return true; }
    if (a === "started-off") { setFilters({ started: false }, { focus: "#tc-q" }); return true; }
    if (a === "sheet-open") { sheet(true); return true; }
    if (a === "sheet-close") { sheet(false); return true; }
    return false;
  }

  // ---------- Thử công việc: chi tiết nghề #/trai-nghiem/<nghề> ----------
  // Chế độ chọn ở đây (Làm quen / Thử sức) được truyền vào Workspace qua ?mode=, Workspace không hỏi lại.
  const modeOf = mid => flow().mode?.[mid] || (missions[mid] && missionInfo(missions[mid]).mode) || "guided";
  const setMode = (mid, m) => { const f = flow(); write(FLOW_KEY, { ...f, mode: { ...(f.mode ?? {}), [mid]: m }, updatedAt: Date.now() }); };
  const withMode = (url, mode) => { const [path, hash] = url.split("#"); return `${path}${path.includes("?") ? "&" : "?"}mode=${mode}${hash ? "#" + hash : ""}`; };
  const MODE_OPTS = [["guided", "Làm quen", "Có người dẫn đường, hợp khi mới biết nghề.", ["Kiến thức nền trước khi làm", "Hướng dẫn từng bước", "Gợi ý khi bị kẹt"]],
    ["self", "Thử sức", "Tự làm như đi làm thật, hợp khi muốn có bài đưa vào CV.", ["Chỉ có yêu cầu và tài liệu", "Chấm theo tiêu chí của nghề", "Bài đạt chuẩn được gợi ý vào CV"]]];
  function sharedSkill(a, b) {
    const sa = [...skillsOf(a), ...a.required_skills], sb = new Set([...skillsOf(b), ...b.required_skills].map(norm));
    return sa.find(s => sb.has(norm(s))) ?? "";
  }
  function renderTry(slug) {
    const box = document.querySelector("#journey");
    box.classList.add("tc-page");
    if (!slug) return renderPicker(box);
    const role = bySlug(slug);
    if (!role) { box.innerHTML = `<div class="tc-hero"><h1>Không tìm thấy nghề</h1><p class="tc-lead"><a href="#/trai-nghiem">Chọn nghề để thử</a></p></div>`; return; }
    const mid = role.mission_id, mission = role.simulation_status === "available" && missions[mid];
    const crumbs = `<nav class="tc-crumbs" aria-label="Đường dẫn"><a href="#/trai-nghiem">Thử công việc</a><span aria-hidden="true">/</span><span aria-current="page">${esc(role.role_name)}</span></nav>`;
    const skills = mission ? skillsOf(role) : [], tools = role.common_tools ?? [], day = role.daily_tasks ?? [];
    const st = mission ? stOf(mid) : SIM_STATUS.new, info = mission ? missionInfo(mission) : null;
    const mode = mission ? modeOf(mid) : "guided", purpose = flow().purpose?.[mid] === "develop" ? "develop" : "explore";
    const chipRow = (title, list, cls) => list.length ? `<div class="tc-chiprow"><h2>${title}</h2><p>${list.map(x => `<span class="${cls}">${esc(x)}</span>`).join("")}</p></div>` : "";
    const hero = `<section class="tc-hero tc-dhero">${crumbs}
      <div class="tc-dcols"><div class="tc-dmain">${catLabel(role.industry_id)}
        <h1>${esc(role.role_name)}</h1><p class="tc-dvi">${esc(role.role_name_vi)}</p>
        ${role.role_description ? `<p class="tc-lead">${esc(role.role_description)}</p>` : ""}
        ${chipRow("Kỹ năng sẽ luyện", skills, "tc-skill")}${chipRow("Công cụ thường dùng", tools, "tc-tool")}
        <div class="tc-actions">${mission ? `<a class="tc-btn lg" href="#tc-task" data-tc="to-task">${st[0] === "progress" ? "Tiếp tục nhiệm vụ" : st[0] === "done" ? "Xem nhiệm vụ" : "Bắt đầu nhiệm vụ"} <span aria-hidden="true">→</span></a>` : ""}<a class="tc-btn ghost lg" href="#/roles/${esc(role.role_slug)}">Xem trên bản đồ nghề</a></div></div>
      ${day.length ? `<aside class="tc-day" aria-labelledby="tc-day-h"><h2 id="tc-day-h">Một ngày của ${esc(role.role_name_vi || role.role_name)}</h2><ul>${day.map(x => `<li>${IC.check}<span>${esc(x)}</span></li>`).join("")}</ul>
        <a class="tc-link" href="#/ung-tuyen?tab=jd&buoc=1&nghe=${esc(role.role_slug)}">Xem yêu cầu tuyển dụng thường gặp <span aria-hidden="true">→</span></a></aside>` : ""}</div></section>`;
    if (!mission) {
      const alt = role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(y => y?.simulation_status === "available");
      box.innerHTML = `${hero}<section class="tc-body"><div class="tc-empty"><h2>Nghề này chưa có mô phỏng</h2>${window.mapX?.voteHtml(role) ?? ""}${alt.length ? `<p>Nghề gần đã có mô phỏng: ${alt.map(y => `<a class="tc-link" href="#/trai-nghiem/${esc(y.role_slug)}">${esc(y.role_name)}</a>`).join(" · ")}</p>` : ""}</div></section>`;
      window.mapX?.loadCount(role.role_slug);
      return;
    }
    const url = withMode(workspacePath(mission, role) + (st[0] === "done" ? "#result" : ""), mode);
    const drills = purpose === "develop" ? tasksFor(role, "develop").filter(t => t.kind === "drill") : [];
    const near = role.related_role_ids.map(id => roleList().find(y => y.role_id === id)).filter(y => y?.simulation_status === "available" && missions[y.mission_id]).slice(0, 2);
    const modeName = MODE_OPTS.find(o => o[0] === mode)[1];
    box.innerHTML = `${hero}<section class="tc-body">
      <div class="tc-block"><div class="tc-h2row"><h2 id="tc-mode-h">Bạn muốn làm theo cách nào?</h2>
          <div class="tc-purpose" role="radiogroup" aria-label="Mục đích">${[["explore", "Khám phá công việc"], ["develop", "Chuẩn bị ứng tuyển"]].map(([k, l]) => `<button type="button" role="radio" aria-checked="${purpose === k}" tabindex="${purpose === k ? 0 : -1}" data-tc-purpose="${k}" data-mid="${esc(mid)}">${l}</button>`).join("")}</div></div>
        <div class="tc-modes" role="radiogroup" aria-labelledby="tc-mode-h">${MODE_OPTS.map(([k, l, d, pts]) => `<label class="tc-mode${mode === k ? " on" : ""}"><input type="radio" name="tc-mode" value="${k}" aria-label="${l}: ${d}" data-tc-mode data-mid="${esc(mid)}"${mode === k ? " checked" : ""}>
          <span><strong>${l}</strong><span class="tc-mode-d">${d}</span><ul>${pts.map(p => `<li>${p}</li>`).join("")}</ul></span></label>`).join("")}</div></div>
      <div class="tc-block" id="tc-task"><h2>Nhiệm vụ đặc trưng của nghề</h2>
        <article class="tc-task${st[0] === "progress" ? " on" : ""}"><div class="tc-task-main"><p class="tc-task-top"><span>NHIỆM VỤ 1</span>${pill(st)}</p>
            <h3 id="tc-task-h" tabindex="-1">${esc(mission.caseName)}</h3>
            <p class="tc-task-meta"><span>${esc(mission.duration)}</span><span>Nhiệm vụ đầy đủ</span><span>Chế độ: ${modeName}</span></p>
            ${skills.length ? `<p class="tc-task-skills">${skills.map(s => `<span class="tc-skill">${esc(s)}</span>`).join("")}</p>` : ""}</div>
          <div class="tc-task-act"><a class="tc-btn lg" href="${esc(url)}" data-cm-start="${esc(mid)}" aria-label="${st[0] === "progress" ? "Tiếp tục" : st[0] === "done" ? "Xem kết quả" : "Bắt đầu"} nhiệm vụ ${esc(mission.caseName)}">${st[0] === "progress" ? "Tiếp tục" : st[0] === "done" ? "Xem kết quả" : "Bắt đầu"}</a>
            ${st[0] === "progress" ? `<button type="button" class="tc-btn text" data-restart="${esc(withMode(workspacePath(mission, role), mode))}" data-name="${esc(role.role_name)}">Làm lại từ đầu</button>` : ""}</div></article>
        ${drills.length ? `<div class="tc-drills"><h3>Bài ngắn luyện kỹ năng còn thiếu</h3><ul>${drills.map(t => `<li><div><strong>${esc(t.title)}</strong><span>${esc(t.mins)} · ${esc(t.gap?.[0] ? "Kỹ năng: " + t.gap[0] : "")}</span></div>${pill(taskState(t)[0] === "done" ? SIM_STATUS.submitted : SIM_STATUS.new)}<a class="tc-btn ghost" href="${esc(t.url)}" aria-label="Luyện ${esc(t.title)}">Luyện ngay</a></li>`).join("")}</ul></div>` : ""}
        ${info?.versions.length && st[0] !== "done" ? `<p class="tc-note">Bạn đã nộp ${info.versions.length} bản trước đó. <a class="tc-link" href="${esc(workspacePath(mission, role))}#result">Xem kết quả</a></p>` : ""}</div>
      ${near.length ? `<div class="tc-block"><div><h2>So sánh với nghề gần</h2><p class="tc-sub-lead">Làm thử một nhiệm vụ của nghề cùng kỹ năng để biết mình hợp hướng nào hơn.</p></div>
        <ul class="tc-near">${near.map(y => { const sk = sharedSkill(role, y), s2 = stOf(y.mission_id); return `<li class="tc-ncard"><p class="tc-nlabel">NGHỀ GẦN · ${esc(y.role_name)}</p><h3>${esc(missions[y.mission_id].caseName)}</h3>${sk ? `<p class="tc-nskill">Cùng kỹ năng: <b>${esc(sk)}</b></p>` : ""}
          <div class="tc-card-foot"><span class="tc-meta">${esc(missions[y.mission_id].duration)} · ${pill(s2)}</span><a class="tc-btn ghost" href="#/trai-nghiem/${esc(y.role_slug)}">Xem nghề ${esc(y.role_name)}</a></div></li>`; }).join("")}</ul></div>` : ""}
      <div class="tc-after"><div><h2>Làm xong thì sao?</h2><p>Bạn nhận phản hồi theo tiêu chí và có thể đưa bài vào hồ sơ năng lực.</p></div><a class="tc-btn white lg" href="#/hanh-trinh?m=${esc(mid)}">Xem kết quả và hồ sơ năng lực <span aria-hidden="true">→</span></a></div></section>`;
  }
  function tryClick(t) {
    const p = t.closest("[data-tc-purpose]");
    if (p) { setPurpose(p.dataset.mid, p.dataset.tcPurpose); renderTry(ui.trySlug); document.querySelector(`#journey [data-tc-purpose="${p.dataset.tcPurpose}"]`)?.focus(); return true; }
    if (t.closest('[data-tc="to-task"]')) {
      const card = document.querySelector("#tc-task");
      card?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      document.querySelector("#tc-task-h")?.focus({ preventScroll: true });
      return "prevent";
    }
    return false;
  }
  // Bộ chọn mục đích: phím mũi tên.
  document.addEventListener("keydown", e => {
    const b = e.target.closest?.("#journey [data-tc-purpose]");
    if (!b || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const other = [...document.querySelectorAll("#journey [data-tc-purpose]")].find(x => x !== b);
    other?.click();
  });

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
      if (!r) return "Chưa làm bài định hướng nghề";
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
          ["Khám phá và so sánh nghề khác", r ? "Mở Personalized Career Map của bạn" : "Làm bài định hướng nghề để có danh sách nghề riêng", "#/career-matching"],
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
    ui.step = step === "map" ? null : step; ui.error = ""; ui.errs = {}; ui.addMenu = false; ui.preview = false;
    if (step === "info") ui.draft = null;
    if (step === "map") { location.hash = "#/career-map?for-you"; return; }
    render();
    if (focus) { scrollTo({ top: 0, behavior: "smooth" }); el().querySelector("h1")?.focus?.({ preventScroll: true }); }
  };
  // Kiểm tra trường cần có (màn 1), báo lỗi ngay dưới trường.
  function validate(f) {
    const e = {};
    if (!f.stage) e.stage = "Chọn giai đoạn hiện tại của bạn.";
    if (!f.noMajor && !f.major.trim()) e.major = "Nhập ngành học hoặc chọn “Chưa có chuyên ngành”.";
    if (f.stage === "study" && !f.year) e.year = "Chọn năm học.";
    if (!f.noExp && !f.exps.some(x => x.role.trim() || x.did.trim())) e.exps = "Thêm ít nhất một trải nghiệm (vị trí hoặc việc đã làm) hoặc chọn “Mình chưa có trải nghiệm”.";
    if (!f.noSkill && !f.skills.length) e.skills = "Thêm ít nhất một kỹ năng hoặc chọn “Mình chưa rõ thế mạnh”.";
    return e;
  }
  const FIELD_OF = { stage: '[data-f="stage"]', major: "#cm-major", year: "#cm-year", exps: '[data-cm-x="add"], [data-cm-x="new"], [data-f="noExp"]', skills: "#cm-skill" };
  async function submitInfo() {
    if (ui.busy) return;
    const f = draft();
    f.exps = f.exps.filter(x => x.role.trim() || x.org.trim() || x.did.trim());
    ui.errs = validate(f); ui.error = "";
    saveDraft();
    if (Object.keys(ui.errs).length) {
      render();
      const k = Object.keys(ui.errs)[0];
      const box = el().querySelector(FIELD_OF[k]);
      box?.scrollIntoView({ block: "center", behavior: "smooth" }); box?.focus({ preventScroll: true });
      return;
    }
    const d = data(), sig = sigOf(f);
    if (!(d.analysis && d.analysis.sig === sig)) {
      let analysis;
      if (needsAi(f)) {
        ui.busy = true; render();
        try {
          const res = await fetch("/api/career", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step: "profile", cv: redact(storyFrom(f)), background: { major: f.noMajor ? "" : f.major, year: f.year, strengths: strengthsOf(f.q), goal: "" }, skills: [...new Set(roleList().flatMap(r => r.required_skills))] }) });
          const out = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(out.error);
          analysis = out;
        } catch { analysis = localAnalysis(storyFrom(f), {}); }
        ui.busy = false;
      } else analysis = localAnalysis(storyFrom(f), {});
      const prev = d.analysis;
      put({ analysis: { ...analysis, major: f.noMajor ? "" : f.major.trim(), year: f.year, tools: f.noSkill ? [] : f.skills, sig, at: Date.now(), confirmed: prev?.confirmed === true } });
      if (!location.hash.startsWith("#/career-matching")) return;
    }
    // Đang sửa bản đồ đã có (đã trả lời sở thích): lưu xong về thẳng bản đồ đã cập nhật.
    if (isEditing()) { saveInterest(true); return; }
    ui.qi = 0;
    setStep("interest");
  }
  // Đáp án đang chọn của câu hiện tại.
  function readQ(form) {
    const Q = QUESTIONS[ui.qi], vals = [...form.querySelectorAll(`input[name="${Q.id}"]:checked`)].map(i => i.value);
    draft().q[Q.id] = Q.max === 1 ? vals[0] ?? "" : vals;
  }
  function saveInterest(fromInfo = false) {
    const f = draft(), d = data(), q = f.q;
    saveDraft();
    const bg = { ...(data().input?.bg ?? {}), q, goalType: q.goal ?? "", strengths: strengthsOf(q) };
    // Câu hỏi cũ (likes/work/env/grow) không còn trên giao diện: bỏ để Interest Match chỉ theo 5 câu mới.
    delete bg.likes; delete bg.work; delete bg.env; delete bg.grow;
    write(KEY, { ...data(), input: { ...(d.input ?? {}), bg }, analysis: { ...data().analysis, confirmed: true }, updatedAt: Date.now() });
    ui.draft = null; ui.step = null;
    window.vvToast?.(fromInfo ? "Đã cập nhật hồ sơ và bản đồ nghề của bạn." : "Đã tạo bản đồ nghề dành cho bạn.", "success");
    location.hash = "#/career-map?for-you";
  }

  // ---------- Đọc CV: popup đồng ý → popup đang đọc → điền vào biểu mẫu ----------
  let cvJob = null;
  function cvDialog(file) {
    const dlg = document.createElement("dialog");
    dlg.className = "cm-dlg";
    dlg.setAttribute("aria-labelledby", "cm-dlg-h");
    const type = /\.txt$/i.test(file.name) ? "TXT" : "PDF";
    const ask = () => `<button type="button" class="cm-dlg-x" data-dlg="back" aria-label="Đóng">${ic("x")}</button>
      <span class="cm-dlg-icon">${ic("file")}</span><h2 id="cm-dlg-h">Đọc thông tin từ CV?</h2>
      <div class="cm-dlg-file">${ic("file")}<span><strong>${esc(file.name)}</strong><small>${type} · ${kb(file.size)}</small></span></div>
      <p>Cho phép VAOVIEC. dùng AI đọc CV để điền thông tin vào hồ sơ. Bạn có thể kiểm tra và chỉnh sửa sau đó.</p>
      <details class="cm-dlg-more"><summary>Dữ liệu và cách xử lý ${ic("chev")}</summary><ul>
        <li>Chữ trong CV được lấy ra ngay trên trình duyệt của bạn.</li><li>Email và số điện thoại được che trước khi gửi tới Gemini của Google để trích xuất học vấn, trải nghiệm và kỹ năng.</li>
        <li>Máy chủ VAOVIEC. không lưu nguyên văn CV. Bản gốc chỉ lưu trên máy này để bạn đọc lại.</li><li><a href="#/dieu-khoan?muc=du-lieu" target="_blank" rel="noopener">Chính sách dữ liệu và AI</a></li></ul></details>
      <div class="cm-dlg-foot"><button type="button" class="vv-btn vv-btn-ghost" data-dlg="back">Quay lại</button><button type="button" class="hub-btn" data-dlg="ok">Đồng ý và đọc CV</button></div>`;
    const loading = () => `<span class="cm-dlg-icon busy">${ic("file")}<i class="cm-spin" aria-hidden="true"></i></span><h2 id="cm-dlg-h">Đang đọc CV…</h2>
      <p role="status">Thông tin sẽ được điền vào hồ sơ khi hoàn tất.</p><span class="cm-dlg-pill">${esc(file.name)}</span>
      <button type="button" class="hub-link" data-dlg="stop">Dừng đọc CV</button>`;
    dlg.innerHTML = `<div class="cm-dlg-body">${ask()}</div>`;
    document.body.append(dlg);
    const opener = document.activeElement;
    const close = () => { dlg.close(); dlg.remove(); document.documentElement.classList.remove("crd-lock"); (el().querySelector(".cm-drop, .cm-change") ?? opener)?.focus?.(); };
    dlg.addEventListener("cancel", e => { e.preventDefault(); if (cvJob) cvJob.abort(); close(); });
    dlg.addEventListener("click", async e => {
      const act = e.target.closest("[data-dlg]")?.dataset.dlg;
      if (e.target === dlg && !cvJob) return close();
      if (act === "back") return close();
      if (act === "stop") { cvJob?.abort(); close(); window.vvToast?.("Đã dừng đọc CV. Bạn có thể điền thông tin trực tiếp.", "info"); return; }
      if (act !== "ok") return;
      dlg.querySelector(".cm-dlg-body").innerHTML = loading();
      dlg.querySelector('[data-dlg="stop"]').focus();
      const job = cvJob = new AbortController();
      try {
        const text = await readFile(file);
        if (job.signal.aborted) return;
        if (text.trim().length < 40) throw Object.assign(new Error("Không đọc được chữ trong tệp này (có thể là ảnh scan). Thử tệp khác hoặc điền trực tiếp."), { user: true });
        write(CV_KEY, text);
        let a;
        try {
          const res = await fetch("/api/career", { method: "POST", signal: job.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step: "profile", cv: redact(text), background: {}, skills: [...new Set(roleList().flatMap(r => r.required_skills))] }) });
          const out = await res.json().catch(() => ({}));
          if (res.status === 400) throw Object.assign(new Error(out.error), { user: true });
          if (!res.ok) throw new Error(out.error);
          a = out;
        } catch (ex) { if (ex.name === "AbortError" || ex.user) throw ex; a = localAnalysis(text, {}); }
        if (job.signal.aborted) return;
        fillFromCv(a, file);
        cvJob = null; close();
        window.vvToast?.(a.ai ? "Đã điền thông tin từ CV. Kiểm tra lại trước khi tiếp tục." : "AI chưa sẵn sàng nên mới điền được một phần. Kiểm tra và bổ sung giúp mình nhé.", a.ai ? "success" : "info", 4200);
        el().querySelector("h1")?.focus();
      } catch (ex) {
        cvJob = null;
        if (ex.name === "AbortError") return;
        close();
        ui.errs = { cv: ex.user ? ex.message : "Không đọc được tệp này. Thử tệp khác hoặc điền trực tiếp." }; render();
      }
    });
    dlg.showModal();
    document.documentElement.classList.add("crd-lock");
    dlg.querySelector('[data-dlg="ok"]').focus();
  }
  // Điền kết quả đọc CV vào biểu mẫu: không ghi đè trường người dùng đã nhập, trường chưa đọc được để trống.
  function fillFromCv(a, file) {
    const f = draft();
    if (!f.major && !f.noMajor && a.major) f.major = a.major;
    let y = String(a.year ?? "").match(/năm\s*(\d)/i)?.[1] ?? String(a.year ?? "").match(/^(\d)$/)?.[1];
    // AI không ghi năm học: suy từ mục Học vấn (bắt đầu MM/YYYY, kết thúc "Hiện tại" thì đang học, có ngày kết thúc đã qua thì đã tốt nghiệp).
    const edu = (a.items ?? []).find(i => /Học vấn/.test(i.kind ?? "") && /\d{4}/.test(i.start ?? ""));
    let eduStage = "";
    if (!y && edu) {
      const [sm, sy] = (edu.start.match(/(\d{1,2})\/(\d{4})/) ?? [, "9", edu.start.match(/\d{4}/)[0]]).slice(1).map(Number);
      const now = new Date(), ey = (edu.end ?? "").match(/\d{4}/)?.[0];
      if (/hiện tại|dự kiến|expected/i.test(edu.end ?? "") || !ey || +ey > now.getFullYear()) {
        const n = Math.floor((now.getFullYear() * 12 + now.getMonth() - (sy * 12 + sm - 1)) / 12) + 1;
        if (n >= 1 && n <= YEARS.length) { y = String(n); eduStage = "study"; }
      } else eduStage = "grad";
    }
    if (!f.stage) f.stage = y ? "study" : eduStage || (/tốt nghiệp/i.test(a.year ?? "") ? "grad" : "");
    if (f.stage === "study" && !f.year && y && YEARS[+y - 1]) f.year = YEARS[+y - 1];
    const have = new Set(f.exps.map(x => norm(x.did)));
    const items = a.items ?? [];
    items.filter(i => !/Học vấn|Chứng chỉ|Công cụ|Kỹ năng/.test(i.kind ?? "") && !have.has(norm(i.text))).slice(0, 8)
      .forEach(i => f.exps.push({ id: uid(), type: kindToType(i.kind), role: i.title ?? "", org: i.org ?? "", start: monthOf(i.start), end: /hiện tại/i.test(i.end ?? "") ? "" : monthOf(i.end), now: /hiện tại/i.test(i.end ?? ""), did: i.text ?? "" }));
    if (f.exps.length) f.noExp = false;
    const sk = [...(a.tools ?? []), ...items.flatMap(i => i.skills ?? [])];
    for (const s of sk) if (f.skills.length < 15 && !f.skills.some(x => norm(x) === norm(s))) f.skills.push(s);
    if (f.skills.length) f.noSkill = false;
    items.filter(i => /Chứng chỉ/.test(i.kind ?? "")).forEach(i => { const t = i.title || i.text; if (t && !f.certs.includes(t)) f.certs.push(t); });
    f.cvName = file.name; f.cvSize = file.size;
    ui.open = f.exps[0]?.id ?? null; ui.errs = {};
    saveDraft();
    // Kết quả AI dùng luôn cho bước tiếp theo nếu người dùng không sửa gì.
    put({ analysis: { ...a, major: f.noMajor ? "" : f.major, year: f.year, tools: f.skills, sig: sigOf(f), at: Date.now(), confirmed: data().analysis?.confirmed === true } });
    render();
  }
  function pickCv(file) {
    if (!file) return;
    if (!/\.(pdf|txt)$/i.test(file.name)) { ui.errs = { ...ui.errs, cv: "Chỉ nhận tệp PDF hoặc TXT." }; render(); return; }
    if (file.size > 5 * 1024 * 1024) { ui.errs = { ...ui.errs, cv: "Tệp lớn hơn 5 MB. Chọn tệp nhỏ hơn." }; render(); return; }
    delete ui.errs.cv; render();
    cvDialog(file);
  }
  // Đồng bộ ô nhập vào bản nháp mà không vẽ lại (giữ con trỏ); thay đổi cấu trúc thì vẽ lại.
  function syncField(t) {
    const f = draft();
    const xi = t.closest("[data-x]")?.dataset.x, x = xi && f.exps.find(e => e.id === xi);
    if (x && t.dataset.xf) {
      const k = t.dataset.xf;
      x[k] = t.type === "checkbox" ? t.checked : t.value;
      if (k === "now" || k === "type") { if (k === "now" && x.now) x.end = ""; saveDraft(); render(); el().querySelector(`[data-x="${xi}"] [data-xf="${k}"]${k === "type" ? ":checked" : ""}`)?.focus(); return; }
      const sum = t.closest(".cm-x")?.querySelector(".cm-x-toggle small"); if (sum) sum.textContent = expSummary(x);
      return saveDraftSoon();
    }
    if (t.dataset.cert != null) { f.certs[+t.dataset.cert] = t.value; return saveDraftSoon(); }
    const k = t.dataset.f;
    if (!k) return;
    f[k] = t.type === "checkbox" ? t.checked : t.value;
    if (ui.errs[k] && (k === "major" ? f.major.trim() : true)) delete ui.errs[k];
    if (["noMajor", "noExp", "noSkill", "stage", "year"].includes(k)) {
      if (k === "noMajor" && f.noMajor) delete ui.errs.major;
      if (k === "noExp" && f.noExp) delete ui.errs.exps;
      if (k === "noSkill" && f.noSkill) delete ui.errs.skills;
      saveDraft(); render(); el().querySelector(`[data-f="${k}"]${t.type === "radio" ? ":checked" : ""}`)?.focus(); return;
    }
    saveDraftSoon();
  }
  let saveT;
  const saveDraftSoon = () => { clearTimeout(saveT); saveT = setTimeout(() => { saveDraft(); refreshAi(); }, 400); };
  // Khối "Phân tích hồ sơ bằng AI" và nhãn nút chỉ đổi khi nội dung đổi.
  const refreshAi = () => { const want = needsAi(draft()), has = !!el()?.querySelector(".cm-ai"); if (want !== has && el()?.querySelector('[data-cm-form="info"]')) { const a = document.activeElement?.id; render(); if (a) document.getElementById(a)?.focus(); } };
  function addSkill() {
    const box = el().querySelector("#cm-skill"), v = box?.value.trim();
    if (!v) { box?.focus(); return; }
    const f = draft();
    if (!f.skills.some(s => norm(s) === norm(v))) f.skills.push(v.slice(0, 60));
    delete ui.errs.skills; saveDraft(); render(); el().querySelector("#cm-skill")?.focus();
  }

  // ---------- Sự kiện ----------
  document.addEventListener("submit", e => {
    const kind = e.target.dataset.cmForm;
    if (!kind) return;
    e.preventDefault();
    if (kind === "info") submitInfo();
    if (kind === "interest") {
      readQ(e.target);
      const v = draft().q[QUESTIONS[ui.qi].id];
      if (!v || !v.length) return;
      saveDraft();
      if (ui.qi >= QUESTIONS.length - 1) return saveInterest();
      ui.qi++; render(); el().querySelector("#cm-qt")?.closest("form")?.querySelector("input")?.focus();
    }
  });
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.matches("[data-cm-filter]")) { const k = t.dataset.cmFilter; ui[k] = t.type === "checkbox" ? t.checked : t.value; if (k !== "q") { render(); el().querySelector(`[data-cm-filter="${k}"]`)?.focus(); } return; }
    if (t.matches("[data-cm-file]")) { const file = t.files?.[0]; t.value = ""; pickCv(file); return; }
    const qf = t.closest('[data-cm-form="interest"]');
    if (qf && t.name) {
      // "Mình chưa rõ" không đi cùng lựa chọn khác.
      const Q = QUESTIONS[ui.qi];
      if (Q.max > 1 && t.checked) qf.querySelectorAll(`input[name="${t.name}"]`).forEach(i => { if (i !== t && (t.value === "unsure" || i.value === "unsure")) i.checked = false; });
      readQ(qf); render();
      el().querySelector(`input[name="${t.name}"][value="${t.value}"]`)?.focus();
      return;
    }
    if (t.closest('[data-cm-form="info"]')) syncField(t);
  });
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.matches('[data-cm-filter="q"]')) {
      ui.q = t.value;
      clearTimeout(ui.qt);
      ui.qt = setTimeout(() => { const pos = t.selectionStart; render(); const box = el().querySelector("#cm-q"); box?.focus(); box?.setSelectionRange(pos, pos); }, 180);
      return;
    }
    if (t.closest('[data-cm-form="info"]') && t.type !== "radio" && t.type !== "checkbox" && t.tagName !== "SELECT") syncField(t);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.id === "cm-skill") { e.preventDefault(); addSkill(); }
    if (e.key === "Escape" && ui.addMenu) { ui.addMenu = false; render(); el().querySelector('[data-cm-x="add"]')?.focus(); }
  });
  // Kéo thả CV vào ô.
  document.addEventListener("dragover", e => { const z = e.target.closest?.("[data-cm-drop]"); if (z) { e.preventDefault(); z.classList.add("over"); } });
  document.addEventListener("dragleave", e => e.target.closest?.("[data-cm-drop]")?.classList.remove("over"));
  document.addEventListener("drop", e => { const z = e.target.closest?.("[data-cm-drop]"); if (!z) return; e.preventDefault(); z.classList.remove("over"); pickCv(e.dataTransfer?.files?.[0]); });
  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("#journey.tc-page")) { const h = pickerClick(t) || tryClick(t); if (h === "prevent") e.preventDefault(); if (h) return; }
    if (ui.addMenu && !t.closest(".cm-add")) { ui.addMenu = false; if (el()?.querySelector(".cm-add-menu")) render(); }
    const step = t.closest("[data-cm-step]");
    if (step) { setStep(step.dataset.cmStep); return; }
    const xa = t.closest("[data-cm-x]");
    if (xa && el()?.contains(xa)) {
      const f = draft(), k = xa.dataset.cmX, id = xa.closest("[data-x]")?.dataset.x;
      if (k === "add") { ui.addMenu = !ui.addMenu; render(); el().querySelector(ui.addMenu ? ".cm-add-menu button" : '[data-cm-x="add"]')?.focus(); return; }
      if (k === "new") { const x = { id: uid(), type: xa.dataset.type || "work", role: "", org: "", start: "", end: "", now: false, did: "" }; f.exps.push(x); f.noExp = false; ui.open = x.id; ui.addMenu = false; delete ui.errs.exps; render(); el().querySelector(`#cm-r-${x.id}`)?.focus(); return; }
      if (k === "toggle") { ui.open = ui.open === id ? null : id; render(); el().querySelector(`[data-x="${id}"] .cm-x-toggle`)?.focus(); return; }
      if (k === "del") { f.exps = f.exps.filter(x => x.id !== id); saveDraft(); render(); (el().querySelector(".cm-x-toggle") ?? el().querySelector('[data-cm-x="add"]'))?.focus(); window.vvToast?.("Đã xoá trải nghiệm.", "info"); return; }
    }
    const sd = t.closest("[data-cm-skill-del]");
    if (sd) { draft().skills.splice(+sd.dataset.cmSkillDel, 1); saveDraft(); render(); el().querySelector("#cm-skill")?.focus(); return; }
    const cd = t.closest("[data-cm-cert-del]");
    if (cd) { draft().certs.splice(+cd.dataset.cmCertDel, 1); saveDraft(); render(); return; }
    const cm = t.closest("[data-cm]")?.dataset.cm;
    if (cm === "skill-add") { addSkill(); return; }
    if (cm === "cert-add") { draft().certs.push(""); render(); const all = el().querySelectorAll("[data-cert]"); all[all.length - 1]?.focus(); return; }
    if (cm === "preview-send") { ui.preview = !ui.preview; render(); el().querySelector('[data-cm="preview-send"]')?.focus(); return; }
    if (cm === "q-back") { readQ(t.closest("form")); saveDraft(); if (ui.qi > 0) { ui.qi--; render(); el().querySelector(".cm-opts input")?.focus(); } else setStep("info"); return; }
    if (cm === "mapview") { location.hash = "#/career-map?for-you"; return; }
    if (cm === "share") {
      const on = !shareOn();
      write(SHARE_KEY, { on, at: Date.now() });
      document.querySelectorAll('[data-cm="share"]').forEach(b => b.setAttribute("aria-checked", String(on)));
      window.vvToast?.(on ? "Đã bật chia sẻ hồ sơ tuyển dụng với nhóm nhà tuyển dụng đối tác." : "Đã tắt chia sẻ. Đối tác không còn xem được hồ sơ của bạn trên VAOVIEC.", "success", 4200);
      const box = t.closest(".cm-share"); if (box) { const compact = box.classList.contains("compact"); box.outerHTML = shareToggle(compact); document.querySelector('.cm-share [data-cm="share"]')?.focus(); }
      return;
    }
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
    else if (base[1] === "hanh-trinh") { document.querySelector("#journey")?.classList.remove("tc-page"); document.body.classList.remove("tc-lock"); renderJourney(); }
    else render();
  }

  // Banner trên trang nghề của Career Map: nhánh, Profile Match, lối vào Career Details.
  function roleBanner(role) {
    const r = data().analysis ? compute() : null;
    const x = r?.list.find(y => y.role === role);
    if (!x) return `<p class="cm-banner">Muốn biết nghề này hợp với bạn tới đâu? <a href="#/career-matching">Làm bài định hướng nghề</a></p>`;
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
      <div role="listitem" class="cm-srccol"><h3><span class="cm-dot self" aria-hidden="true"></span>Kinh nghiệm &amp; hoạt động<small>Do bạn cung cấp</small></h3>${list(self, t => `<li>${esc(t)}</li>`, "Chưa có. Thêm ở Khám phá → Dành cho bạn.")}</div>
      <div role="listitem" class="cm-srccol"><h3><span class="cm-dot ai" aria-hidden="true"></span>Năng lực suy luận<small>Từ hồ sơ · Chưa kiểm chứng</small></h3>${list(inferred, t => `<li>${esc(t)}</li>`, "Chưa có. Năng lực được suy ra sau khi bạn tạo hồ sơ nền tảng.")}</div>
      <div role="listitem" class="cm-srccol"><h3><span class="cm-dot ok" aria-hidden="true"></span>Minh chứng thực hành<small>Từ kết quả mô phỏng</small></h3>${list(done, ([k, src]) => `<li><strong>${esc(k)}</strong><small>${esc(src)}</small></li>`, "Chưa có. Làm một nhiệm vụ để có minh chứng đầu tiên.")}</div>
    </div>`;
  }
  // Thông tin nền tảng đã nhập (giai đoạn, ngành, trải nghiệm, kỹ năng, sở thích): xem nhanh và sửa, dùng chung với Khám phá → Dành cho bạn.
  function basisHtml() {
    const bg = data().input?.bg;
    if (!bg) return "";
    const stage = STAGES.find(s => s[0] === bg.stage)?.[1];
    const exps = (bg.exps ?? []).filter(x => x.role || x.did).length;
    const rows = [["Giai đoạn", [stage, bg.stage === "study" ? bg.year : ""].filter(Boolean).join(" · ")], ["Ngành học", bg.noMajor ? "Chưa có chuyên ngành" : bg.major], ["Trải nghiệm", bg.noExp ? "Chưa có" : exps ? `${exps} mục` : ""], ["Kỹ năng", bg.noSkill ? "Chưa rõ" : (bg.skills ?? []).slice(0, 4).join(", ") + ((bg.skills ?? []).length > 4 ? "…" : "")], ["Sở thích", bg.q?.goal ? "Đã trả lời 5 câu" : ""]].filter(([, v]) => v);
    if (!rows.length) return "";
    return `<div class="cm-basis" aria-label="Thông tin nền tảng"><dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><a class="hub-link" href="#/career-matching?buoc=info">Sửa thông tin nền</a><a class="hub-link" href="#/career-matching?buoc=interest">Sửa sở thích</a></div>`;
  }
  function profileCard() {
    const ev = evidence(), r = cached();
    const n = r ? r.list.filter(x => x.tier).length : 0;
    const best = r?.list.filter(x => x.tier === "best").slice(0, 2).map(x => x.role.role_name) ?? [];
    return `<section class="hub-section cm-pcard-profile pf-noprint" aria-labelledby="cm-prof-h">
      <h2 id="cm-prof-h">Hành trình nghề nghiệp</h2>
      <ul class="hub-stats"><li><b>${ev.done.length}</b> nhiệm vụ có kết quả</li><li><b>${ev.skills.size}</b> kỹ năng đã thể hiện</li><li><b>${n}</b> nghề trong Career Map của bạn</li></ul>
      <p>${r ? `${best.length ? `Hợp nhất lúc này: <strong>${best.map(esc).join(", ")}</strong>. ` : ""}Career Map được tính lại sau mỗi nhiệm vụ bạn làm.` : "Bạn chưa có Career Map riêng. Dán CV hoặc kể vài trải nghiệm để biết nghề nào hợp và năng lực nào cần bổ sung."}</p>
      ${basisHtml()}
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
  return { status, forYou, fitOf, reason, whyList, competencyHtml, rulesHtml, tierName, TIERS, statusLabel, majorsOf, render: route, renderTry, renderJourney, roleBanner, compute, tierOf, tierClass, paintMap, prefill, profileCard, shareToggle };
})();
window.flows = flows;
