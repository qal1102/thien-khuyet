#!/usr/bin/env python3
"""Xử lý hình cho Thiên Khuyết. Chạy ở thư mục gốc của repo.

  python3 hinh/xu.py con [lô]                   liệt kê hình chưa có bản thô
  python3 hinh/xu.py lam <lô|khoá...> [--logo]  tách nền nếu cần, thu nhỏ, lưu vào game/img (--logo: cắt mép dưới)
  python3 hinh/xu.py tam <mã tấm...>            tách tấm nhiều hình (I1 I2 K1..K5 L1 L2)
  python3 hinh/xu.py bang <lô>                  ghép tấm xem nhanh: hinh/xem/<lô>.jpg
  python3 hinh/xu.py ghi <lô|khoá...>           ghi khoá vào game/images.js
  python3 hinh/xu.py goi <tên> <lô|khoá...>     gói hình nhỏ vào game/img/<tên>.json rồi bỏ file rời

Bản thô ở hinh/tho/<khoá hoặc mã tấm>.(png|jpg|webp), không đưa lên git.
Cần: pip install pillow numpy opencv-python-headless. Hình không có nền trong suốt thì cần thêm onnxruntime và hinh/may/isnet.onnx.
"""
import base64, glob, json, os, sys
GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THO, IMG, MAY = GOC + "/hinh/tho/", GOC + "/game/img/", GOC + "/hinh/may/isnet.onnx"
DS = json.load(open(GOC + "/hinh/ds-hinh.json", encoding="utf8"))
TAT = {h["khoa"]: (l, h) for l in DS["lo"] for h in l["hinh"]}
TAM = {t["ma"]: t for t in DS["tam"]}

def chon(a):
    r = []
    for x in a:
        r += [k for k, (l, _) in TAT.items() if l["ma"] == x] or ([x] if x in TAT else sys.exit("Không có lô hay khoá: " + x))
    return r
def tho(k):
    f = [p for p in glob.glob(THO + k + ".*")]
    return f[0] if f else None

_S = None
def matna(a):
    """0..1: phần thuộc về vật, đã bỏ góc logo và các mảng vụn"""
    global _S
    import cv2, numpy as np, onnxruntime as ort
    if not os.path.exists(MAY): sys.exit("Hình không có nền trong suốt. Cần hinh/may/isnet.onnx, xem hinh/README.md")
    if _S is None: _S = ort.InferenceSession(MAY, providers=["CPUExecutionProvider"])
    x = cv2.resize(a, (1024, 1024)).astype(np.float32) / 255 - .5
    o = _S.run(None, {_S.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0, 0]; o = (o - o.min()) / (o.max() - o.min() + 1e-6)
    m = np.clip((cv2.resize(o, (a.shape[1], a.shape[0])) - .18) / .62, 0, 1); H, W = m.shape; m[int(H * .965):, int(W * .72):] = 0
    n, lb, st, _ = cv2.connectedComponentsWithStats((m > .4).astype(np.uint8))
    if n < 2: return m
    lon = 1 + int(np.argmax(st[1:, 4])); giu = np.isin(lb, [i for i in range(1, n) if st[i, 4] > st[lon, 4] * .03])
    return m * cv2.dilate(giu.astype(np.uint8), np.ones((9, 9), np.uint8))

CO = {"nen": (720, 0), "cat": (860, 900), "nguoi": (682, 800), "I": (400, 200), "K": (128, 128), "L": (200, 96)}  # rộng, cao tối đa
def mo_rgba(f):
    """RGBA: giữ nền trong suốt có sẵn, không có thì tách bằng ISNet"""
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(f).convert("RGBA")).copy()
    if (a[..., 3] < 20).mean() < .05: a[..., 3] = (matna(a[..., :3].copy()) * 255).astype(np.uint8)
    return a
def luu(r, k, kieu):
    import cv2, numpy as np
    from PIL import Image
    ys, xs = np.where(r[..., 3] > 60)
    if not len(ys): print("trống", k); return
    r = r[max(0, ys.min() - 4): ys.max() + 5, max(0, xs.min() - 4): xs.max() + 5]; W, H = CO[kieu]; z = min(W / r.shape[1], H / r.shape[0], 1)
    p = r.astype(np.float32); p[..., :3] *= p[..., 3:] / 255; p = cv2.resize(p, None, fx=z, fy=z, interpolation=cv2.INTER_AREA)  # nhân sẵn độ mờ để viền không bị sáng
    p[..., :3] = p[..., :3] / np.maximum(p[..., 3:] / 255, 1e-3); r = np.clip(p, 0, 255).astype(np.uint8)
    if kieu == "nguoi":  # chân mờ dần cho hoà vào khung
        q = int(r.shape[0] * .1); g = np.ones(r.shape[0], np.float32); g[-q:] = np.linspace(1, 0, q); r[..., 3] = (r[..., 3] * g[:, None]).astype(np.uint8)
    ra = IMG + k + ".webp"; Image.fromarray(r).save(ra, quality=80, method=6, alpha_quality=88); print("xong", k, f"{r.shape[1]}x{r.shape[0]}", os.path.getsize(ra) // 1024, "KB")

def lam(ks, logo):
    from PIL import Image
    for k in ks:
        f = tho(k)
        if TAT[k][1].get("tam"): print(k, "nằm trong tấm", TAT[k][1]["tam"] + ", dùng lệnh tam"); continue
        if not f: print("thiếu bản thô", k); continue
        kieu = TAT[k][0]["cachlam"]
        if kieu == "nen":
            a = Image.open(f).convert("RGB"); a = a.crop((0, 0, a.width, int(a.height * .955))) if logo else a; w, c = a.size
            if c / w < 1.4: print("chú ý:", k, "không phải khổ dọc 2:3")
            ra = IMG + k + ".webp"; a.resize((720, round(c * 720 / w)), Image.LANCZOS).save(ra, quality=72, method=6); print("xong", k, os.path.getsize(ra) // 1024, "KB")
        else:
            r = mo_rgba(f)
            if logo: r[int(r.shape[0] * .955):] = 0
            luu(r, k, kieu)

def tam(ms):
    """Tách theo từng mảng liền nhau, mảng thuộc ô nào thì tính theo tâm. Mảng quá nhỏ thì bỏ."""
    import cv2, numpy as np
    for m in ms:
        t = TAM.get(m) or sys.exit("Không có tấm " + m); f = tho(m)
        if not f: print("thiếu bản thô", m); continue
        r = mo_rgba(f); H, W = r.shape[:2]; mask = cv2.dilate((r[..., 3] > 60).astype(np.uint8), np.ones((9, 9), np.uint8)); n, lb, st, ct = cv2.connectedComponentsWithStats(mask); o = {}
        for i in range(1, n):
            if st[i, 4] > W * H * .0002: o.setdefault(min(t["hang"] - 1, int(ct[i][1] * t["hang"] / H)) * t["cot"] + min(t["cot"] - 1, int(ct[i][0] * t["cot"] / W)), []).append(i)
        for i, k in enumerate(t["khoa"]):
            if i not in o: print("ô trống:", k); continue
            c = r.copy(); c[~np.isin(lb, o[i])] = 0
            if any(st[x, 2] > W / t["cot"] * 1.25 for x in o[i]): print("chú ý:", k, "dính sang ô bên cạnh, nên vẽ lại tấm")
            luu(c, k, t["lo"])

def goi(ten, ks):
    p = IMG + ten + ".json"; d = json.load(open(p)) if os.path.exists(p) else {}
    for k in ks:
        f = IMG + k + ".webp"
        if os.path.exists(f): d[k] = "data:image/webp;base64," + base64.b64encode(open(f, "rb").read()).decode(); os.remove(f)
    json.dump(d, open(p, "w"), separators=(",", ":")); print(p, len(d), "hình", os.path.getsize(p) // 1024, "KB")

def bang(lo):
    from PIL import Image, ImageDraw
    ks = [k for k in chon([lo]) if os.path.exists(IMG + k + ".webp")]; w, c, n = (220, 320, 6) if lo not in "IKL" else (140, 140, 8)
    t = Image.new("RGB", (w * n, (c + 18) * max(1, -(-len(ks) // n))), "#2a3233"); v = ImageDraw.Draw(t)
    for i, k in enumerate(ks):
        im = Image.open(IMG + k + ".webp").convert("RGBA"); im.thumbnail((w - 8, c)); x, y = i % n * w + 4, i // n * (c + 18); t.paste(im, (x, y), im); v.text((x, y + c + 3), k, fill="#ddd")
    os.makedirs(GOC + "/hinh/xem", exist_ok=True); t.save(f"{GOC}/hinh/xem/{lo}.jpg", quality=80); print(f"hinh/xem/{lo}.jpg", len(ks), "hình")

def ghi(ks):
    p = GOC + "/game/images.js"; s = open(p, encoding="utf8").read(); i = s.index("{"); d, j = json.JSONDecoder().raw_decode(s[i:]); them = [k for k in ks if os.path.exists(IMG + k + ".webp") and k not in d["co"]]
    d["co"] += them; open(p, "w", encoding="utf8").write(s[:i] + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + s[i + j:]); print("thêm", len(them), "khoá")

if __name__ == "__main__":
    v, a = (sys.argv[1] if len(sys.argv) > 1 else ""), [x for x in sys.argv[2:] if x != "--logo"]; logo = "--logo" in sys.argv; os.makedirs(THO, exist_ok=True)
    if v == "con":
        for l in DS["lo"]:
            if a and l["ma"] not in a: continue
            t = list(dict.fromkeys(h.get("tam") or h["khoa"] for h in l["hinh"])); c = [x for x in t if not tho(x)]; print(f"{l['ma']} ưu tiên {l['uutien']} {l['ten']}: còn {len(c)}/{len(t)} lần vẽ", " ".join(c))
    elif v == "lam": lam(chon(a), logo)
    elif v == "tam": tam(a)
    elif v == "ghi": ghi(chon(a))
    elif v == "bang": bang(a[0])
    elif v == "goi": goi(a[0], chon(a[1:]))
    else: print(__doc__)
