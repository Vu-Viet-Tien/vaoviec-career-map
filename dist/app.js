const missions = {
  MISSION_001: {
    company: "NOVA Commerce",
    caseName: "Tuyển nhân viên CSKH ca chiều",
    description: "Hỗ trợ tuyển nhân viên Chăm sóc khách hàng. Đọc JD, đăng tin, sàng lọc CV và đề xuất ứng viên phỏng vấn.",
    duration: "10–15 phút",
    deliverable: "Tối đa 3 ứng viên đề xuất phỏng vấn, mỗi người kèm lý do, lịch làm đã xác nhận và một câu hỏi phỏng vấn.",
    url: "/workspace/talent-acquisition",
    // Trùng khóa lưu tiến độ trong workspace/talent-acquisition-assets/app.js.
    storageKey: "vaoviec-workspace-mission-001-v1"
  },
  MISSION_002: {
    company: "NOVA Commerce",
    caseName: "Truyền thông tuyển CSKH",
    description: "Tin tuyển CSKH đăng 3 tuần chỉ có 11 hồ sơ. Đọc dữ liệu nhân viên và ứng viên, chọn 3 trụ cột EVP, viết bài đăng tuyển dụng, chọn kênh và chỉ số đo.",
    duration: "15–20 phút",
    deliverable: "3 trụ cột EVP có bằng chứng, 1 bài đăng tuyển dụng, kế hoạch kênh kèm 2 chỉ số và khuyến nghị cho trưởng nhóm.",
    url: "/workspace/employer-branding",
    // Trùng khóa lưu tiến độ trong workspace/employer-branding-assets/app.js.
    storageKey: "vaoviec-workspace-mission-002-v1"
  },
  MISSION_003: {
    company: "NOVA Commerce",
    caseName: "Quà Tết doanh nghiệp",
    description: "Mùa quà Tết doanh nghiệp: sàng lọc 8 khách hàng tiềm năng, chọn 3 lead ưu tiên, viết email tiếp cận và lên kế hoạch theo dõi để ký 2 đơn trước 20/12.",
    duration: "15–20 phút",
    deliverable: "3 lead ưu tiên kèm lý do, 1 email tiếp cận cá nhân hoá, kế hoạch theo dõi kèm 2 chỉ số và khuyến nghị cho trưởng nhóm.",
    url: "/workspace/business-development",
    // Trùng CASE.ui.storageKey trong workspace/business-development-assets/case.js.
    storageKey: "vaoviec-workspace-mission-003-v1"
  },
  MISSION_004: {
    company: "NOVA Commerce",
    caseName: "Ra mắt nồi chiên AirFry 5L",
    description: "Ra mắt nồi chiên AirFry 5L: đọc dữ liệu từ khoá và câu hỏi của khách, chọn 3 chủ đề nội dung, viết bài đăng đầu tiên và chọn kênh phân phối để bán 300 nồi trong tháng 12.",
    duration: "15–20 phút",
    deliverable: "3 chủ đề nội dung có căn cứ, 1 bài đăng đúng thông tin sản phẩm, kế hoạch kênh kèm 2 chỉ số và khuyến nghị cho trưởng nhóm.",
    url: "/workspace/content-marketing",
    // Trùng CASE.ui.storageKey trong workspace/content-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-004-v1"
  },
  MISSION_005: {
    company: "NOVA Commerce",
    caseName: "Doanh thu tuần 45 giảm 18%",
    description: "Doanh thu tuần 45 giảm 18%: đọc dữ liệu theo kênh, phễu mua hàng và nhật ký hệ thống, chọn 3 phát hiện có bằng chứng, viết email báo cáo và đề xuất chỉ số theo dõi.",
    duration: "15–20 phút",
    deliverable: "3 phát hiện có số liệu chứng minh, 1 email báo cáo ngắn, các bước tiếp theo kèm 2 chỉ số theo dõi và khuyến nghị cho trưởng phòng.",
    url: "/workspace/data-analyst",
    // Trùng CASE.ui.storageKey trong workspace/data-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-005-v1"
  },
  MISSION_006: {
    company: "NOVA Commerce",
    caseName: "Chênh lệch ngân sách tháng 10",
    description: "Tháng 10 lỗ 20 triệu thay vì lãi 350 triệu: đọc báo cáo chênh lệch và ghi chú các phòng, chọn 3 khoản quan trọng nhất, viết bản ghi nhớ và đề xuất hành động bảo vệ lợi nhuận quý IV.",
    duration: "15–20 phút",
    deliverable: "3 khoản chênh lệch kèm nguyên nhân và tính lặp lại, 1 bản ghi nhớ cho Giám đốc Tài chính, hành động đề xuất kèm 2 chỉ số và ước tính tác động.",
    url: "/workspace/fpa-analyst",
    // Trùng CASE.ui.storageKey trong workspace/fpa-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-006-v1"
  },
  MISSION_007: {
    company: "Chứng khoán An Phát",
    caseName: "Cập nhật KQKD quý 3 cổ phiếu GDV",
    description: "Cổ phiếu GDV báo lãi quý 3 tăng 87%: đọc báo cáo tài chính và thuyết minh, tách khoản lãi bất thường, so sánh định giá với ngành, viết bản tin cập nhật và đưa ra khuyến nghị có căn cứ.",
    duration: "15–20 phút",
    deliverable: "3 luận điểm có số liệu, 1 bản tin cập nhật gửi trưởng phòng duyệt, cơ sở định giá kèm 2 chỉ số theo dõi và khuyến nghị Mua / Nắm giữ / Bán.",
    url: "/workspace/equity-research",
    // Trùng CASE.ui.storageKey trong workspace/equity-research-assets/case.js.
    storageKey: "vaoviec-workspace-mission-007-v1",
    // Người rà soát chuyên môn (feedback 19/11). linkedin để trống thì ẩn liên kết.
    reviewer: {
      name: "Vũ Thị Thùy Linh, CFA",
      title: "Founder trung tâm đào tạo IDA Coaching Center",
      updated: "11/2026",
      photo: "/reviewers/vu-thi-thuy-linh.jpg?v=2",
      linkedin: "https://www.linkedin.com/in/linh-vu-thi-thuy-219110b0/"
    }
  },
  MISSION_008: {
    company: "NOVA Commerce",
    caseName: "Chọn nhà cung cấp nồi chiên cho mùa Tết",
    description: "Cần 1.200 nồi chiên về kho trước 10/01: so sánh 3 báo giá theo tổng chi phí, yêu cầu bắt buộc và lịch sử giao hàng, viết email đề xuất nhà cung cấp và chốt điều kiện trước khi đặt hàng.",
    duration: "15–20 phút",
    deliverable: "3 căn cứ có số liệu, 1 email đề xuất nhà cung cấp gửi trưởng phòng, việc cần làm trước khi đặt hàng kèm 2 chỉ số theo dõi.",
    url: "/workspace/procurement",
    // Trùng CASE.ui.storageKey trong workspace/procurement-assets/case.js.
    storageKey: "vaoviec-workspace-mission-008-v1"
  },
  MISSION_009: {
    company: "NOVA Commerce",
    caseName: "Phân bổ 300 triệu quảng cáo tháng 12",
    description: "Agency muốn dồn thêm 100 triệu vào Meta vì ROAS 4,5: đối chiếu số nền tảng tự báo với đơn thật, tìm nhóm quảng cáo đang lỗ, viết email đề xuất và chia ngân sách tháng 12.",
    duration: "15–20 phút",
    deliverable: "3 nhận định có số liệu, 1 email đề xuất phân bổ ngân sách, các điều chỉnh kèm 2 chỉ số đo hiệu quả thật.",
    url: "/workspace/performance-marketing",
    // Trùng CASE.ui.storageKey trong workspace/performance-marketing-assets/case.js.
    storageKey: "vaoviec-workspace-mission-009-v1"
  },
  MISSION_010: {
    company: "NOVA Commerce",
    caseName: "Kiểm tra gian hàng trước flash sale 12/12",
    description: "Còn vài giờ trước khi sàn khoá đăng ký flash sale: kiểm tra giá, tồn kho và trang sản phẩm của 6 SKU, tìm lỗi gây thiệt hại lớn nhất, báo cáo và sửa kịp trước 18:00.",
    duration: "15–20 phút",
    deliverable: "3 lỗi nghiêm trọng kèm số liệu, 1 tin nhắn báo cáo cho trưởng nhóm, việc sửa ưu tiên kèm 2 chỉ số theo dõi ngày sale.",
    url: "/workspace/ecommerce-operations",
    // Trùng CASE.ui.storageKey trong workspace/ecommerce-operations-assets/case.js.
    storageKey: "vaoviec-workspace-mission-010-v1"
  },
  MISSION_011: {
    company: "Ngân hàng An Tâm",
    caseName: "Thẩm định khoản vay 5 tỷ của Bao Bì Xanh Việt",
    description: "Doanh nghiệp bao bì xin vay 5 tỷ vốn lưu động, chi nhánh muốn duyệt nhanh: đọc báo cáo tài chính, công nợ và tài sản đảm bảo, viết tờ trình và đề xuất hạn mức kèm điều kiện.",
    duration: "15–20 phút",
    deliverable: "3 điểm rủi ro có số liệu, 1 tờ trình tóm tắt gửi trưởng phòng, điều kiện kèm theo và 2 chỉ số giám sát khoản vay.",
    url: "/workspace/credit-analyst",
    // Trùng CASE.ui.storageKey trong workspace/credit-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-011-v1"
  },
  MISSION_012: {
    company: "NOVA Commerce",
    caseName: "Yêu cầu cho tính năng đổi trả trên app",
    description: "Tổng đài quá tải vì khách gọi để đổi trả: đọc số liệu, quy trình và phỏng vấn, chọn yêu cầu cốt lõi, viết user story kèm tiêu chí nghiệm thu và chọn phạm vi cho 2 sprint.",
    duration: "15–20 phút",
    deliverable: "3 yêu cầu cốt lõi có căn cứ, 1 user story kèm tiêu chí nghiệm thu, phạm vi bản đầu kèm 2 chỉ số đo thành công.",
    url: "/workspace/business-analyst",
    // Trùng CASE.ui.storageKey trong workspace/business-analyst-assets/case.js.
    storageKey: "vaoviec-workspace-mission-012-v1"
  }
};

// Đọc tiến độ Workspace đã lưu trên trình duyệt (mỗi Workspace tự ghi updatedAt và progress khi lưu).
const readJSON = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const scoreOf = sub => {
  const r = sub?.ai?.status === "done" ? sub.ai.review : null;
  if (!r) return null;
  return {
    pass: r.criteria.filter(c => c.status === "Đạt").length,
    total: r.criteria.length,
    effort: r.effort_level ?? "",
    summary: r.overall_summary ?? "",
    priority: r.priority_action ?? "",
    criteria: r.criteria.map(c => ({ id: c.id, ok: c.status === "Đạt", title: r.criteria_titles?.[c.id] ?? c.id })),
    // Gợi ý ngắn cho thẻ Workspace: phần "Gợi ý" của tiêu chí chưa đạt đầu tiên.
    tip: r.criteria.find(c => c.status !== "Đạt")?.improvement ?? ""
  };
};
const versionOf = (sub, i, extra = {}) => ({
  id: String(sub.id ?? i), version: sub.version ?? i + 1, at: sub.at ?? sub.submittedAt ?? 0,
  score: scoreOf(sub), pending: sub.ai?.status === "pending", failed: sub.ai?.status === "error", ...extra,
  sub // bài nộp gốc: dùng để so sánh phiên bản và xem chi tiết (hub-extras.js)
});
function missionInfo(mission) {
  const state = readJSON(mission.storageKey);
  const subs = state ? [...(state.history ?? []), ...(state.submission ? [state.submission] : [])] : [];
  // Talent Acquisition cất các lượt cũ (khi bấm "Chơi lại case") ở khoá -portfolio.
  const pastRuns = (readJSON(mission.storageKey + "-portfolio") ?? []).map(run => run.versions ? run : { id: run.id, archivedAt: run.id, versions: [run] });
  const pastVersions = pastRuns.reduce((n, run) => n + run.versions.length, 0);
  const past = pastRuns.flatMap((run, r) => run.versions.map((sub, i) => versionOf(sub, i, { past: true, run: pastRuns.length - r, mode: run.mode ?? "" })));
  const started = !!(state && (state.introSeen || state.posts?.length || Object.keys(state.people ?? {}).length));
  const status = !state ? "new" : state.submission ? "submitted" : started ? "progress" : "new";
  const versions = subs.map((sub, i) => versionOf(sub, i));
  const lastSubmittedAt = Math.max(0, ...versions.map(v => v.at), ...past.map(v => v.at));
  return {
    status,
    mode: state?.mode ?? "",
    updatedAt: state?.updatedAt ?? state?.submission?.at ?? state?.submission?.submittedAt ?? 0,
    progress: state?.progress ?? null,
    versions,
    pastVersions,
    past,
    everSubmitted: versions.length + pastVersions > 0,
    lastSubmittedAt,
    latest: scoreOf(state?.submission),
    interest: readJSON(mission.storageKey + "-interest")?.level ?? ""
  };
}
const missionProgress = mission => missionInfo(mission).status;

// Nút chính của nhiệm vụ theo tiến độ, dùng chung cho Chi tiết nghề và Trang chủ.
function missionActions(mission, role) {
  const url = workspacePath(mission, role);
  const status = missionProgress(mission);
  if (status === "submitted") return { status, label: "Xem kết quả", url: url + "#result", secondary: { label: "Mở lại Workspace", url } };
  if (status === "progress") return { status, label: "Tiếp tục trải nghiệm", url };
  return { status, label: "Trải nghiệm thử", url };
}

const { branches, roles } = careerData;
const industries = new Map(branches.map(branch => [branch.industry_id, branch.industry_group]));
const rolesById = new Map(roles.map(role => [role.role_id, role]));
// Danh mục 19/11: tên lĩnh vực đầy đủ hiện ở gốc cây; tab dùng nhãn ngắn để 6 lĩnh vực vừa một hàng.
const industryTabs = { HR: "Nhân sự", MKT: "Marketing", FIN: "Tài chính & Ngân hàng", OPS: "Kinh doanh & Vận hành", SC: "Chuỗi cung ứng", DATA: "Dữ liệu" };
// Nhãn loại nguồn: JD Việt Nam hay khung nghề (Dev_Guide: khung nghề không phải điều kiện tuyển dụng Việt Nam).
const basisNote = {
  professional_framework: "Nội dung tổng hợp từ khung nghề chuyên môn, chưa phải JD doanh nghiệp Việt Nam.",
  employer_listing: "Nội dung tổng hợp từ danh mục tuyển dụng của doanh nghiệp, chưa phải JD chi tiết."
};

const home = document.querySelector("#home");
const explore = document.querySelector("#explore");
const tabs = document.querySelector("#tabs");
const tree = document.querySelector("#tree");
const search = document.querySelector("#search");
const detail = document.querySelector("#detail");

let industry = industries.keys().next().value;
// Bộ lọc "Có thể trải nghiệm" (feedback 17/11): chỉ hiện nghề đã có mô phỏng, gom theo lĩnh vực.
let playableOnly = false;
// Nâng cấp 19/11: lọc nghề đã lưu, lọc theo kỹ năng, so sánh nghề.
let savedOnly = false;
const skillInput = document.querySelector("#skill-filter");
const favRoles = () => window.vv?.fav("role");
const isSaved = role => !!favRoles()?.has(role.role_slug);
const matchesSkill = (role, q) => !normalize(q) || [...role.required_skills, ...role.common_tools].some(s => normalize(s).includes(normalize(q)));
const COMPARE_KEY = "vaoviec-compare";
const readCompare = () => { try { return JSON.parse(localStorage.getItem(COMPARE_KEY)) ?? []; } catch { return []; } };
const writeCompare = list => { try { localStorage.setItem(COMPARE_KEY, JSON.stringify(list)); } catch {} };
const isPlayable = role => role.simulation_status === "available" && !!missions[role.mission_id];
let selected = null;
let focusRole = false;

const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

const normalize = value => String(value ?? "").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
const careerMapPath = "#/career-map";
const rolePath = role => "#/roles/" + role.role_slug;
const workspacePath = (mission, role) => mission.url + (role ? "?from=" + encodeURIComponent(role.role_slug) : "");
const defaultMission = Object.values(missions)[0];

const words = value => normalize(value).split(/[^a-z0-9&]+/).filter(Boolean);

// Từ khóa ngắn (TA, DA, BA, C&B…) chỉ khớp nguyên từ, tránh "ta" khớp nhầm "tài", "tạo".
// Từ khóa dài khớp khi mọi từ trong câu tìm là phần đầu của một từ trong tên, tên tiếng Việt, từ khóa, nhánh hoặc lĩnh vực.
function matchesRole(role, query) {
  const queryWords = words(query);
  if (!queryWords.length) return true;
  if (queryWords.length === 1 && queryWords[0].length <= 3) {
    const short = queryWords[0];
    return role.search_aliases.some(alias => normalize(alias) === short) ||
      [role.role_name, role.role_name_vi, ...role.search_aliases].some(value => words(value).includes(short));
  }
  const haystack = [role.role_name, role.role_name_vi, role.industry_group, role.function, ...role.search_aliases].flatMap(words);
  return queryWords.every(word => haystack.some(token => token.startsWith(word)));
}

function treeMarkup(industryId, matches) {
  const groups = branches.filter(branch => branch.industry_id === industryId)
    .map(branch => ({ branch, roles: matches.filter(role => role.function_id === branch.function_id) }))
    .filter(group => group.roles.length);
  return `
    <div class="tree">
      <div class="root">${escape(industries.get(industryId))}</div>
      <div class="groups">${groups.map(group => `
        <div class="group">
          <div class="branch">${escape(group.branch.function)}</div>
          <div class="roles">${group.roles.map(role => `
            <a class="role${role === selected ? " selected" : ""}${isPlayable(role) ? " playable" : ""}${window.mapX?.isPick(role) ? " compass-pick" : ""}${window.flows?.tierClass(role) ?? ""}" href="${escape(rolePath(role))}"
              data-role="${escape(role.role_id)}"${role === selected ? ' aria-current="true"' : ""}>
              ${escape(role.role_name)}${isSaved(role) ? '<span class="role-saved" title="Đã lưu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg><span class="sr-only"> (đã lưu)</span></span>' : ""}${isPlayable(role) ? '<span class="role-play" title="Có thể trải nghiệm"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.6v6.8L9.4 6Z"/></svg><span class="sr-only"> (có thể trải nghiệm)</span></span>' : ""}
            </a>`).join("")}</div>
        </div>`).join("")}</div>
    </div>`;
}

function renderTree() {
  const query = search.value.trim();
  const skill = skillInput?.value.trim() ?? "";
  renderFilter();
  const extra = !!window.mapX?.active();
  if (!normalize(query) && !playableOnly && !savedOnly && !normalize(skill) && !extra) {
    tree.innerHTML = treeMarkup(industry, roles.filter(role => role.industry_id === industry));
    drawTreeLinks();
    return;
  }

  // Có từ khóa hoặc đang lọc: tìm trên toàn bộ danh mục, gom kết quả theo lĩnh vực.
  const matches = roles.filter(role => matchesRole(role, query) && (!playableOnly || isPlayable(role)) && (!savedOnly || isSaved(role)) && matchesSkill(role, skill) && (window.mapX?.pass(role) ?? true));
  const found = [...industries.keys()].filter(id => matches.some(role => role.industry_id === id));
  const what = [savedOnly ? "đã lưu" : "", playableOnly ? "có thể trải nghiệm" : "", normalize(skill) ? `cần kỹ năng “${escape(skill)}”` : "", extra ? escape(window.mapX.label()) : ""].filter(Boolean).join(", ");
  if (savedOnly && !roles.some(isSaved)) {
    tree.innerHTML = '<p class="vv-empty" role="status"><strong>Bạn chưa lưu nghề nào.</strong><span>Mở một nghề rồi bấm “Lưu nghề” để thêm vào danh sách này.</span><button class="text-link reset" type="button">Xem tất cả nghề</button></p>';
    drawTreeLinks();
    return;
  }
  tree.innerHTML = matches.length ? `
    <p class="search-summary" role="status">${normalize(query) ? "Tìm thấy " : ""}${matches.length} vị trí${what ? " " + what : ""} trong ${found.length} lĩnh vực.
      <button class="text-link reset" type="button">${playableOnly || savedOnly || normalize(skill) || extra ? "Bỏ bộ lọc" : "Xóa tìm kiếm"}</button></p>
    <div class="trees">${found.map(id => treeMarkup(id, matches.filter(role => role.industry_id === id))).join("")}</div>` :
    (playableOnly ? '<p class="vv-empty" role="status"><strong>Không có nghề có thể trải nghiệm nào khớp từ khoá.</strong><span>Bỏ bộ lọc để tìm trong toàn bộ ${roles.length} nghề.</span><button class="text-link reset" type="button">Xem tất cả nghề</button></p>' : '') ||
    '<p class="vv-empty" role="status"><strong>Không tìm thấy vị trí phù hợp.</strong><span>Thử từ khoá ngắn hơn, ví dụ "tuyển dụng", "data" hoặc "marketing".</span><button class="text-link reset" type="button">Xóa tìm kiếm</button></p>';
  drawTreeLinks();
}

// Đường nối cây nghề (feedback 14/11): đo vị trí thật của từng ô rồi vẽ đường cong SVG đồng nhất,
// thay cho nét CSS cũ (bị thừa nét và không đều giữa các cấp).
function curvePath(x1, y1, x2, y2) {
  const mx = x1 + (x2 - x1) / 2;
  return `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}
function drawTreeLinks() {
  for (const treeEl of tree.querySelectorAll(".tree")) {
    treeEl.querySelector(":scope > .tree-links")?.remove();
    const box = treeEl.getBoundingClientRect();
    if (!box.width) continue;
    const at = (el, side) => {
      const r = el.getBoundingClientRect();
      return { x: (side === "right" ? r.right : side === "left" ? r.left : r.left + r.width / 2) - box.left, y: r.top + r.height / 2 - box.top, top: r.top - box.top, bottom: r.bottom - box.top, left: r.left - box.left };
    };
    const paths = [];
    const root = treeEl.querySelector(".root");
    const rootPt = at(root, "right");
    const stacked = innerWidth <= 500;
    for (const group of treeEl.querySelectorAll(".group")) {
      const branch = group.querySelector(".branch");
      const b = at(branch, "left");
      if (!stacked) paths.push([curvePath(rootPt.x, rootPt.y, b.x, b.y), false]);
      const bRight = at(branch, "right");
      for (const role of group.querySelectorAll(".role")) {
        const r = at(role, "left");
        const on = role.classList.contains("selected");
        // Màn hẹp: vị trí nằm dưới nhóm, nối bằng nét gấp khúc bo tròn từ cạnh trái nhóm.
        const d = r.x > bRight.x + 4 ? curvePath(bRight.x, bRight.y, r.x, r.y)
          : `M${b.x + 12} ${b.bottom}V${r.y - 8}Q${b.x + 12} ${r.y} ${b.x + 20} ${r.y}H${r.x}`;
        paths.push([d, on]);
      }
    }
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "tree-links");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", box.width);
    svg.setAttribute("height", box.height);
    svg.innerHTML = paths.sort((a, b) => a[1] - b[1]).map(([d, on]) => `<path d="${d}"${on ? ' class="on"' : ""}/>`).join("");
    treeEl.prepend(svg);
  }
}
new ResizeObserver(() => requestAnimationFrame(drawTreeLinks)).observe(tree);
document.fonts?.ready.then(drawTreeLinks);

function missionBlock(mission, role) {
  const action = missionActions(mission, role);
  const note = { progress: "Bạn đang làm dở nhiệm vụ này.", submitted: "Bạn đã nộp bài bàn giao." }[action.status];
  const r = mission.reviewer;
  return `<div class="mission">
      <h3>Nhiệm vụ tại ${escape(mission.company)}</h3>
      ${r ? `<div class="reviewed">
        <span class="reviewed-ok"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.2"/><path d="M6.4 10.2l2.4 2.4 4.8-5"/></svg>Đã rà soát chuyên môn</span>
        <button type="button" class="reviewed-toggle" aria-expanded="false" aria-controls="reviewer-card">Xem chi tiết<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg></button>
      </div>
      <div class="reviewer-card" id="reviewer-card" hidden>
        <div class="reviewer-who">
          <span class="reviewer-avatar" aria-hidden="true">${r.photo ? `<img src="${escape(r.photo)}" alt="" width="44" height="44">` : '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c1.2-3.4 4-5 7-5s5.8 1.6 7 5"/></svg>'}</span>
          <div><small>Người rà soát</small><strong>${escape(r.name)}</strong><span>${escape(r.title)}</span></div>
        </div>
        <div class="reviewer-meta"><span>Cập nhật: ${escape(r.updated)}</span>${r.linkedin ? `<a href="${escape(r.linkedin)}" target="_blank" rel="noopener noreferrer">Hồ sơ LinkedIn<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 8 8.5 3.5M5 3.5h3.5V7"/></svg></a>` : ""}</div>
      </div>` : ""}
      <p>${escape(mission.description)}</p>
      <dl class="mission-facts">
        <dt>Thời lượng</dt><dd>${escape(mission.duration)}</dd>
        <dt>Sản phẩm cần nộp</dt><dd>${escape(mission.deliverable)}</dd>
      </dl>
      ${note ? `<p class="mission-status">${note}</p>` : ""}
      <a class="primary" href="${escape(action.status === "new" ? "#/trai-nghiem/" + role.role_slug : action.url)}">${action.label}</a>
      ${action.status !== "new" ? `<div class="mission-more">
        ${action.secondary ? `<a class="text-link" href="${escape(action.secondary.url)}">${action.secondary.label}</a>` : ""}
        <button type="button" class="restart-link" data-restart="${escape(workspacePath(mission, role))}" data-name="${escape(role.role_name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4.5h4.5"/></svg>Làm lại từ đầu</button>
      </div>` : ""}
    </div>`;
}

function renderHomeContinue() {
  const slot = document.querySelector("#home-continue");
  // Feedback 16/11: hiện nhiệm vụ làm GẦN NHẤT — ưu tiên đang làm dở (mới nhất trước), rồi tới bài đã nộp gần nhất.
  const items = roles.filter(isPlayable).map(role => ({ role, info: missionInfo(missions[role.mission_id]) }));
  const pick = status => items.filter(x => x.info.status === status).sort((a, b) => b.info.updatedAt - a.info.updatedAt);
  const active = pick("progress"), done = pick("submitted");
  const top = active[0] ?? done[0];
  slot.hidden = !top;
  // Khối "Thử 15 phút" chỉ dành cho người chưa làm nhiệm vụ nào.
  const tryBox = document.querySelector("#home-try");
  if (tryBox) tryBox.hidden = !!top;
  if (!top) return;
  const action = missionActions(missions[top.role.mission_id], top.role);
  const step = top.info.status === "progress" && top.info.progress ? ` · ${escape(top.info.progress.label)}` : "";
  const count = active.length + done.length;
  slot.innerHTML = `${top.info.status === "submitted" ? "Bạn vừa hoàn thành" : "Bạn đang làm dở"} <strong>${escape(top.role.role_name)}</strong>${step}.
    <a class="text-link" href="${escape(action.url)}">${action.label} →</a>${count > 1 ? ` <a class="text-link home-continue-all" href="#/workspace">Xem cả ${count} mô phỏng</a>` : ""}`;
}

function renderDetail() {
  if (!selected) {
    detail.innerHTML = "<h2>Chọn một vị trí</h2><p>Bấm vào thẻ trong bản đồ để xem chi tiết nghề.</p>";
    return;
  }

  const role = selected;
  window.vv?.recent.add({ type: "role", id: role.role_slug, title: role.role_name, sub: role.role_name_vi, url: "/" + rolePath(role) });
  const mission = role.simulation_status === "available" ? missions[role.mission_id] : null;
  const saved = isSaved(role), comparing = readCompare().includes(role.role_slug);
  const related = role.related_role_ids.map(id => rolesById.get(id)).filter(Boolean);
  const sections = [
    ["Công việc hằng ngày", role.daily_tasks],
    ["Công cụ thường dùng", role.common_tools],
    ["Ví dụ đầu ra", role.typical_outputs]
  ];

  // Danh mục 19/11: không hiện "varies_by_jd"; chức danh và kinh nghiệm tham khảo lấy từ cột riêng.
  const pending = role.publication_status === "framework_or_listing_review";
  const titles = (role.reference_titles ?? []).filter(t => t !== role.role_name);
  const sources = role.sources ?? [];
  const host = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };
  detail.innerHTML = `
    <nav class="vv-crumbs" aria-label="Breadcrumb"><a href="#/career-map">Khám phá</a><span aria-hidden="true">/</span><a href="#/career-map" data-crumb-industry="${escape(role.industry_id)}">${escape(industryTabs[role.industry_id] ?? role.industry_group)}</a><span aria-hidden="true">/</span><span>${escape(role.function)}</span></nav>
    <div class="badges"><span class="badge${mission ? "" : " off"}">${mission ? "Có thể trải nghiệm" : "Chưa có mô phỏng"}</span>${pending ? '<span class="badge review">Chờ rà soát chuyên môn</span>' : ""}${window.mapX?.matchBadge(role) ?? ""}</div>
    <h2>${escape(role.role_name)}</h2>
    <p class="role-subtitle">${escape(role.role_name_vi)}</p>
    <p>${escape(role.role_description)}</p>
    ${window.flows?.roleBanner(role) ?? ""}
    <div class="role-actions">
      <button type="button" class="role-act${saved ? " on" : ""}" data-save-role="${escape(role.role_slug)}" aria-pressed="${saved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-3.5L7 20z"/></svg>${saved ? "Đã lưu" : "Lưu nghề"}</button>
      <button type="button" class="role-act${comparing ? " on" : ""}" data-compare-role="${escape(role.role_slug)}" aria-pressed="${comparing}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16M16 4v16M4 8h4M16 16h4"/></svg>${comparing ? "Đang so sánh" : "So sánh"}</button>
      <button type="button" class="role-act" data-vv="share" data-title="${escape(role.role_name)} · VAOVIEC." data-url="${escape("/" + rolePath(role))}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/></svg>Chia sẻ</button>
    </div>
    ${mission ? missionBlock(mission, role) : window.mapX?.voteHtml(role) ?? ""}
    ${role.required_skills.length ? `<h3>Kỹ năng cần có</h3><div class="skill-tags">${role.required_skills.map(s => `<button type="button" class="skill-tag${window.mapX?.skillMatched(role, s) ? " matched" : ""}" data-skill="${escape(s)}" title="Lọc các nghề cần kỹ năng này">${window.mapX?.skillMatched(role, s) ? '<span aria-hidden="true">✓ </span>' : ""}${escape(s)}</button>`).join("")}</div>${window.mapX?.matchHint(role) ?? ""}` : ""}
    ${sections.filter(([, items]) => items.length).map(([title, items]) =>
      `<h3>${title}</h3><ul>${items.map(item => `<li>${escape(item)}</li>`).join("")}</ul>`).join("")}
    ${titles.length || role.experience_note ? `<h3>Chức danh &amp; kinh nghiệm tham khảo</h3>
      ${titles.length ? `<div class="chips ref-titles">${titles.map(t => `<span>${escape(t)}</span>`).join("")}</div>` : ""}
      ${role.experience_note ? `<p class="ref-note">${escape(role.experience_note)}</p>` : ""}` : ""}
    ${companyMap.roleHtml(role)}
    ${window.mapX?.marketHtml(role) ?? ""}
    ${related.length ? `<h3>Vị trí liên quan</h3><div class="related">${related.map(item =>
      `<a class="text-link" href="${escape(rolePath(item))}" data-role="${escape(item.role_id)}">${escape(item.role_name)}</a>`).join("")}</div>` : ""}
    ${sources.length ? `<details class="role-sources"><summary>Nguồn tham khảo (${sources.length})</summary>
      ${basisNote[role.content_basis] ? `<p class="ref-note">${basisNote[role.content_basis]}</p>` : ""}
      <ul>${sources.map(s => `<li><a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.org || host(s.url))}</a>${s.title ? ` · ${escape(s.title)}` : ""}${s.type ? ` <small>(${escape(s.type)})</small>` : ""}</li>`).join("")}</ul>
      <p class="ref-note">Mỗi tin tuyển có yêu cầu riêng; nội dung trên là tổng hợp, không phải điều kiện của mọi doanh nghiệp.</p>
    </details>` : ""}
    ${mission ? '<section class="dc-box" id="role-discuss"></section>' : ""}
  `;
  if (mission) window.vvDiscuss?.mount(detail.querySelector("#role-discuss"), role.mission_id, 3);
  if (!mission) window.mapX?.loadCount(role.role_slug);
}

// Trang Workspace và Hồ sơ trải nghiệm (feedback 16–17/11), dựng bởi hub.js.
const DEFAULT_DESC = document.querySelector('meta[name="description"]')?.content ?? "";
function setDescription(text) {
  const m = document.querySelector('meta[name="description"]');
  if (m) m.content = text || DEFAULT_DESC;
}
const pages = {
  "#/workspace": { key: "workspace", el: "#hub", title: "Workspace", desc: "12 mô phỏng công việc tại NOVA Commerce, có chế độ Làm quen và Thử sức, chấm AI theo 4 tiêu chí.", draw: () => renderHub() },
  "#/ho-so": { key: "profile", el: "#profile", title: "Hồ sơ trải nghiệm", desc: "Hồ sơ trải nghiệm: bài làm, kỹ năng đã thể hiện và minh chứng thực hành của bạn.", draw: () => { renderProfile(); window.vvCommunity?.mountFeatured(document.querySelector("#profile")); } },
  // Đề xuất của Nhi và Hà Anh (07/12): apply.js, company-map.js.
  "#/ung-tuyen": { key: "apply", el: "#apply", title: "Ứng tuyển", desc: "Đối chiếu JD, CV từ bài làm, luyện vòng tuyển dụng và theo dõi đơn ứng tuyển.", draw: () => applyPage.render() },
  // Tab "tính năng" trong sheet (11/12): practice.js. Các trang này nhận tham số, ví dụ #/luyen-tap?tab=ngan.
  "#/luyen-tap": { key: "practice", el: "#practice", title: "Luyện tập", desc: "Luyện tập mỗi ngày: bài ngắn, giao tiếp với AI, phỏng vấn theo JD, câu chuyện STAR, nhật ký nghề.", draw: () => practice.render() },
  "#/doanh-nghiep": { key: "explore", el: "#company", title: "Bên trong doanh nghiệp", desc: "Bên trong doanh nghiệp: theo một việc đi qua các bộ phận của NOVA Commerce.", draw: () => companyMap.render() },
  // Flow 1 · Career Matching và Flow 2 · Career Simulation (12/12): matching.js. Trang con: #/career-matching/<slug>, #/trai-nghiem/<slug>.
  "#/career-matching": { key: "match", el: "#matching", title: "Nghề hợp với bạn", desc: "Tìm nghề hợp với bạn từ CV hoặc vài câu trả lời, chia thành Best-fit, Adjacent và Stretch.", draw: () => flows.render() },
  "#/trai-nghiem": { key: "match", el: "#journey", title: "Trải nghiệm công việc", draw: () => flows.render() },
  "#/hanh-trinh": { key: "profile", el: "#journey", title: "Hành trình nghề nghiệp", draw: () => flows.render() },
  // Điều khoản và Chính sách bảo mật (12/12): legal.js. #/dieu-khoan?muc=<mục> cuộn tới mục.
  "#/dieu-khoan": { key: null, el: "#legal", title: "Điều khoản và Chính sách bảo mật", desc: "Điều khoản sử dụng và Chính sách bảo mật của VAOVIEC.", draw: () => legalPage.render() },
  // Cộng đồng (Phase 1, 12/12/2026): community.js. Trang con #/cong-dong/bai/<id>, #/cong-dong/viet; kiểm duyệt #/admin/kiem-duyet (server kiểm ADMIN_EMAILS).
  // Phase 3: thống kê, mục tiêu và lịch sử hoạt động (progress.js).
  "#/thong-ke": { key: "profile", el: "#stats", title: "Thống kê và mục tiêu", desc: "Chuỗi ngày luyện tập, mục tiêu có hạn chót, tỷ lệ tiêu chí đạt theo thời gian và lịch sử hoạt động của bạn.", draw: () => vvProgress.render() },
  // Phase 6–7: bảng giá (sau cờ FEATURE_PRICING), mentor, góp ý (support.js).
  "#/bang-gia": { key: null, el: "#support", title: "Bảng giá", desc: "VAOVIEC. đang miễn phí trong giai đoạn thử nghiệm. Bảng giá và hạn mức AI theo tuần.", draw: () => supportPage.render() },
  "#/mentor": { key: "community", el: "#support", title: "Kết nối mentor", desc: "Gửi câu hỏi cụ thể để được kết nối với người đang làm nghề: trò chuyện 30 phút, góp ý CV hoặc bài mô phỏng.", draw: () => supportPage.render() },
  "#/gop-y": { key: null, el: "#support", title: "Góp ý", desc: "Báo lỗi, góp ý nội dung hoặc đề xuất tính năng cho VAOVIEC.", draw: () => supportPage.render() },
  // Phase 5: hướng dẫn, chấm CV theo nghề, CV mẫu (guide.js).
  "#/huong-dan": { key: "apply", el: "#guide", title: "Hướng dẫn", desc: "Bài hướng dẫn chọn nghề, viết CV, phỏng vấn và những ngày đầu đi làm; chấm CV theo nghề ngay trên trình duyệt và CV mẫu có chú thích.", draw: () => guidePage.render() },
  "#/cong-dong": { key: "community", el: "#community", title: "Cộng đồng", desc: "Cộng đồng VAOVIEC.: chia sẻ bài làm mô phỏng, hỏi đáp về nghề, kinh nghiệm ứng tuyển và hành trình vào nghề.", draw: () => community.render() },
  "#/admin": { key: null, el: "#community", title: "Kiểm duyệt cộng đồng", draw: () => community.render() },
  // Trung tâm thông báo (19/11), vẽ bởi ux.js.
  "#/thong-bao": { key: null, el: "#notifs", title: "Thông báo", draw: () => window.vv?.renderNotifPage() }
};
let lastRoute = null;
function render() {
  let route = location.hash;
  // Link "#/career-map?playable" mở sẵn bộ lọc Có thể trải nghiệm.
  if (route === careerMapPath + "?playable") {
    playableOnly = true;
    search.value = "";
    history.replaceState(null, "", careerMapPath);
    route = careerMapPath;
  }
  const page = pages[route.split("?")[0].split("/").slice(0, 2).join("/")];
  const showMap = !page && (route === careerMapPath || route === "#/explore" || route.startsWith("#/roles/"));
  home.hidden = showMap || !!page;
  document.querySelectorAll(".home-only").forEach(el => { el.hidden = showMap || !!page; });
  explore.hidden = !showMap;
  // Phase 0: view không active vừa hidden vừa inert, để trình đọc màn hình và công cụ đọc trang không nhặt nhầm.
  for (const p of Object.values(pages)) { const el = document.querySelector(p.el), off = p.el !== page?.el; el.hidden = off; el.inert = off; }
  home.inert = home.hidden; explore.inert = explore.hidden;
  queueMicrotask(() => renderCompareTray());

  selected = showMap ? roles.find(role => rolePath(role) === route) ?? null : null;
  renderSiteHeader({ active: showMap ? "explore" : page?.key ?? null, exploreUrl: careerMapPath });
  document.title = page ? `${page.title} · VAOVIEC.` : selected ? `${selected.role_name} · Career Map · VAOVIEC.` : showMap ? "Career Map 82 nghề · VAOVIEC." : "VAOVIEC. · Khám phá nghề qua trải nghiệm";
  setDescription(page?.desc ?? (selected ? `${selected.role_name} (${selected.role_name_vi}): công việc hằng ngày, kỹ năng, công cụ và lộ trình. ${selected.role_description ?? ""}`.slice(0, 160) : showMap ? "Bản đồ 82 nghề trong 6 lĩnh vực: Nhân sự, Marketing, Tài chính, Kinh doanh & Vận hành, Chuỗi cung ứng, Dữ liệu." : null));
  const moved = lastRoute !== route;
  lastRoute = route;
  if (page) {
    page.draw();
    if (moved) scrollTo(0, 0);
    return;
  }
  if (!showMap) {
    renderHomeContinue();
    window.vvProgress?.paintHome();
    return;
  }
  if (selected && selected.industry_id !== industry) {
    industry = selected.industry_id;
    search.value = "";
  }

  tabs.innerHTML = [...industries].map(([id, name]) => `
    <button type="button" data-industry="${escape(id)}" aria-pressed="${id === industry}"
      class="${id === industry ? "active" : ""}" title="${escape(name)}">${escape(industryTabs[id] ?? name)}</button>`).join("");
  // Điện thoại: tab cuộn ngang, giữ tab đang chọn trong tầm nhìn.
  const activeTab = tabs.querySelector(".active");
  if (activeTab && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = activeTab.offsetLeft - (tabs.clientWidth - activeTab.offsetWidth) / 2;
  renderTree();
  renderDetail();
  renderRecentRoles();

  if (focusRole && selected) {
    if (innerWidth <= 960) detail.focus();
    else (tree.querySelector(".selected") ?? detail).focus({ preventScroll: true });
  }
  focusRole = false;
}

tabs.addEventListener("click", event => {
  const tab = event.target.closest("[data-industry]");
  if (!tab) return;
  industry = tab.dataset.industry;
  search.value = "";
  playableOnly = false;
  if (location.hash !== careerMapPath) history.pushState(null, "", careerMapPath);
  render();
  tabs.querySelector(".active").focus();
});

tree.addEventListener("click", event => {
  if (!event.target.closest(".reset")) return;
  search.value = "";
  playableOnly = false;
  savedOnly = false;
  if (skillInput) skillInput.value = "";
  window.mapX?.reset();
  renderTree();
  search.focus();
});

explore.addEventListener("click", event => {
  const link = event.target.closest("[data-role]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  focusRole = true;
  if (location.hash === link.hash) render();
});

function renderFilter() {
  const btn = document.querySelector("#playable-filter");
  if (!btn) return;
  btn.setAttribute("aria-pressed", String(playableOnly));
  btn.querySelector("b").textContent = roles.filter(isPlayable).length;
  const sb = document.querySelector("#saved-filter");
  if (sb) { sb.setAttribute("aria-pressed", String(savedOnly)); sb.querySelector("b").textContent = roles.filter(isSaved).length; }
  tabs.classList.toggle("dimmed", playableOnly || savedOnly || !!normalize(skillInput?.value) || !!window.mapX?.active());
  window.mapX?.fillFilters();
  window.flows?.paintMap();
}
// Đã xem gần đây + số nghề đã khám phá (lịch sử lưu ở ux.js).
function renderRecentRoles() {
  const box = document.querySelector("#map-recent");
  if (!box || !window.vv) return;
  const seen = vv.recent.list("role").map(r => ({ r, role: roles.find(x => x.role_slug === r.id) })).filter(x => x.role);
  box.hidden = !seen.length;
  if (!seen.length) return;
  box.innerHTML = `<span class="map-recent-title">Đã xem gần đây</span>
    <div class="map-recent-list">${seen.slice(0, 4).map(({ role }) => `<a href="${escape(rolePath(role))}" data-role="${escape(role.role_id)}"${role === selected ? ' aria-current="true"' : ""}>${escape(role.role_name)}</a>`).join("")}</div>
    <span class="map-recent-meta">Đã khám phá <b>${seen.length}</b>/${roles.length} nghề</span>
    <button type="button" class="text-link map-recent-clear" data-clear-recent-roles>Xoá lịch sử</button>`;
}
// So sánh nghề: tối đa 3, khay cố định ở cuối màn hình, mở bảng so sánh trong hộp thoại.
function renderCompareTray() {
  const tray = document.querySelector("#compare-tray");
  if (!tray) return;
  const list = readCompare().map(slug => roles.find(r => r.role_slug === slug)).filter(Boolean);
  tray.hidden = !list.length || explore.hidden;
  if (tray.hidden) return;
  tray.innerHTML = `<span class="ct-title">So sánh nghề <small>${list.length}/3</small></span>
    <div class="ct-list">${list.map(r => `<span class="ct-chip">${escape(r.role_name)}<button type="button" data-compare-role="${escape(r.role_slug)}" aria-label="Bỏ ${escape(r.role_name)} khỏi so sánh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`).join("")}</div>
    <button type="button" class="text-link" data-compare-clear>Xoá hết</button>
    <button type="button" class="ct-go" data-compare-open ${list.length < 2 ? "disabled" : ""}>${list.length < 2 ? "Chọn thêm 1 nghề" : "So sánh ngay"}</button>`;
}
function openCompare() {
  const list = readCompare().map(slug => roles.find(r => r.role_slug === slug)).filter(Boolean);
  if (list.length < 2) return;
  const cell = items => items.length ? `<ul>${items.map(x => `<li>${escape(x)}</li>`).join("")}</ul>` : '<span class="ct-none">—</span>';
  const rows = [
    ["Lĩnh vực", r => escape(industries.get(r.industry_id)) + "<br><small>" + escape(r.function) + "</small>"],
    ["Mô tả", r => escape(r.role_description)],
    ["Mô phỏng", r => isPlayable(r) ? `<a class="text-link" href="${escape(workspacePath(missions[r.mission_id], r))}">Có · ${escape(missions[r.mission_id].duration)} →</a>` : '<span class="ct-none">Chưa có</span>'],
    ["Công việc hằng ngày", r => cell(r.daily_tasks)],
    ["Kỹ năng cần có", r => r.required_skills.map(s => `<span class="skill-tag static">${escape(s)}</span>`).join(" ")],
    ["Công cụ thường dùng", r => cell(r.common_tools)],
    ["Ví dụ đầu ra", r => cell(r.typical_outputs)],
    ["Trải nghiệm của bạn", r => practice.roleNote(r)],
    ["Chức danh tham khảo", r => (r.reference_titles ?? []).map(escape).join(", ") || '<span class="ct-none">—</span>']
  ];
  const sets = list.map(r => new Set(r.required_skills.map(normalize)));
  const common = list[0].required_skills.filter(s => sets.every(set => set.has(normalize(s))));
  const dlg = document.createElement("dialog");
  dlg.className = "vv-dialog vv-compare";
  dlg.innerHTML = `<div class="vv-dialog-body"><header class="vv-dialog-head"><h2>So sánh ${list.length} nghề</h2><button type="button" class="vv-icon-btn" data-x aria-label="Đóng"><svg class="vv-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
    <div class="ct-scroll"><table class="ct-table"><thead><tr><th scope="col"><span class="sr-only">Tiêu chí</span></th>${list.map(r => `<th scope="col"><a href="${escape(rolePath(r))}" data-x>${escape(r.role_name)}</a><small>${escape(r.role_name_vi)}</small></th>`).join("")}</tr></thead>
    <tbody>${rows.map(([label, fn]) => `<tr><th scope="row">${label}</th>${list.map(r => `<td>${fn(r)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <footer class="vv-dialog-foot"><span class="vv-hint">${common.length ? `Kỹ năng chung: ${common.map(escape).join(", ")}` : "Các nghề này không trùng kỹ năng nào trong dữ liệu."}</span><button type="button" class="vv-btn vv-btn-primary" data-x>Đóng</button></footer></div>`;
  document.body.append(dlg);
  const close = () => { dlg.close(); dlg.remove(); };
  dlg.addEventListener("click", e => { if (e.target.closest("[data-x]")) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.showModal();
}
document.querySelector("#saved-filter")?.addEventListener("click", () => { savedOnly = !savedOnly; renderTree(); });
skillInput?.addEventListener("input", renderTree);
const skillOptions = document.querySelector("#skill-options");
if (skillOptions) skillOptions.innerHTML = [...new Set(roles.flatMap(r => r.required_skills))].sort((a, b) => a.localeCompare(b, "vi")).map(s => `<option value="${escape(s)}">`).join("");
explore.addEventListener("click", event => {
  const save = event.target.closest("[data-save-role]");
  if (save && window.vv) {
    const on = vv.fav("role").toggle(save.dataset.saveRole);
    window.vvToast?.(on ? "Đã lưu nghề. Xem lại bằng bộ lọc “Đã lưu”." : "Đã bỏ lưu nghề.", "success", 2600);
    renderTree(); renderDetail();
    detail.querySelector("[data-save-role]")?.focus();
    return;
  }
  const cmp = event.target.closest("[data-compare-role]");
  if (cmp) {
    const slug = cmp.dataset.compareRole, list = readCompare();
    if (list.includes(slug)) writeCompare(list.filter(x => x !== slug));
    else if (list.length >= 3) { window.vvToast?.("Chỉ so sánh tối đa 3 nghề. Bỏ bớt một nghề trong khay so sánh.", "info"); return; }
    else writeCompare([...list, slug]);
    renderDetail(); renderCompareTray();
    detail.querySelector("[data-compare-role]")?.focus();
    return;
  }
  const sk = event.target.closest("[data-skill]");
  if (sk && skillInput) { skillInput.value = sk.dataset.skill; search.value = ""; renderTree(); skillInput.scrollIntoView({ block: "nearest" }); return; }
  const crumb = event.target.closest("[data-crumb-industry]");
  if (crumb) industry = crumb.dataset.crumbIndustry;
  if (event.target.closest("[data-clear-recent-roles]")) { vv.recent.clear("role"); renderRecentRoles(); window.vvToast?.("Đã xoá lịch sử nghề đã xem.", "success", 2200); }
});
document.querySelector("#compare-tray")?.addEventListener("click", event => {
  const cmp = event.target.closest("[data-compare-role]");
  if (cmp) { writeCompare(readCompare().filter(x => x !== cmp.dataset.compareRole)); renderCompareTray(); if (selected) renderDetail(); return; }
  if (event.target.closest("[data-compare-clear]")) { writeCompare([]); renderCompareTray(); if (selected) renderDetail(); return; }
  if (event.target.closest("[data-compare-open]")) openCompare();
});
document.querySelector("#playable-filter")?.addEventListener("click", () => {
  playableOnly = !playableOnly;
  renderTree();
});

search.addEventListener("input", renderTree);
window.addEventListener("hashchange", render);
render();

// Section "Cách VAOVIEC hoạt động": rê chuột, bấm hoặc focus vào bước nào thì mở mô tả và đổi hình minh hoạ.
// Khi cuộn tới section, bước 1 mở sẵn; hình minh hoạ là SVG động, chạy lại mỗi khi bước được mở.
(() => {
  const how = document.querySelector("#how");
  if (!how) return;
  const steps = [...how.querySelectorAll(".how-step")];
  const panels = [...how.querySelectorAll(".how-panel")];
  const title = how.querySelector(".how-bar-title");
  const activate = n => {
    steps.forEach(s => { const on = s.dataset.step === n; s.classList.toggle("is-active", on); s.setAttribute("aria-expanded", on); });
    panels.forEach(p => p.classList.toggle("is-active", p.id === "how-panel-" + n));
    title.textContent = how.querySelector("#how-panel-" + n).dataset.title;
  };
  steps.forEach(s => {
    const go = () => activate(s.dataset.step);
    s.addEventListener("pointerenter", e => { if (e.pointerType !== "touch") go(); });
    s.addEventListener("focus", go);
    s.addEventListener("click", go);
  });
  new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      activate("1");
    }
  }, { threshold: .35 }).observe(how);
})();

// Feedback 19/11: "Đã rà soát chuyên môn · Xem chi tiết" mở/thu thẻ người rà soát.
detail.addEventListener("click", event => {
  const toggle = event.target.closest(".reviewed-toggle");
  if (!toggle) return;
  const card = detail.querySelector("#" + toggle.getAttribute("aria-controls"));
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", open);
  toggle.firstChild.textContent = open ? "Thu gọn" : "Xem chi tiết";
  card.hidden = !open;
});
