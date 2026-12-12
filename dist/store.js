// Lớp trừu tượng cho localStorage (Phase 1, 12/12/2026). Dùng chung cho các tính năng mới.
// vvStore.get(key, fallback) · set(key, value) · update(key, fn, fallback) · remove(key) · keys(prefix)
// Không ném lỗi khi trình duyệt chặn bộ nhớ hoặc dữ liệu hỏng; set trả false nếu không ghi được (ví dụ đầy bộ nhớ).
(() => {
  const ls = (() => { try { const k = "__vv_t"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return localStorage; } catch { return null; } })();
  const mem = new Map();
  const raw = k => ls ? ls.getItem(k) : (mem.has(k) ? mem.get(k) : null);
  const get = (key, fallback = null) => { const v = raw(key); if (v == null) return fallback; try { return JSON.parse(v); } catch { return fallback; } };
  const set = (key, value) => { const s = JSON.stringify(value); try { ls ? ls.setItem(key, s) : mem.set(key, s); return true; } catch { return false; } };
  const remove = key => { try { ls ? ls.removeItem(key) : mem.delete(key); } catch { /* bỏ qua */ } };
  const update = (key, fn, fallback = null) => { const next = fn(get(key, fallback)); set(key, next); return next; };
  const keys = (prefix = "") => { const out = []; if (ls) { for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k?.startsWith(prefix)) out.push(k); } } else for (const k of mem.keys()) if (k.startsWith(prefix)) out.push(k); return out; };
  window.vvStore = { get, set, update, remove, keys, available: !!ls };
})();
