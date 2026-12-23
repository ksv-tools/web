# Lịch sử dự án KSV Tools

Các mục "Trạng thái" cũ chuyển từ CLAUDE.md sang đây (mới nhất ở trên). Chi tiết từng thay đổi: `git log`.

## Chuyển từ CLAUDE.md (2026-12-23)

- **2026-12-07 — Nhập văn bản từ nvks.vksndtc.gov.vn: XONG phần hình sự** (đợt 1–3 công khai: 29 + 122 + 133;
   đợt 4 nội bộ: 285, đã tải đủ lên Sheet, 298/298 văn bản nội bộ có file). Commit d40a5d0, 578f2cc, bc73c6c, ed88bb0.
   - **Cách làm lần sau:** dấu trang ở `/quan-tri` (`public/nvks-dau-trang.js`) hoặc Claude tự tải → `Dang-van-ban.bat`
     (`scripts/dang-van-ban.py`; `public/da-co.json` để đối chiếu). Danh mục nvks ở `/data/catalog.json` của trang đó, mỗi
     trang văn bản có PDF gốc và bản chữ `.docx`; bảng lọc trên máy `danh-sach-van-ban/nvks-danh-muc.xlsx`.
   - **Có họ tên người trong vụ án** thì đăng bản `.html` che tên (`scripts/che_ten.py`: `read_docx` → `paragraphs` →
     `mask` → `to_html`; rà lại bằng `leftovers` và đọc mẫu). Che tự động, có thể sót hoặc viết tắt nhầm chữ.
   - Người dùng quyết: rút kinh nghiệm của VKSND tối cao đăng công khai; của đơn vị khác, liên ngành vào nội bộ.
     Nội bộ chỉ dùng `.html` (Sheet không chứa nổi PDF), tải lên bằng "Tải nhiều file một lần" ở `/quan-tri`
     (nhiều file hoặc gói `.json` {tên file: nội dung}), khoảng 5 giây mỗi file.
   - **Chờ bản chính thức (kiểm 08/12/2026):** Bộ luật TTHS 50/2026/QH16 đã thay bằng bản scan có chữ ký (người dùng gửi); chưa có toàn văn Luật Tổ chức CQĐTHS (sửa đổi) thông qua 20/11/2026 (web vẫn dùng VBHN 163).
   - Giữ lại chưa đăng: 321/QĐ, 240/QĐ, 09 và 39/TB-VKSTC, 449/V14. Chưa đăng: văn bản ngoài hình sự (khoảng 660).
   - **Còn treo:** báo văn bản mới hằng ngày chưa làm; kho văn bản 547 MB
     (GitHub Pages tối đa 1 GB, gần 800 MB thì tính chuyển Cloudflare R2), chỉ mục tìm kiếm 13 MB.
Trợ lý KSV: ghi chú riêng ở [lib/tro-ly/CLAUDE.md](lib/tro-ly/CLAUDE.md) (giai đoạn 3 chưa làm).

## 2026-12-11

- **2026-12-11 — Lượt xem công cụ, lượt truy cập web: XONG, Apps Script phiên bản 18** (commit 39e2cb9). Thẻ công cụ hiện
   "N lượt xem", chân trang hiện "Lượt truy cập: N" (`components/Views.tsx`, action `luot-xem`, số lưu ở Thuộc tính tập lệnh
   `VIEW_COUNT`, đếm từ 0 ngày 11/12/2026). Mỗi phiên trình duyệt tính 1 lượt truy cập và 1 lượt xem mỗi công cụ. Đã thử thật trên ksvtools.io.vn.

## 2026-12-09

- **2026-12-09 — Góp ý về công cụ: XONG, Apps Script phiên bản 17** (web commit 20afbef). Nút "Góp ý" ở `/cong-cu` và cuối
   mỗi trang công cụ (`components/Feedback.tsx`, `app/cong-cu/layout.tsx`); đọc, đánh dấu đã xử lý ở `/quan-tri`
   (`components/AdminFeedback.tsx`, chỉ cần tài khoản quản trị, không cần mã GitHub). Sheet "Góp ý"; action `gop-y`,
   `gop-y-list`, `gop-y-set`. Đã thử thật trên ksvtools.io.vn: gửi, thấy ở Quản trị, đánh dấu đã xử lý (góp ý thử nằm ở
   mục đã xử lý). Có góp ý mới thì không gửi email báo, phải vào Quản trị xem.

## 2026-12-05

- **2026-12-05 — Trợ lý KSV: ghi chú riêng ở [lib/tro-ly/CLAUDE.md](../lib/tro-ly/CLAUDE.md).** Giai đoạn 1 (tra cứu) và
   giai đoạn 2 (AI Gemini miễn phí, mẫu `gemini-3.6-flash`, web lọc trước, quá 10 giây đổi mẫu nhẹ, quá 30 giây báo không trả lời được) **đã deploy**, Apps Script **phiên bản 16**.
   Đã thử thật trên ksvtools.io.vn: trả lời ~6 giây nhưng còn sai chi tiết luật → giai đoạn 3 (cho AI đọc nguyên văn điều luật) chưa làm.

- **2026-12-05 — Đăng nhập bằng tên đăng nhập, tên "admin" cho quản trị: đã deploy (commit 9d4fa2f), Apps Script phiên bản 11.**
   Đã kiểm trên ksvtools.io.vn: máy chủ trả đúng lỗi mới, `/tai-khoan` có mục "Tên đăng nhập". **Chưa làm:** người dùng tự đặt
   tên `admin` cho tài khoản quản trị ở `/tai-khoan` rồi thử đăng nhập bằng `admin` + mật khẩu.

## 2026-12-02

- **2026-12-02 — Thiết kế gọn: đã deploy (commit 31aaf39), đã kiểm trên ksvtools.io.vn.** Mục "Cách dùng", "Lưu ý…", các mục Hướng dẫn, Người thực hiện/Lưu ý ở
   Giới thiệu thu gọn bằng `components/Fold.tsx` (details/summary, bấm tiêu đề mới mở; `OpenOnHash` mở mục khi có #id).
   "App làm được gì" → "Tính năng". Ủng hộ gộp vào Giới thiệu (`#ung-ho`, nút mở `DonateBox`), `/ung-ho` chỉ chuyển hướng;
   menu bỏ Ủng hộ, thêm **CaseWriter** (`/casewriter`, sắp ra mắt). Ảnh tác giả mờ, bấm mới rõ (`AuthorPhoto`). Công cụ
   thời hạn đổi tên **"Tính thời hạn, tính tuổi"** (slug giữ nguyên), Theo dõi bị can xuống cuối trang. Bản tải về của công
   cụ này: mã ở `E:\Bộ công cụ KS\tinh-thoi-han`, **v1.0.0 đã phát hành** ở kho công khai `ksv-tools/tinh-thoi-han-ban-cai`
   (`TinhThoiHan.zip` để tải, `TinhThoiHan.exe` cho nút cập nhật), web có khung tải. Nút Cập nhật đã kiểm (giả bản 0.9.0
   thấy v1.0.0, tải đúng exe; bước thay exe thật chờ bản 1.0.1). **Chưa kiểm:** kích hoạt trên máy chưa từng kích hoạt —
   người dùng tự kiểm.
   **Cùng ngày: trang Quản trị khóa bằng mã GitHub** (commit 58efc5c, 199d067; Apps Script phiên bản 9; xem mục Tài khoản).
   Chưa thử với mã GitHub thật — người dùng tự tạo mã và dán ở `/quan-tri`.
   Cùng ngày (2026-12-01): 4 app mở thư mục hiện lên trước (`ksv_explorer.py`), Tách hồ sơ gộp một thư mục mỗi hồ sơ —
   đã phát hành Tách hồ sơ 1.4.0, PDF sang Word 1.2.1, Sơ đồ tư duy 3.2.1, Cảnh sát chính tả 1.7.0 (chi tiết ở CLAUDE.md
   từng app). Câu hỏi cảnh báo Windows (SmartScreen): chỉ hết khi mua chứng thư ký số phần mềm; người dùng chưa quyết.

## 2026-11-30

- **2026-11-30 — Công cụ "Cảnh sát chính tả" (`/cong-cu/canh-sat-chinh-ta`, app v1.6.0): đã đăng.** Bản cài ở kho công khai
   `ksv-tools/canh-sat-chinh-ta-ban-cai` (`CanhSatChinhTa.zip` để tải, `CanhSatChinhTa.exe` cho nút cập nhật). App bắt kích hoạt
   bằng tài khoản như các app khác (`ksv_license.py` nay dùng ở 4 app). Ảnh thẻ tạm chép từ `mau-van-ban.jpg`.

- **2026-11-30 — Kích hoạt app theo tài khoản (chống chia sẻ file app): đã triển khai.** Apps Script phiên bản 7; web:
   tải app không cần đăng nhập, `/tai-khoan` lấy mã kích hoạt, `/quan-tri` có số liệu, gỡ máy, tab "Máy đã kích hoạt" và
   "Nhật ký". Đã phát hành EditPDF 1.3.0, Chuyển PDF sang Word 1.2.0, Sơ đồ tư duy 3.2.0. Người dùng quyết: file ở các bản
   phát hành cũ giữ nguyên ("bản cũ không quan trọng"). Người dùng đã kích hoạt thành công bằng tài khoản quản trị (30/11).

- **2026-11-30 — Công cụ "Tính thời hạn tạm giam" (`/cong-cu/thoi-han-tam-giam`): xong, đã deploy.** Làm ở máy phụ
   (nhánh `tool/thoi-han-tam-giam`), người dùng bảo gộp vào `main` và đẩy lên ngay từ máy phụ. Trang
   `app/cong-cu/thoi-han-tam-giam/page.tsx`, giao diện `components/DetentionCalc.tsx`, phần tính `lib/thoi-han-tam-giam/calc.ts`,
   CSS `.tg-*` cuối `app/globals.css`. Hai ô như trang tính cũ người dùng quen dùng: ngày bắt đầu + thời hạn (tháng, ngày) − ngày
   tạm giữ → ngày kết thúc; ngày bắt đầu + ngày kết thúc → số ngày. Ra câu ghi vào lệnh đúng mẫu + nút Sao chép; hạn đề nghị gia
   hạn −10 ngày (Đ.173); 1 tháng = 30 ngày, không lùi ngày nghỉ (Đ.134). Ảnh thẻ tạm chép từ `thoi-han-to-tung.jpg`.
   Công cụ đã đổi tên hiển thị thành **"Tính thời hạn tố tụng"** (slug/đường dẫn vẫn `thoi-han-tam-giam`), bỏ ô "Sắp có" `thoi-han-to-tung`: người dùng sẽ tích hợp dần các thời hạn khác vào công cụ này; quy định BLTTHS đã đối chiếu cho ô đó chuyển sang `docs/history.md` (mục 2026-11-29).
   `next build` tự sinh `AGENTS.md` ở gốc kho (chưa commit) — xem có cần thêm vào `.gitignore`.
   **Cùng ngày: thêm mục "Theo dõi bị can"** (`components/TrackPanel.tsx`) giống thẻ cùng tên của app `TinhTamGiam.exe`:
   lưu localStorage `ksv-theo-doi-tam-giam:<email>`, **riêng tư theo tài khoản** (chưa đăng nhập thì chỉ hiện nút Đăng nhập,
   đổi tài khoản/đăng xuất là ẩn ngay), không gửi lên máy chủ; Xuất/Nhập file JSON
   để chuyển máy; nút "Thêm vào theo dõi" ở phần kết quả. Đã bỏ phương án đồng bộ mã hóa qua Apps Script (cột 17, `track-get/set`):
   người dùng sửa Apps Script nhầm tài khoản Google nhiều lần, rồi chọn làm giống app exe. **Lưu ý:** Sheet "Ghi lượt tải" không
   thuộc tài khoản ngu…@gmail.com; lúc thử có ghi 3–4 dòng trống vào trang "Lượt tải" (người dùng tự xóa).
   **Giao diện (30/11, theo yêu cầu):** "Theo dõi bị can" gọn thành một nút gập/mở (`.tg-toggle`, có số bị can ở huy hiệu, tự mở khi bấm
   "Thêm vào theo dõi"); chữ trang này dùng `--ink` (đậm), không dùng `--ink-2/--ink-3` vì mờ trên nền trắng; thêm ảnh bìa
   (`PageHead image`, ảnh `thoi-han-tam-giam.jpg` 800×500 tạm, nên thay ảnh lớn hơn nếu người dùng muốn).
   **Khung "Tuổi bị can" (01/12, theo yêu cầu):** nhập ngày sinh (+ ngày phạm tội, + ngày tính tuổi): tuổi, ngày đủ 14/16/18, thông báo
   nổi bật nếu dưới 18 tuổi; ghi chú đỏ ở phần Kết quả khi bị can dưới 18 tuổi tại ngày bắt đầu tạm giam (`minorNote` trong
   `DetentionCalc.tsx`, hàm tuổi trong `lib/thoi-han-tam-giam/calc.ts`: `ageOn`, `birthdayOf`, `ageGroup`). Căn cứ đã đối chiếu với
   `blhs-hop-nhat.pdf` và `luat-tp-nctn-hop-nhat.pdf`: Đ.12 BLHS; **Luật Tư pháp người chưa thành niên 59/2024/QH15 (hiệu lực 01/01/2026,
   thay Chương XXVIII BLTTHS cũ)**: Đ.3, 15, 25, Đ.35 khoản 5, **Đ.138** (tạm giam người chưa thành niên: 14–<16 chỉ tội ĐBNT/RNT; 16–<18 tội
   NT do cố ý/RNT/ĐBNT; thời hạn tạm giam **không quá 1/2** thời hạn trong BLTTHS, khoản 5; sau tuyên án xem Đ.151 khoản 8). Tuổi: đủ tuổi vào
   đúng ngày sinh nhật (sinh 29/02 → 01/03 năm không nhuận) — cách tính thông dụng, Đ.25 không quy định; khi phạm tội <18 mà tạm giam lúc đã
   ≥18 chỉ cảnh báo "đối chiếu Luật". App `TinhTamGiam.exe` (máy phụ, thư mục "Tính tạm giam") có thẻ "Tuổi bị can" tương tự, làm trước.
   **Việc có thể làm tiếp:** tự tính thời hạn tối đa một phần hai theo loại tội cho người chưa thành niên (hiện chỉ nhắc, chưa tính).

- **2026-11-30 — Nhóm "Án lệ" (GroupId/DocType `an-le`) trong Văn bản → Hình sự: 21 án lệ hình sự, xong, đã deploy.**
  Danh sách theo anle.toaan.gov.vn (lọc lĩnh vực Hình sự): 01, 17–19, 28–30, 45–48, 57–59, 64–66, 73–76; đều còn hiệu lực.
  File tải từ `anle.toaan.gov.vn/webcenter/ShowProperty?nodeId=/UCMServer/<mã TAND...>`; 01, 17–19 chỉ có .docx → dựng `.html`.
  Án lệ 01 bản gốc ghi đủ họ tên → đã viết tắt, bỏ tên cha mẹ, số nhà. 86/2026/AL là KDTM (không đưa vào).
  Chờ công bố: án lệ định tội xâm phạm quyền sở hữu công nghiệp (HĐTP thông qua 24/9/2026) — bổ sung khi có quyết định.

## 2026-11-29

- **2026-11-29 — Công cụ "Tính thời hạn tố tụng": mới bắt đầu, dừng lại chờ người dùng.** Trên web các công cụ trừ Tách hồ sơ
  chỉ là ô "Sắp có" trong `lib/tools.ts` (đặt sẵn từ lúc dựng trang); người dùng hỏi lại vì tưởng làm từ máy khác.
  **Bước tiếp:** hỏi người dùng làm tiếp công cụ này hay bỏ các ô "Sắp có". Nếu làm: công cụ chạy trên trình duyệt,
  trang `app/cong-cu/thoi-han-to-tung/` (slug đã có trong `lib/tools.ts`). Quy định đã đối chiếu từ BLTTHS hợp nhất 104/VBHN-VPQH (đã gồm Luật 99/2025):
  - Đ.134: thời hạn theo ngày hết lúc 24 giờ ngày cuối; theo tháng hết vào ngày trùng tháng sau (không có thì ngày cuối tháng),
    rơi ngày nghỉ thì lùi sang ngày làm việc kế tiếp; **tạm giữ, tạm giam** hết vào ngày ghi trong lệnh, 1 tháng = 30 ngày.
  - Đ.118 tạm giữ: ≤3 ngày; gia hạn lần 1 ≤3 ngày, lần 2 (đặc biệt) ≤3 ngày; VKS phê chuẩn trong 12 giờ.
  - Đ.147 nguồn tin: 20 ngày; kéo dài ≤2 tháng; VKS gia hạn 1 lần ≤2 tháng (đề nghị chậm nhất 5 ngày trước khi hết hạn).
  - Đ.172 điều tra: 2 / 3 / 4 / 4 tháng (ít NT / NT / RNT / ĐBNT); gia hạn: ít NT 1 lần ≤2 tháng; NT 2 lần (3 + 2 tháng);
    RNT 2 lần × 4 tháng; ĐBNT 3 lần × 4 tháng (+ VKSNDTC thêm 1 lần ≤4 tháng). Đề nghị chậm nhất 10 ngày trước khi hết hạn.
  - Đ.173 tạm giam điều tra: 2 / 3 / 4 / 4 tháng; gia hạn: ít NT 1 lần ≤1 tháng; NT 1 lần ≤2; RNT 1 lần ≤3; ĐBNT 2 lần × 4
    (+ VKSNDTC: khoản 5 an ninh quốc gia, khoản 6 ĐBNT khác). Đề nghị chậm nhất 10 ngày trước khi hết hạn.
  - Đ.240–241 truy tố: 20 ngày (ít NT, NT) / 30 ngày (RNT, ĐBNT); gia hạn ≤10 / ≤10 / ≤15 / ≤30 ngày; tạm giam truy tố
    không quá thời hạn này.
  - Đ.277–278 chuẩn bị xét xử: 30 ngày / 45 ngày / 2 tháng / 3 tháng; gia hạn ≤15 (ít NT, NT) / ≤30 ngày (RNT, ĐBNT);
    tạm giam chuẩn bị xét xử không quá thời hạn này; mở phiên tòa trong 15 ngày từ quyết định đưa ra xét xử.

- **2026-11-29 — Văn bản đã lưu theo tài khoản: xong, đã deploy, Apps Script phiên bản 6.** Đã thử trên trang thật: lưu
  BLHS và BLTTHS hợp nhất vào tài khoản quản trị (để nguyên, người dùng tự bỏ nếu không cần). Chưa thử trên máy thứ hai.

## 2026-11-28

- **Nút sáng/tối và EN/VI; thêm Luật TTATGTĐB (55/VBHN-VPQH, 2026) và Luật XLVPHC (171/2026/VBHN-LQ-VPQH);
  bỏ TTLT 12/2026 (tương trợ tư pháp) và TTLT 06/2026 (dẫn độ); ảnh Giới thiệu `imagePos="center 72%"`.** Xong, đã deploy.
  Bản tiếng Anh mới kiểm tra trên máy (dev), chưa bấm thử trên trang thật.
- **2026-11-28 — Trang Quản trị duyệt tài khoản ngay trên web + lớp chờ "Đang đăng nhập bằng Google…".** Xong.
  Đang có 1 tài khoản lạ đăng ký bằng Google, không ghi đơn vị, chờ duyệt — để người dùng tự quyết.
- **Sửa lỗi "Máy chủ gặp lỗi" khi đăng nhập Google** (do `Session.getEffectiveUser` thiếu quyền) bằng
  `OWNER_EMAIL`; đăng nhập Google chạy, tài khoản quản trị "Đã duyệt". Đã tải 4 văn bản nội bộ lên Sheet, mở thử được.
- **Tài khoản Hướng A** (commit "Tài khoản: đăng ký email/mật khẩu hoặc Google…"): đăng ký bằng email/mật khẩu hoặc Google,
  người quản trị duyệt; chỉ chặn tải app và văn bản nội bộ liên ngành Ninh Bình, TBRKN (4 văn bản trong
  `data/van-ban-noi-bo.json`); văn bản công khai xem tự do. Trang `/quan-tri` để tải văn bản nội bộ lên Sheet.
- **Xóa 4 PDF nội bộ khỏi lịch sử git**: `git filter-branch` trên mọi commit của `main`, force-push. Bản sao lưu kho trước khi
  xóa (bundle) để ở thư mục tạm của phiên làm việc cũ — có thể đã mất. Commit cũ vẫn truy cập được bằng SHA trên GitHub
  đến khi GitHub Support dọn hoặc tạo lại kho (chưa quyết).
- **Font Segoe UI** thay Be Vietnam Pro/Roboto; tiêu đề trang chủ "Tiện ích số cho Kiểm sát viên"; cỡ chữ chỉnh nhỏ rồi trang
  Văn bản to lên một nấc; ảnh trang Văn bản căn giữa cho thấy người phát biểu.
- **Trang Văn bản kiểu cổng tra cứu** (học theo cổng văn bản VKSND khu vực 4 người dùng gửi ảnh): ô tìm toàn văn (gõ không dấu,
  tìm theo trọn tiếng, ưu tiên cụm chính xác), 3 cột, người ký, văn bản liên quan, lưu văn bản (☆), cột phải "Kho văn bản" +
  "Văn bản mới cập nhật"; ô "Nội dung chính" (`lib/doc-points.ts`) thay ô thông tin chi tiết.
- **Sắp xếp nhóm**: "Liên ngành Ninh Bình", "Thông tư, TTLT", "Luật, Bộ luật", thêm "TBRKN" (ban đầu "Quy chế, TBRKN"), "CNTT",
  "VB khác"; mọi quy chế (QĐ 06, QĐ 69…) sang VB khác; NQ 08/2021/NQ-UBTVQH15 sang nhóm hướng dẫn, giải đáp.
- **Làm lại giao diện**: ảnh đơn vị tràn màn hình, ảnh chạy đầu trang chủ (bỏ ảnh biển tên và ảnh ghép phòng họp), ảnh minh họa
  công cụ và lĩnh vực, bớt chữ; ảnh chân dung người thực hiện ở trang Giới thiệu.
- **Văn bản**: mở lĩnh vực Thi hành án hình sự (chuyển tạm giữ, tạm giam, tha tù, THAHS sang); dựng bản web (HTML) cho 9 văn bản
  không có trên cổng chính thức; đăng văn bản liên ngành Ninh Bình từ thư mục "Công văn Hướng dẫn nghiên cứu mới 2026" (bỏ văn bản
  đã có như BLHS, TTLT 01); tổng 85+ văn bản có toàn văn. Che tên riêng người trong tình huống (che cả tên gọi như "Lan", "Hùng").

## 2026-11-27

- Thêm mục Văn bản: 6 lĩnh vực, Hình sự chia nhóm; đăng 77 văn bản Hình sự với tên dễ tìm (duyệt qua file Excel
  `danh-sach-van-ban/Van-ban-Hinh-su-de-duyet-v3.xlsx` trước khi đăng); bỏ bản lẻ khi đã có văn bản hợp nhất; trang đề xuất tài liệu
  (gửi kèm file, Apps Script gửi email cho người quản trị).
- Dùng ảnh thực tế của đơn vị thay ảnh VKS Huế; thêm hướng dẫn tạo khóa API (Gemini, OpenAI).

## 2026-11-26

- Dựng web "KSV Tools"; chuyển sang trang tĩnh GitHub Pages + đăng nhập Google phía trình duyệt + Apps Script ghi lượt tải
  (bỏ Supabase/Vercel). Apps Script chỉ xin quyền với đúng bảng tính chứa nó (`@OnlyCurrentDoc`).
- Tổ chức GitHub `ksv-tools`: `web` (công khai, mã web), mỗi app một cặp `<app>` (riêng tư) + `<app>-ban-cai` (công khai, file cài).
  Công cụ đầu tiên: app Tách hồ sơ scan (mã nguồn ở kho riêng tư, không trong kho này), web chỉ trỏ tới bản cài.
- Sau đó web chuyển sang tên miền riêng `ksvtools.io.vn` (biến `BASE_PATH=/`).

- **2026-11-29 — Thêm công cụ "Sơ đồ tư duy hồ sơ hình sự" (app XMindHoSo v3.1.0): xong, đã deploy.** Trang
   `app/cong-cu/so-do-ho-so/`, slug `so-do-ho-so` trong `lib/tools.ts` (icon `mindmap`), bản cài ở kho công khai
   `ksv-tools/so-do-ho-so-ban-cai` (asset `XMindHoSo.exe`). Mã nguồn app chỉ để trên máy người dùng (có dữ liệu vụ án thật
   trong thư mục kiểm thử), không đưa lên GitHub. Ảnh thẻ `public/anh/cong-cu/so-do-ho-so.jpg` tạm chép từ ảnh lĩnh vực
   Hình sự — thay bằng ảnh Unsplash khác nếu người dùng muốn.

## Chuyển từ CLAUDE.md (2026-11-30)

- **2026-11-29 — Thêm công cụ "Chuyển PDF sang Word" (app v1.0.0 + bản chuyển trực tuyến): xong, đã deploy.**
   Trang `app/cong-cu/chuyen-pdf-sang-word/` có **hai mục** theo yêu cầu người dùng: *Tải app về máy* (`DownloadPanel`,
   cần đăng nhập) và *Chuyển ngay trên web* → `app/cong-cu/chuyen-pdf-sang-word/truc-tuyen/` (`components/PdfToWordOnline.tsx`,
   không cần đăng nhập). Bản web chạy hoàn toàn trong trình duyệt: pdf.js (`pdfjs-dist` 5.4.296, worker chép ở
   `public/pdfjs/pdf.worker.min.mjs` — nâng pdfjs thì chép lại file này), ảnh trang gửi thẳng Google Gemini bằng khóa của người
   dùng (`lib/pdf-word/gemini.ts`, cùng lệnh AI với app), Word tạo ngay trong trình duyệt (`lib/pdf-word/docx.ts`).
   Có cảnh báo đỏ "không phải tài liệu mật" và ô xác nhận. Bản web chỉ đọc bằng AI (đọc bằng máy Screen AI chỉ có trong app).
   Bản cài: kho công khai `ksv-tools/chuyen-pdf-sang-word-ban-cai`, asset `ChuyenPDFSangWord.zip` (giải nén rồi chạy exe;
   có thư mục `screen_ai` — thư viện Screen AI của Google, người dùng quyết định đóng gói kèm). `ToolKind` thêm `"both"`.
   Ảnh thẻ `public/anh/cong-cu/chuyen-pdf-sang-word.jpg` tạm chép từ ảnh Mẫu văn bản. Mã nguồn app chỉ ở máy người dùng.

5. **2026-11-29 — Trang "Ủng hộ tác giả" (`/ung-ho`), tab cạnh Giới thiệu + link chân trang: xong, đã deploy.**
   Thông tin tài khoản ở `DONATE` trong `lib/config.ts`; ảnh QR `public/anh/ung-ho-qr.png` là mã VietQR tạo lại từ số tài khoản
   (EMVCo, BIN Vietcombank 970436, có sẵn nội dung "Ung ho KSV Tools"); người dùng đã quét thử được.
   Ý tưởng kế tiếp (chưa làm): **trợ lý ảo trên trang** kiểu moniter.io.vn — cần chọn gọi AI qua Apps Script (khóa API, có phí)
   hay chỉ trả lời từ chỉ mục văn bản.
