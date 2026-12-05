# Trợ lý KSV — ghi chú riêng

Nút "Hỏi trợ lý" góc phải dưới mọi trang. File này nạp tự động khi làm việc trong `lib/tro-ly/`;
CLAUDE.md gốc chỉ giữ một dòng trỏ về đây. Kho công khai: không ghi khóa API, email, mã dự án vào đây.

## Thành phần
- `components/Assistant.tsx` — khung hỏi đáp (gắn ở `app/layout.tsx`, trong `AuthProvider`), CSS `.ast-*` cuối `app/globals.css`.
- `lib/tro-ly/kien-thuc.ts` — kho câu hỏi (~50 mục: `q`, `keys` không dấu, `a`, `links`, `pages`; `PAGE_TIPS` = gợi ý theo trang).
  Sửa nội dung trang/công cụ thì sửa mục tương ứng ở đây.
- `lib/tro-ly/tim.ts` — bộ tìm (bỏ dấu, viết tắt mk/tk/vb…, chấm điểm; `SURE`=3 trả lời thẳng, `MAYBE`=2 đưa 3 câu gần đúng).
- `lib/tro-ly/ngu-canh.ts` + `app/tro-ly-ngu-canh.json/route.ts` — tài liệu nền cho AI, dựng lúc build thành
  `/tro-ly-ngu-canh.json` (mỗi mục kho câu hỏi, mỗi văn bản = một mảnh; ~88 KB).
- `lib/tro-ly/loc.ts` — **lọc trước** (RAG đơn giản): trình duyệt tải file trên một lần, chấm điểm theo từ trong câu hỏi
  (+ câu hỏi trước), gửi tối đa 4 mục hướng dẫn + 8 văn bản, ≤ 12.000 ký tự, ở trường `ctx`. Không tốn tiền, tiết kiệm token.
- Apps Script (`google/ghi-luot-tai.gs`, mục "Trợ lý KSV"): `askLog_` (action `tro-ly-log`), `askAi_` (action `tro-ly-ai`).

## Giai đoạn
1. **Tra cứu, không AI** (đã deploy 05/12, commit 2007072, 366707e; Apps Script v12). Câu chưa trả lời được và nút
   "Chưa đúng ý?" ghi vào Sheet **"Hỏi trợ lý"** (không ghi ai hỏi).
2. **AI trả lời tự do — đã deploy 05/12 (commit 182cf5e … ad1d0b3), Apps Script phiên bản 16.** Chỉ tài khoản **đã duyệt**. Khi kho câu hỏi không có câu trả lời
   chắc chắn — hoặc câu hỏi **tìm văn bản cụ thể** (`DOC_WORDS`: văn bản, thông tư, nghị quyết, điều N…; trừ các mục hướng dẫn
   cách tìm/lưu/tải văn bản) — web gọi `tro-ly-ai` với câu hỏi + tối đa 6 lượt trước + `ctx` (đã lọc). Apps Script (`askAi_`) gọi
   **Gemini** (`callGemini_`, generateContent, `thinkingLevel: low`, an toàn `BLOCK_ONLY_HIGH`) hoặc **Claude**
   (`callClaude_`, Messages API), UrlFetchApp, không cần cấp quyền mới. Câu hỏi AI ghi vào "Hỏi trợ lý" loại "hỏi AI"
   (không ghi ai hỏi). Người dùng chọn **Gemini miễn phí trước**, Claude Haiku trả trước sau.
   Thuộc tính tập lệnh (Cài đặt dự án → Thuộc tính tập lệnh) — người dùng tự tạo khóa và tự dán, Claude không nhập khóa thay:
   - `AI_PROVIDER` = `gemini` (mặc định) hoặc `claude`.
   - `GEMINI_API_KEY` (aistudio.google.com → Get API key; bản miễn phí Google được dùng câu hỏi để cải tiến sản phẩm)
     hoặc `ANTHROPIC_API_KEY`.
   - `AI_MODEL` (mã mặc định `gemini-3.8-flash` / `claude-haiku-5-5`). **Đang đặt `gemini-3.6-flash`**: đo 05/12 bản miễn phí
     `gemini-3.8-flash` mất 100–200 giây/câu (không dùng được); `gemini-3.5-flash-lite` 4 giây nhưng sai luật (tạm giam
     tội nghiêm trọng "2 tháng") và bịa đường dẫn; `gemini-3.6-flash` 6 giây, đúng ý chính nhưng vẫn sai chi tiết gia hạn
     (Điều 173 BLTTHS) → cần giai đoạn 3. Lỗi 404 thì đổi tên mẫu, xem aistudio.google.com/docs/models.
   - `AI_MODEL_FALLBACK` (mặc định `gemini-3.5-flash-lite`): Gemini bận (429/500/503) thì thử mẫu này một lần.
   - `AI_PER_DAY` (mặc định 20 câu/người/ngày, quản trị không giới hạn), `AI_DAILY_MAX` (mặc định 300 câu/ngày cả trang).
   Đếm lượt trong Thuộc tính tập lệnh `AI_COUNT` (JSON theo ngày, khóa = băm email).
3. **Hỏi nội dung văn bản pháp luật** (chưa làm): tìm đoạn liên quan trong chỉ mục `public/` rồi đưa vào câu hỏi gửi AI.

## Thanh toán Claude API (người dùng định dùng bản nạp tiền sau, 05/12)
- Tài khoản ở platform.claude.com (khác gói Claude Pro trên claude.ai). Billing: thẻ Visa/Mastercard thanh toán quốc tế,
  nạp trước tối thiểu ~5 USD (credit có thể có hạn ~1 năm). **Tắt Auto reload**, đặt Spend limit tháng.
- API Keys → Create Key (`sk-ant-…`, hiện một lần) → người dùng tự dán vào Thuộc tính tập lệnh `ANTHROPIC_API_KEY`,
  `AI_MODEL` = `claude-haiku-5-5`. Không gửi khóa qua chat, không ghi vào kho. Theo dõi chi ở mục Usage/Cost.
- Ước tính Haiku: ~100 đ/câu khi gửi cả tài liệu nền 88 KB; ~10–20 đ/câu nếu lọc trước (chỉ gửi mục liên quan).

## Luật
- AI chỉ nói về trang và pháp luật chung; không bịa số điều, phải nhắc đối chiếu văn bản gốc; không tư vấn vụ án cụ thể.
- Web chỉ cho bấm liên kết tới trang có thật (`PAGES` trong `Assistant.tsx`); liên kết khác AI viết ra chỉ hiện chữ.
  Liên kết nằm trong chữ đậm/nghiêng vẫn được nhận (`Rich` xử lý đệ quy).
- Hỏi cách dùng trang/app: AI chỉ nói điều có trong mục "Hướng dẫn" gửi kèm, không bịa thông số; không có thì nói
  "hướng dẫn trên trang chưa nói về việc này" (`AI_RULES` trong Apps Script).
- Thời gian (`askServer` trong `Assistant.tsx`): quá **10 giây** gửi thêm yêu cầu `fast:true` (Apps Script dùng
  `AI_MODEL_FALLBACK`, không trừ thêm lượt nhờ khóa cache `ai-wait-…` 60 giây), bản nào xong trước dùng bản đó; quá
  **30 giây** báo "chưa trả lời được". Máy chủ trả `retry:true` (Gemini bận) thì chuyển mẫu nhẹ ngay.
- Đo trên ksvtools.io.vn 05/12 (v16): hỏi cách dùng app 4,6 giây, đúng hướng dẫn; tìm văn bản tha tù trước thời hạn:
  mẫu chính quá 10 giây → mẫu nhẹ trả lời ở giây 13,8, đúng 3 văn bản có thật.
- Thêm chữ giao diện mới thì thêm dòng dịch ở `lib/i18n-en.ts`.
