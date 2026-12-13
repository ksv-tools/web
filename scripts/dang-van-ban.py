"""Đăng văn bản mới tải từ nvks (dấu trang "KSV – Tải văn bản mới") lên web.

Chạy bằng scripts/Dang-van-ban.bat (hoặc: PYTHONIOENCODING=utf-8 python scripts/dang-van-ban.py).
Việc làm:
  1. Tìm các file nvks__danh-sach__*.json trong thư mục Tải xuống (dấu trang tạo ra).
  2. Bỏ văn bản đã có trên web (trùng số hiệu hoặc id). Phân loại, đặt id.
  3. Văn bản công khai  -> public/van-ban-goc/<id>.pdf + thêm vào danh sách (lib/documents-hinh-su.ts, người ký).
     Thông báo rút kinh nghiệm / liên ngành -> vùng nội bộ: file lưu ở danh-sach-van-ban/van-ban-noi-bo/,
     id thêm vào data/van-ban-noi-bo.json; file KHÔNG đi lên kho công khai (phải tải lên Sheet ở /quan-tri).
  4. Dựng lại chỉ mục tìm kiếm, kiểm tra lỗi kiểu (tsc), rồi commit + đẩy lên main (máy chính).
Lần chạy đầu (chưa có danh-sach-van-ban/.nvks-da-duyet) luôn hỏi lại trước khi ghi; sau đó chạy thẳng.
Mục máy không chắc phân loại: vào "VB khác", ghi chú "Chưa phân loại" để người quản trị duyệt sau.
"""
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_TS = os.path.join(ROOT, "lib", "documents-hinh-su.ts")
EXTRA_TS = os.path.join(ROOT, "lib", "doc-extra.ts")
INTERNAL_JSON = os.path.join(ROOT, "data", "van-ban-noi-bo.json")
PUBLIC_DIR = os.path.join(ROOT, "public", "van-ban-goc")
INTERNAL_DIR = os.path.join(ROOT, "danh-sach-van-ban", "van-ban-noi-bo")
OK_FLAG = os.path.join(ROOT, "danh-sach-van-ban", ".nvks-da-duyet")
DL_DIRS = [os.environ.get("KSV_TAI_XUONG") or os.path.join(os.path.expanduser("~"), "Downloads")]
FILE_SOURCE = "File do người quản trị cung cấp"


def strip_accents(s):
    s = unicodedata.normalize("NFD", s.replace("đ", "d").replace("Đ", "D"))
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", strip_accents(s).lower()).strip()


def run(cmd, **kw):
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace", **kw)


# ---------------- Đọc danh sách tải về ----------------

def find_manifests():
    out = []
    for d in DL_DIRS:
        out += glob.glob(os.path.join(d, "nvks__danh-sach__*.json"))
    return sorted(out)


def load_items(manifests):
    items, seen = [], set()
    for m in manifests:
        base = os.path.dirname(m)
        try:
            data = json.load(open(m, encoding="utf-8"))
        except Exception as e:  # noqa: BLE001
            print(f"  ! Không đọc được {os.path.basename(m)}: {e}")
            continue
        for it in data:
            if it["slug"] in seen:
                continue
            seen.add(it["slug"])
            p = os.path.join(base, it["file"])
            if not os.path.exists(p):
                alt = sorted(glob.glob(os.path.join(base, os.path.splitext(it["file"])[0] + " (*)" + os.path.splitext(it["file"])[1])))
                p = alt[-1] if alt else None
            it["_path"] = p
            it["_manifest"] = m
            items.append(it)
    return items


# ---------------- Phân loại ----------------

TYPE_PREFIX = [
    ("thong tu lien tich", "ttlt"), ("rut kinh nghiem", "tb"), ("thong bao", "tb"), ("cong van", "cv"),
    ("thong tu", "tt"), ("quyet dinh", "qd"), ("chi thi", "ct"), ("quy che", "qc"), ("huong dan", "hd"),
    ("ke hoach", "kh"), ("nghi quyet", "nq"), ("nghi dinh", "nd"), ("an le", "al"), ("luat", "luat"),
    ("kien nghi", "kn"),
]


_UP = "A-ZÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ"
_LOW = "a-zàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ"
FULL_NAME = re.compile(
    rf"(?:[Bb]ị can|[Bb]ị cáo|[Đđ]ối tượng|[Bb]ị án|[Pp]hạm nhân|[Bb]ị hại|[Nn]guyên đơn|[Bb]ị đơn|[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|vụ án:?)\s+"
    rf"(?:[{_UP}][{_LOW}]+\s+){{1,3}}[{_UP}][{_LOW}]+")


def no_full_names(it):
    """Chỉ True khi file có lớp chữ đủ dài và không thấy mẫu họ tên đầy đủ (bản scan -> False cho an toàn)."""
    try:
        import pymupdf
        with pymupdf.open(it["_path"]) as d:
            pages = len(d)
            text = " ".join(" ".join(p.get_text() for p in d).split())
    except Exception:  # noqa: BLE001
        return False
    return len(text) > 600 * pages and not FULL_NAME.search(text + " " + it.get("tieuDe", ""))


def classify(it):
    loai = norm(it.get("loai", ""))
    title = norm(it.get("tieuDe", ""))
    both = loai + " " + title
    number = it.get("soHieu", "")
    tail = norm(number.split("/")[-1]).split() if "/" in number else norm(number).split()
    kinds = {"qd", "tb", "ct", "cv", "hd", "kh", "tt", "ttlt", "nq", "nd", "ql", "tbrkn"}
    suffix = (tail[1] if len(tail) > 1 and tail[0] in kinds and tail[0] != "tbrkn" else (tail[0] if tail else ""))
    # nơi đăng
    internal = False
    group = None
    if "rut kinh nghiem" in both or "tbrkn" in norm(number):
        # Rút kinh nghiệm của VKSND tối cao được đăng công khai, NẾU đọc được chữ và không thấy họ tên người
        # trong vụ án; còn lại (đơn vị khác, bản scan, có họ tên) vào vùng nội bộ.
        vkstc = "vkstc" in norm(number).split() or "vksndtc" in norm(number).split()
        internal, group = not (vkstc and no_full_names(it)), "quy-che"
    elif "lien nganh" in both and "thong tu lien tich" not in loai:
        internal, group = True, "dia-phuong"
    typ, unsure = "khac", False
    if "thong tu lien tich" in loai or "ttlt" in norm(number):
        typ, group = "ttlt", group or "thong-tu"
    elif loai.startswith("thong tu"):
        typ, group = "thong-tu", group or "thong-tu"
    elif "giai dap" in loai:
        typ, group = "giai-dap", group or "huong-dan"
    elif loai.startswith("huong dan"):
        typ, group = "huong-dan", group or "huong-dan"
    elif loai.startswith("quy che"):
        typ, group = "quy-che", group or "khac"
    elif loai.startswith("an le"):
        typ, group = "an-le", group or "an-le"
    elif loai.startswith("nghi quyet"):
        typ, group = "nghi-quyet", group or "huong-dan"
    elif loai.startswith("nghi dinh"):
        typ, group = "nghi-dinh", group or "khac"
        unsure = True
    elif group is None:
        group, unsure = "khac", True
    # lĩnh vực -> bảng dữ liệu
    if re.search(r"tam giam|tam giu|thi hanh an hinh su|tha tu|thi hanh an phat tu", both):
        field = "tha"
    elif re.search(r"hinh su|to tung hinh su|toi pham|truy to|dieu tra", both):
        field = "hs"
    else:
        field = "khac"
        unsure = unsure or group == "khac"
    # cơ quan ban hành
    n = norm(number)
    co = norm(it.get("coQuan", ""))
    if "lien" in n or "ttlt" in n or "lien tich" in loai:
        issuer = "lien-nganh"
    elif "vkstc" in n or "vksndtc" in n or "vien kiem sat nhan dan toi cao" in co:
        issuer = "vksndtc"
    elif "tandtc" in n or "toa an nhan dan toi cao" in co:
        issuer = "tandtc"
    elif "hdtp" in n or "hoi dong tham phan" in co:
        issuer = "hdtp"
    elif re.search(r"\bqh\d*\b", n) or "quoc hoi" in co:
        issuer = "quoc-hoi"
    elif re.search(r"\bcp\b", n) or "chinh phu" in co:
        issuer = "chinh-phu"
    elif re.search(r"\b(bca|bqp|bnnmt|byt|bct|btc|bgdđt|btp)\b", n) or co.startswith("bo "):
        issuer = "bo-nganh"
    elif "vien kiem sat" in co or "vks" in n:
        issuer = "dia-phuong"
    else:
        issuer = "bo-nganh"
        unsure = True
    return dict(internal=internal, group=group, type=typ, field=field, issuer=issuer, unsure=unsure, suffix=suffix)


def make_id(it, c, taken):
    prefix = next((p for k, p in TYPE_PREFIX if k in norm(it.get("loai", ""))), None) or next(
        (p for k, p in TYPE_PREFIX if k in norm(it.get("tieuDe", ""))), "vb")
    number = it.get("soHieu", "")
    m = re.match(r"\s*0*(\d+)", number)
    num = m.group(1) if m else ""
    ymd = it.get("ngayBanHanh", "")
    year = ymd[-4:] if re.search(r"\d{4}$", ymd) else ""
    parts = [prefix, num, year, c["suffix"]]
    base = "-".join(p for p in parts if p) or re.sub(r"[^a-z0-9-]+", "-", it["slug"])[:60]
    cand, i = base, 2
    while cand in taken:
        cand, i = f"{base}-{i}", i + 1
    return cand


def iso_date(d):
    m = re.match(r"(\d{1,2})/(\d{1,2})/(\d{4})", d or "")
    return f"{m.group(3)}-{int(m.group(2)):02d}-{int(m.group(1)):02d}" if m else (d or "")


def about(title):
    m = re.search(r"ngày \d{1,2}/\d{1,2}/\d{4}\s*(?:của \S+ )?(?:về việc|về|v/v)?\s*(.+)$", title or "")
    t = (m.group(1) if m else title or "").strip()
    return t[:1].upper() + t[1:]


# ---------------- Sửa file dữ liệu ----------------

def tsl(s):
    return json.dumps(s, ensure_ascii=False)


def insert_in_array(src, header, line):
    i = src.index(header)
    j = src.index("\n];", i)
    return src[:j] + "\n" + line + src[j:]


def insert_after(src, header, line):
    i = src.index(header) + len(header)
    return src[:i] + "\n" + line + src[i:]


def write_da_co():
    """public/da-co.json: số hiệu + năm của mọi văn bản đã có, để dấu trang nvks tự đối chiếu."""
    src = open(DOCS_TS, encoding="utf-8").read()
    q = r'"((?:[^"\\]|\\.)*)"'
    pat = re.compile(r'\["([a-z0-9-]+)",\s*"[a-z-]+",\s*' + q + r',\s*' + q + r',\s*' + q + r',\s*"(\d{4})')
    out = sorted({norm(m.group(3)) + "|" + m.group(5) for m in pat.finditer(src) if m.group(3).strip()})
    json.dump(out, open(os.path.join(ROOT, "public", "da-co.json"), "w", encoding="utf-8"), ensure_ascii=False)
    return len(out)


def main():
    os.chdir(ROOT)
    manifests = find_manifests()
    if not manifests:
        print("Không thấy file danh sách nvks__danh-sach__*.json trong thư mục Tải xuống.")
        print("Hãy mở trang nvks, bấm dấu trang 'KSV – Tải văn bản mới' trước.")
        return 1
    items = load_items(manifests)
    docs_src = open(DOCS_TS, encoding="utf-8").read()
    internal_ids = json.load(open(INTERNAL_JSON, encoding="utf-8"))
    taken = set(re.findall(r'^\s*\["([a-z0-9-]+)",', docs_src, re.M))
    plan, skipped = [], []
    for it in items:
        number = (it.get("soHieu") or "").strip()
        if not it["_path"]:
            skipped.append((it, "không thấy file đã tải trong thư mục Tải xuống"))
            continue
        if number and re.search(r'"' + re.escape(number) + r'"', docs_src) and any(
                f'"{number}"' in l and iso_date(it.get("ngayBanHanh"))[:4] in l for l in docs_src.splitlines()):
            skipped.append((it, "đã có trên web (trùng số hiệu " + number + ")"))
            continue
        if not it["_path"].lower().endswith((".pdf", ".html")):
            skipped.append((it, "chỉ có file Word, chưa tự đăng được – xử lý tay"))
            continue
        c = classify(it)
        if it.get("nhom"):  # danh sách đã duyệt tay: dùng nhóm, lĩnh vực ghi sẵn
            c.update(group=it["nhom"], field=it.get("linhVuc", c["field"]), unsure=False)
            if it.get("congKhai"):
                c["internal"] = False
            if it.get("noiBo"):
                c["internal"] = True
        doc_id = it.get("id") or make_id(it, c, taken)
        taken.add(doc_id)
        plan.append((it, c, doc_id))

    print(f"Đã đọc {len(items)} văn bản từ {len(manifests)} file danh sách.")
    for it, why in skipped:
        print(f"  – Bỏ qua: {it.get('soHieu') or it['tieuDe'][:60]} ({why})")
    if not plan:
        print("Không có văn bản mới để đăng.")
        mark_done(manifests)
        return 0
    print(f"\nSẽ đăng {len(plan)} văn bản:")
    for it, c, doc_id in plan:
        where = "NỘI BỘ (cần đăng nhập)" if c["internal"] else "công khai"
        flag = "  [chưa chắc phân loại]" if c["unsure"] else ""
        print(f"  • {doc_id}  –  {where}, nhóm {c['group']}{flag}\n      {it['tieuDe'][:110]}")

    first_time = not os.path.exists(OK_FLAG)
    if first_time:
        try:
            ans = input("\nLần đầu chạy – xác nhận đăng các văn bản trên? (gõ c rồi Enter để đồng ý, Enter để hủy): ").strip().lower()
        except EOFError:
            ans = ""
        if ans not in ("c", "co", "có", "y", "yes"):
            print("Đã hủy, chưa thay đổi gì.")
            return 0
        os.makedirs(os.path.dirname(OK_FLAG), exist_ok=True)
        open(OK_FLAG, "w").write("ok")

    changed = [DOCS_TS, EXTRA_TS, INTERNAL_JSON]
    backup = {p: open(p, encoding="utf-8").read() for p in changed}
    new_public, new_internal = [], []
    extra_src = backup[EXTRA_TS]
    try:
        for it, c, doc_id in plan:
            note = ""
            if c["unsure"]:
                note = f"Chưa phân loại (nhập tự động {iso_date(it.get('ngayBanHanh'))}); người quản trị sẽ duyệt lại."
            row = "  [" + ", ".join([
                tsl(doc_id), tsl(c["group"]), tsl(it.get("ten") or it["tieuDe"]), tsl(it.get("soHieu", "")), tsl(it.get("trichYeu") or about(it["tieuDe"])),
                tsl(iso_date(it.get("ngayBanHanh"))), tsl(c["issuer"]), tsl(it.get("kieu") or c["type"]),
                tsl(it["hieuLuc"]) if it.get("hieuLuc") else "undefined", tsl(it.get("ghiChu") or note),
                tsl(it.get("coQuan", "")),
            ]) + "],"
            header = {"hs": "const ROWS: Row[] = [", "tha": "const ROWS_THA: Row[] = [", "khac": "const ROWS_KHAC: Row[] = ["}[c["field"]]
            docs_src = insert_in_array(docs_src, header, row)
            ext = os.path.splitext(it["_path"])[1].lower()
            docs_src = insert_after(docs_src, "const FILES: Record<string, string> = {",
                                    f"  {tsl(doc_id)}: {tsl(it.get('nguon') or FILE_SOURCE)},")
            if ext == ".html" and not c["internal"]:
                docs_src = docs_src.replace("const HTML_FILES = new Set([", f"const HTML_FILES = new Set([{tsl(doc_id)}, ", 1)
            if it.get("nguoiKy"):
                extra_src = insert_after(extra_src, "export const SIGNERS: Record<string, string[]> = {",
                                         f"  {tsl(doc_id)}: {tsl([s.strip() for s in re.split(r'[;,]', it['nguoiKy']) if s.strip()])},")
            if c["internal"]:
                os.makedirs(INTERNAL_DIR, exist_ok=True)
                shutil.copyfile(it["_path"], os.path.join(INTERNAL_DIR, doc_id + ext))
                if doc_id not in internal_ids:
                    internal_ids.append(doc_id)
                new_internal.append(doc_id)
            else:
                os.makedirs(PUBLIC_DIR, exist_ok=True)
                shutil.copyfile(it["_path"], os.path.join(PUBLIC_DIR, doc_id + ext))
                new_public.append(doc_id + ext)
        open(DOCS_TS, "w", encoding="utf-8").write(docs_src)
        open(EXTRA_TS, "w", encoding="utf-8").write(extra_src)
        json.dump(internal_ids, open(INTERNAL_JSON, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        open(INTERNAL_JSON, "a", encoding="utf-8").write("\n")
        write_da_co()

        print("\nĐang dựng chỉ mục tìm kiếm…")
        r = run([sys.executable, os.path.join("scripts", "build-search-index.py")], env={**os.environ, "PYTHONIOENCODING": "utf-8"})
        if r.returncode != 0:
            raise RuntimeError("dựng chỉ mục lỗi: " + (r.stderr or r.stdout)[-400:])
        print("Đang kiểm tra lỗi (tsc)…")
        r = run("npm run lint", shell=True)
        if r.returncode != 0:
            raise RuntimeError("kiểm tra kiểu lỗi: " + (r.stdout or r.stderr)[-600:])
    except Exception as e:  # noqa: BLE001
        print(f"\n!! Có lỗi, đã khôi phục như cũ: {e}")
        for p, s in backup.items():
            open(p, "w", encoding="utf-8").write(s)
        for d in new_public:
            for f in (os.path.join(PUBLIC_DIR, d),):
                if os.path.exists(f):
                    os.remove(f)
        run("git checkout -- public/tim-kiem")
        return 1

    # đưa lên web
    branch = run("git branch --show-current").stdout.strip()
    paths = [os.path.relpath(p, ROOT) for p in changed] + ["public/tim-kiem", "public/da-co.json"] + [f"public/van-ban-goc/{d}" for d in new_public]
    run(["git", "add", "--"] + paths)
    msg = f"Thêm {len(plan)} văn bản mới (nhập từ danh sách tải về)" + os.environ.get("KSV_GHI_CHU", "")
    r = run(["git", "commit", "-m", msg])
    if r.returncode != 0:
        print("Không commit được:", (r.stdout + r.stderr)[-300:])
        return 1
    if branch == "main":
        r = run("git push origin main", shell=True)
        print("Đã đẩy lên main – web sẽ tự cập nhật sau vài phút." if r.returncode == 0 else "Đẩy lên lỗi: " + (r.stderr or r.stdout)[-300:])
    else:
        print(f"Đang ở nhánh {branch}, chưa đẩy lên main (chỉ máy chính đẩy thẳng).")
    mark_done(manifests)
    if new_internal:
        print("\n⚠ Văn bản NỘI BỘ cần tải lên Sheet để người đăng nhập xem được:")
        print("   Vào ksvtools.io.vn/quan-tri → mục văn bản nội bộ → chọn file trong")
        print("   danh-sach-van-ban\\van-ban-noi-bo\\ có tên:")
        for d in new_internal:
            print("   -", d)
    return 0


def mark_done(manifests):
    for m in manifests:
        d = os.path.join(os.path.dirname(m), "nvks-da-dang")
        os.makedirs(d, exist_ok=True)
        try:
            shutil.move(m, os.path.join(d, os.path.basename(m)))
        except OSError:
            pass


if __name__ == "__main__":
    code = main()
    sys.exit(code)
