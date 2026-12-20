// Dán vào javascript_tool (trình duyệt Claude) sau khi mở trang cần kiểm tra.
// Trả về: chiều rộng cửa sổ, scrollWidth (phải bằng nhau ở 390px), các phần tử bấm được thấp hơn 44px,
// ảnh/nút thiếu tên cho trình đọc màn hình. Đổi ROOT nếu trang không nằm trong <main>.
(() => {
  const ROOT = document.querySelector("main:not([hidden])") ?? document.body;
  const vis = e => e.offsetParent && e.getBoundingClientRect().width > 2; // bỏ qua .sr-only (1px)
  const name = e => (e.getAttribute("aria-label") || e.textContent || e.value || "").trim().replace(/\s+/g, " ").slice(0, 40);
  const small = [...ROOT.querySelectorAll("a, button, select, input:not([type=hidden]), label")]
    .filter(e => vis(e) && e.getBoundingClientRect().height < 44)
    .map(e => `${name(e) || e.tagName}: ${Math.round(e.getBoundingClientRect().height)}px`);
  const noName = [...ROOT.querySelectorAll("button, a")].filter(e => vis(e) && !name(e) && !e.getAttribute("title")).map(e => e.outerHTML.slice(0, 80));
  const wide = [...ROOT.querySelectorAll("*")].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== "fixed")
    .slice(0, 5).map(e => `${e.tagName.toLowerCase()}.${[...e.classList].join(".")}: right ${Math.round(e.getBoundingClientRect().right)}`);
  return { innerWidth, scrollWidth: document.documentElement.scrollWidth, overflow: document.documentElement.scrollWidth > innerWidth, wide, small: small.slice(0, 20), smallCount: small.length, noName };
})()
