# Chuyển việc giữa máy chính và máy phụ

> Người dùng chỉ cần nói một trong các câu ở mục 1. Claude đọc file này và **tự làm hết** các bước tương ứng,
> xong thì báo lại ngắn gọn bằng tiếng Việt (đã làm gì, máy kia cần gõ câu gì).
> Code đi qua GitHub; lịch sử chat và bộ nhớ Claude **không** sang máy khác — chỉ có những gì ghi vào file.

## 1. Câu người dùng sẽ nói

| Người dùng nói | Đang ở máy | Claude làm |
|---|---|---|
| "Chuẩn bị chuyển sang máy phụ" | chính | mục 2 |
| "Bắt đầu ở máy phụ" / "làm tiếp" | phụ | mục 3 |
| "Chuẩn bị chuyển về máy chính" / "nghỉ" | phụ | mục 4 |
| "Lấy việc từ máy phụ về" / "gộp nhánh tool/…" | chính | mục 5 |
| "Cài máy phụ mới" | — | mục 6 |

Biết mình đang ở máy nào: máy chính có thư mục `danh-sach-van-ban/van-ban-noi-bo/` và làm trên `main`;
máy phụ làm trên nhánh `tool/<slug>`. Không chắc thì hỏi người dùng.

## 2. Máy chính → chuẩn bị chuyển sang máy phụ
1. `git status`: còn gì sửa dở thì hỏi người dùng có commit không (không tự commit việc của phiên khác).
2. Hỏi (nếu chưa rõ) máy phụ sẽ làm việc gì → chọn `slug` (xem `lib/tools.ts`).
3. Ghi vào **mục 6 (Nhật ký máy phụ)** của `BAN-GIAO-MAY-PHU.md` một mục mới trên cùng: ngày, việc giao cho máy phụ,
   căn cứ/quy định đã có, file liên quan, điều cần tránh.
4. Commit + push `main`.
5. Báo người dùng câu để gõ ở máy phụ: *"Bắt đầu ở máy phụ: lấy code mới, làm việc <slug> theo BAN-GIAO-MAY-PHU.md."*
   Máy phụ chưa cài → gửi file `scripts/cai-may-phu.cmd` (bấm đúp để chạy).

## 3. Máy phụ → bắt đầu / làm tiếp
1. `git fetch origin`.
2. Đúng nhánh `tool/<slug>` chưa có → `git checkout -b tool/<slug> origin/main`; đã có → checkout rồi `git merge origin/main`.
3. Đọc `BAN-GIAO-MAY-PHU.md` (nhất là mục 6) và CLAUDE.md.
4. `npm install` nếu `package.json` đổi; chạy `npm run dev` để thử.
5. Tóm tắt cho người dùng: việc đang dở, bước sẽ làm → làm tiếp.

## 4. Máy phụ → chuẩn bị chuyển về máy chính
1. Build thử: `MSYS_NO_PATHCONV=1 BASE_PATH=/ npx next build` (Git Bash). Lỗi thì sửa, hoặc ghi rõ lỗi vào nhật ký.
2. Ghi mục mới trên cùng ở **mục 6** của `BAN-GIAO-MAY-PHU.md`: ngày, đã làm, còn dở, bước tiếp, công cụ đã xong chưa,
   chỗ máy chính cần làm (ví dụ Apps Script, ảnh thẻ, dịch tiếng Anh).
3. Commit (kèm `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`) + `git push -u origin tool/<slug>`.
   **Không** đẩy lên `main`.
4. Báo người dùng câu để gõ ở máy chính: *"Lấy việc từ máy phụ về: nhánh tool/<slug>."*

## 5. Máy chính → lấy việc từ máy phụ về
1. `git fetch origin`; đọc mục 6 của `BAN-GIAO-MAY-PHU.md` trên nhánh đó (`git show origin/tool/<slug>:BAN-GIAO-MAY-PHU.md`).
2. Xem thay đổi: `git log main..origin/tool/<slug>`, `git diff main...origin/tool/<slug> --stat`.
   Kiểm tra không có thông tin riêng, khóa API, dữ liệu vụ án (kho công khai).
3. **Công cụ chưa xong** → chỉ báo người dùng tiến độ; muốn làm tiếp ở máy chính thì `git checkout tool/<slug>` và làm trên nhánh đó.
4. **Công cụ xong** → `git merge origin/tool/<slug>` vào `main` (xung đột thì giữ cả hai phần), build thử, chạy `npm run dev`
   xem trang. Chuyển nội dung nhật ký máy phụ thành một mục trong **Trạng thái** của CLAUDE.md.
5. Hỏi người dùng rồi push `main` (= deploy) → kiểm tra trên https://ksvtools.io.vn → xóa nhánh: `git push origin --delete tool/<slug>`.

## 6. Cài máy phụ mới
Gửi người dùng file `scripts/cai-may-phu.cmd`. Bấm đúp sẽ cài Git, Node.js, ứng dụng Claude, tải code, tạo nhánh và
chép sẵn câu mở đầu. Sau đó: mở Claude → tab Code → chọn thư mục vừa tạo → Ctrl+V → gửi.

## Luật luôn giữ
- Máy phụ không bao giờ đẩy lên `main`; không làm cùng một công cụ ở hai máy một lúc.
- Không chép thư mục code bằng USB (nặng `node_modules`, lẫn bản); không đưa file lịch sử chat (`.claude/…`) lên GitHub.
- Muốn cuộc trò chuyện dùng chung thật sự giữa các máy → dùng phiên đám mây claude.ai/code (không có văn bản nội bộ).
