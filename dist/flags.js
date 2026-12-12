// Cờ tính năng (roadmap 12/12/2026). Mặc định TẮT. Bật thử trên một máy: localStorage "vaoviec-flags" = {"FEATURE_DM":true}.
// Bật cho mọi người: sửa giá trị mặc định dưới đây rồi deploy.
(() => {
  const defaults = { FEATURE_PRICING: false, FEATURE_DM: false, FEATURE_PEER_MATCH: false, FEATURE_FULL_NAV: false };
  let local = {};
  try { local = JSON.parse(localStorage.getItem("vaoviec-flags")) || {}; } catch { local = {}; }
  const flags = Object.freeze(Object.fromEntries(Object.keys(defaults).map(k => [k, typeof local[k] === "boolean" ? local[k] : defaults[k]])));
  window.VV_FLAGS = flags;
  window.vvFlag = name => !!flags[name];
})();
