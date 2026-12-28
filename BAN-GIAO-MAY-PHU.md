# Bàn giao cho MÁY PHỤ — KSV Tools

> Claude ở máy phụ: đọc hết file này, rồi đọc **CLAUDE.md** (luật dự án đầy đủ). Trao đổi bằng tiếng Việt, ngắn, rõ việc đã làm.
> Người dùng là kiểm sát viên, **không phải lập trình viên**: tự lo các lệnh git, npm; chỉ hỏi khi cần người dùng quyết định.

## 1. Dự án là gì
- Web "Tiện ích số cho Kiểm sát viên" tại https://ksvtools.io.vn, kho công khai `ksv-tools/web`.
- Next.js 16, trang tĩnh, tự deploy lên GitHub Pages **mỗi lần có code mới trên `main`**.
- Hai phần chính: **Văn bản** (kho văn bản pháp luật) và **Công cụ** (`app/cong-cu/<slug>/`, danh sách ở `lib/tools.ts`).
- "Máy chủ" là Apps Script trong Google Sheet của người quản trị (`google/ghi-luot-tai.gs`) — **máy phụ không sửa file này**;
  cần đổi thì ghi vào phần bàn giao để máy chính làm (máy chính mới có quyền cập nhật Apps Script).

## 2. Vai trò của máy phụ
| | Máy chính | Máy phụ (máy này) |
|---|---|---|
| Đẩy lên `main` (= cập nhật web thật) | Có | **Không bao giờ** |
| Làm việc trên | `main` | nhánh riêng `tool/<slug>` |
| Văn bản nội bộ `danh-sach-van-ban/van-ban-noi-bo/` | Có | Không có (cố ý) |
| Mã nguồn các app cài đặt (Tách hồ sơ, XMindHoSo, PDF→Word) | Có | Không có |
| Cập nhật Apps Script, duyệt tài khoản | Có | Không |

Việc hợp với máy phụ: **công cụ chạy trên trình duyệt** (thay ô "Sắp có" trong `lib/tools.ts` bằng trang thật), sửa giao diện,
thêm văn bản công khai.

## 3. Mỗi buổi làm việc
**Đầu buổi**
1. `git fetch` rồi gộp `origin/main` vào nhánh đang làm (máy chính có thể đã cập nhật).
2. Đọc mục **Trạng thái** trong CLAUDE.md và mục 6 dưới đây để biết việc đang dở.
3. Chạy thử: `npm run dev` (cổng 3100).

**Cuối buổi** (kể cả khi chưa xong)
1. Kiểm tra build: `npx next build` (Git Bash: `MSYS_NO_PATHCONV=1 BASE_PATH=/ npx next build`).
2. Ghi vào mục 6 của file này: ngày, đã làm gì, còn dở gì, bước tiếp theo.
3. Commit (kèm `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`) và `git push` **nhánh này**.
4. Báo người dùng: "Đã đẩy nhánh `tool/<slug>`. Khi xong hẳn, bảo máy chính gộp vào web."

**Khi công cụ xong hẳn** → người dùng sang máy chính gõ:
*"Lấy nhánh tool/<slug> về, kiểm tra, gộp vào main rồi đẩy lên."*

## 4. Làm một công cụ mới — khung chuẩn
- Trang: `app/cong-cu/<slug>/page.tsx` (xem mẫu `app/cong-cu/chuyen-pdf-sang-word/truc-tuyen/` cho công cụ chạy trên web).
- Khai báo: sửa mục có `slug: "<slug>"` trong `lib/tools.ts` (bỏ trạng thái "Sắp có").
- Phần xử lý để trong `lib/<slug>/` hoặc `components/`. Chạy hoàn toàn trên trình duyệt, **không gửi dữ liệu vụ án đi đâu**.
- Chữ giao diện mới → thêm dòng dịch vào `lib/i18n-en.ts` (khóa = đúng chữ tiếng Việt hiện ra).
- Màu dùng biến CSS trong `app/globals.css` (có chế độ tối). Font Segoe UI. Ảnh: chỉ Unsplash hoặc ảnh người dùng gửi.
- Căn cứ pháp luật: dùng **văn bản hợp nhất mới nhất**, ghi rõ điều luật trên trang.

## 5. Không được làm
- Không đẩy lên `main`, không sửa lịch sử git (rebase/force-push) trên `main`.
- Không ghi email, tên người đăng ký, mã dự án Apps Script, khóa API vào file nào (kho **công khai**).
- Không đưa tài liệu mật, hồ sơ vụ án, văn bản nội bộ vào kho hay tải lên bất cứ đâu.
- Không nhập mật khẩu thay người dùng; cửa sổ đăng nhập Google/GitHub để người dùng tự bấm.
- Tránh sửa cùng lúc với máy chính các file hay đụng: `lib/tools.ts`, `lib/i18n-en.ts`, `lib/documents-hinh-su.ts`,
  `CLAUDE.md`. Gặp xung đột thì giữ cả hai phần.
- Không sửa mục Trạng thái của CLAUDE.md từ máy phụ — ghi vào mục 6 dưới đây; máy chính chuyển vào CLAUDE.md khi gộp.

## 6. Nhật ký máy phụ (ghi mới nhất lên đầu)

### 2026-12-28 — App "Hỗ trợ Phiếu kiểm sát Thi hành án Hình sự" (`/cong-cu/ks-thahs`): đã đăng thẳng lên `main` theo lệnh người dùng
- Người dùng bảo đẩy thẳng từ máy phụ, không đăng nhập GitHub trên trình duyệt (tài khoản Chrome máy phụ không thuộc ksv-tools)
  -> bản cài để NGAY TRÊN WEB: `public/tai/ks-thahs/KS-THAHS.zip` (~63 MB, phải < 100 MB), không qua GitHub Releases.
- `lib/release.ts`: thêm `LOCAL_RELEASES` (file, version, ngày, dung lượng, `kichHoat`); `downloadUrl`/`latestRelease` ưu tiên mục này.
  `components/DownloadPanel.tsx`: `kichHoat: false` thì không hiện dòng kích hoạt/mã kích hoạt.
- App KS-THAHS (mã nguồn: OneDrive `New folder\KS-THAHS\`, đóng gói `KS-THAHS.spec`) CHƯA có `ksv_license` -> máy chính nên thêm
  kích hoạt, rồi chuyển bản cài sang kho `ksv-tools/ks-thahs-ban-cai` (Releases) và xóa file zip khỏi `public/` cho kho nhẹ.
- Ảnh thẻ `public/anh/cong-cu/ks-thahs.jpg` tạm chép từ `canh-sat-chinh-ta.jpg`. Chưa thêm dòng dịch tiếng Anh.

### 2026-11-30 — Công cụ "Tính thời hạn tạm giam" (nhánh `tool/thoi-han-tam-giam`): xong, chờ máy chính gộp
- Người dùng chọn làm công cụ riêng `thoi-han-tam-giam` (không thay ô "Sắp có" `thoi-han-to-tung`, ô đó vẫn để nguyên).
- Trang `app/cong-cu/thoi-han-tam-giam/page.tsx`, giao diện `components/DetentionCalc.tsx`, phần tính `lib/thoi-han-tam-giam/calc.ts`.
  Khai báo trong `lib/tools.ts` (đặt trước `thoi-han-to-tung`, `status: "ready"`, `kind: "web"`), thêm dòng dịch trong
  `lib/i18n-en.ts`, CSS `.tg-*` ở cuối `app/globals.css`. Ảnh thẻ `public/anh/cong-cu/thoi-han-tam-giam.jpg` tạm chép từ
  ảnh `thoi-han-to-tung.jpg`, thay ảnh Unsplash khác nếu người dùng muốn.
- Hai ô theo đúng trang tính cũ người dùng quen dùng: (1) ngày bắt đầu + thời hạn (tháng, ngày) − ngày tạm giữ → ngày kết thúc;
  (2) ngày bắt đầu + ngày kết thúc → số ngày (cộng ngày tạm giữ nếu có). Kết quả: thứ trong tuần, hạn chót đề nghị gia hạn
  (−10 ngày, Đ.173), số ngày còn lại, cảnh báo ngày nghỉ, **câu ghi vào lệnh** đúng dạng mẫu lệnh + nút Sao chép.
  Ô ngày gõ liền số (`03072026` → `03/07/2026`). Cách tính theo Đ.134: 1 tháng = 30 ngày, ngày bắt đầu là ngày thứ nhất, không lùi ngày nghỉ.
- Đã thử: lệnh mẫu 03/07/2026, 4 tháng, trừ 9 ngày tạm giữ → 03 tháng 21 ngày, đến 21/10/2026 (khớp lệnh thật);
  01/11/2020 → 06/12/2020 = 36 ngày. `tsc --noEmit` và `next build` (BASE_PATH=/) đều qua.
- `next build` tự sinh file `AGENTS.md` ở gốc kho — không commit, máy chính xem có cần thêm vào `.gitignore` không.
- Người dùng bảo gộp luôn từ máy phụ: đã gộp vào `main`, đẩy lên (deploy) và xóa nhánh trên GitHub, cùng ngày.
  Đã chuyển mục này vào Trạng thái của CLAUDE.md.

### 2026-11-30 — Bàn giao lần đầu (viết từ máy chính)
- Máy phụ mới cài, chưa làm gì.
- Việc gợi ý đầu tiên: **công cụ "Tính thời hạn tố tụng"** (slug `thoi-han-to-tung`, đã có ô trong `lib/tools.ts`).
  Các quy định BLTTHS đã đối chiếu sẵn (Đ.134, 118, 147, 172, 173, 240–241, 277–278) nằm ở mục Trạng thái trong CLAUDE.md —
  dùng đúng các số đó, không tự đoán. Hỏi người dùng trước khi bắt đầu nếu họ chưa nói rõ muốn làm công cụ nào.
- Các ô "Sắp có" khác: `tong-hop-hinh-phat`, `an-phi`, `thoi-hieu`, `mau-van-ban`.
