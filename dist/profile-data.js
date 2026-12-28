// Xử lý chữ cho trang Hồ sơ (profile.js): tách tiêu đề và chi tiết, xếp cột, tìm con số, gộp năng lực trùng nghĩa.
// Chỉ sắp xếp lại chữ người dùng đã có. Không thêm, không làm tròn, không bỏ con số nào. Không đụng tới dữ liệu đã lưu.
const psData = (() => {
  const norm = v => String(v ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
  const cap = s => s ? s[0].toLocaleUpperCase("vi") + s.slice(1) : s;

  // ---------- Tách một mục thành tiêu đề và một dòng chi tiết ----------
  // Có tiêu đề riêng thì dùng tiêu đề đó. Không có thì chỉ tách ở dấu hai chấm, gạch ngang, hoặc dấu phẩy đứng trước
  // con số hay từ chỉ mức độ. Không chắc thì giữ nguyên cả câu (whole).
  // Dự án có vai trò (Trưởng nhóm) và tên dự án: lấy tên dự án làm tiêu đề, vai trò xuống dòng chi tiết.
  const ROLE = /^(truong|pho|thanh vien|leader|team lead|lead|developer|member|dong sang lap|nha phat trien|lap trinh vien|nguoi )/;
  function split({ kind = "", title = "", org = "", text = "" }) {
    title = title.trim(); org = org.trim(); text = text.trim();
    if (/du an/.test(norm(kind)) && org && ROLE.test(norm(title))) [title, org] = [org, title];
    if (title) {
      let body = text;
      if (norm(text) === norm(title)) body = "";
      else if (text.toLowerCase().startsWith(title.toLowerCase())) {
        const rest = text.slice(title.length).match(/^\s*[,:;–—-]\s*(.+)$/s);
        if (rest) body = rest[1];
      }
      const place = org && !norm(`${title} ${body}`).includes(norm(org)) ? org : "";
      return { title, detail: [place, cap(body)].filter(Boolean).join(" · ") };
    }
    const m = text.match(/^(.{4,70}?)(?::\s+|\s+[–—-]\s+|,\s+(?=\d|đạt |điểm |cấp |loại |hạng ))(.{2,})$/s);
    if (m && (m[1].includes(" ") || text[m[1].length] !== ",") && (m[1].match(/\(/g) ?? []).length === (m[1].match(/\)/g) ?? []).length) return { title: m[1], detail: cap(m[2]) };
    return { title: "", detail: text, whole: true };
  }

  // ---------- Ba cột ----------
  const AWARD = /\b(thu khoa|a khoa|quan quan|a quan|vo dich|huy chuong|bang khen|giai (nhat|nhi|ba|tu|khuyen khich|thuong|vang|bac|dong)|hoc sinh gioi|sinh vien (5|nam) tot|olympic|top \d+)\b/;
  const STUDY = /\b(hoc bong|cpa|gpa|diem trung binh|ielts|toeic|toefl|hsk|jlpt|chung chi|sinh vien nganh|cu nhan|tot nghiep|chuyen nganh)\b/;
  function column({ kind = "", title = "", text = "" }) {
    const t = norm(`${title} ${text}`), h = norm(title || text), k = norm(kind);
    if (/ky nang|cong cu/.test(k)) return "study";
    if (/hoc van/.test(k)) return AWARD.test(h) && !STUDY.test(h) ? "award" : "study";
    if (/giai thuong|chung chi/.test(k)) return STUDY.test(h) ? "study" : "award";
    if (/lam viec|clb|hoat dong/.test(k)) return "project";
    if (/cuoc thi|du an/.test(k)) return AWARD.test(h) ? "award" : "project";
    return AWARD.test(t) ? "award" : STUDY.test(t) ? "study" : "project";
  }
  function columns(rows) {
    const out = { award: [], project: [], study: [] };
    for (const r of rows) out[column(r)].push(r);
    const kinds = out.project.map(r => norm(r.kind)).join("|");
    const mid = /lam viec/.test(kinds) ? "Dự án và công việc" : /clb|hoat dong/.test(kinds) ? "Dự án và hoạt động" : "Dự án";
    return [["Thành tích", out.award], [mid, out.project], ["Học tập", out.study]].filter(([, l]) => l.length);
  }

  // ---------- Con số cụ thể trong một mục ----------
  // Điểm trên thang (7,5/10), phần trăm, điểm chứng chỉ, thứ hạng, số lượng có đơn vị. Bỏ qua năm, tháng và số không rõ nghĩa.
  const NUM = "\\d+(?:[.,]\\d+)*", SCALES = new Set([4, 5, 10, 20, 30, 40, 50, 60, 100, 120, 150, 200, 300, 450, 990, 1000, 1200, 1600]);
  const UNITS = "thành viên|sinh viên|học sinh|học viên|khách hàng|ứng viên|người dùng|người theo dõi|người|lượt xem|lượt|bài viết|bài|dự án|sự kiện|đơn hàng|đơn|sản phẩm|nhà tài trợ|đối tác|cửa hàng|tháng|giờ|tuần|triệu đồng|tỷ đồng|triệu|tỷ";
  const toNum = s => Number(s.replace(",", "."));
  function numbers(text) {
    const out = [], taken = [], add = (rank, i, full, n, u, label = "") => {
      if (taken.some(([a, b]) => i < b && i + full.length > a)) return;
      taken.push([i, i + full.length]); out.push({ rank, n, u, label });
    };
    for (const m of text.matchAll(new RegExp(`(?<![\\d.,/])(${NUM})(\\s?/\\s?(${NUM}))(?![\\d/])`, "g"))) if (SCALES.has(toNum(m[3]))) add(0, m.index, m[0], m[1], m[2], /(CPA|GPA)[^\d]{0,6}$/i.exec(text.slice(0, m.index))?.[1] ?? "");
    for (const m of text.matchAll(new RegExp(`(IELTS|TOEIC|TOEFL|SAT|CPA|GPA)([^\\d]{0,8})(${NUM})`, "g"))) add(1, m.index, m[0], m[3], "", m[1]);
    for (const m of text.matchAll(/\b(top)\s+(\d+)\b/gi)) add(1, m.index, m[0], m[0], "");
    for (const m of text.matchAll(new RegExp(`(?<![\\d.,/])(${NUM})(\\s?%)`, "g"))) add(2, m.index, m[0], m[1], m[2]);
    for (const m of text.matchAll(new RegExp(`(?<![\\d.,/\\p{L}])(${NUM}\\+?)(\\s+(?:${UNITS}))(?![\\p{L}\\d])`, "giu"))) add(3, m.index, m[0], m[1], m[2]);
    return out.sort((a, b) => a.rank - b.rank);
  }
  const all = r => [r.title, r.org, r.text].filter(Boolean).join(" · ");
  // Mọi lựa chọn điểm mạnh lấy từ mục đã khai. d là dòng giải thích, lấy nguyên chữ của mục.
  function strengthOptions(rows) {
    return rows.flatMap(r => {
      const s = split(r), nums = numbers(all(r)).slice(0, 3);
      const name = s.whole ? s.detail : [s.title, r.org && !norm(s.title).includes(norm(r.org)) ? r.org : ""].filter(Boolean).join(", ");
      if (!nums.length) return s.whole ? [] : [{ src: r.text, n: "", u: "", d: s.title, rank: 9 }];
      return nums.map(x => ({ src: r.text, n: x.n, u: x.u, d: x.label && !norm(name).includes(norm(x.label)) ? `${x.label}, ${name}` : name, rank: x.rank }));
    });
  }
  // Gợi ý ba mục có con số, mỗi mục một số.
  function suggest(rows) {
    const seen = new Set();
    return strengthOptions(rows).filter(o => o.n).sort((a, b) => a.rank - b.rank).filter(o => !seen.has(o.src) && seen.add(o.src)).slice(0, 3);
  }
  // Điểm mạnh đã lưu chỉ hiện khi mục gốc còn trong hồ sơ và con số vẫn khớp nguyên văn.
  const valid = (list, rows) => (Array.isArray(list) ? list : []).filter(o => { const r = rows.find(x => x.text === o.src); return r && all(r).includes(o.n + o.u); }).slice(0, 3);
  // Dòng giải thích người dùng tự sửa: mọi con số trong đó phải có sẵn trong mục gốc.
  const honest = (desc, r) => (desc.match(new RegExp(NUM, "g")) ?? []).every(n => (all(r).match(new RegExp(NUM, "g")) ?? []).includes(n));

  // ---------- Năng lực ----------
  // [tên tiếng Việt, nhóm, các cách viết cùng nghĩa]
  const GROUPS = [["tech", "Kỹ thuật"], ["think", "Tư duy"], ["team", "Làm việc nhóm"]];
  const TERMS = [
    ["Thiết kế thuật toán", "tech", "algorithm design|algorithms|algorithm development|thuat toan"], ["Phát triển phần mềm", "tech", "software development|software engineering|application development|phat trien ung dung"],
    ["Lập trình", "tech", "programming|coding|computer programming"], ["Lập trình hệ thống", "tech", "system programming|systems programming|low-level programming"], ["Thiết kế hệ thống", "tech", "system design|system architecture"],
    ["Phân tích dữ liệu", "tech", "data analysis|data analytics|analyzing data"], ["Trực quan hoá dữ liệu", "tech", "data visualization|truc quan hoa so lieu"], ["Học máy", "tech", "machine learning"], ["Phát triển web", "tech", "web development"],
    ["Quản trị cơ sở dữ liệu", "tech", "database management|database design"], ["Năng lực kỹ thuật", "tech", "technical skills|technical proficiency|technical knowledge"], ["Phân tích tài chính", "tech", "financial analysis"], ["Sáng tạo nội dung", "tech", "content creation|content writing|copywriting"],
    ["Marketing số", "tech", "digital marketing"], ["Quản lý mạng xã hội", "tech", "social media management|social media"], ["Thiết kế", "tech", "design|graphic design"],
    ["Giải quyết bài toán", "think", "mathematical problem solving|mathematical thinking|mathematics|tu duy toan hoc"], ["Giải quyết vấn đề", "think", "problem solving|problem-solving|ky nang giai quyet van de"], ["Tư duy phản biện", "think", "critical thinking"],
    ["Tư duy phân tích", "think", "analytical thinking|analytical skills|analytical reasoning|analysis|suy luan phan tich|ky nang phan tich"], ["Tư duy logic", "think", "logical thinking|logical reasoning|suy luan logic"], ["Nghiên cứu", "think", "research|research skills|academic research"], ["Nghiên cứu thị trường", "think", "market research"],
    ["Thành tích học tập", "think", "academic achievement|academic excellence|student achievement|academic performance|ket qua hoc tap|nang luc hoc tap"], ["Tự học", "think", "self-learning|self learning|continuous learning|kha nang tu hoc"],
    ["Quản lý thời gian", "think", "time management"], ["Lập kế hoạch", "think", "planning|strategic planning"], ["Sáng tạo", "think", "creativity|creative thinking|tu duy sang tao"], ["Khả năng thích nghi", "think", "adaptability|flexibility"], ["Chú ý chi tiết", "think", "attention to detail|ti mi|can than"], ["Kỷ luật bản thân", "think", "self-discipline|discipline|perseverance"], ["Ra quyết định", "think", "decision making|decision-making"],
    ["Lãnh đạo", "team", "leadership|team leadership|leadership skills|dan dat nhom|dan dat doi nhom|ky nang lanh dao"], ["Quản lý dự án", "team", "project management|project coordination|dieu phoi du an"], ["Làm việc nhóm", "team", "teamwork|team work|collaboration|team collaboration|phoi hop|phoi hop nhom|cong tac"],
    ["Giao tiếp", "team", "communication|communication skills|business communication|ky nang giao tiep"], ["Thuyết trình", "team", "presentation|presentation skills|public speaking"], ["Đàm phán", "team", "negotiation"], ["Xây dựng quan hệ", "team", "relationship management|relationship building|networking"],
    ["Chăm sóc khách hàng", "team", "customer service"], ["Tổ chức sự kiện", "team", "event management|event planning|event organization"], ["Hướng dẫn người khác", "team", "mentoring|teaching|coaching|tutoring|giang day"], ["Quản lý đội nhóm", "team", "team management|people management"], ["Tham gia cộng đồng", "team", "community engagement|volunteering|community service"]
  ];
  const INDEX = new Map(TERMS.flatMap(([vi, g, alt]) => [norm(vi), ...alt.split("|")].map(k => [k, [vi, g]])));
  const TEAM = /giao tiep|phoi hop|nhom|lanh dao|dan dat|dam phan|thuyet phuc|lang nghe|quan he|khach hang|ung vien|de xuat cho|team|leader|communicat|management|negotiat|relationship|customer|stakeholder/;
  const TECH = /lap trinh|phan mem|he thong|thuat toan|du lieu|so lieu|thiet ke|tai chinh|ke toan|marketing|viet |noi dung|kenh|chi so|user story|tin tuyen dung|program|software|algorithm|data|engineer|develop|python|sql|excel|financ|account|design/;
  const canon = name => { const k = norm(name), hit = INDEX.get(k); return { name: hit?.[0] ?? cap(String(name).trim()), group: hit?.[1] ?? (TEAM.test(k) ? "team" : TECH.test(k) ? "tech" : "think") }; };
  // shown: [{ skill, … }] kỹ năng đã đạt trong mô phỏng. Đứng trước và mang nguồn để hiện "Đã kiểm chứng".
  function competencies(inferred, shown = []) {
    const map = new Map();
    for (const s of shown) { const c = canon(s.skill); if (!map.has(norm(c.name))) map.set(norm(c.name), { ...c, proof: s }); }
    for (const t of inferred) { const c = canon(t); if (norm(c.name) && !map.has(norm(c.name))) map.set(norm(c.name), c); }
    const list = [...map.values()];
    return GROUPS.map(([id, label]) => ({ id, label, items: list.filter(c => c.group === id) })).filter(g => g.items.length);
  }
  return { norm, split, columns, column, numbers, strengthOptions, suggest, valid, honest, competencies, canon };
})();
