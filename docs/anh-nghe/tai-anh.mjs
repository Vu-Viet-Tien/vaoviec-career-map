// Tải 83 ảnh nghề về web để tự lưu trữ. Chạy: node tai-anh.mjs <thư-mục-đích>, ví dụ: node tai-anh.mjs ./nghe
import { readFile, writeFile, mkdir } from "node:fs/promises";
const dir = process.argv[2] || "./nghe";
const list = JSON.parse(await readFile(new URL("./anh-nghe.json", import.meta.url), "utf8"));
await mkdir(dir, { recursive: true });
const failed = [];
for (const r of list) {
  try {
    const res = await fetch(r.download);
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/")) throw new Error(`${res.status} ${type}`);
    await writeFile(`${dir}/${r.role_id}.webp`, Buffer.from(await res.arrayBuffer()));
  } catch (e) { failed.push(`${r.role_id}: ${e.message}`); }
}
console.log(`Đã tải ${list.length - failed.length}/${list.length} ảnh vào ${dir}`);
if (failed.length) { console.error("Lỗi:\n" + failed.join("\n")); process.exit(1); }
