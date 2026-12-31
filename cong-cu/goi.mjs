// Gộp và nén mã nguồn: node cong-cu/goi.mjs (chạy "npm install" trong cong-cu một lần trước).
// index.html chỉ nạp goi1.js và goi2.js, nên sửa file .js nào trong hai danh sách dưới thì phải chạy lại.
// Các file của phần hình (images, nhan, khomat, moc, mat, bieutuong) nạp riêng, sửa là có hiệu lực ngay.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import * as es from "esbuild";
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "game"));
const DS = {
  "goi1.js": "data truyen giao engine chuyen gioi gioi2 vanlinh thienha tongmon giatoc nhanqua vui vui2 vui3 vui4 vui5 vui6 vui7 vui8 vui9 vui10 vui11 vui12 vui13 vui14 vui15 vui16 vui17 vui18 vui19 nhapmon tuoitho chuyendai nhip cuc daitran luatgioi daoan vantuong chiendia quyen machchinh bantay nghich luanhoi kichban duongdi thegioi thegioimo tuluyen coduyen vatdata vathinh vatthe kiepnan dongkiep langdata langkhach songchung",
  "goi2.js": "am luutru loivan giaodien nhanmach tiengtam linhcan machui gon tonhanqua giaokeo phamnhan ui",
};
for (const f in DS) {
  let r = "/* gộp từ các file nguồn, đừng sửa ở đây: xem cong-cu/goi.mjs. Hình bóng vật trên đường: game-icons.net, CC BY 3.0 (Delapouite, Lorc và các tác giả khác) */\n", vao = 0;
  for (const k of DS[f].split(" ")) { const s = fs.readFileSync(k + ".js", "utf8"); vao += s.length; r += es.transformSync(s, { minify: true, charset: "utf8", target: "es2020", legalComments: "inline" }).code.trim() + ";\n"; }
  fs.writeFileSync(f, r); console.log(f, Math.round(vao / 1024) + "KB →", Math.round(r.length / 1024) + "KB");
}
