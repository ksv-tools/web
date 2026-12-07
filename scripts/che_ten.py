"""Dựng bản web (.html) từ bản Word đã nhận dạng, viết tắt họ tên người trong vụ án.

Dùng cho văn bản có nêu họ tên (thông báo rút kinh nghiệm, kiến nghị): không đăng bản scan gốc.
Họ tên đầy đủ -> chữ cái đầu (Huỳnh Trung Kiên -> H.T.K); tên gọi riêng về sau (Kiên) -> K.
Tên người ký văn bản giữ nguyên. Việc che là tự động: luôn rà lại danh sách còn sót (leftovers).
"""
import html
import re
import unicodedata

import docx

UP = "A-ZÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ"
LOW = "a-zàáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ"
# từ viết hoa đầu (Kiên) hoặc viết hoa cả (KIÊN)
WORD = rf"(?:[{UP}][{LOW}]+|[{UP}]{{2,}}|Ý(?![{LOW}{UP}]))"
SURNAMES = (
    "Nguyễn Trần Lê Phạm Hoàng Huỳnh Phan Vũ Võ Đặng Bùi Đỗ Hồ Ngô Dương Lý Đào Đinh Đoàn Lâm Trịnh Mai Lưu Tạ Hà "
    "Cao Chu Châu Trương Vương Lương Thái Tô Tăng Quách Kiều Khổng Kim Lã Lục La Mạc Mẫn Nghiêm Ninh Ông Phí Phùng "
    "Quản Tôn Triệu Từ Văn Viên Vi Hứa Khúc Doãn Giáp Hàn Mào Giàng Vàng Sùng Thào Hầu Lò Lường Quàng Cà Tòng Lù "
    "Sầm Nông Bế Đàm Âu Ma Hoa Lèng Vừ Xồng Mùa Hạng Cư Chảo Tẩn Liêu Danh Thạch Sơn Kha Y Rơ Siu Ksor Trà Diệp "
    "Mã Nhữ Ngọ Đồng Đường Bạch Đậu Cù Khương Uông Ứng Âu Bàn Đèo Điểu Giang Tiền Chế Mạch Yuen Eng Tain Tào "
    "Lại Tống Thân Ngụy Cấn Chử Khuất Thiều Tiêu Trầm Lư Vưu Biện Bành Tao Ngân Ja Nguyên Phẩm Đổng Nhâm Cung Lạc Ung Phù Vy Giản Lều Bồ Vòng"
).split()
SUR = "|".join(sorted({s for s in SURNAMES} | {s.upper() for s in SURNAMES}, key=len, reverse=True))
FULL = re.compile(rf"(?<![{UP}{LOW}])((?:{SUR})(?:[ \t]+{WORD}){{1,4}})(?![{LOW}{UP}])")
# từ hay đi sau họ nhưng không phải tên người
NOT_NAME = {
    "Bộ", "Luật", "Tòa", "Viện", "Công", "Cơ", "Hội", "Ủy", "Chính", "Quốc", "Nhà", "Nước", "Việt", "Nam", "Kiểm",
    "Sát", "Điều", "Khoản", "Thành", "Phố", "Tỉnh", "Huyện", "Quận", "Xã", "Phường", "Thị", "Hình", "Sự", "Tố", "Tụng",
    "Nhân", "Dân", "Tối", "Cao", "Bản", "Án", "Quyết", "Định", "Thông", "Báo", "Giám", "Đốc", "Thẩm", "Phúc", "Sơ",
}
PLACE_BEFORE = re.compile(r"(?:tỉnh|thành phố|quận|huyện|xã|phường|thị trấn|thị xã|khu vực|đường|phố|TP\.?|Công ty|Ngân hàng|cầu|chợ)\s*$", re.I)
# địa danh, cụm tiêu đề bắt đầu bằng chữ trùng họ
PLACES = set((
    "Hà Nội|Hà Nam|Hà Giang|Hà Tĩnh|Hà Tây|Hà Đông|Hồ Chí Minh|Hoàng Mai|Hai Bà Trưng|Sơn La|Sơn Tây|Sơn Trà|Cao Bằng|Thái Bình|"
    "Thái Nguyên|Lâm Đồng|Lai Châu|Lào Cai|Lạng Sơn|Ninh Bình|Ninh Thuận|Vĩnh Phúc|Đồng Nai|Đồng Tháp|Bạch Mai|Mai Sơn|"
    "Dương Kinh|Lê Chân|Ngô Quyền|Trần Phú|Lý Thường Kiệt|Lê Lợi|Lê Duẩn|Nguyễn Trãi|Trần Hưng Đạo|Quang Trung|Văn Lâm|Văn Giang|Kim Sơn|Kim Bảng"
).split("|"))
NOT_WORD = {"Độc", "VT", "Nội", "Dân", "Hàng"}
# từ không thuộc tên khi đứng cuối cụm (đầu câu kế tiếp, cơ quan…)
TRAIL = {"Bộ", "Tòa", "Viện", "Cơ", "Hội", "Điều", "Vụ", "Giết", "Qua", "Nơi", "Đã", "Tại", "Ngày", "Sau", "Trong", "Khi", "Công", "Luật", "Do", "Về"}
PLACES |= set((
    "Cà Mau|Trà Vinh|Ninh Sơn|Ninh Kiều|Ninh Hiệp|Ninh Hòa|Ninh Phụng|Ninh Xá|Ninh Quới|Trà Ôn|Từ Sơn|Sơn Hòa|Vũ Thư|Vũ Thu|Văn Bàn|"
    "Đống Đa|Đồng Đa|Phan Rang|Thạch Thất|Thạch An|Đồng Hới|Hà Kội|Trung Quốc|Tôn Đức Thắng|Phạm Ngọc Thạch|Trần Xuân Soạn|"
    "Châu Thành|Châu Đốc|Tiền Giang|Đồng Phú|Đồng Xoài|Hà Hồi|Cao Xanh|Lê Lai|Thái Hòa|Văn Lãng|Hà Chí Minh|Nguyễn Chí Thanh|Đường Hồ Chí Minh|Từ Liêm|Sơn Nam|Ma Thuột|Hà Rịa|Hàn Quốc|Châu Âu|"
    "Đặng Tiến Đông|Nguyễn Bặc|Trần Văn Thời|Thái Lan|Bạc Liêu|Cao Lãnh|Hồ Chí Minh Vụ|Hồ Chí Minh Qua|Hồ Chí Minh Giết|Phó Thủ|Phó Viện"
).split("|"))
# từ đứng sau cho biết đó là chữ thường dùng, không phải tên gọi
COMMON_AFTER = r"(?! (?:bộ|án|thể|diện|hiện|trạng|quốc|phạm|thời|chất))"


# chữ thường dùng trùng tên gọi: không thay khi tạo thành các cụm này
COMPOUNDS = (
    "Trung ương,tâm,bình,thành,thực,quốc;Công an,ty,văn,tố,tác,dân,nghệ,trình,chức,chứng,nhận,bố,khai,vụ,cụ,bằng;"
    "Thành phố,lập,viên,khẩn,niên,công;Thanh tra,toán,niên,lý;Bảo hiểm,vệ,quản,đảm,lãnh,vật;Quản lý,chế,giáo;"
    "Quân sự,đội,khu,dụng,nhân;Chính phủ,vì,sách,trị,xác,thức;Phương tiện,thức,án,pháp,hướng;Tài sản,liệu,khoản,chính,xế;"
    "An ninh,toàn,táng;Hải quan,sản;Tiền án,sự,mặt,lương,thân;Kiên quyết,trì;Minh chứng,bạch,oan;Tình tiết,trạng,hình,cảm,nghi,huống,nguyện,tiết;"
    "Văn bản,phòng,hóa,hoá,thư;Đồng phạm,thời,ý,bọn,chí;Đại diện,úy,tá,lý,học,đa,hội;Toàn bộ,án,diện,thể,quốc;"
    "Nghĩa vụ;Nhân chứng,thân,dân,viên,danh,đạo,phẩm;Hậu quả;Lợi dụng,ích,nhuận;Hợp đồng,tác,pháp,lý;Hành vi,chính,hung,nghề;"
    "Phúc thẩm,tra;Nguyên nhân,tắc,đơn,vẹn;Thu giữ,thập,hồi,nhập,lợi,thuế;Xuân;Đông đảo,y;Trường hợp,học;"
    "Linh kiện,hoạt;Mạnh dạn,mẽ;Sơn;Dũng cảm;Cường độ;Hiền;Quyền lợi,hạn,sở,sử,công;Định giá,tội,khung,kỳ,lượng;"
    "Duy nhất,trì;Giang hồ;Long;Tân binh;Việt;Nam giới;Hà;Lâm nghiệp,sản;Thái độ;Chiến tranh,sĩ;Kim loại,ngạch;"
    "Vương;Phong tỏa,toả,trào,tục;Khánh thành;Đức tính;Thắng thua,bạc,kiện;Thương tích,tật,mại;Thân nhân,thể,thiết;"
    "Tuyên bố,án,phạt,truyền;Điều;Huy động;Hùng;Tiến hành,độ,bộ,sĩ;Chứng;Đạt được,yêu;Giáp ranh,mặt;Ngân hàng,sách;"
    "Khoa học,mục;Dân sự,phòng,quân;Lực lượng;Cảnh sát,cáo,vệ,giác;Vân;Ý;Sang tên,nhượng,chiết;Nhất trí,là;Thực hiện,tế,tiễn"
)
COMMON = {}
for group in COMPOUNDS.split(";"):
    head, _, tails = group.partition(" ")
    if tails:
        COMMON[head] = tails.split(",")


def not_compound(word):
    tails = COMMON.get(word)
    return rf"(?!(?i: (?:{'|'.join(tails)}))(?![{LOW}]))" if tails else ""


def nfc(s):
    return unicodedata.normalize("NFC", s)


def read_docx(path):
    d = docx.Document(path)
    lines = [nfc(p.text) for p in d.paragraphs]
    for t in d.tables:
        for r in t.rows:
            cells = []
            for c in r.cells:
                if c.text.strip() and c.text not in cells:
                    cells.append(nfc(c.text))
            lines.append("  ".join(cells))
    return [x for x in lines if x.strip()]


def is_junk(line):
    t = line.strip()
    letters = sum(c.isalpha() for c in t)
    if letters < 2:
        return True
    return len(t) < 40 and letters / len(t) < 0.5 and not re.match(r"^[\d.\-+)( ]+", t)


START = re.compile(r"^(?:\d+(?:\.\d+)*[.)]|[IVX]+[.)]|[a-zđ][)]|[-+•*]|Kính gửi|Căn cứ|Nơi nhận|Điều \d|Chương |Qua |Ngày \d)")


# dấu chìm của trang nguồn lẫn vào chữ nhận dạng
WATERMARK = re.compile(
    r"\S{0,3}\s*(?:LUẬT SƯ )?FDVN(?: L[ÀA]W FIRM(?: Tải)?)?(?:\s+(?=\S*(?:[&é^\[]|gu|vg|êy))\S+){0,3}"
    r"(?:\s+[Ww]eb:(?:\s+(?:-|s|m|va|\S*(?:vn|fd|Íd|dy|rm)\S*)){0,6})?")
# lỗi nhận dạng làm sót họ tên
OCR_FIX = {"JJa Thị Phần": "Hứa Thị Phấn", "bị cáo Định V": "bị cáo V", "Chị Dân phô tô": "Chị D phô tô", "Hạ Ngọc Vì": "H.N.V", "VI Sơn La": "V.S.L",
           "Đảo Duy Hiển": "Đ.D.H", "Đảo Long": "Đ.L", "Nguyễn ĐứcViệt": "N.Đ.V", "bị cáo Lê Công": "bị cáo L.C",
           "Định Công Nhật": "Đ.C.N", "Định Thị Chung": "Đ.T.C"}


def paragraphs(lines, full=False):
    """Gộp các dòng nhận dạng bị ngắt giữa câu thành đoạn."""
    out = []
    skip = False  # full=True: văn bản có quy chế, phụ lục đính kèm sau mục "Nơi nhận"
    total = sum(map(len, lines))
    for i, raw in enumerate(lines):
        if raw.strip().startswith("Nơi nhận"):
            if not full:
                # bản nhận dạng có khi xếp "Nơi nhận" lên giữa: chỉ dừng khi phía sau còn rất ít chữ
                if sum(map(len, lines[i:])) < 0.2 * total:
                    break
                continue
            skip = True
        if skip:
            if not re.match(r"\s*(?:QUY CHẾ|QUY ĐỊNH|QUY TRÌNH|PHỤ LỤC|DANH MỤC|Chương I\b|Điều 1\b)", raw):
                continue
            skip = False
        if is_junk(raw):
            continue
        t = " ".join(raw.split())
        t = " ".join(WATERMARK.sub(" ", t).split())
        for bad, good in OCR_FIX.items():
            t = t.replace(bad, good)
        if is_junk(t):
            continue
        if t.startswith("Nội dung được nhận dạng tự động"):
            continue
        prev = out[-1] if out else ""
        cont = prev and len(prev) > 45 and not re.search(r"[.:;!?”\"]$", prev) and not START.match(t) and not t.isupper()
        if cont:
            out[-1] = prev + " " + t
        else:
            out.append(t)
    for bad, good in OCR_FIX.items():
        out = [x.replace(bad, good) for x in out]
    return out


def initials(name):
    return ".".join(w[0] for w in name.split())


LEFT = re.compile(
    rf"(?:bị can|bị cáo|bị hại|bị án|đối tượng|anh|chị|ông|bà|cháu|Anh|Chị|Cháu|Ông|Bà|nguyên đơn|bị đơn)\s+((?:[{UP}][{LOW}]+)(?:\s+[{UP}][{LOW}]+)*)")


def _mask_left(m, keep_words):
    """Tên đứng sau "bị cáo, anh, chị…" mà không có họ tên đầy đủ trong văn bản."""
    w = m.group(1)
    first = w.split()[0]
    person = len(w.split()) >= 3 and first not in ("Tòa", "Viện", "Hội", "Bộ", "Cơ", "Công", "Ủy", "Chánh", "Phó")
    if w in PLACES or (not person and (first in NOT_NAME or first in TRAIL or any(x in keep_words for x in w.split()))) \
            or len(first) < 2:
        return m.group(0)
    return m.group(0)[: m.start(1) - m.start(0)] + initials(w)


def mask(texts, keep=()):
    """Trả (danh sách đoạn đã che, {họ tên: viết tắt})."""
    keep_set = {nfc(k).strip().lower() for k in keep if k}
    joined = "\n".join(texts)
    names = {}
    for m in FULL.finditer(joined):
        words = m.group(1).split()
        while len(words) > 1 and (words[-1] in TRAIL or words[-1] in ("Phạm", "Giám", "Kiểm")):
            words.pop()
        if len(words) < 2 or words[1] in NOT_WORD or words[1] in TRAIL:
            continue
        name = " ".join(words)
        if words[0].isupper() and len(words[0]) > 1 and not name.isupper():
            continue  # chữ tiêu đề dính chữ thường ("TỐI CAO Số"), không phải tên
        if name.isupper() and not re.search(r" (?:VĂN|THỊ) ", name):
            continue  # tiêu đề viết hoa, không phải tên
        low = name.lower()
        if any(low == k or low in k for k in keep_set):
            continue
        if name.title() in PLACES or " ".join(words[:2]).title() in {"Hồ Chí", "Hà Nội"}:
            continue
        if PLACE_BEFORE.search(joined[max(0, m.start() - 16): m.start()]):
            continue
        names[name] = initials(name)
    # họ tên có đệm Văn/Thị luôn là người, kể cả khi đứng sau địa giới
    for m in FULL.finditer(joined):
        n = m.group(1)
        w = n.split()
        if len(w) >= 3 and w[1] in ("Văn", "Thị") and w[-1] not in TRAIL and n.lower() not in keep_set:
            names.setdefault(n, initials(n))
    # "X Văn/Thị Y" là người dù họ lạ hoặc bị nhận dạng sai (Tàng, Cháng, Trân…)
    for m in re.finditer(rf"(?<![{UP}{LOW}])([{UP}][{LOW}]+ (?:Văn|Thị)(?: [{UP}][{LOW}]*){{1,3}})(?![{LOW}{UP}])", joined):
        n = m.group(1)
        w = n.split()
        if w[0] not in NOT_NAME | TRAIL | {"Phòng", "Sở", "Chợ", "Cục", "Trường"} and w[-1] not in TRAIL \
                and n.lower() not in keep_set:
            names.setdefault(n, initials(n))
    out = []
    given = {}
    for n, ini in names.items():
        given[n.split()[-1]] = n.split()[-1][0]
    keep_words = {w for k in keep for w in nfc(k).split()}
    for t in texts:
        for n in sorted(names, key=len, reverse=True):
            t = t.replace(n, names[n])
        for n in names:
            w = n.split()
            if len(w) >= 3 and w[-2] not in ("Văn", "Thị"):
                pair = f"{w[-2]} {w[-1]}"
                if pair not in ("Việt Nam", "Chí Minh", "Hà Nội", "Công An", "Nhân Dân"):
                    t = re.sub(rf"(?<![{UP}{LOW}.])(?<![{UP}][{LOW}] )(?<![{UP}][{LOW}][{LOW}] ){re.escape(pair)}(?![{LOW}{UP}])(?! [{UP}])",
                               w[-1][0], t)
        for g, ini in given.items():
            if g in keep_words or len(g) < 2:
                continue
            # tên gọi riêng đứng một mình (không dính vào cụm viết hoa khác như "Hải Phòng", "Trung Kiên")
            t = re.sub(
                rf"(?<![{UP}{LOW}.])(?<![{UP}][{LOW}][{LOW}] )(?<![{UP}][{LOW}] )(?:{re.escape(g)}|{re.escape(g.upper())})"
                rf"(?![{LOW}{UP}])(?! [{UP}]){COMMON_AFTER}{not_compound(g)}",
                ini, t)
        t = LEFT.sub(lambda m: _mask_left(m, keep_words), t)
        # tên gọi trùng chữ thông dụng nhưng đứng ngay sau "anh, chị, cháu"
        t = re.sub(rf"\b([Aa]nh|[Cc]hị|[Cc]háu) (Công|Sơn|Thành|Nhân)(?![{LOW}])(?! [{UP}])",
                   lambda m: f"{m.group(1)} {m.group(2)[0]}", t)
        out.append(t)
    return out, names


def leftovers(texts, keep=()):
    keep_set = " ".join(nfc(k) for k in keep)
    found = set()
    for t in texts:
        for m in LEFT.finditer(t):
            w = m.group(1)
            if w not in keep_set and w.split()[0] not in NOT_NAME and w.split()[0] not in TRAIL and w not in PLACES and len(w.split()[0]) > 1:
                found.add(w)
        for m in FULL.finditer(t):
            if m.group(1) not in keep_set and m.group(1).title() not in PLACES and m.group(1).split()[1] not in NOT_WORD | TRAIL:
                found.add(m.group(1))
    return sorted(found)


TEMPLATE = """<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<style>
:root {{ color-scheme: light; }}
body {{ margin: 0; background: #ffffff; color: #1c2027; font: 16px/1.65 "Times New Roman", Times, serif; }}
main {{ max-width: 820px; margin: 0 auto; padding: 28px 22px 48px; }}
.src {{ font: 13px/1.5 Arial, sans-serif; color: #545b66; border-left: 3px solid #b88a1b; background: #f5f5f4; padding: 10px 14px; margin-bottom: 24px; }}
p {{ margin: 0 0 10px; text-align: justify; }}
p.c {{ text-align: center; font-weight: 700; }}
</style></head>
<body><main>
<div class="src">Bản chữ nhận dạng tự động từ văn bản gốc, dựng lại để đọc trên web; có thể còn lỗi nhận dạng, cần đối chiếu văn bản gốc khi trích dẫn. Họ tên người trong vụ án đã được viết tắt.</div>
{body}
</main></body></html>
"""


def to_html(title, texts, signer="", masked=True):
    body = []
    for t in texts:
        centered = len(t) < 90 and t.isupper()
        body.append(f'<p class="c">{html.escape(t)}</p>' if centered else f"<p>{html.escape(t)}</p>")
    if signer:
        body.append(f"<p><b>Người ký:</b> {html.escape(signer)}</p>")
    page = TEMPLATE.format(title=html.escape(title), body="\n".join(body))
    return page if masked else page.replace(" Họ tên người trong vụ án đã được viết tắt.", "")
