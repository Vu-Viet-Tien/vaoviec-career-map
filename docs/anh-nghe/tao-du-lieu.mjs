// Sinh dist/nghe/nghe-data.js từ anh-nghe.json (ảnh, nguồn) và app.js (đường dẫn bài). Chạy lại khi thêm nghề: node docs/anh-nghe/tao-du-lieu.mjs
import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";
const at = p => new URL(p, import.meta.url);
const list = JSON.parse(await readFile(at("./anh-nghe.json"), "utf8"));
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(await readFile(at("../../dist/career-data.js"), "utf8") + ";this.D = typeof careerData !== 'undefined' ? careerData : window.careerData", w);
const app = await readFile(at("../../dist/app.js"), "utf8");
const slugs = {};
for (const m of app.matchAll(/^ {2}(MISSION_\d+): \{[\s\S]*?url: "\/workspace\/([\w-]+)"/gm)) slugs[m[1]] = m[2];
const out = {}, bad = [];
for (const role of w.D.roles) {
  const p = list.find(x => x.role_id === role.role_id), slug = slugs[role.mission_id];
  if (!p || !slug) { bad.push(role.role_id); continue; }
  out[role.role_id] = { slug, side: p.side, alt: p.alt, author: p.author, page: p.photo_page };
}
for (const p of list) if (!out[p.role_id]) bad.push("thừa " + p.role_id);
if (bad.length) { console.error("Lệch dữ liệu:", bad); process.exit(1); }
await writeFile(at("../../dist/nghe/nghe-data.js"), `// Tự sinh bởi docs/anh-nghe/tao-du-lieu.mjs, không sửa tay. Ảnh: /nghe/<role_id>.webp, VaVi: /nghe/vavi/<role_id>.webp.\nwindow.vvNghe = {\n${Object.entries(out).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`).join(",\n")}\n};\n`);
console.log(Object.keys(out).length, "nghề,", new Set(Object.values(out).map(x => x.slug)).size, "đường dẫn");
