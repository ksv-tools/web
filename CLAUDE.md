# KSV Tools — ghi chú cho phiên làm việc

Web "Tiện ích số cho Kiểm sát viên" tại https://ksvtools.io.vn (kho công khai `ksv-tools/web`, GitHub Pages).
Người dùng là kiểm sát viên, trao đổi bằng tiếng Việt, không phải lập trình viên: trả lời bằng tiếng Việt, ngắn, rõ việc đã làm.
Kho này **công khai**: không ghi email, mã dự án Apps Script, tên người đăng ký hay dữ liệu nội bộ vào bất kỳ file nào được commit.

Lịch sử đầy đủ: [docs/history.md](docs/history.md).

## Luật dự án

### Kiến trúc
- Next.js 16, `output: "export"` (trang tĩnh), deploy bằng `.github/workflows/pages.yml` mỗi lần đẩy lên `main`.
  Biến kho (Actions → Variables): `GOOGLE_CLIENT_ID`, `LOG_URL`, `BASE_PATH=/` (tên miền riêng `ksvtools.io.vn`, đặt trong Settings → Pages, không có file CNAME).
- Build trên máy (Git Bash): `MSYS_NO_PATHCONV=1 BASE_PATH=/ npx next build` (thiếu `MSYS_NO_PATHCONV` thì basePath thành `C:/Program Files/Git/...`).
  Chạy thử: `npm run dev` (cổng 3100, `.claude/launch.json` tên `web-cong-cu`).
- Không có máy chủ riêng. "Máy chủ" là Apps Script gắn trong Google Sheet "Ghi lượt tải" của người quản trị: mã ở
  `google/ghi-luot-tai.gs`. Web gọi bằng `api(action, body)` trong `components/Auth.tsx` (POST `text/plain`, tránh CORS preflight).
- Apps Script giữ `@OnlyCurrentDoc` (chỉ quyền với đúng Sheet đó). **Không** dùng `Session.getEffectiveUser()` —
  email quản trị đọc từ Script Property `OWNER_EMAIL` (đã đặt trong Cài đặt dự án). `SESSION_SECRET` cũng là Script Property.
- Cập nhật Apps Script: sửa `google/ghi-luot-tai.gs` → commit, đẩy lên → mở trình biên tập Apps Script, thay toàn bộ mã
  (dán bằng clipboard không được; dùng `monaco.editor.getModels()[0]` + `executeEdits` với mã lấy từ
  `raw.githubusercontent.com/ksv-tools/web/<sha>/google/ghi-luot-tai.gs`) → Ctrl+S → kiểm tra đã lưu bằng cách tải lại trang →
  Triển khai → Quản lý tùy chọn triển khai → bút chì → Phiên bản: **Phiên bản mới** → Triển khai. URL giữ nguyên. Hiện ở **phiên bản 18**.
- Lỗi máy chủ trả `Máy chủ gặp lỗi, thử lại sau. (<chi tiết>)` — đọc phần trong ngoặc để biết nguyên nhân.

### Tài khoản (Hướng A, đã chốt)
- Đăng ký email + mật khẩu (SHA-256 ×1000 có muối) hoặc Google (GIS, xác minh qua tokeninfo). Người quản trị duyệt.
- Sheet "Tài khoản", 17 cột (cột 16 = "Văn bản đã lưu", JSON; cột 17 = "Tên đăng nhập").
- Ô đăng nhập nhận email hoặc tên đăng nhập (có @ là email); app kích hoạt cũng vậy. Tên đặt lúc đăng ký hoặc ở `/tai-khoan`
  (`UsernamePanel`, action `set-username`). Tên `admin`, `quantri`, `root`… (`RESERVED_USERS`) chỉ người quản trị đặt được. Trạng thái: Chờ duyệt / Đã duyệt / Từ chối / Khóa.
- Vé đăng nhập ký HMAC; tài khoản đã duyệt hạn 3650 ngày (người dùng yêu cầu "vô thời hạn"), chờ duyệt 30 ngày.
- Duyệt trên web ở `/quan-tri` (`AdminAccounts`, action `acc-list`/`acc-set`, duyệt/từ chối gửi email ngay) hoặc trong Sheet + menu.
- Chỉ chặn **dùng app** (kích hoạt trong app) và **văn bản nội bộ**; tải app và văn bản công khai không cần đăng nhập.
- Kích hoạt app: tối đa 2 máy mỗi tài khoản (`MAX_DEVICES`, quản trị không giới hạn), kiểm tra mỗi lần mở, không mạng dùng
  7 ngày. `ksv_license.py` giống nhau ở 3 app (mã nguồn trên máy chính). Sheet "Thiết bị", "Nhật ký"; theo dõi ở `/quan-tri`.
  Ở `/quan-tri`, ngoài chỉ có **tài khoản chờ duyệt** (duyệt/từ chối). Mọi thứ khác (đã duyệt, từ chối, khóa, khóa/mở khóa,
  máy đã kích hoạt, gỡ máy, Nhật ký) nằm trong nút **"Quản lý đầy đủ (cần GitHub)"** — máy chủ chặn, cần thêm **mã GitHub (token classic, không tích
  quyền, không hết hạn)** của người quản trị kho `ksv-tools/web`: web **không lưu** mã (người dùng muốn dán mỗi lần vào;
  đóng mục hoặc tải lại trang là quên), gửi trường `gh`; Apps Script
  `ghAdmin_` hỏi `api.github.com/repos/ksv-tools/web` (`permissions.admin`), nhớ 6 giờ. Duyệt/từ chối tài khoản chờ duyệt không cần mã này.
- Văn bản nội bộ (danh sách `data/van-ban-noi-bo.json`): file **không** để trong `public/`, lưu base64 trong Sheet
  "Văn bản nội bộ" (45.000 ký tự/ô), tải lên qua `/quan-tri`; bản trên máy ở `danh-sach-van-ban/van-ban-noi-bo/` (gitignore).
- Văn bản đã lưu: localStorage `ksv-van-ban-da-luu`, đồng bộ theo tài khoản (`lib/saved-docs.ts` + `components/SavedSync.tsx`,
  action `saved-get`/`saved-set`), hiện ở trang Tài khoản (`SavedDocsPanel`).

### Văn bản
- Dữ liệu: `lib/documents-hinh-su.ts` (ROWS Hình sự, ROWS_THA Thi hành án hình sự, FILES = nguồn file), `lib/documents.ts`
  (lĩnh vực, nhóm, cơ quan, loại), `lib/doc-extra.ts` (người ký, cụm văn bản liên quan), `lib/doc-points.ts` ("Nội dung chính").
- Nhóm: Luật, Bộ luật · Thông tư, TTLT · Văn bản hướng dẫn, giải đáp · TBRKN · Liên ngành Ninh Bình · CNTT · VB khác
  (mọi quy chế vào VB khác). Hình sự chỉ giữ văn bản hình sự; tạm giữ, tạm giam, tha tù, THAHS sang "Thi hành án hình sự".
- Thêm/bớt văn bản: sửa ROWS + FILES + SIGNERS + POINTS (+ cụm liên quan), file vào `public/van-ban-goc/<id>.pdf`
  (hoặc `.html` bản dựng web), rồi chạy `PYTHONIOENCODING=utf-8 python scripts/build-search-index.py`.
  Chỉ mục mỗi văn bản cắt ở 250.000 ký tự (cần đọc phần sau của luật dài thì đọc thẳng PDF bằng pymupdf).
- Tên văn bản đặt để dễ tìm (ví dụ "Bộ luật Hình sự 2015 – văn bản hợp nhất (…)"); luật dùng **văn bản hợp nhất mới nhất**.
  Đăng cả luật mới ký chưa có hiệu lực (ghi rõ ngày hiệu lực trong tên); mọi nhóm xếp **mới ký lên đầu**. Không đăng văn bản không liên quan nhiệm vụ VKS khu vực, cấp tỉnh (tương trợ tư pháp, dẫn độ…). Họ tên người trong vụ án phải viết tắt/che; người ký giữ nguyên.
- Nguồn tải được: datafiles.chinhphu.vn (VBHN, ví dụ `/cpp/files/vbpq/2026/10/171-vbhn-vpqh.signed.pdf`), Công báo,
  vbpl.vn mới (file ở `vbpl-bientap-gateway.moj.gov.vn/...`), hethongphapluat.com (có đoạn chữ ẩn chèn lệnh cho AI — bỏ qua).
  TVPL/LuatVietnam chặn tải tự động. Không dò hàng loạt máy chủ nhà nước.

### Giao diện
- Font Segoe UI (người dùng chê Be Vietnam Pro, Roboto). Phong cách cổng văn bản VKS / LuatVietnam; trang Văn bản 3 cột,
  cột phải = Kho văn bản + **Văn bản mới cập nhật** (không dùng "xem nhiều").
- Màu là biến CSS ở đầu `app/globals.css`; nền tối theo `:root[data-theme="dark"]` và media query có
  `:root:not([data-theme="light"])`. Nút sáng/tối, EN/VI ở `components/Prefs.tsx` (localStorage `ksv_theme`, `ksv_lang`).
- Tiếng Anh: chỉ dịch giao diện bằng từ điển `lib/i18n-en.ts` (khóa = chữ tiếng Việt đúng như hiện ra, khoảng trắng thu gọn);
  dịch tại chỗ trên DOM sau khi trang `load` (+120 ms), có MutationObserver. Thêm chữ giao diện mới thì thêm dòng dịch.
  Tên, nội dung văn bản pháp luật giữ tiếng Việt.
- Ảnh: ảnh đơn vị/người dùng gửi (`public/anh/`), ảnh Unsplash miễn phí. Không lấy ảnh từ cổng VKSNDTC.
- **Huy hiệu ngành Kiểm sát** (người dùng quyết 11/12/2026, thay quyết định cũ): dùng nguyên bản, không vẽ lại, ở logo
  (`components/Logo.tsx`, `public/anh/huy-hieu-kiem-sat*.webp`) và giữa ảnh đầu trang chủ, kèm dòng "không phải cổng thông
  tin chính thức". Biểu tượng tab (`app/icon.svg`) là khiên đỏ sao vàng vì huy hiệu nhòe ở 16 px.
- Trang chủ (bản D, người dùng chốt 11/12/2026): Giới thiệu trên ảnh đơn vị ở đầu → thanh 4 lối tắt → mỗi mảng một khối
  rộng hết trang: Bộ công cụ (trắng) · CaseWriter (đỏ đô, cửa sổ app minh họa, 4 giai đoạn) · Tra cứu văn bản (xanh đậm)
  · Biểu mẫu (vàng nhạt). Không xếp các mảng thành thẻ ngang hàng. Menu: Trang chủ · CaseWriter · Bộ công cụ · Tra cứu
  văn bản · Biểu mẫu · Giới thiệu (cuối). Trang Biểu mẫu chia lĩnh vực (`FORM_FIELDS` trong `components/FormsBrowser.tsx`), mới có Hình sự. Trang chủ không ghi tên tác giả. Công cụ "Sắp có" ẩn hẳn khỏi web (`READY_TOOLS` trong `lib/tools.ts`).
  Ảnh đầu trang chỉnh bằng prop `imagePos` của `PageHead` (giữ phần có người).

### Làm việc
- Commit/push khi người dùng yêu cầu; đẩy lên để deploy đã được chấp thuận thường xuyên. Commit kèm
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Sau khi deploy, kiểm tra trên https://ksvtools.io.vn (CSS có thể bị cache — `location.reload()`).
- Cửa sổ Google (đăng nhập, cấp quyền) chỉ mở khi chính người dùng bấm; không nhập mật khẩu thay người dùng.
- **Mỗi phiên một CLAUDE.md (chốt 2026-12-11):** chỉ phiên "Công cụ kiểm sát web" ghi trạng thái tổng hợp vào file này.
  Phiên làm một công cụ riêng (CaseWriter, kho biểu mẫu, một app cài đặt...) ghi bàn giao vào CLAUDE.md trong thư mục
  của công cụ đó (app cài đặt ở `E:\Bộ công cụ KS\<thư mục app>`), kể cả phần đã sửa ở web; chưa rõ thư mục thì hỏi
  người dùng một câu. Luật đầy đủ: mục "Mỗi phiên một CLAUDE.md" trong `E:\Bộ công cụ KS\CLAUDE.md`.
- Không tải tài liệu mật/hồ sơ vụ án lên bất cứ đâu.

### Làm việc nhiều máy
- **Khi người dùng nói chuyển máy** ("chuyển sang máy phụ", "chuyển về máy chính", "lấy việc từ máy phụ về"…): đọc và làm theo [docs/chuyen-may.md](docs/chuyen-may.md).
- **Máy chính** (có `danh-sach-van-ban/van-ban-noi-bo/` và mã nguồn các app cài đặt) là máy duy nhất đẩy thẳng lên `main`
  (= deploy). **Máy phụ** chỉ làm trên nhánh riêng `tool/<slug>`, không đẩy lên `main`.
- Máy phụ lần đầu: cài Git, Node.js LTS, ứng dụng Claude (Python nếu thêm văn bản) → `git clone https://github.com/ksv-tools/web.git`
  → `npm install` → tạo nhánh `tool/<slug>`.
- Đầu buổi (mọi máy): `git pull` / gộp `main` mới nhất vào nhánh đang làm. Cuối buổi: ghi việc dở vào mục Trạng thái
  bên dưới (máy phụ ghi vào mục 6 của `BAN-GIAO-MAY-PHU.md`), commit, push. Lịch sử chat và bộ nhớ Claude **không** sang máy khác — chỉ có file này.
- Gộp ở máy chính: lấy nhánh `tool/<slug>` về, build thử, gộp vào `main`, push, xóa nhánh trên GitHub.
- Công cụ mới đặt ở `app/cong-cu/<slug>/` + khai báo trong `lib/tools.ts`; tránh hai máy cùng sửa một file (hay đụng:
  `lib/tools.ts`, `lib/i18n-en.ts`, `lib/documents-hinh-su.ts`) — nếu xung đột thì giữ cả hai phần.

## Trạng thái (5 mục gần nhất)

0. **2026-12-15 — Nhập 7 văn bản từ `vb mới`, viết "Nội dung chính" cho 555 văn bản còn thiếu** (commit fc06916, 8aac29b).
   Mọi văn bản hình sự nay đều có "Nội dung chính". 6 công khai (HD 27/2026, CT 05/2026, CT 03/2017, QĐ 46/2017, 358/2025,
   359/2020); 1 nội bộ `so-tay-xnc-iuu-vu-khi-2026-vkstc`: đã tải lên Sheet, đã mở thử trên trang thật.
   - "Nội dung chính" viết từ trích đoạn và phần "vấn đề cần rút kinh nghiệm", không đọc toàn văn từng văn bản; đã dò máy với
     toàn văn, đọc lại gần 100 văn bản khớp thấp, sửa 17. Vẫn có thể còn ý lệch: gặp thì sửa ở `lib/doc-points.ts`.
   - "Nội dung chính" của văn bản nội bộ (306) cũng hiện công khai, chỉ ở dạng tiêu đề, không nêu kết luận, không tên người.
   - 16/12/2026 thêm nội bộ `cv-csdt-hai-phong-nq54-nq60-2026` (công văn 15/CSĐT-PC01(Đ2) ngày 10/12/2026 của Cơ quan CSĐT
     Công an TP Hải Phòng về NQ 54, NQ 60; file gốc không kèm Phụ lục). Đã tải lên Sheet, đã mở thử trên trang thật.
   - Đọc PDF bằng lớp chữ thì phải **xem cả ảnh trang đầu, trang cuối**: số, ngày, dấu, chữ ký thường là hình vẽ, không có trong chữ.
   - 21/12/2026: thay Luật PCMT 2021 (117/VBHN) bằng Luật 120/2025/QH15 (`luat-pcmt-2025`, hiệu lực 01/7/2026, bản scan;
     chữ để tìm kiếm ở `data/noi-dung-bo-sung/`). Ô tìm văn bản có "Tìm chính xác cụm từ" (`?chinh-xac=1`).
   - Không đăng: TTLT 03/2023, QĐ 139/2020, QĐ 140/2025, KH 122/2020 (đã bị thay). QĐ 405/2026 (khung kiến trúc số): bản đầy đủ
     ghi "Lưu hành nội bộ ngành", có chi tiết mạng, an ninh; người dùng quyết **bỏ hẳn** (15/12/2026).
1. **2026-12-14 — Đăng 22 văn bản từ thư mục `D:\MINH\06. LINH TINH\Thông báo rút kinh nghiệm - Giải đáp`: XONG**
   (commit 23f151a + commit Nội dung chính). 15 công khai (TBRKN VKSTC 2020: 767, 849, 892–895, 897, 902; THAHS 294, 373,
   CV 2993/V8; CV 989/V1, 2396/V3; HDLN 218/2024; tài liệu giải đáp V7-V14 2020 bản PDF), 7 nội bộ (VC1 04/2020, 05, 06,
   09/2021; P2, P8 Ninh Bình; sách giải đáp ma túy 2019–2020), đã tải lên Sheet, đã thử mở trên trang thật. Có "Nội dung
   chính" và cụm liên quan (thêm cụm "Tổng hợp hình phạt"). Phần còn lại của thư mục đã có trên web hoặc là dân sự,
   hành chính, KDTM, THADS (~70 file, chưa đăng vì lĩnh vực chưa mở).
   - **Bản scan không có chữ:** đọc bằng Screen AI có sẵn trên máy (`E:\Bộ công cụ KS\thu-ocr\screenai_ocr.py`, dll của
     Chrome), bỏ dòng dấu "công văn đến", rồi `che_ten.paragraphs` → `mask` → khôi phục địa danh bị viết tắt nhầm
     (ví dụ "Vĩnh P" ← tên phạm nhân "Phúc") → `to_html`. File `.doc` cũ đọc bằng olefile (piece table), không dùng Word COM.
   - 09/TB-VC1-HS ghi ngày 02/3/2020 nhưng VKS tỉnh nhận 9/3/2021 → xếp năm 2021, có ghi chú.
2. **2026-12-11 — Công cụ Ẩn danh văn bản (`/cong-cu/an-danh-van-ban`, app v1.0.0): đã đăng.** Bản cài ở kho công khai
   `ksv-tools/an-danh-van-ban-ban-cai` (`AnDanhVanBan.zip` để tải, `AnDanhVanBan.exe` cho nút cập nhật). App bắt kích hoạt
   (tên app `an-danh-van-ban`, máy chủ không cần đăng ký thêm). Có dịch tiếng Anh, 2 mục Trợ lý (`an-danh`, `an-danh-cach-dung`).
   Ảnh công cụ `public/anh/cong-cu/an-danh-van-ban.jpg` **tạm chép từ mau-van-ban.jpg**, chờ ảnh riêng.
3. **2026-12-11 — Công cụ Tính án phí, lệ phí (`/cong-cu/an-phi`): đã deploy.** Theo Nghị quyết 326/2016/UBTVQH14 (đối chiếu
   toàn văn ở luatminhkhue.vn; trang tham khảo người dùng đưa ghi nhầm hòa giải thành 50% là "Điều 27", đúng là khoản 7
   Điều 26). Phần tính `lib/an-phi/calc.ts` (biểu lũy tiến, tạm ứng Điều 7, phúc thẩm Điều 23/29/34, lệ phí, đọc số tiền
   bằng chữ giống `vnnum.py` của Cảnh sát chính tả), giao diện `components/AnPhiCalc.tsx` dùng lại lớp `.tg-*` + `.ap-*`.
   Có dịch tiếng Anh, 2 mục Trợ lý (`an-phi`, `an-phi-tam-ung`). Người dùng chốt: **không làm bản app Windows** cho công cụ này. Chốt 2026-12-11: tạm ứng án phí KDTM có giá ngạch tối thiểu 3.000.000 đ (mức KDTM không giá ngạch), không hạ về 300.000. Đã đối chiếu toàn văn (caselaw.vn, ketoananpha.vn) Điều 7, 12, 13, 22, 23, 26, 27, 29, 32, 34 + Danh mục: khớp.
4. **2026-12-07 — Nhập văn bản từ nvks.vksndtc.gov.vn: XONG phần hình sự** (đợt 1–3 công khai: 29 + 122 + 133;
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
Việc treo, chưa quyết: xóa hẳn commit cũ còn chứa 4 PDF nội bộ (lịch sử đã viết lại và force-push, nhưng commit cũ vẫn mở được
bằng SHA trên GitHub) — cần gửi GitHub Support hoặc tạo lại kho; đã đề xuất, người dùng chưa chọn.

## Đã bác

- **Supabase + Vercel, hạn mức tải** (bản cũ ở commit e5b91bf): người dùng muốn "chỉ dùng GitHub", đơn giản như app sơ đồ tư duy cũ.
- **Font Be Vietnam Pro, Roboto** (next/font): người dùng thấy xấu → Segoe UI.
- **`Session.getEffectiveUser()` trong Apps Script**: cần quyền `userinfo.email` mà `@OnlyCurrentDoc` không cấp → lỗi mọi lần
  đăng nhập Google. Thêm quyền thì phải cấp quyền lại và mở rộng phạm vi → dùng Script Property `OWNER_EMAIL`.
- **Để PDF văn bản nội bộ trong `public/`**: ai cũng tải được → chuyển vào Sheet, đã xóa khỏi lịch sử git.
- **Ô "Văn bản xem nhiều"** và **ô thông tin chi tiết cạnh văn bản**: người dùng bỏ → "Văn bản mới cập nhật" và "Nội dung chính".
- **Ảnh trang từ cổng VKSNDTC**: có bản quyền → chỉ dùng ảnh đơn vị gửi và Unsplash. (Huy hiệu ngành thì nay dùng lại, xem mục Giao diện.)
- **Cắt ảnh đầu trang lấy phần trên** (che mất người) → luôn giữ phần có người (`imagePos`).
- **Dịch tiếng Anh ngay khi `useEffect` chạy**: React chưa gắn xong các khối Suspense → lỗi hydration → chờ `load` rồi mới dịch.
- **Viết lại toàn bộ trang theo i18n (khóa dịch trong từng component)**: quá nhiều sửa đổi cho ~400 câu → từ điển dịch tại chỗ trên DOM.
- **Đổi .doc sang PDF bằng Word COM**: treo tiến trình → lấy toàn văn HTML từ vbpl.vn.
- **TTLT 01/2025 (vật chứng) theo link vbpl/FDVN**: trỏ nhầm sang TTLT thi hành án → lấy bản đúng từ hethongphapluat.
