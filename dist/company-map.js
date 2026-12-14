// Bên trong doanh nghiệp (#/doanh-nghiep), đề xuất "Inside the Company" của Hà Anh (07/12).
// Lớp dữ liệu nối các nghề có sẵn (theo function_id của career-data.js) thành các bộ phận và cách họ phối hợp.
// Không thêm nghề mới. Nội dung là mô hình giản lược của một công ty bán lẻ trực tuyến, bản nháp chờ nhóm duyệt.
// gives: [bộ phận nhận, thứ bàn giao]
const COMPANY_MAP = {
  depts: [
    { id: "mkt", tone: "MKT", name: "Marketing", does: "Làm cho đúng khách biết tới, quan tâm và quay lại mua.", fns: ["mkt_content", "mkt_social", "mkt_growth", "mkt_brand", "mkt_trade", "mkt_comms"], gives: [["sales", "Khách hàng tiềm năng và lịch khuyến mãi"], ["sc", "Dự kiến nhu cầu cho từng chiến dịch"], ["fin", "Ngân sách và kết quả quảng cáo"]] },
    { id: "sales", tone: "OPS", name: "Kinh doanh & Khách hàng", does: "Bán hàng, giữ quan hệ và xử lý vấn đề của khách.", fns: ["ops_sales", "ops_accounts"], gives: [["ops", "Đơn hàng và cam kết với khách"], ["mkt", "Câu hỏi và phản hồi của khách"], ["fin", "Hợp đồng, công nợ cần thu"]] },
    { id: "ops", tone: "OPS", name: "Vận hành & Ngành hàng", does: "Giữ gian hàng, quy trình và dự án chạy đúng kế hoạch.", fns: ["ops_process", "ops_ecommerce"], gives: [["sc", "Danh mục hàng và lịch mở bán"], ["data", "Yêu cầu cải tiến quy trình, hệ thống"], ["sales", "Tình trạng hàng và đơn"]] },
    { id: "sc", tone: "SC", name: "Chuỗi cung ứng", does: "Mua, nhập, trữ và giao hàng đúng lúc với chi phí hợp lý.", fns: ["sc_planning", "sc_procurement", "sc_trade", "sc_warehouse", "sc_transport"], gives: [["ops", "Tồn kho và ngày hàng về"], ["fin", "Báo giá, đơn mua, chi phí vận chuyển"], ["sales", "Thời gian giao hàng có thể cam kết"]] },
    { id: "fin", tone: "FIN", name: "Tài chính & Kế toán", does: "Ghi nhận, kiểm soát tiền và cho biết quyết định nào có lãi.", fns: ["fin_corporate", "fin_accounting", "fin_audit"], gives: [["mkt", "Ngân sách được duyệt"], ["sc", "Thanh toán cho nhà cung cấp"], ["hr", "Ngân sách nhân sự"]] },
    { id: "data", tone: "DATA", name: "Dữ liệu & Công nghệ", does: "Xây hệ thống và biến dữ liệu thành câu trả lời cho các phòng.", fns: ["data_systems", "data_analysis", "data_platform", "data_model", "data_enterprise"], gives: [["mkt", "Hiệu quả kênh và nhóm khách hàng"], ["ops", "Báo cáo vận hành, tính năng mới"], ["fin", "Số liệu đã đối soát"]] },
    { id: "hr", tone: "HR", name: "Nhân sự", does: "Tuyển, phát triển và giữ người cho mọi bộ phận.", fns: ["hr_recruit", "hr_rewards", "hr_development", "hr_operations", "hr_partner", "hr_systems", "hr_employee", "hr_od"], gives: [["sales", "Nhân viên mới và đào tạo"], ["ops", "Kế hoạch nhân lực mùa cao điểm"], ["fin", "Bảng lương, chi phí tuyển dụng"]] },
    { id: "out", tone: "FIN", name: "Đối tác bên ngoài", does: "Agency, ngân hàng, công ty chứng khoán và dịch vụ logistics làm việc cùng doanh nghiệp.", fns: ["mkt_agency", "mkt_creative", "fin_banking", "fin_retail", "fin_risk", "fin_compliance", "fin_invest", "sc_commercial"], gives: [["mkt", "Ý tưởng và kế hoạch truyền thông"], ["fin", "Vốn vay, dịch vụ tài chính"], ["sc", "Dịch vụ vận chuyển"]] }
  ],
  // Một việc đi qua nhiều bộ phận. Bước: [role_id, việc làm, thứ bàn giao cho bước sau]
  flows: [
    { id: "launch", name: "Ra mắt nồi chiên dịp Tết", steps: [
      ["MKT_009", "Tìm hiểu khách cần nồi cỡ nào, ngại điều gì", "Nhu cầu và mức giá khách chấp nhận"],
      ["OPS_008", "Dự báo số lượng bán trong mùa Tết", "Số lượng cần nhập"],
      ["OPS_009", "So sánh báo giá, chọn nhà cung cấp", "Đơn mua và ngày hàng về"],
      ["FIN_001", "Kiểm tra lợi nhuận và duyệt ngân sách", "Ngân sách bán hàng và quảng cáo"],
      ["MKT_001", "Viết nội dung giải đáp lo ngại của khách", "Bài viết và video"],
      ["MKT_003", "Chạy quảng cáo, dồn tiền vào kênh ra đơn thật", "Lượt truy cập và đơn hàng"],
      ["OPS_004", "Kiểm tra giá, tồn kho trước giờ mở bán", "Gian hàng sẵn sàng"],
      ["DATA_001", "Đo kết quả và tìm chỗ khách bỏ ngang", "Báo cáo cho đợt sau"]] },
    { id: "return", name: "Khách muốn đổi một sản phẩm lỗi", steps: [
      ["OPS_012", "Nghe khách, xác nhận lỗi và điều kiện đổi", "Yêu cầu đổi hàng"],
      ["SC_003", "Nhận và kiểm tra hàng trả về", "Kết quả kiểm tra"],
      ["OPS_005", "Điều phối giao sản phẩm thay thế", "Mã vận đơn mới"],
      ["FIN_010", "Ghi nhận hàng trả và khoản hoàn tiền nếu có", "Bút toán và chứng từ"],
      ["OPS_001", "Tìm bước đang chậm và viết yêu cầu cải tiến", "Yêu cầu cho đội phát triển"]] },
    { id: "hire", name: "Tuyển thêm nhân viên cho mùa cao điểm", steps: [
      ["OPS_003", "Tính số người thiếu theo lượng đơn dự kiến", "Nhu cầu nhân sự"],
      ["FIN_001", "Đối chiếu ngân sách lương", "Số vị trí được duyệt"],
      ["HR_005", "Làm rõ lý do ứng viên nên chọn công ty", "Thông điệp tuyển dụng"],
      ["HR_001", "Đăng tin, sàng lọc hồ sơ và mời phỏng vấn", "Danh sách ứng viên"],
      ["HR_003", "Đào tạo nhân viên mới trước cao điểm", "Nhân viên sẵn sàng vào ca"]] }
  ]
};

const companyMap = (() => {
  const st = { dept: "mkt", flow: "launch" };
  const deptOf = role => COMPANY_MAP.depts.find(d => d.fns.includes(role.function_id));
  const byId = id => COMPANY_MAP.depts.find(d => d.id === id);
  const deptBtn = id => `<button type="button" class="hub-link" data-cm-dept="${id}">${escape(byId(id).name)}</button>`;
  // Chuỗi nhiệm vụ liên phòng ban (sheet "tính năng", mục 14): năm case của NOVA Commerce, kết quả bước trước hiện trong đề bước sau.
  function chainHtml() {
    const note = practice.data().handoff, items = playableMissions(), steps = PRACTICE.chain.map(([id, does, out]) => ({ x: items.find(i => i.id === id), id, does, out })).filter(s => s.x);
    const done = s => s.x.info.status === "submitted", now = steps.findIndex(s => !done(s));
    return `<section class="hub-section" aria-labelledby="cm-chain"><h2 id="cm-chain">Tự đi hết một chuỗi</h2>
      <p>Năm vai trò ở NOVA Commerce, từ nhập hàng tới đánh giá kết quả. Khuyến nghị bạn nộp ở bước trước sẽ hiện trong đề của bước sau. Số liệu mỗi case độc lập.</p>
      <ol class="cm-chain">${steps.map((s, i) => { const sub = done(s) ? readJSON(s.x.mission.storageKey)?.submission : null, sc = s.x.info.latest; return `<li><div class="ap-app-head"><div><h3>${i + 1}. ${escape(s.x.role.role_name)}</h3><p>${escape(s.does)}.</p></div>${done(s) ? `<span class="ap-tag ok">${sc ? `${sc.pass}/${sc.total} tiêu chí Đạt` : "Đã nộp"}</span>` : ""}<a class="${i === now ? "hub-btn" : "hub-link"}" href="${escape(workspacePath(s.x.mission, s.x.role))}${done(s) ? "#result" : ""}">${done(s) ? "Xem bài" : s.x.info.status === "progress" ? "Làm tiếp" : "Làm bước này"}</a></div>
        <p><strong>Bàn giao:</strong> ${escape(s.out)}.</p>
        ${sub && i < steps.length - 1 ? `<p class="hub-meta">Khuyến nghị bạn đã gửi: ${escape((sub.payload?.recommendation ?? "").slice(0, 220))}${(sub.payload?.recommendation ?? "").length > 220 ? "…" : ""}</p><label for="cm-n${i}">Ghi chú cho ${escape(steps[i + 1].x.role.role_name)}</label><textarea id="cm-n${i}" rows="2" maxlength="400" data-cm-note="${s.id}" placeholder="Điều bộ phận sau cần biết trước khi làm">${escape(note[s.id] ?? "")}</textarea>` : ""}</li>`; }).join("")}</ol></section>`;
  }
  document.addEventListener("input", e => { const k = e.target.dataset?.cmNote; if (k) practice.put({ handoff: { ...practice.data().handoff, [k]: e.target.value } }); });
  function render() {
    const d = byId(st.dept), flow = COMPANY_MAP.flows.find(f => f.id === st.flow);
    const list = roles.filter(r => d.fns.includes(r.function_id));
    const from = COMPANY_MAP.depts.flatMap(x => x.gives.filter(([to]) => to === d.id).map(([, what]) => [x.id, what]));
    const root = document.querySelector("#company");
    root.innerHTML = `<div class="hub-hero"><h1>Bên trong doanh nghiệp</h1><p class="hub-lead">Xem một công ty bán lẻ trực tuyến vận hành ra sao, mỗi vị trí nằm ở đâu và bàn giao gì cho nhau.</p></div>
      <section class="hub-section" aria-labelledby="cm-flow"><h2 id="cm-flow">Theo một việc đi qua các bộ phận</h2>
        <div class="vv-seg ap-tabs" role="group" aria-label="Chọn tình huống">${COMPANY_MAP.flows.map(f => `<button type="button" data-cm-flow="${f.id}" aria-pressed="${f.id === st.flow}">${escape(f.name)}</button>`).join("")}</div>
        <ol class="cm-flow">${flow.steps.map(([id, does, out]) => { const r = rolesById.get(id), t = INDUSTRY_TONES[deptOf(r).tone]; return `<li style="--tone:${t.hue}"><small>${escape(deptOf(r).name)}</small><a href="${escape(rolePath(r))}">${escape(r.role_name)}</a><p>${escape(does)}</p><p class="cm-out">Bàn giao: ${escape(out)}</p>${isPlayable(r) ? `<a class="hub-link" href="${escape(workspacePath(missions[r.mission_id], r))}">Làm thử việc này</a>` : ""}</li>`; }).join("")}</ol></section>
      ${chainHtml()}
      <section class="hub-section" aria-labelledby="cm-depts"><h2 id="cm-depts">Các bộ phận</h2>
        <div class="cm-layout"><div class="cm-depts" role="group" aria-label="Chọn bộ phận">${COMPANY_MAP.depts.map(x => `<button type="button" data-cm-dept="${x.id}" aria-pressed="${x.id === d.id}"><strong>${escape(x.name)}</strong><small>${roles.filter(r => x.fns.includes(r.function_id)).length} nghề</small></button>`).join("")}</div>
        <div class="cm-detail" aria-live="polite"><h3>${escape(d.name)}</h3><p>${escape(d.does)}</p>
          <div class="cm-links"><div><h4>Nhận từ</h4><ul>${from.map(([id, what]) => `<li>${deptBtn(id)}: ${escape(what)}</li>`).join("") || "<li>Làm việc theo hợp đồng với doanh nghiệp.</li>"}</ul></div><div><h4>Bàn giao cho</h4><ul>${d.gives.map(([id, what]) => `<li>${deptBtn(id)}: ${escape(what)}</li>`).join("")}</ul></div></div>
          <h4>Vị trí trong bộ phận</h4><p class="ap-chips">${list.sort((a, b) => isPlayable(b) - isPlayable(a)).map(r => `<a class="cm-role" href="${escape(rolePath(r))}">${escape(r.role_name)}${isPlayable(r) ? " <small>Có mô phỏng</small>" : ""}</a>`).join("")}</p></div></div>
        <p class="hub-meta">Mô hình giản lược để hình dung. Mỗi công ty chia bộ phận và đặt tên vị trí khác nhau.</p></section>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("#company [data-cm-dept], #company [data-cm-flow]");
    if (!b) return;
    const inNav = b.closest(".cm-depts");
    if (b.dataset.cmFlow) st.flow = b.dataset.cmFlow; else st.dept = b.dataset.cmDept;
    render();
    document.querySelector(b.dataset.cmFlow ? `[data-cm-flow="${st.flow}"]` : `.cm-depts [data-cm-dept="${st.dept}"]`)?.focus({ preventScroll: !!inNav || !!b.dataset.cmFlow });
  });
  // Khối nhỏ trong chi tiết nghề: nghề này nằm ở đâu và làm việc với ai.
  function roleHtml(role) {
    const d = deptOf(role);
    if (!d) return "";
    return `<h3>Trong doanh nghiệp</h3><p>Thuộc nhóm <strong>${escape(d.name)}</strong>. ${escape(d.does)}</p><ul>${d.gives.map(([id, what]) => `<li>Bàn giao cho ${escape(byId(id).name)}: ${escape(what.toLowerCase())}</li>`).join("")}</ul><p><a class="text-link" href="#/doanh-nghiep" data-cm-open="${d.id}">Xem cả doanh nghiệp vận hành</a></p>`;
  }
  document.addEventListener("click", e => { const a = e.target.closest("[data-cm-open]"); if (a) st.dept = a.dataset.cmOpen; });
  return { render, roleHtml };
})();
