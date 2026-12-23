// Biểu mẫu kiểm sát tạm giữ, tạm giam, thi hành án hình sự — Quyết định 14/QĐ-VKSTC ngày 15/7/2026 (89 mẫu).
// Tạo từ bộ file người dùng gửi (bieu_mau_THAHS_2026.rar) bằng script, 23/12/2026. Sửa tay được.
import type { FormRow } from "./bieu-mau";
import type { FormDetail } from "./bieu-mau-chi-tiet";

export const THAHS_GROUPS: { id: string; label: string; src: "QD14" }[] = [{"id": "qd14-yc", "label": "Yêu cầu, thông báo", "src": "QD14"}, {"id": "qd14-xet", "label": "Hoãn, tạm đình chỉ, miễn, giảm, tha tù, đặc xá; phiên họp", "src": "QD14"}, {"id": "qd14-ttks", "label": "Trực tiếp kiểm sát (quyết định, kế hoạch, kết luận)", "src": "QD14"}, {"id": "qd14-kn", "label": "Kiến nghị, kháng nghị", "src": "QD14"}, {"id": "qd14-kt", "label": "Khởi tố vụ án hình sự", "src": "QD14"}, {"id": "qd14-khac", "label": "Biên bản, văn bản khác", "src": "QD14"}, {"id": "qd14-hc", "label": "Biện pháp xử lý hành chính", "src": "QD14"}];

export const THAHS_FORMS: FormRow[] = [
{"id": "qd14-01", "code": "01/TG", "src": "QD14", "n": 1, "name": "Yêu cầu tự kiểm tra việc tạm giữ, tạm giam, cấm đi khỏi nơi cư trú và thông báo kết quả cho Viện kiểm sát", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-02", "code": "02/TH", "src": "QD14", "n": 2, "name": "Yêu cầu tự kiểm tra việc thi hành án hình sự và thông báo kết quả cho Viện kiểm sát", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-03", "code": "03/TG", "src": "QD14", "n": 3, "name": "Yêu cầu cung cấp hồ sơ, tài liệu liên quan đến việc thi hành tạm giữ, tạm giam, cấm đi khỏi nơi cư trú", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-04", "code": "04/TH", "src": "QD14", "n": 4, "name": "Yêu cầu cung cấp hồ sơ, tài liệu liên quan đến thi hành án hình sự", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-05", "code": "05/TG", "src": "QD14", "n": 5, "name": "Yêu cầu thông báo tình hình thi hành tạm giữ, tạm giam, cấm đi khỏi nơi cư trú", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-06", "code": "06/TG", "src": "QD14", "n": 6, "name": "Yêu cầu trả lời về quyết định, biện pháp hoặc việc làm vi phạm pháp luật trong việc tạm giữ, tạm giam, cấm đi khỏi nơi cư trú", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-07", "code": "07/TG", "src": "QD14", "n": 7, "name": "Quyết định trả tự do cho người bị tạm giữ hoặc người bị tạm giam không có căn cứ và trái pháp luật", "kind": "Quyết định", "group": "qd14-yc", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-08", "code": "08/TH", "src": "QD14", "n": 8, "name": "Quyết định trả tự do cho người đang chấp hành án phạt tù không có căn cứ và trái pháp luật", "kind": "Quyết định", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-09", "code": "09/TH", "src": "QD14", "n": 9, "name": "Yêu cầu ra quyết định thi hành án hình sự", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-10", "code": "10/TH", "src": "QD14", "n": 10, "name": "Yêu cầu ra quyết định truy nã", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-11", "code": "11/TH", "src": "QD14", "n": 11, "name": "Yêu cầu áp giải thi hành án", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-12", "code": "12/TH", "src": "QD14", "n": 12, "name": "Yêu cầu giải thích, sửa chữa bản án hoặc quyết định của Tòa án", "kind": "Yêu cầu", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-13", "code": "13/TH", "src": "QD14", "n": 13, "name": "Thông báo việc Tòa án ủy thác thi hành án hình sự", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-14", "code": "14/TH", "src": "QD14", "n": 14, "name": "Thông báo việc thi hành án phạt tù, án treo, cải tạo không giam giữ; hoãn, tạm đình chỉ chấp hành án phạt tù; tha tù trước thời hạn có điều kiện, cấm đi khỏi nơi cư trú", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-15", "code": "15/TH", "src": "QD14", "n": 15, "name": "Thông báo việc người chấp hành án chết", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-16", "code": "16/TH", "src": "QD14", "n": 16, "name": "Thông báo việc người chấp hành án thay đổi nơi chấp hành án/người bị áp dụng biện pháp ngăn chặn cấm đi khỏi nơi cư trú thay đổi nơi cư trú", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-17", "code": "17/TH", "src": "QD14", "n": 17, "name": "Thông báo việc Tòa án đã ra quyết định thi hành án hoặc trả lại hồ sơ ủy thác thi hành án", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-18", "code": "18/TH", "src": "QD14", "n": 18, "name": "Thông báo việc Tòa án hủy quyết định ủy thác thi hành án hình sự hoặc ủy thác cho Tòa án khác ra quyết định thi hành án", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-19", "code": "19/TH", "src": "QD14", "n": 19, "name": "Thông báo về việc tiếp nhận Thông báo của Viện kiểm sát", "kind": "Thông báo", "group": "qd14-yc", "stage": "Thi hành án hình sự"},
{"id": "qd14-20", "code": "20/TH", "src": "QD14", "n": 20, "name": "Đề nghị về việc hoãn chấp hành án phạt tù", "kind": "Đề nghị", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-21", "code": "21/TH", "src": "QD14", "n": 21, "name": "Đề nghị về việc tạm đình chỉ chấp hành án phạt tù", "kind": "Đề nghị", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-22", "code": "22/TH", "src": "QD14", "n": 22, "name": "Đề nghị về việc miễn chấp hành án", "kind": "Đề nghị", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-23", "code": "23/TH", "src": "QD14", "n": 23, "name": "Yêu cầu về việc lập hồ sơ đề nghị tha tù trước thời hạn có điều kiện", "kind": "Yêu cầu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-24", "code": "24/TH", "src": "QD14", "n": 24, "name": "Yêu cầu về việc lập hồ sơ giảm thời hạn chấp hành án hình sự", "kind": "Yêu cầu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-25", "code": "25/TH", "src": "QD14", "n": 25, "name": "Yêu cầu về việc lập hồ sơ đề nghị đặc xá", "kind": "Yêu cầu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-26", "code": "26/TH", "src": "QD14", "n": 26, "name": "Yêu cầu về việc lập hồ sơ đề nghị rút ngắn thời gian thử thách", "kind": "Yêu cầu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-27", "code": "27/TH", "src": "QD14", "n": 27, "name": "Yêu cầu về việc lập hồ sơ đề nghị tạm đình chỉ chấp hành án phạt tù", "kind": "Yêu cầu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-28", "code": "28/TH", "src": "QD14", "n": 28, "name": "Quyết định phân công Kiểm sát viên tham gia phiên họp", "kind": "Quyết định", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-29", "code": "29/TH", "src": "QD14", "n": 29, "name": "Quyết định thay đổi Kiểm sát viên tham gia phiên họp", "kind": "Quyết định", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-30", "code": "30/TH", "src": "QD14", "n": 30, "name": "Quan điểm của Viện kiểm sát về việc giảm thời hạn chấp hành án, rút ngắn thời gian thử thách của án treo, tha tù trước thời hạn có điều kiện", "kind": "Đề cương, bài phát biểu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-31", "code": "31/TH", "src": "QD14", "n": 31, "name": "Quan điểm của Viện kiểm sát về việc đề nghị tha tù trước thời hạn có điều kiện hoặc miễn chấp hành án", "kind": "Đề cương, bài phát biểu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-32", "code": "32/TH", "src": "QD14", "n": 32, "name": "Quan điểm của Viện kiểm sát về việc đề nghị hủy quyết định tha tù trước thời hạn có điều kiện, buộc chấp hành hình phạt tù của bản án treo", "kind": "Đề cương, bài phát biểu", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-33", "code": "33/TG", "src": "QD14", "n": 33, "name": "Quyết định trực tiếp kiểm sát đột xuất việc tạm giữ, tạm giam", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-34", "code": "34/TH", "src": "QD14", "n": 34, "name": "Quyết định trực tiếp kiểm sát đột xuất việc thi hành án hình sự", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-35", "code": "35/TH", "src": "QD14", "n": 35, "name": "Quyết định trực tiếp kiểm sát việc tạm giữ, tạm giam và thi hành án phạt tù", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-36", "code": "36/TH", "src": "QD14", "n": 36, "name": "Kế hoạch trực tiếp kiểm sát việc tạm giữ, tạm giam và thi hành án phạt tù", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-37", "code": "37/TH", "src": "QD14", "n": 37, "name": "Kết luận trực tiếp kiểm sát việc tạm giữ, tạm giam và thi hành án phạt tù", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-38", "code": "38/TH", "src": "QD14", "n": 38, "name": "Quyết định trực tiếp kiểm sát việc thi hành án hình sự và thi hành quyết định áp dụng biện pháp giáo dục tại trường giáo dưỡng", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-39", "code": "39/TH", "src": "QD14", "n": 39, "name": "Kế hoạch trực tiếp kiểm sát việc thi hành án hình sự và thi hành quyết định áp dụng biện pháp giáo dục tại trường giáo dưỡng", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-40", "code": "40/TH", "src": "QD14", "n": 40, "name": "Kết luận trực tiếp kiểm sát việc thi hành án hình sự và thi hành quyết định áp dụng biện pháp giáo dục tại trường giáo dưỡng", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-41", "code": "41/TH", "src": "QD14", "n": 41, "name": "Quyết định trực tiếp kiểm sát việc thi hành án phạt tù tại Trại giam", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-42", "code": "42/TH", "src": "QD14", "n": 42, "name": "Kế hoạch trực tiếp kiểm sát việc thi hành án phạt tù tại Trại giam", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-43", "code": "43/TH", "src": "QD14", "n": 43, "name": "Kết luận trực tiếp kiểm sát việc thi hành án phạt tù tại Trại giam", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-44", "code": "44/TH", "src": "QD14", "n": 44, "name": "Quyết định trực tiếp kiểm sát việc thi hành án hình sự và thi hành biện pháp ngăn chặn cấm đi khỏi nơi cư trú tại Ủy ban nhân dân cấp xã", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-45", "code": "45/TH", "src": "QD14", "n": 45, "name": "Kế hoạch trực tiếp kiểm sát việc thi hành án hình sự và thi hành biện pháp ngăn chặn cấm đi khỏi nơi cư trú tại Ủy ban nhân dân cấp xã", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-46", "code": "46/TH", "src": "QD14", "n": 46, "name": "Kết luận trực tiếp kiểm sát việc thi hành án hình sự và thi hành biện pháp ngăn chặn cấm đi khỏi nơi cư trú tại Ủy ban nhân dân cấp xã", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-47", "code": "47/TH", "src": "QD14", "n": 47, "name": "Quyết định trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành biện pháp tư pháp bắt buộc chữa bệnh", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-48", "code": "48/TH", "src": "QD14", "n": 48, "name": "Kế hoạch trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành biện pháp tư pháp bắt buộc chữa bệnh", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-49", "code": "49/TH", "src": "QD14", "n": 49, "name": "Kết luận trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành biện pháp tư pháp bắt buộc chữa bệnh", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-50", "code": "50/TH", "src": "QD14", "n": 50, "name": "Quyết định trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành biện pháp giáo dục", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-51", "code": "51/TH", "src": "QD14", "n": 51, "name": "Kế hoạch trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành biện pháp giáo dục", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-52", "code": "52/TH", "src": "QD14", "n": 52, "name": "Kết luận trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành biện pháp giáo dục", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-53", "code": "53/TH", "src": "QD14", "n": 53, "name": "Quyết định trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành án phạt trục xuất", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-54", "code": "54/TH", "src": "QD14", "n": 54, "name": "Kế hoạch trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành án phạt trục xuất", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-55", "code": "55/TH", "src": "QD14", "n": 55, "name": "Kết luận trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành án phạt trục xuất", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-56", "code": "56/TH", "src": "QD14", "n": 56, "name": "Quyết định trực tiếp kiểm sát việc lập hồ sơ đề nghị đặc xá", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-57", "code": "57/TH", "src": "QD14", "n": 57, "name": "Kế hoạch trực tiếp kiểm sát việc lập hồ sơ đề nghị đặc xá", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-58", "code": "58/TH", "src": "QD14", "n": 58, "name": "Kết luận trực tiếp kiểm sát việc lập hồ sơ đề nghị đặc xá", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-59", "code": "59/TH", "src": "QD14", "n": 59, "name": "Quyết định trực tiếp kiểm sát việc thực hiện kháng nghị, kiến nghị", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-60", "code": "60/TH", "src": "QD14", "n": 60, "name": "Kế hoạch trực tiếp kiểm sát việc thực hiện kháng nghị, kiến nghị", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-61", "code": "61/TH", "src": "QD14", "n": 61, "name": "Kết luận trực tiếp kiểm sát việc thực hiện kháng nghị, kiến nghị", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-62", "code": "62/TG", "src": "QD14", "n": 62, "name": "Kiến nghị về quyết định hoặc hành vi vi phạm pháp luật trong việc tạm giữ, tạm giam", "kind": "Kiến nghị", "group": "qd14-kn", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-63", "code": "63/TH", "src": "QD14", "n": 63, "name": "Kiến nghị về quyết định hoặc hành vi vi phạm pháp luật trong thi hành án hình sự", "kind": "Kiến nghị", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-64", "code": "64/TH", "src": "QD14", "n": 64, "name": "Kháng nghị quyết định hoặc hành vi vi phạm pháp luật trong việc tạm giữ, tạm giam và thi hành án phạt tù", "kind": "Kháng nghị", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-65", "code": "65/TG", "src": "QD14", "n": 65, "name": "Kháng nghị quyết định hoặc hành vi vi phạm pháp luật trong việc tạm giữ, tạm giam", "kind": "Kháng nghị", "group": "qd14-kn", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-66", "code": "66/TH", "src": "QD14", "n": 66, "name": "Kháng nghị quyết định hoặc hành vi vi phạm pháp luật trong thi hành án hình sự", "kind": "Kháng nghị", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-67", "code": "67/TH", "src": "QD14", "n": 67, "name": "Kháng nghị quyết định thi hành án hình sự", "kind": "Kháng nghị", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-68", "code": "68/TH", "src": "QD14", "n": 68, "name": "Quyết định kháng nghị phúc thẩm, giám đốc thẩm, tái thẩm", "kind": "Quyết định", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-69", "code": "69/TH", "src": "QD14", "n": 69, "name": "Quyết định rút Quyết định kháng nghị phúc thẩm, giám đốc thẩm, tái thẩm", "kind": "Quyết định", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-70", "code": "70/TH", "src": "QD14", "n": 70, "name": "Quyết định thay đổi, bổ sung Quyết định kháng nghị phúc thẩm, giám đốc thẩm, tái thẩm", "kind": "Quyết định", "group": "qd14-kn", "stage": "Thi hành án hình sự"},
{"id": "qd14-71", "code": "71/TG", "src": "QD14", "n": 71, "name": "Yêu cầu khởi tố vụ án hình sự (trong tạm giữ, tạm giam)", "kind": "Yêu cầu", "group": "qd14-kt", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-72", "code": "72/TH", "src": "QD14", "n": 72, "name": "Yêu cầu khởi tố vụ án hình sự (trong thi hành án hình sự)", "kind": "Yêu cầu", "group": "qd14-kt", "stage": "Thi hành án hình sự"},
{"id": "qd14-73", "code": "73/TG", "src": "QD14", "n": 73, "name": "Quyết định khởi tố vụ án hình sự (trong tạm giữ, tạm giam)", "kind": "Quyết định", "group": "qd14-kt", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
{"id": "qd14-74", "code": "74/TH", "src": "QD14", "n": 74, "name": "Quyết định khởi tố vụ án hình sự (trong thi hành án hình sự)", "kind": "Quyết định", "group": "qd14-kt", "stage": "Thi hành án hình sự"},
{"id": "qd14-75", "code": "75/TH", "src": "QD14", "n": 75, "name": "Văn bản về việc xóa án tích đối với người bị kết án", "kind": "Khác", "group": "qd14-khac", "stage": "Thi hành án hình sự"},
{"id": "qd14-76", "code": "76/TH", "src": "QD14", "n": 76, "name": "Văn bản về việc cho người bị kết án được hưởng thời hiệu thi hành bản án", "kind": "Khác", "group": "qd14-khac", "stage": "Thi hành án hình sự"},
{"id": "qd14-77", "code": "77/TH", "src": "QD14", "n": 77, "name": "Phiếu kiểm sát quyết định về thi hành án hình sự", "kind": "Phiếu", "group": "qd14-khac", "stage": "Thi hành án hình sự"},
{"id": "qd14-78", "code": "78", "src": "QD14", "n": 78, "name": "Biên bản gặp, hỏi người bị tạm giữ, tạm giam, người chấp hành án, người bị cấm đi khỏi nơi cư trú", "kind": "Biên bản", "group": "qd14-khac", "stage": "Chung"},
{"id": "qd14-79", "code": "79/TH", "src": "QD14", "n": 79, "name": "Biên bản thông qua dự thảo kết luận trực tiếp kiểm sát, dự thảo kháng nghị", "kind": "Biên bản", "group": "qd14-khac", "stage": "Thi hành án hình sự"},
{"id": "qd14-80", "code": "80/TH", "src": "QD14", "n": 80, "name": "Biên bản kiểm sát", "kind": "Biên bản", "group": "qd14-khac", "stage": "Thi hành án hình sự"},
{"id": "qd14-81", "code": "81/TH", "src": "QD14", "n": 81, "name": "Báo cáo kết quả việc xét giảm thời hạn chấp hành án, tha tù trước thời hạn có điều kiện; rút ngắn thời gian thử thách của án treo và tha tù trước thời hạn có điều kiện", "kind": "Báo cáo", "group": "qd14-xet", "stage": "Thi hành án hình sự"},
{"id": "qd14-82", "code": "82/HC", "src": "QD14", "n": 82, "name": "Quyết định kháng nghị phúc thẩm (biện pháp xử lý hành chính)", "kind": "Quyết định", "group": "qd14-hc", "stage": "Biện pháp xử lý hành chính"},
{"id": "qd14-83", "code": "83/HC", "src": "QD14", "n": 83, "name": "Quyết định phân công Kiểm sát viên tham gia phiên họp xét giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp xử lý hành chính còn lại", "kind": "Quyết định", "group": "qd14-hc", "stage": "Biện pháp xử lý hành chính"},
{"id": "qd14-84", "code": "84/HC", "src": "QD14", "n": 84, "name": "Quyết định thay đổi Kiểm sát viên kiểm sát và tham gia phiên họp xem xét khiếu nại, kiến nghị, kháng nghị về biện pháp xử lý hành chính", "kind": "Quyết định", "group": "qd14-hc", "stage": "Biện pháp xử lý hành chính"},
{"id": "qd14-85", "code": "85/HC", "src": "QD14", "n": 85, "name": "Quan điểm của Viện kiểm sát về việc giảm thời hạn, tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp xử lý hành chính còn lại", "kind": "Đề cương, bài phát biểu", "group": "qd14-hc", "stage": "Biện pháp xử lý hành chính"},
{"id": "qd14-86", "code": "86/TH", "src": "QD14", "n": 86, "name": "Quyết định trực tiếp kiểm sát việc thực hiện Quyết định đặc xá", "kind": "Quyết định", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-87", "code": "87/TH", "src": "QD14", "n": 87, "name": "Kế hoạch trực tiếp kiểm sát việc thực hiện Quyết định đặc xá", "kind": "Kế hoạch", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-88", "code": "88/TH", "src": "QD14", "n": 88, "name": "Kết luận trực tiếp kiểm sát việc thực hiện Quyết định đặc xá", "kind": "Kết luận", "group": "qd14-ttks", "stage": "Thi hành án hình sự"},
{"id": "qd14-89", "code": "89/TG", "src": "QD14", "n": 89, "name": "Quyết định hủy bỏ biện pháp ngăn chặn cấm đi khỏi nơi cư trú", "kind": "Quyết định", "group": "qd14-khac", "stage": "Tạm giữ, tạm giam, cấm đi khỏi nơi cư trú"},
];

export const THAHS_DETAILS: Record<string, FormDetail> = {
"qd14-01": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Trưởng phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng…",
"5 Nêu nội dung cụ thể của việc yêu cầu tự kiểm tra"
]
},
"qd14-02": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 132, 148 và 150 Luật Thi hành án hình sự4;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tùy từng trường hợp để áp dụng căn cứ theo quy định của Luật Thi hành án hình sự",
"Việc thi hành án hình sự hoặc thi hành biện pháp tư pháp bắt buộc chữa bệnh",
"Chánh án Toà án hoặc Thủ trưởng cơ quan thi hành án hình sự hoặc Thủ trưởng cơ quan, tổ chức được giao một số nhiệm vụ thi hành án hình sự; thủ trưởng cơ sở khám bệnh, chữa bệnh bắt buộc…",
"7 Nêu nội dung cụ thể của việc yêu cầu tự kiểm tra"
]
},
"qd14-03": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng…."
]
},
"qd14-04": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 132, 148 và 150 Luật Thi hành án hình sự4;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tùy từng trường hợp để áp dụng căn cứ quy định của Luật Thi hành án hình sự",
"Việc thi hành án hình sự hoặc thi hành biện pháp tư pháp bắt buộc chữa bệnh…",
"Chánh án Tòa án hoặc Thủ trưởng cơ quan thi hành án hình sự hoặc Thủ trưởng cơ quan, tổ chức được giao một số nhiệm vụ thi hành án hình sự, thủ trưởng cơ sở khám bệnh, chữa bệnh bắt buộc…"
]
},
"qd14-05": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng…"
]
},
"qd14-06": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi theo từng trường hợp: Quyết định, biện pháp hoặc việc làm vi phạm trong tạm giữ, tạm giam hoặc cấm đi khỏi nơi cư trú",
"Nêu cụ thể nội dung vi phạm pháp luật và viện dẫn điều luật",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng…."
]
},
"qd14-07": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: tạm giữ hoặc tạm giam",
"Nêu tên văn bản, số ngày tháng năm ban hành văn bản bắt, tạm giữ, tạm giam và đánh giá của Viện kiểm sát về tính không có căn cứ, trái pháp luật của văn bản đó…",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng…"
]
},
"qd14-08": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Nêu đánh giá của Viện kiểm sát về tính không có căn cứ và trái pháp luật, viện dẫn điều luật",
"Giám thị trại giam hoặc trại tạm giam"
]
},
"qd14-09": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 364 Bộ luật Tố tụng hình sự;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;",
"Căn cứ Bản án4…… số....ngày....tháng....năm.....của Tòa án… 5…đối với người bị kết án …….…………………….; Tên gọi khác:............................................"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”...",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi thông tin của người bị kết án theo Bản án có hiệu lực được thi hành",
"Ghi tên Tòa án có thẩm quyền ra quyết định thi hành án",
"Ghi rõ số ngày quá thời hạn luật định",
"Ghi trong trường hợp Viện kiểm sát cấp trên yêu cầu"
]
},
"qd14-10": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự;",
"Căn cứ Bản án…5… số…...ngày....tháng......năm.....của Tòa án….... 6……......"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu được áp dụng trong trường hợp người bị kết án tại ngoại đã hết thời hạn luật định mà không tự nguyện đi chấp hành án; người được tha tù trước thời hạn có điều kiện có quyết định hủy Quyết định tha thù trước thời hạn có điều kiện; người chấp hành án treo có quyết định buộc chấp hành hình phạt tù; người được hoãn, tạm đình chỉ chấp hành án đã hết thời hạn hoãn, tạm đình chỉ, có đủ điều kiện để thi hành án hoặc có quyết định hủy quyết định hoãn, tạm đình chỉ nhưng không tự nguyện đi chấp hành án, người chấp hành án phạt trục xuất hoặc người bị áp dụng biện pháp tư pháp bắt buộc chữa bệnh bỏ trốn…",
"Nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”...",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin của người bị kết án theo Quyết định thi hành án",
"Nêu cụ thể tên người bị kết án, phân tích thuộc trường hợp phải đi chấp hành án nhưng không chấp hành mà bỏ trốn",
"Thủ trưởng cơ quan thi hành án hình sự Công an cấp tỉnh có thẩm quyền truy nã",
"Ghi rõ họ, tên người bị kết án"
]
},
"qd14-11": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự,",
"Căn cứ Bản án…4… số…...ngày....tháng......năm.....của Tòa án….... 5……......"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”...",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin của người bị kết án theo Quyết định thi hành án",
"Nêu rõ người bị kết án đã hết thời hạn luật định mà không tự nguyện đi chấp hành án hoặc người được hoãn, tạm đình chỉ chấp hành án đã hết thời hạn hoãn, tạm đình chỉ hoặc có quyết định hủy quyết định hoãn, tạm đình chi; người được tha tù trước thời hạn có điều kiện có quyết định hủy Quyết định tha thù trước thời hạn có điều kiện; người chấp hành án treo có quyết định buộc chấp hành hình phạt tù…",
"Ghi rõ họ, tên người bị kết án",
"Cơ quan THAHS cấp tỉnh nơi người bị kết án cư trú;"
]
},
"qd14-12": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 365 Bộ luật Tố tụng hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp: Bản án hoặc Quyết định",
"Ghi tên Tòa án đã ban hành Bản án hoặc Quyết định",
"Ghi họ và tên người bị kết án",
"Nêu cụ thể nội dung chưa rõ để yêu cầu giải thích hoặc có lỗi chính tả, số liệu bị nhầm lẫn, do tính toán sai để yêu cầu sửa chữa",
"Ghi trong trường hợp Viện kiểm sát cấp trên ban hành văn bản",
"Cấp trên trực tiếp của Tòa án ra Bản án, quyết định"
]
},
"qd14-13": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều …. Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số…/QĐ-VKSTC ngày…tháng…năm…của Viện trưởng Viện kiểm sát nhân dân tối cao;",
"Căn cứ Bản án số....ngày....tháng....năm.....của Tòa án……5…..có hiệu lực pháp luật, Chánh án Tòa án ……..6……đã ra Quyết định ủy thác thi hành án hình sự số………….ngày….tháng....năm..... ủy thác cho Tòa án ………7…….…….. ra Quyết định thi hành án hình sự đối với…………………8……………………."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Viện kiểm sát cùng cấp với Tòa án nhận ủy thác",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã xét xử sơ thẩm đối với người bị kết án",
"Ghi tên Tòa án được uỷ thác ra Quyết định thi hành án hình sự",
"Ghi rõ họ, tên người bị kết án"
]
},
"qd14-14": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều …… Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số…./QĐ-VKSTC ngày…tháng…năm của Viện trưởng Viện kiểm sát nhân dân tối cao,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành Thông báo",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên thông báo tùy từng trường hợp cụ thể để thông báo cho VKS nơi người bị kết án cư trú, làm việc biết để kiểm sát việc thi hành quyết định thi hành án phạt tù đối với người bị kết án đang tại ngoại, người bị kết án phạt tù được hưởng án treo, cải tạo không giam giữ; quyết định về hoãn, tạm đình chỉ chấp hành án; tha tù trước thời hạn có điều kiện hoặc cấm đi khỏi nơi cư trú",
"Ghi tên Viện kiểm sát nhận Thông báo",
"Ghi tên Tòa án đã ra Quyết định thi hành án phạt tù, án treo, cải tạo không giam giữ; hoãn, tạm đình chỉ chấp hành án phạt tù; tha tù trước thời hạn có điều kiện hoặc cơ quan tiến hành tố tụng ra lệnh cấm đi khỏi nơi cư trú"
]
},
"qd14-15": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều …..Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số…./QĐ-VKSTC ngày … tháng…năm…của Viện trưởng Viện kiểm sát nhân dân tối cao,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể phạm nhân, người bị kết án phạt tù đang tại ngoại, người được hoãn chấp hành án phạt tù, người bị kết án phạt tù được hưởng án treo, người chấp hành án phạt cải tạo không giam giữ, cấm cư trú, quản chế, tước một số quyền công dân, cấm đảm nhiệm chức vụ, cấm hành nghề hoặc làm công việc nhất định; người được tạm đình chỉ chấp hành án phạt tù, người được tha tù trước thời hạn có điều kiện chết.",
"Ghi tên Viện kiểm sát nơi Tòa án đã ra Quyết định thi hành án và Tòa án đã ra Quyết định tạm đình chỉ (nếu có)",
"Ghi tên Tòa án đã ra Quyết định về thi hành án",
"Ghi rõ tên, họ người chấp hành án"
]
},
"qd14-16": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều ….. Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số…./QĐ-VKSTC ngày… tháng…năm của Viện trưởng Viện kiểm sát nhân dân tối cao,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Viện kiểm sát khu vực nơi người chấp hành án/người bị áp dụng biện pháp ngăn chặn cấm đi khỏi nơi cư trú về nơi cư trú, nơi làm việc mới",
"Ghi thông tin theo bản án và quyết định thi hành án/theo lệnh cấm đi khỏi nơi cư trú",
"Áp dụng khi thông báo người chấp hành án thay đổi nơi chấp hành án trong thi hành án hình sự",
"Ghi tên cơ quan áp dụng biện pháp cấm đi khỏi nơi cư trú",
"Áp dụng khi thông báo người bị áp dụng biện pháp ngăn chặn cấm đi khỏi nơi cư trú thay đổi nơi cư trú theo quy định của Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú"
]
},
"qd14-17": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ……. Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số…./QĐ-VKSTC ngày…tháng…năm… của Viện trưởng Viện kiểm sát nhân dân tối cao;",
"Căn cứ Bản án số....ngày....tháng....năm.....của Tòa án……6…..có hiệu lực pháp luật, Chánh án Tòa án ……..7………….…đã ra Quyết định ủy thác thi hành án hình sự số………….ngày….tháng....năm..... ủy thác cho Tòa án ………8…….…….. ra Quyết định thi hành án hình sự đối với…………………9……………………."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên mẫu được chỉnh sửa theo từng trường hợp cụ thể",
"Ghi tên Viện kiểm sát cùng cấp với Tòa án nhận ủy thác",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã xét xử sơ thẩm đối với người bị kết án",
"Ghi tên Tòa án được uỷ thác ra quyết định thi hành án hình sự",
"Ghi tên người bị kết án",
"Nếu Thông báo đã ra quyết định thi hành án thì ghi “biết”.Nếu Thông báo trả lại hồ sơ ủy thác thì ghi “kiểm sát”."
]
},
"qd14-18": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều … Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số…./QĐ-VKSTC ngày…tháng…năm của Viện trưởng Viện kiểm sát nhân dân tối cao;",
"Căn cứ Bản án số....ngày....tháng....năm.....của Tòa án……6…..có hiệu lực pháp luật, Chánh án Tòa án ……..7……đã ra Quyết định ủy thác thi hành án hình sự số………….ngày….tháng....năm..... ủy thác cho Tòa án ………8…….… ra Quyết định thi hành án hình sự đối với ………9………"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu được sử dụng khi Tòa án nhận ủy thác chưa trả lại hồ sơ ủy thác thi hành án nhưng Tòa án ủy thác hủy quyết định ủy thác hoặc ủy thác cho Tòa án khác ra quyết định thi hành án",
"Ghi tên Viện kiểm sát cùng cấp với Tòa án nhận ủy thác",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã xét xử sơ thẩm đối với người bị kết án",
"Ghi tên Tòa án được uỷ thác ra Quyết định thi hành án hình sự",
"Ghi tên người bị kết án"
]
},
"qd14-19": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều…....Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số ……/QĐ-VKSTC ngày…..của Viện trưởng Viện kiểm sát nhân dân tối cao,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng để trả lời cho Viện kiểm sát nơi thông báo biết việc đã tiếp nhận thông báo trong việc thi hành án hình sự; thi hành biện pháp cấm đi khỏi nơi cư trú",
"Ghi tên Viện kiểm sát nơi gửi thông báo như thông báo ủy thác, hủy ủy thác, trả lại hồ sơ ủy thác, người bị kết án chết,…",
"6 Ghi nội dung việc được nêu trong Thông báo của Viện kiểm sát nơi gửi thông báo"
]
},
"qd14-20": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 67 Bộ luật Hình sự;",
"Căn cứ các điều 5, 18 và 148 Luật Thi hành án hình sự;",
"Căn cứ Bản án…4…số....ngày....tháng....năm... của Tòa án…5…và Quyết định thi hành án số.....ngày.........tháng…...năm........ của Tòa án ……........6.................,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã raQuyết định thi hành án phạt tù",
"Ghi thông tin của người bị kết án theo Bản án có hiệu lực được thi hành",
"Ghi nhận định của Viện kiểm sát, trong đó nêu rõ đủ căn cứ, điều kiện hoãn chấp hành án phạt tù và viện dẫn điều luật",
"Ghi rõ mức đề nghị theo quy định của pháp luật"
]
},
"qd14-21": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 68 Bộ luật Hình sự;",
"Căn cứ các điều 5, 32 và 148 Luật Thi hành án hình sự;",
"Căn cứ Bản án….4….số......ngày...tháng.....năm...của Tòa án….5….và Quyết định thi hành án số........ngày.......tháng…...năm......của Tòa án ......6......,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin theo Bản án có hiệu lực pháp luật",
"Ghi nhận định của Viện kiểm sát trong đó nêu rõ đủ căn cứ, điều kiện tạm đình chỉ chấp hành án phạt tù và viện dẫn điều luật",
"Ghi tên Tòa án có thẩm quyền xem xét, quyết định tạm đình chỉ chấp hành án phạt tù",
"Ghi rõ thời hạn tạm đình chỉ theo quy định của pháp luật"
]
},
"qd14-22": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 62 Bộ luật Hình sự;",
"Căn cứ các điều 5, 37, 101 và 148 Luật Thi hành án hình sự;",
"Căn cứ Bản án…5…..số....ngày.....tháng.....năm.....của Tòa án....6...và Quyết định thi hành án số........ngày.......tháng…...năm......của Tòa án ..........7...........đối với người bị kết án………….…………..; Tên gọi khác:………………………...…."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu được sử dụng để đề nghị miễn chấp hành án phạt tù hoặc cải tạo không giam giữ…theo quy định của Luật Thi hành án hình sự",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin theo Quyết định thi hành án",
"Ghi nhận định của Viện kiểm sát trong đó nêu rõ đủ căn cứ, điều kiện miễn chấp hành án và viện dẫn điều luật",
"Ghi tên Tòa án có thẩm quyền xét miễn chấp hành án",
"Ghi rõ hình phạt được đề nghị miễn"
]
},
"qd14-23": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 66 Bộ luật Hình sự;",
"Căn cứ Điều 368 Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự,",
"Căn cứ Bản án...4.…..số..........ngày......tháng.......năm...... của Tòa án......5.... và Quyết định thi hành án số.....ngày.........tháng....năm........ của Tòa án ........6......."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành – đơn vị phụ trách (nếu có)",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin theo Bản án có hiệu lực pháp luật",
"Ghi nhận định của Viện kiểm sát về việc phạm nhân có đủ điều kiện tha tù trước thời hạn có điều kiện (Viện dẫn điều kiện theo Điều 66 BLHS)",
"Thủ trưởng đơn vị có thẩm quyền lập hồ sơ đề nghị tha tù trước thời hạn có điều kiện"
]
},
"qd14-24": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 63 Bộ luật Hình sự;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự;",
"Căn cứ Bản án....5..…..số..........ngày......tháng.......năm...... của Tòa án.......6..... và Quyết định thi hành án số.....ngày.........tháng....năm........ của Tòa án ........7……,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong trường hợp thông qua hoạt động kiểm sát phát hiện trường hợp người chấp hành án phạt tù hoặc cải tạo không giam giữ…có đủ điều kiện giảm thời hạn chấp hành án nhưng chưa được cơ quan có thẩm quyền lập hồ sơ đề nghị",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin theo Quyết định thi hành án",
"Ghi nhận định của Viện kiểm sát về việc giảm thời hạn chấp hành án",
"Thủ trưởng đơn vị có thẩm quyền lập hồ sơ đề nghị giảm thời hạn chấp hành án",
"Ghi tên hình phạt mà người chấp hành án được giảm"
]
},
"qd14-25": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 30 Luật Đặc xá;",
"Căn cứ Bản án....5..…..số..........ngày......tháng.......năm...... của Tòa án.......6..... và Quyết định thi hành án số.....ngày.........tháng....năm........ của Tòa án ........7……,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong trường hợp thông qua hoạt động kiểm sát phát hiện trường hợp người chấp hành án phạt tù …có đủ điều kiện đặc xá nhưng chưa được cơ quan có thẩm quyền lập hồ sơ đề nghị",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin theo Quyết định thi hành án",
"Ghi nhận định của Viện kiểm sát về việc đặc xá",
"Thủ trưởng đơn vị có thẩm quyền lập hồ sơ đề nghị đặc xá theo quy định của Luật Đặc xá"
]
},
"qd14-26": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 65 Bộ luật Hình sự;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự;",
"Căn cứ Quyết định………………5……………... số..... ngày...tháng...năm..... của Tòa án ........6…...,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong trường hợp thông qua hoạt động kiểm sát phát hiện trường hợp tha tù trước thời hạn có điều kiện, người chấp hành án treo có đủ điều kiện rút ngắn thời gian thử thách nhưng chưa được cơ quan có thẩm quyền lập hồ sơ đề nghị",
"Tùy từng trường hợp ghi tha tù trước thời hạn có điều kiện, thi hành án treo",
"Ghi tên Tòa án đã ra Quyết định tha tù trước thời hạn có điều kiện, thi hành án treo",
"Ghi thông tin theo Quyết định tha tù trước thời hạn có điều kiện, thi hành án treo",
"Ghi nhận định của Viện kiểm sát về việc người tha tù trước thời hạn có điều kiện, người chấp hành án treo có đủ điều kiện, tiêu chuẩn được rút ngắn thời gian thử thách",
"Thủ trưởng đơn vị có thẩm quyền lập hồ sơ đề nghị rút ngắn thời gian thử thách đối với người được tha tù trước thời hạn có điều kiện, người chấp hành án treo",
"Ghi rõ họ, tên người chấp hành án"
]
},
"qd14-27": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 68 Bộ luật Hình sự;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự,",
"Căn cứ Bản án.....4.…..số..........ngày......tháng.......năm...... của Tòa án......5.... và Quyết định thi hành án số.....ngày.........tháng....năm........ của Tòa án ........6......."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành – đơn vị phụ trách (nếu có)",
"Ghi tên Bản án có hiệu lực thi hành; nếu là sơ thẩm thì ghi “sơ thẩm”, nếu là phúc thẩm thì ghi “phúc thẩm”",
"Ghi tên Tòa án đã ban hành Bản án",
"Ghi tên Tòa án đã ra Quyết định thi hành án",
"Ghi thông tin theo Bản án có hiệu lực pháp luật",
"Ghi nhận định của Viện kiểm sát về việc phạm nhân có đủ điều tạm đình chỉ chấp hành án phạt tù",
"Thủ trưởng đơn vị có thẩm quyền lập hồ sơ đề nghị tạm đình chỉ chấp hành án phạt tù"
]
},
"qd14-28": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên phiên họp mà Viện kiểm sát tham gia theo quy định của pháp luật",
"Ghi họ và tên Kiểm sát viên; nếu có nhiều Kiểm sát viên được phân công thì ghi tên từng Kiểm sát viên",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Ghi tên Tòa án có thẩm quyền xem xét vụ việc"
]
},
"qd14-29": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự;",
"Căn cứ Quyết định số……..ngày…….tháng……năm…...của Viện trưởng Viện kiểm sát…..2…..về việc phân công Kiểm sát viên tham gia phiên họp .....4….."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên phiên họp Viện kiểm sát tham gia theo quy định của pháp luật",
"Ghi lý do thay đổi",
"Ghi họ và tên Kiểm sát viên; nếu có nhiều Kiểm sát viên được phân công thì ghi tên từng Kiểm sát viên",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Ghi họ và tên Kiểm sát viên bị thay đổi",
"Ghi tên Tòa án có thẩm quyền xem xét vụ việc"
]
},
"qd14-30": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: giảm thời hạn chấp hành án phạt tù hoặc cải tạo không giam giữ hoặc rút ngắn thời gian thử thách của án treo, tha tù trước thời hạn có điều kiện",
"Ghi họ và tên Kiểm sát viên",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Nêu quan điểm về việc xét giảm thời hạn chấp hành án hoặc rút ngắn thời gian thử thách được Lãnh đạo Viện phê duyệt",
"Ghi tên Tòa án có thẩm quyền xét giảm thời hạn chấp hành án hoặc rút ngắn thời gian thử thách",
"Ghi rõ số lượng, thông tin người chấp hành án được đề nghị",
"Nêu quan điểm của Viện kiểm sát về chấp nhận một phần? Lý do; không chấp nhận? Lý do"
]
},
"qd14-31": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: tha tù trước thời hạn có điều kiện hoặc miễn chấp hành án",
"Ghi họ và tên Kiểm sát viên",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Nêu quan điểm về xét tha tù trước thời hạn có điều kiện hoặc miễn chấp hành án được Lãnh đạo Viện phê duyệt",
"Ghi tên Tòa án có thẩm quyền xét tha tù trước thời hạn có điều kiện hoặc miễn chấp hành án",
"Ghi rõ số lượng, thông tin người được tha tù trước thời hạn có điều kiện, người được miễn chấp hành án",
"Nêu rõ lý do không đề nghị, viện dẫn căn cứ"
]
},
"qd14-32": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Ghi họ và tên Kiểm sát viên",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Nêu quan điểm về việc hủy Quyết định tha tù trước thời hạn có điều kiện/buộc chấp hành hình phạt tù của bản án đã cho hưởng án treo được Lãnh đạo Viện phê duyệt",
"Ghi tên Tòa án có thẩm quyền xét hủy Quyết định tha tù trước thời hạn có điều kiện",
"Ghi rõ số lượng, thông tin người chấp hành án",
"Nêu lý do hủy và viện dẫn điều luật",
"Nêu lý do không hủy hoặc không buộc chấp hành hình phạt tù của bản án cho hưởng án treo và viện dẫn điều luật"
]
},
"qd14-33": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 22 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên cơ sở giam giữ Viện kiểm sát tiến hành trực tiếp kiểm sát đột xuất",
"Ghi nội dung thông tin về sự việc có dấu hiệu vi phạm như: trốn, chết tự sát, phạm tội mới, vi phạm về thủ tục thi hành án; chế độ quản lý giam giữ, giáo dục; về việc thực hiện chế độ...",
"Ghi phạm vi kiểm sát mà Viện kiểm sát tiến hành trực tiếp kiểm sát đột xuất như: về việc thực hiện chế độ quản lý giam giữ đối với người bị tạm giữ, người bị tạm giam; về việc thực hiện chế độ đối với người bị tạm giữ, người bị tạm giam …",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng…"
]
},
"qd14-34": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên cơ quan thi hành án hình sự hoặc cơ quan được giao một số nhiệm vụ thi hành án hình sự",
"Ghi nội dung thông tin về sự việc có dấu hiệu vi phạm như: trốn, chết tự sát, phạm tội mới, vi phạm về thủ tục thi hành án; chế độ quản lý giam giữ, giáo dục phạm nhân; về việc thực hiện chế độ đối với phạm nhân hoặc theo yêu cầu của cơ quan, người có thẩm quyền",
"Ghi phạm vi kiểm sát mà Viện kiểm sát tiến hành kiểm sát đột xuất như: về thủ tục thi hành án; chế độ quản lý giam giữ, giáo dục phạm nhân; về việc thực hiện chế độ đối với phạm nhân; công tác quản lý, theo dõi, giám sát người chấp hành án tại cộng đồng…",
"Thủ trưởng cơ quan thi hành án hình sự hoặc cơ quan được giao một số nhiệm vụ thi hành án hình sự"
]
},
"qd14-35": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 22 và Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú,",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị được kiểm sát: Nhà tạm giữ, Trại tạm giam…",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam.."
]
},
"qd14-36": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên, đề nghị (Thủ trưởng đơn vị được kiểm sát)5............ chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Đơn vị được kiểm sát: Nhà tạm giữ…. hoặc Trại tạm giam…….",
"Trưởng Phân trại tạm giam, Giám thị trại tạm giam…"
]
},
"qd14-37": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 22, 24, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;",
"Căn cứ các điều 5, 148, 149 và 150 Luật Thi hành án hình sự;",
"Căn cứ Quyết định số…...ngày…..tháng….năm.….của Viện trưởng Viện kiểm sát…...…2……….về trực tiếp kiểm sát việc tạm giữ, tạm giam và thi hành án phạt tù tại……4……….."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Đơn vị được kiếm sát: Nhà tạm giữ…. hoặc Trại tạm giam…….",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam…",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến công tác quản lý, giáo dục và thực hiện chế độ đối với người bị tạm giữ, người tạm giam, phạm nhân; kiểm sát tại buồng tạm giữ, buồng tạm giam, buồng thăm gặp, buồng kỷ luật, nơi bán hàng Căng tin, trạm xá, nơi lao động của phạm nhân và những nơi khác có liên quan; làm việc với một số tổ nghiệp vụ; gặp hỏi một số người bị tạm giữ, người bị tạm giam và phạm nhân về việc giam giữ; yêu cầu người có liên quan giải trình và tiến hành xác minh…"
]
},
"qd14-38": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148 và 149 Luật Thi hành án hình sự;",
"Căn cứ Điều 113 Luật Tư pháp người chưa thành niên."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ quan thi hành án hình sự được kiểm sát"
]
},
"qd14-39": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên đề nghị Thủ trưởng …1… chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Cơ quan thi hành án hình sự được kiểm sát",
"Kiểm sát cơ quan thi hành án hình sự thì làm việc với trại tạm giam (một số Phân trại tạm giam), một số Ủy ban nhân dân cấp xã về việc tổ chức thi hành án hình sự"
]
},
"qd14-40": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148, 149 và 150 Luật Thi hành án hình sự;",
"Căn cứ Điều 113 Luật Tư pháp người chưa thành niên.",
"Căn cứ Quyết định số……..ngày…..tháng…..năm……của Viện trưởng Viện kiểm sát….…2……..về trực tiếp kiểm sát việc thi hành án hình sự và thi hành quyết định áp dụng biện pháp giáo dục tại trường giáo dưỡng tại…3…"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Cơ quan thi hành án hình sự được kiểm sát",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến công tác thi hành án hình sự; làm việc với những cơ quan, đơn vị có liên quan; nêu số lượng người chấp hành án đã gặp hỏi về việc chấp hành án được ghi nhận tại các biên bản làm việc; yêu cầu người có liên quan giải trình và tiến hành xác minh (nếu có)"
]
},
"qd14-41": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148 và 149 Luật Thi hành án hình sự,"
],
"fields": [],
"notes": [
"Ghi tên VKSND tối cao (Vụ 8), Phòng 4 VKS Quân sự Trung ương",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Trại giam được kiểm sát"
]
},
"qd14-42": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên, đề nghị Giám thị Trại giam ..............4............ chuẩn bị nội dung báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành – đơn vị phụ trách (nếu có)",
"Ghi tên Trại giam được kiểm sát"
]
},
"qd14-43": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148, 149 và 150 Luật Thi hành án hình sự;",
"Căn cứ Quyết định số……..ngày…….tháng……năm….…của Viện trưởng Viện kiểm sát…2….về trực tiếp kiểm sát việc thi hành án phạt tù tại Trại giam…4…,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Trại giam được kiểm sát",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến công tác quản lý, giáo dục và thực hiện chế độ đối với phạm nhân; kiểm sát tại buồng giam, buồng thăm gặp, buồng kỷ luật, nơi bán hàng Căng tin, trạm xá, nơi lao động của phạm nhân và những nơi khác có liên quan; làm việc với một số tổ nghiệp vụ; nêu số lượng phạm nhân đã gặp hỏi về công tác quản lý, giáo dục phạm nhân được ghi nhận tại các biên bản làm việc; yêu cầu người có liên quan giải trình và tiến hành xác minh"
]
},
"qd14-44": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 148 và 149 Luật Thi hành án hình sự;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Ủy ban nhân dân cấp xã được kiểm sát"
]
},
"qd14-45": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên, đề nghị đồng chí Chủ tịch Ủy ban nhân dân ..........4............... chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Ủy ban nhân dân cấp xã được kiểm sát"
]
},
"qd14-46": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148, 149 và 150 Luật Thi hành án hình sự;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;",
"Căn cứ Quyết định số….…..ngày…...tháng……năm……của Viện trưởng Viện kiểm sát…2...về trực tiếp kiểm sát việc thi hành án hình sự và thi hành biện pháp ngăn chặn cấm đi khỏi nơi cư trú tại Ủy ban nhân dân..........................."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Ủy ban nhân dân cấp xã được kiểm sát",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến công tác thi hành án hình sự; làm việc với một số cán bộ liên quan; yêu cầu người có liên quan giải trình và tiến hành xác minh"
]
},
"qd14-47": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 132 và 148 Luật Thi hành án hình sự,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ sở khám bệnh, chữa bệnh được kiểm sát"
]
},
"qd14-48": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào các nội dung trên đề nghị Thủ trưởng………..4……….chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ sở bắt buộc chữa bệnh được kiểm sát"
]
},
"qd14-49": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 132, 148 và 150 Luật Thi hành án hình sự,",
"Căn cứ Quyết định số .../QĐ-VKSTC ngày ............... của Viện trưởng Viện kiểm sát ..............2............... về trực tiếp kiểm sát việc tuân theo pháp luật trong công tác thi hành biện pháp tư pháp bắt buộc chữa bệnh tại ................4..................,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ sở chữa bệnh được kiểm sát",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến việc thi hành biện pháp tư pháp; làm việc với những cơ quan, đơn vị có liên quan; yêu cầu người có liên quan giải trình và tiến hành xác minh (nếu có)"
]
},
"qd14-50": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 113 Luật Tư pháp người chưa thành niên."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Trường giáo dưỡng được kiểm sát"
]
},
"qd14-51": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào các nội dung trên đề nghị Thủ trưởng………..4………. chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên trường giáo dưỡng được kiểm sát"
]
},
"qd14-52": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 113 Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định số ......./QĐ-VKSTC ngày ........... của Viện trưởng Viện kiểm sát ..............2............... về trực tiếp kiểm sát việc tuân theo pháp luật trong công tác thi hành biện pháp tư pháp giáo dục tại ................4.................."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên trường giáodưỡng được kiểm sát",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến việc thi hành biện pháp tư pháp; số lượng người đang chấp hành biện pháp tư pháp được gặp hỏi; làm việc với những cơ quan, đơn vị có liên quan; yêu cầu người có liên quan giải trình và tiến hành xác minh (nếu có)"
]
},
"qd14-53": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148 và 149 Luật Thi hành án hình sự,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ sở lưu trú được kiểm sát"
]
},
"qd14-54": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên đề nghị Thủ trưởng………….4……..…... chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ sở lưu trú được kiểm sát"
]
},
"qd14-55": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148, 149 và 150 Luật Thi hành án hình sự,",
"Căn cứ Quyết định số……..ngày…..tháng…..năm……của Viện trưởng Viện kiểm sát….…2……..về trực tiếp kiểm sát việc tuân theo pháp luật trong việc thi hành án phạt trục xuất tại.......................4 ……….……"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Cơ sở lưu trú được kiểm sát",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến công tác thi hành án hình sự; làm việc với những cơ quan, đơn vị có liên quan; gặp hỏi một số người chấp hành án; yêu cầu người có liên quan giải trình và tiến hành xác minh (nếu có)"
]
},
"qd14-56": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 30 Luật Đặc xá;",
"Căn cứ Quyết định số ……../QĐ-CTN ngày …… của Chủ tịch nước Cộng hòa xã hội chủ nghĩa Việt Nam về đặc xá năm ….. và văn bản số /VKSTC ngày…….tháng…….năm…….,của Viện kiểm sát nhân dân tối cao về phân công kiểm sát việc lập hồ sơ đề nghị đặc xá tại ……..4 ……,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị có thẩm quyền lập danh sách, hồ sơ của người có đủ điều kiện đề nghị đặc xá, được kiểm sát gồm Trại giam hoặc Trại tạm giam thuộc Bộ Công an, Bộ Quốc phòng; Trại tạm giam Công an cấp tinh, Trại tạm giam cấp quân khu, Cơ quan THAHS Công an cấp huyện, Cơ quan THAHS cấp quân khu theo quy định tại Điều 15 Luật Đặc xá."
]
},
"qd14-57": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên, đề nghị (Thủ trưởng đơn vị được kiểm sát)...... 4....... chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị có thẩm quyền lập hồ sơ đề nghị đặc xá, được kiểm sát gồm Trại giam hoặc Trại tạm giam thuộc Bộ Công an, Bộ Quốc phòng; Trại tạm giam Công an cấp tinh, cấp quân khu"
]
},
"qd14-58": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 30 Luật Đặc xá;",
"Căn cứ Quyết định số…...ngày…..tháng….năm.….của Viện trưởng Viện kiểm sát…...…2……….về trực tiếp kiểm sát việc lập hồ sơ đề nghị đặc xá tại……4……….."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị có thẩm quyền lập danh sách, hồ sơ của người có đủ điều kiện đề nghị đặc xá, được kiểm sát gồm Trại giam hoặc Trại tạm giam thuộc Bộ Công an, Bộ Quốc phòng; Trại tạm giam Công an cấp tinh, Trại tạm giam cấp quân khu; theo quy định tại Điều 15 Luật Đặc xá",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến việc xét, đề nghị đặc xá; kiểm sát thực tế việc triển khai thực hiện Quyết định về đặc xá và việc lập hồ sơ xét đề nghị đặc xá; gặp hỏi phạm nhân, người bị kết án phạt tù; yêu cầu người có liên quan giải trình và tiến hành xác minh…"
]
},
"qd14-59": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 22 và Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự5,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Đơn vị được kiểm sát: cơ sở giam giữ; cơ quan thi hành án hình sự; cơ quan được giao một số nhiệm vụ về thi hành án hình sự; cơ quan, tổ chức được giao thi hành biện pháp tư pháp, cơ sở lưu trú.",
"Tùy từng trường hợp để ghi căn cứ theo quy định",
"Nếu trực tiếp kiểm sát việc thực hiện kiến nghị trong Kết luận thì ghi &quot; các nội dung kiến nghị trong bản Kết luận trực tiếp kiểm sát số.... ngày.....tháng.....năm....của Viện kiểm sát.........2........tại..............4............... &quot;; Nếu trực tiếp kiểm sát việc thực bản kiến nghị riêng thì ghi &quot; Kiến nghị số.... ngày.....tháng.....năm....của Viện kiểm sát.........2........tại..............4............... &quot;"
]
},
"qd14-60": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Đơn vị được kiểm sát: cơ sở giam giữ hoặc cơ quan thi hành án hình sự hoặc cơ quan được giao một số nhiệm vụ về thi hành án hình sự cơ quan, tổ chức được giao thi hành biện pháp tư pháp, cơ sở lưu trú.",
"Nếu trực tiếp kiểm sát việc thực hiện kiến nghị trong Kết luận thì ghi &quot; các nội dung kiến nghị trong bản Kết luận trực tiếp kiểm sát số.... ngày.....tháng.....năm....của Viện kiểm sát.........2........tại..............4............... &quot;; Nếu trực tiếp kiểm sát việc thực bản kiến nghị riêng thì ghi &quot; Kiến nghị số.... ngày.....tháng.....năm....của Viện kiểm sát.........2........tại..............4............... &quot;"
]
},
"qd14-61": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 22, 24, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự5,",
"Căn cứ Quyết định số….ngày….tháng……năm…..của Viện trưởng Viện kiểm sát ………….2………....về trực tiếp kiểm sát việc thực hiện kháng nghị, kiến nghị tại…….…4………..,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên Đơn vị được kiểm sát: cơ sở giam giữ, cơ quan thi hành án hình sự; cơ quan được giao một số nhiệm vụ về thi hành án hình sự; cơ quan, tổ chức được giao thi hành biện pháp tư pháp; cơ sở lưu trú",
"Tùy từng trường hợp để ghi căn cứ theo quy định",
"Nếu trực tiếp kiểm sát việc thực hiện kiến nghị trong Kết luận thì ghi &quot; các nội dung kiến nghị trong bản Kết luận trực tiếp kiểm sát số.... ngày.....tháng.....năm....của Viện kiểm sát.........2........tại..............4............... &quot;; Nếu trực tiếp kiểm sát việc thực bản kiến nghị riêng thì ghi &quot; Kiến nghị số.... ngày.....tháng.....năm....của Viện kiểm sát.........2........tại..............4............... &quot;",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan; kiểm sát những nơi khác có liên quan; làm việc với một số tổ nghiệp vụ; nêu số lượng người bị tạm giữ, tạm giam, người chấp hành án đã gặp hỏi về việc giam giữ, chấp hành án được ghi nhận tại các biên bản làm việc; yêu cầu người có liên quan giải trình và tiến hành xác minh"
]
},
"qd14-62": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: Quyết định vi phạm pháp luật hoặc hành vi vi phạm pháp luật",
"Phân tích, xác định những vi phạm pháp luật của quyết định hoặc hành vi và viện dẫn điều luật bị vi phạm",
"Chánh án Tòa án hoặc Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam...",
"Nêu rõ cụ thể yêu cầu của Viện kiểm sát để chấm dứt và khắc phục vi phạm pháp luật, các biện pháp phòng ngừa"
]
},
"qd14-63": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: Quyết định vi phạm pháp luật hoặc hành vi vi phạm pháp luật",
"Phân tích, xác định những vi phạm pháp luật của quyết định hoặc hành vi, viện dẫn điều luật bị vi phạm",
"Chánh án Tòa án hoặc Giám thị trại tạm giam hoặc Giám thị trại giam hoặc Thủ trưởng cơ quan thi hành án hình sự….",
"Nêu rõ cụ thể yêu cầu của Viện kiểm sát để chấm dứt và khắc phục vi phạm pháp luật, các biện pháp phòng ngừa"
]
},
"qd14-64": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 22, 24, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng khi trực tiếp kiểm sát việc tạm giữ, tạm giam và thi hành án phạt tù, Viện kiểm sát phát hiện vi phạm và ban hành kháng nghị bằng văn bản riêng",
"Tên của Mẫu được chỉnh sửa tùy từng loại vi phạm cụ thể được sử dụng khi trực tiếp kiểm sát và kháng nghị đối với đơn vị được kiểm sát",
"Ghi tên Đơn vị được kiểm sát",
"Nêu tóm tắt vi phạm, viện dẫn điều luật bị vi phạm, đánh giá nguyên nhân dẫn đến vi phạm và trách nhiệm",
"Nêu rõ cụ thể yêu cầu của Viện kiểm sát để chấm dứt và khắc phục vi phạm pháp luật, các biện pháp phòng ngừa"
]
},
"qd14-65": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 22 và 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 49 và 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: quyết định vi phạm pháp luật hoặc hành vi vi phạm pháp luật trong việc tạm giữ, tạm giam",
"Phân tích, xác định những vi phạm pháp luật của quyết định, hành vi, viện dẫn điều luật bị vi phạm",
"Trưởng Phân trại tạm giam hoặc Giám thị trại tạm giam hoặc Trưởng buồng tạm giữ thuộc Đồn biên phòng….",
"Tùy từng trường hợp cụ thể ghi rõ: về việc đình chỉ việc thi hành hoặc sửa đổi hoặc bãi bỏ, chấm dứt"
]
},
"qd14-66": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: quyết định vi phạm pháp luật hoặc hành vi vi phạm pháp luật trong thi hành án hình sự của cơ quan thi hành án, cơ quan được giao một số nhiệm vụ về thi hành án hình sự",
"Phân tích, xác định những vi phạm pháp luật của quyết định hoặc hành vi, viện dẫn điều luật bị vi phạm",
"Giám thị trại giam hoặc Giám thị trại tạm giam hoặc Thủ trưởng Cơ quan thi hành án hình sự cấp tỉnh hoặc ……..",
"Ghi rõ từng trường hợp cụ thể: về việc đình chỉ việc thi hành hoặc sửa đổi hoặc bãi bỏ"
]
},
"qd14-67": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ 2 Điều 5; Điều 148; Điều 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng để kháng nghị các quyết định thi hành án, quyết định xóa án tích, hưởng thời hiệu để yêu cầu Tòa án đình chỉ việc thi hành hoặc sửa đổi hoặc bãi bỏ",
"Ghi tên Tòa án đã ra Quyết định",
"Ghi thông tin theo Quyết định",
"Nêu rõ vi phạm và viện dẫn điều luật bị vi phạm",
"Ghi rõ từng trường hợp cụ thể: đình chỉ việc thi hành hoặc sửa đổi hoặc bãi bỏ"
]
},
"qd14-68": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 5, 25 và 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 336 và Điều 337 Bộ luật Tố tụng hình sự6;",
"Căn cứ các điều 371, 373 và 379 Bộ luật Tố tụng hình sự7;",
"Căn cứ các điều 398, 400 và 401 Bộ luật Tố tụng hình sự8;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng để kháng nghị quyết định giảm án thời hạn chấp hành án, rút ngắn thời gian thử thách của án treo, quyết định tha tù trước thời hạn có điều kiện, miễn chấp hành án, hủy quyết định tha tù trước thời hạn có điều kiện…yêu cầu Tòa án cấp trên xem xét",
"Tùy từng trường hợp tên Mẫu thay đổi là kháng nghị phúc thẩm, giám đốc thẩm hoặc tái thẩm",
"Áp dụng trường hợp quyết định phúc thẩm",
"Áp dụng trường hợp quyết định giám đốc thẩm",
"Áp dụng trường hợp quyết định tái thẩm",
"Ghi tên Tòa án đã ra Quyết định",
"Nêu nội dung Quyết định",
"Nêu rõ vi phạm, viện dẫn điều luật bị vi phạm",
"Ghi tên Tòa án có thẩm quyền xem xét kháng nghị của Viện kiểm sát",
"Hủy hoặc sửa Quyết định bị kháng nghị"
]
},
"qd14-69": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 5 và Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 342 Bộ luật Tố tụng hình sự6;",
"Căn cứ Điều 381 Bộ luật Tố tụng hình sự7;",
"Căn cứ Điều 403 Bộ luật Tố tụng hình sự8;",
"Căn cứ các điều 5, 148 và 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng để rút một phần hoặc toàn bộ quyết định kháng nghị trong trường hợp giảm án thời hạn chấp hành án, rút ngắn thời gian thử thách của án treo, quyết định tha tù trước thời hạn có điều kiện, miễn chấp hành án, hủy quyết định tha tù trước thời hạn có điều kiện…yêu cầu Tòa án cấp trên xem xét",
"Tùy từng trường hợp để lựa chọn tên Mẫu phù hợp. Mẫu này có thể được sử dụng khi rút quyết định kháng nghị phúc thẩm, giám đốc thẩm hoặc tái thẩm",
"Áp dụng trường hợp rút quyết định kháng nghị phúc thẩm",
"Áp dụng trường hợp rút quyết định kháng nghị giám đốc thảm",
"Áp dụng trường hợp rút quyết định kháng nghị tái thẩm",
"Ghi tên Viện kiểm sát đã ban hành Quyết định kháng nghị",
"Nêu nội dung Quyết định kháng nghị có sai sót, chưa chính xác, hay vì lý do khác và lập luận, phân tích những căn cứ để rút kháng nghị",
"Trường hợp rút một phần thì ghi rõ rút phần nào",
"Ghi tên Tòa án có thẩm quyền xem xét Quyết định kháng nghị"
]
},
"qd14-70": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 5 và Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 342 Bộ luật Tố tụng hình sự6;",
"Căn cứ Điều 381 Bộ luật Tố tụng hình sự7;",
"Căn cứ Điều 403 Bộ luật Tố tụng hình sự8;",
"Căn cứ khoản 2 Điều 5, Điều 148, Điều 150 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản- đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng để thay đổi, bổ sung một phần hoặc toàn bộ Quyết định kháng nghị trong trường hợp giảm án thời hạn chấp hành án, rút ngắn thời gian thử thách của án treo, quyết định tha tù trước thời hạn có điều kiện, miễn chấp hành án, hủy quyết định tha tù trước thời hạn có điều kiện…yêu cầu Tòa án cấp trên xem xét",
"Tùy từng trường hợp để lựa chọn tên Mẫu phù hợp. Mẫu này có thể được sử dụng khi rút quyết định kháng nghị phúc thẩm, giám đốc thẩm hoặc tái thẩm",
"Áp dụng trường hợp rút quyết định kháng nghị phúc thẩm",
"Áp dụng trường hợp rút quyết định kháng nghị giám đốc thảm",
"Áp dụng trường hợp rút quyết định kháng nghị tái thẩm",
"Ghi tên Viện kiểm sát đã ban hành Quyết định kháng nghị",
"Nêu nội dung Quyết định kháng nghị có sai sót, chưa chính xác hay vì lý do khác và lập luận, phân tích những căn cứ để thay đổi, bổ sung kháng nghị",
"Ghi tên Tòa án có thẩm quyền xem xét Quyết định kháng nghị",
"Quyết định bị kháng nghị",
"Ghi tên Tòa án đã ra Quyết định bị kháng nghị",
"Hủy hoặc sửa Quyết định bị kháng nghị"
]
},
"qd14-71": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 22 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 41, 143, 161 và 165 Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong tạm giữ, tạm giam",
"Nêu hành vi có dấu hiệu tội phạm, thời gian, địa điểm…",
"Ghi tên cơ quan có thẩm quyền khởi tố",
"Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát điều tra vụ án hình sự"
]
},
"qd14-72": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 41, 143 và 161 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong thi hành án hình sự",
"Nêu hành vi có dấu hiệu tội phạm, thời gian, địa điểm…",
"Ghi tên cơ quan có thẩm quyền khởi tố",
"Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát điều tra vụ án hình sự"
]
},
"qd14-73": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 22 và Điều 24 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 41, 143, 153, 154, 159, 161 và 165 Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 5 và Điều 49 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong kiểm sát việc tạm giữ, tạm giam và cấm đi khỏi nơi cư trú",
"Nêu hành vi có dấu hiệu tội phạm, thời gian, địa điểm...",
"Ghi tên cơ quan có thẩm quyền điều tra",
"Ghi tên Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát điều tra vụ án"
]
},
"qd14-74": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 và Điều 26 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ các điều 41, 143, 161 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 5 và Điều 148 Luật Thi hành án hình sự;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng trong thi hành án hình sự",
"Nêu hành vi có dấu hiệu tội phạm, thời gian, địa điểm...",
"Ghi tên cơ quan có thẩm quyền điều tra",
"Ghi tên Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát điều tra vụ án"
]
},
"qd14-75": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Ghi tên Tòa án có thẩm quyền xóa án tích",
"Ghi thông tin theo Quyết định thi hành án",
"Ghi nhận định, đánh giá của Viện kiểm sát như: tính hợp pháp của tài liệu có trong hồ sơ; thủ tục, thời hạn; điều kiện về xóa án tích",
"Nêu quan điểm của Viện kiểm sát về việc xóa án tích: đủ điều kiện để xóa án tích hay không đủ điều kiện để xóa án tích"
]
},
"qd14-76": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Ghi tên Tòa án có thẩm quyền cho người bị kết án được hưởng thời hiệu",
"Ghi thông tin theo Quyết định thi hành án",
"Ghi nhận định, đánh giá của Viện kiểm sát về tính hợp pháp của tài liệu có trong hồ sơ; điều kiện về thời gian; đối chiếu với trường hợp không áp dụng thời hiệu thi hành bản án",
"Nêu quan điểm đồng ý hay không đồng ý cho người bị kết án được hưởng thời hiệu"
]
},
"qd14-77": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành; trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này3 Ghi tên Tòa án đã ra quyết định về thi hành án hình sự4 Ghi nội dung của quyết định như hoãn, miễn, tạm đình chỉ, đình chỉ; giảm thời hạn chấp hành án.....5 Ghi thông tin theo Bản án",
"6 Đối với từng mục dưới đây thì ghi rõ đúng pháp luật hay có vi phạm; viện dẫn điều luật bị vi phạm",
"7 Đề xuất biện pháp xử lý đối với từng nội dung vi phạm"
]
},
"qd14-78": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Luật tổ chức Viện kiểm sát nhân dân, Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú; Luật Thi hành án hình sự, đã tiến hành gặp, hỏi 2………………sau:"
],
"fields": [],
"notes": [
"Ghi rõ chức vụ/ chức danh",
"Tùy từng trường hợp ghi người bị tạm giữ, người bị tạm giam, người chấp hành án",
"Áp dụng đối với trường hợp là gặp, hỏi người bị tạm giữ, người bị tạm giam ghi rõ hành vi phạm tội hoặc khởi tố về tội gì theo quy định của BLHS",
"Áp dụng đối với trường hợp gặp hỏi người chấp hành án",
"Áp dụng đối với trường hợp gặp hỏi người bị áp dụng biện pháp cấm đi khỏi nơi cư trú",
"Áp dụng đối với trường hợp gặp hỏi người bị áp dụng biện pháp giáo dục tại trường giáo dưỡng",
"Ghi tóm tắt các nội dung hỏi, đáp của kiểm sát viên và người được hỏi về thủ tục tạm giữ, tạm giam, thủ tục thi hành án; chế độ quản lý, việc thực hiện chế độ đối với người bị tạm giữ, người bị tạm giam, phạm nhân; việc chấp hành án hình sự… theo quy định của Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú; Luật Thi hành án hình sự và các quy định khác của pháp luật có liên quan"
]
},
"qd14-79": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi nội dung kết luận: trực tiếp kiểm sát Trại giam hoặc Trại tạm giam hoặc Cơ quan thi hành án hình sự........",
"Ghi rõ địa điểm lập biên bản",
"Ghi tên Viện kiểm sát thông qua dự thảo kết luận trực tiếp kiểm sát, dự thảo kiến nghị, dự thảo kháng nghị (nếu có)",
"Ghi tên Đơn vị được kiểm sát",
"Ghi tên đại diện Đoàn kiểm sát công bố dự thảo Kết luận",
"Ghi lại toàn bộ quá trình công bố dự thảo kết luận trực tiếp kiểm sát, dự thảo kháng nghị (nếu có), các ý kiến tham gia: họ tên, chức vụ và đơn vị công tác; các nội dung nhất trí; các nội dung không nhất trí và lý do không nhất trí; các nội dung giải trình làm rõ"
]
},
"qd14-80": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Mẫu này được sử dụng để kiểm sát thường kỳ hằng tuần tại cơ sở giam giữ hoặc có thể dùng khi trực tiếp kiểm sát tại cơ sở giam giữ để xác định vi phạm, tồn tại",
"Ghi rõ địa điểm lập biên bản",
"Ghi tên Viện kiểm sát tiến hành kiểm sát",
"Ghi tên Đơn vị được kiểm sát",
"Tùy từng phạm vi lập biên bản kiểm sát để ghi nội dung phù hợp"
]
},
"qd14-81": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều ….. Quy chế công tác kiểm sát việc giam giữ và thi hành án hình sự ban hành kèm theo Quyết định số /QĐ- VKSTC ngày của Viện trưởng Viện kiểm sát nhân dân tối cao,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Trường hợp chỉ báo cáo kết quả về một số nội dung thì tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: giảm thời hạn chấp hành án hoặc rút ngắn thời gian thử thách của án treo hoặc tha tù trước thời hạn có điều kiện",
"Nêu rõ quan điểm của Viện kiểm sát về kết quả Tòa án đã quyết định giảm thời hạn chấp hành án, tha tù trước thời hạn có điều kiện hoặc rút ngắn thời gian thử thách của án treo hoặc tha tù trước thời hạn có điều kiện"
]
},
"qd14-82": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 4, 29 và 30 Pháp lệnh số 03/2022/UBTVQH15 ngày 13/12/2022 của Ủy ban Thường vụ Quốc hội về trình tự, thủ tục xem xét, quyết định áp dụng các biện pháp xử lý hành chính tại Tòa án nhân dân;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Mẫu này được sử dụng để kháng nghị phúc thẩm quyết định giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp hành chính còn lại",
"Mẫu này có thể được sử dụng khi kháng nghị giám đốc thẩm hoặc tái thẩm",
"Ghi tên Tòa án đã ban hành Quyết định",
"Nêu nội dung Quyết định: hoãn hoặc miễn chấp hành hoặc giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp xử lý hành chính còn lại",
"Nêu rõ nhận định của Viện kiểm sát, lý do và căn cứ kháng nghị, viện dẫn điều luật bị vi phạm",
"Ghi tên Tòa án có thẩm quyền xem xét kháng nghị của Viện kiểm sát",
"Hủy hoặc sửa Quyết định bị kháng nghị"
]
},
"qd14-83": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 4 Pháp lệnh số 03/2022/UBTVQH15 ngày 13/12/2022 của Ủy ban Thường vụ Quốc hội về trình tự, thủ tục xem xét, quyết định áp dụng các biện pháp xử lý hành chính tại Tòa án nhân dân,"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành văn bản - đơn vị phụ trách (nếu có)",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành thời gian áp dụng biện pháp hành chính còn lại",
"Ghi họ và tên Kiểm sát viên tham gia phiên họp",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Ghi tên Tòa án có thẩm quyền giải quyết"
]
},
"qd14-84": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 4 Pháp lệnh số 03/2022/UBTVQH15 ngày 13/12/2022của Ủy ban Thường vụ Quốc hội về trình tự, thủ tục xem xét, quyết định áp dụng các biện pháp xử lý hành chính tại Tòa án nhân dân;",
"Căn cứ Quyết định số…..ngày….tháng.…năm…….của Viện trưởng Viện kiểm sát……..2…về việc phân công Kiểm sát viên tham gia phiên họp…….(3)...……."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát nhân dân cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành.",
"Tên của Mẫu được chỉnh sửa theo tên phiên họp xem xét, giải quyết khiếu nại, kiến nghị, kháng nghị đối quyết định hoãn, miễn, giảm, tạm đình chỉ hoặc miễn chấp hành thời gian áp dụng biện pháp hành chính còn lại.",
"Ghi lý do thay đổi",
"Ghi họ và tên Kiểm sát viên được phân công",
"Ghi chức danh tư pháp của Kiểm sát viên",
"Ghi họ và tên của Kiểm sát viên bị thay đổi8 Ghi tên Tòa án có thẩm quyền giải quyết9Thẩm quyền ký thực hiện theo Hướng dẫn…"
]
},
"qd14-85": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành",
"Tên của Mẫu được chỉnh sửa theo từng trường hợp cụ thể: giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp xử lý hành chính còn lại",
"Ghi họ và tên Kiểm sát viên",
"Ghi chức danh pháp lý của Kiểm sát viên như sơ cấp, trung cấp hoặc cao cấp",
"Nêu quan điểm về xét giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp xử lý hành chính còn lại được Lãnh đạo Viện phê duyệt",
"Ghi tên Tòa án có thẩm quyền xét giảm thời hạn hoặc tạm đình chỉ hoặc miễn chấp hành phần thời gian áp dụng biện pháp xử lý hành chính còn lại",
"Ghi rõ số lượng người chấp hành biện pháp xử lý hành chính; trường hợp có 01 người thì ghi vào văn bản; nếu có nhiều người thì lập danh sách trích ngang kèm theo"
]
},
"qd14-86": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 30 Luật Đặc xá;",
"Căn cứ Quyết định số ….. ngày…tháng….năm….. của Chủ tịch nước Cộng hoà xã hội chủ nghĩa Việt Nam về đặc xá năm…..;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị như Trại giam hoặc Trại tạm giam thuộc Bộ Công an, Bộ Quốc phòng; Trại tạm giam Công an cấp tinh, Trại tạm giam cấp quân khu…."
]
},
"qd14-87": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ vào nội dung trên, đề nghị (Thủ trưởng đơn vị được kiểm sát)...... 4....... chuẩn bị báo cáo bằng văn bản, hồ sơ, tài liệu liên quan và tạo điều kiện thuận lợi để cuộc kiểm sát đạt kết quả./."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị gồm Trại giam hoặc Trại tạm giam thuộc Bộ Công an, Bộ Quốc phòng; Trại tạm giam Công an cấp tinh, cấp quân khu…"
]
},
"qd14-88": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 25 Luật Tổ chức Viện kiểm sát nhân dân;",
"Căn cứ Điều 30 Luật Đặc xá;",
"Căn cứ Quyết định số…...ngày…..tháng….năm.….của Viện trưởng Viện kiểm sát…...…2……….về trực tiếp kiểm sát việc thực hiện quyết định đặc xá tại……4……….."
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi tên đơn vị có thẩm quyền tổ chức thực hiện quyết định đặc xá gồm Trại giam, Trại tạm giam",
"Ghi rõ những nội dung đã thực hiện: nghiên cứu sổ sách, các báo cáo, văn bản, tài liệu và hồ sơ liên quan đến tổ chức thực hiện quyết định đặc xá; kiểm sát thực tế việc triển khai thực hiện Quyết định đặc xá và gặp hỏi phạm nhân, người bị kết án phạt tù; yêu cầu người có liên quan giải trình và tiến hành xác minh…"
]
},
"qd14-89": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 2 Điều 49 và Điều 50 Luật Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú;",
"Căn cứ Lệnh cấm đi khỏi nơi cư trú số..… ngày….... tháng…… năm của4……….……………………………...………………………….................................;"
],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát chủ quản cấp trên trực tiếp",
"Ghi tên Viện kiểm sát (hoặc đơn vị) ban hành",
"Viết tắt tên cơ quan (hoặc đơn vị) ban hành",
"Ghi tên Cơ quan ra Lệnh cấm đi khỏi nơi cư trú",
"Ghi rõ lý do lệnh cấm đi khỏi nơi cư trú không có căn cứ và trái pháp luật; viện dẫn điều luật",
"Ghi họ, tên người bị cấm đi khỏi nơi cư trú",
"Ghi cơ quan đang quản lý, theo dõi người cấm đi khỏi nơi cư trú và cơ quan ra lệnh cấm đi khỏi nơi cư trú"
]
}
};
