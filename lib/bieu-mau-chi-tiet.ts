// Tạo tự động bằng script lập danh mục biểu mẫu (phiên CaseWriter 04/12/2026). Sửa tay được.
export type FormDetail = { art: string; bl: string; rel: string; canCu: string[]; fields: string[]; notes: string[] };

import { THAHS_DETAILS } from "./bieu-mau-thahs";

const HS_DETAILS: Record<string, FormDetail> = {
"tt03-001": {
"art": "",
"bl": "133, 144, 145, 146",
"rel": "",
"canCu": [
"Căn cứ các điều 133, 144, 145 và 146 của Bộ luật Tố tụng hình sự, tiến hành tiếp nhận nguồn tin về tội phạm5 của ông/bà:"
],
"fields": [
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp người cung cấp nguồn tin về tội phạm trực tiếp đến trình bày với Viện kiểm sát",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi họ tên người tiếp nhận nguồn tin về tội phạm",
"Ghi đầy đủ thông tin của cơ quan, tổ chức (gồm: tên, địa chỉ đặt trụ sở chính; số đăng ký kinh doanh, quốc tịch (nếu có),…)"
]
},
"tt03-002": {
"art": "",
"bl": "146",
"rel": "",
"canCu": [
"Căn cứ quy định tại khoản 2 Điều 146 của Bộ luật Tố tụng hình sự, Viện kiểm sát 2 … chuyển nguồn tin về tội phạm5, kèm theo tài liệu, đồ vật (nếu có) đến6… để giải quyết theo thẩm quyền và thông báo kết quả đến Viện kiểm"
],
"fields": [
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Ghi đầy đủ thông tin của cơ quan, tổ chức (gồm: tên, địa chỉ đặt trụ sở chính; số đăng ký kinh doanh, quốc tịch (nếu có),…)",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)"
]
},
"tt03-003": {
"art": "",
"bl": "41, 42, 43, 159, 160",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42, 43, 159 và 160 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi họ tên người được phân công; trường hợp phân công nhiều Kiểm sát viên thì ghi rõ Kiểm sát viên thụ lý chính",
"Ghi rõ chức danh người được phân công",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi họ tên Kiểm tra viên được phân công",
"Ghi rõ Kiểm tra viên, Kiểm tra viên chính, Kiểm tra viên cao cấp",
"Ghi chức danh người ký"
]
},
"tt03-004": {
"art": "",
"bl": "41, 42, 43, 159, 160",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42, 43, 159 và 160 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định phân công thực hành quyền công tố, kiểm sát việc tiếp nhận, giải quyết nguồn tin về tội phạm6 số … ngày … tháng … năm … của Viện kiểm sát[7]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tùy từng trường hợp thay đổi thì ghi Viện trưởng, Phó Viện trưởng hoặc Kiểm sát viên hoặc Kiểm tra viên",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi tên Viện kiểm sát ra quyết định phân công thực hành quyền công tố, kiểm sát việc tiếp nhận, giải quyết nguồn tin về tội phạm",
"Ghi lý do cần thay đổi",
"Ghi họ tên người được phân công",
"Ghi rõ chức danh người được phân công",
"Ghi họ tên người bị thay đổi",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi chức danh người ký"
]
},
"tt03-005": {
"art": "",
"bl": "41, 42, 145, 159",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42, 145 và 159 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi tên cơ quan, người có thẩm quyền được yêu cầu kiểm tra, xác minh"
]
},
"tt03-006": {
"art": "",
"bl": "41, 147, 160",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 147 và 160 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi tên cơ quan, người có thẩm quyền tiếp nhận/kiểm tra, xác minh/ra quyết định giải quyết nguồn tin về tội phạm",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi cụ thể nội dung tiếp nhận/kiểm tra, xác minh/ra quyết định giải quyết nguồn tin về tội phạm chưa đầy đủ, kịp thời/còn vi phạm pháp luật (theo khoản 3 Điều 160 của Bộ luật Tố tụng hình sự)",
"Ghi chức danh người ký"
]
},
"tt03-007": {
"art": "",
"bl": "41, 42, 160",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42 và 160 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm"
]
},
"tt03-008": {
"art": "",
"bl": "41, 145, 146, 159",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 145, 146, và 159 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi lý do chuyển nguồn tin về tội phạm",
"Ghi tên cơ quan, người có thẩm quyền đã tiếp nhận nguồn tin về tội phạm",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Ghi rõ Viện kiểm sát có yêu cầu chuyển nguồn tin về tội phạm và Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát việc giải quyết nguồn tin về tội phạm",
"Ghi chức danh người ký"
]
},
"tt03-009": {
"art": "",
"bl": "41, 147, 159",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 147 và 159 của Bộ luật Tố tụng hình sự;",
"Căn cứ việc tiếp nhận nguồn tin về tội phạm5 ngày … tháng ... năm ... của[6]… đối với vụ việc[7].........................................................................................................................;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Trường hợp Viện kiểm sát tự gia hạn thời hạn giải quyết nguồn tin về tội phạm thì không cần căn cứ văn bản này",
"Trường hợp Viện kiểm sát trực tiếp giải quyết nguồn tin về tội phạm thì ghi: “Viện kiểm sát2… thực hiện quyết định này theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-010": {
"art": "",
"bl": "41, 145, 147, 148",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 145, 147 và 148 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Vật chứng, tài sản",
"Giám định, định giá"
],
"notes": [
"Gࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐뇏鯏撃㙎ᔮ㩨ᘀ瑨屖㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ���ほᘀ瑨屖伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ���ほᘀ瑨屖 ᕊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ㩨ᘀ瑨屖䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ㩨ᘀ瑨屖伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀ���ほᘀ瑨屖 ᕊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮ���ほᘀ瑨屖㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ैᘨ鑨㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ैᘆhi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi lý do căn cứ quy định tại khoản 1 Điều 148 của Bộ luật Tố tụng hình sự",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Từ ngày 01/7/2026, trường hợp tạm đình chỉ do chưa kết thúc việc tương trợ tư pháp thì ghi Điều 2 như sau: “Việc tương trợ tư pháp tiếp tục được tiến hành cho đến khi kết thúc theo quy định của Luật Tương trợ tư pháp về hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-011": {
"art": "",
"bl": "41, 148, 149, 159, 160",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 148, 149, 159 và 160 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Cơ quan, người có thẩm quyền điều tra",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - ࠀࠂࠄࠆࠠࠢࠤࠦࠨࠪࢌࢎ쿧쾱莛乤6ᔮ㩨ᘀ繨ቿ㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ���ほᘀ繨ቿ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ���ほᘀ繨ቿ ᕊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ㩨đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp hủy bỏ Quyết định tạm đình chỉ của cơ quan, người có thẩm quyền điều tra và Quyết định tạm đình chỉ của Viện kiểm sát (trong trường hợp Viện kiểm sát trực tiếp giải quyết nguồn tin về tội phạm)",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ việc giải quyết nguồn tin về tội phạm",
"Trường hợp Viện kiểm sát trực tiếp giải quyết nguồn tin về tội phạm thì ghi: “Viện kiểm sát2… tiếp tục giải quyết nguồn tin về tội phạm theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-012": {
"art": "",
"bl": "149",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 149 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Nêu lý do phục hồi",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi chức danh người ký"
]
},
"tt03-013": {
"art": "",
"bl": "41, 150, 160",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 150 và 160 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ nguồn tin về tội phạm là tố giác hoặc tin báo về tội phạm hoặc kiến nghị khởi tố hoặc nguồn tin về tội phạm khác",
"Ghi tên cơ quan, người có thẩm quyền đề nghị giải quyết tranh chấp",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi tên cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm",
"Ghi tên cơ quan, người đang giải quyết nhưng không có thẩm quyền",
"Ghi chức danh người ký"
]
},
"tt03-014": {
"art": "",
"bl": "160",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 160 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan hoặc Điều tra viên là Trưởng/Phó trưởng Công an cấp xã được phân công được trực tiếp kiểm sát",
"Ghi chức danh người ký"
]
},
"tt03-015": {
"art": "",
"bl": "145, 146, 147, 148, 160",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan hoặc Điều tra viên là Trưởng/Phó trưởng Công an cấp xã được phân công được trực tiếp kiểm sát",
"Ghi chức danh người ký"
]
},
"tt03-016": {
"art": "",
"bl": "160",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 160 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - cơ quan bị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan được trực tiếp kiểm sát hoặc Điều tra viên là Trưởng/Phó trưởng Công an cấp xã được phân công được trực tiếp kiểm sát",
"Ghi chức danh người ký"
]
},
"tt03-017": {
"art": "",
"bl": "41, 143, 159, 161, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 143, 159, 161 và 165 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Nêu rõ vụ việc có căn cứ khởi tố theo quy định tại Điều 143 của Bộ luật Tố tụng hình sự. Trường hợp hủy bỏ Quyết định không khởi tố vụ án hình sự của cơ quan, người có thẩm quyền điều tra thì bổ sung căn cứ Quyết định hủy bỏ Quyết định không khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra được yêu cầu",
"Ghi chức danh người ký"
]
},
"tt03-018": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 156, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Nội dung vụ án, hành vi (phần viết)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền điều tra được yêu cầu",
"Ghi chức danh người ký"
]
},
"tt03-019": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 156, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-020": {
"art": "",
"bl": "41, 158, 161, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 157, 158, 159, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự[5];"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ Quyết định không khởi tố vụ án hình sự thì căn cứ vào các điều 41, 158, 161 và 165 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố/không khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-021": {
"art": "",
"bl": "41, 157, 158",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 157 và 158 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp Viện kiểm sát trực tiếp giải quyết nguồn tin về tội phạm",
"Nêu lý do không khởi tố vụ án hình sự theo quy định tại Điều 157 của Bộ luật Tố tụng hình sự",
"Hành vi theo nội dung nguồn tin về tội phạm mà Viện kiểm sát giải quyết",
"Ghi tên cơ quan, tổ chức, cá nhân cung cấp nguồn tin về tội phạm và cơ quan, người có thẩm quyền giải quyết nguồn tin về tội phạm đã thụ lý nguồn tin về tội phạm ban đầu",
"Ghi chức danh người ký"
]
},
"tt03-022": {
"art": "",
"bl": "41, 158, 161, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 158, 161 và 165 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định không khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-023": {
"art": "",
"bl": "143",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 143, 153, 154, 159, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Nêu rõ căn cứ khởi tố theo quy định tại các khoản 1, 2, 3, 4 hoặc 5 ࠀࠂࠄࠆࠠࠢࠤࠦࠨࠪࢌࢎ쿧쾱莛乤6ᔮ덨둛ᘀ絨㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ덨둛ᘀ絨伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ덨둛ᘀ絨 ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ덨둛ᘀ絨䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ덨둛ᘀ絨伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀ덨둛ᘀ絨 ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮ덨둛ᘀ絨㔀脈䩏䩑Điều 143 của Bộ luật Tố tụng hình sự; trường hợp khởi tố do hủy",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-024": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 156, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)",
"Nội dung vụ án, hành vi (phần viết)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-025": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 156, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-026": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 157, 158, 159, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định khởi tố vụ án hình sự của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… thực hiện Quyết định này theo quy định của pháp luật”",
"Ghi chức danh người ký"
]
},
"tt03-027": {
"art": "",
"bl": "157, 158",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 158 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, tổ chức, cá nhân đã cung cấp nguồn tin về tội phạm",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Nêu căn cứ không khởi tố vụ án hình sự theo Điều 157 của Bộ luật Tố tụng hình sự"
]
},
"tt03-028": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 156, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định thay đổi Quyết định khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-029": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 156, 161 và 165 (hoặc 432) của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định bổ sung Quyết định khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-030": {
"art": "",
"bl": "145",
"rel": "",
"canCu": [
"Căn cứ Điều 145 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Tên vụ án, tội danh",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp Viện kiểm sát trực tiếp giải quyết nguồn tin về tội phạm",
"Ghi tên cơ quan, tổ chức, cá nhân đã cung cấp nguồn tin về tội phạm",
"Trích dẫn ngắn gọn nội dung vụ việc (thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…)",
"Ghi rõ Quyết định khởi tố vụ án hình sự/không khởi tố vụ án hình sự/tạm đình chỉ việc giải quyết nguồn tin về tội phạm số … ngày … tháng … năm …"
]
},
"tt03-031": {
"art": "",
"bl": "41, 109, 110, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 109, 110 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 136 của Luật Tư pháp người chưa thành niên[5];"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị bắt là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh bắt người bị giữ trong trường hợp khẩn cấp",
"Ghi họ tên người bị giữ trong trường hợp khẩn cấp",
"Nêu lý do, căn cứ phê chuẩn Lệnh bắt người bị giữ trong trường hợp khẩn cấp (khi có một trong các căn cứ quy định tại khoản 1 Điều 110 của Bộ luật Tố tụng hình sự)",
"Ghi chức danh người ký"
]
},
"tt03-032": {
"art": "",
"bl": "41, 109, 110, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 109, 110 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 136 của Luật Tư pháp người chưa thành niên[5];"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị bắt là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh bắt người bị giữ trong trường hợp khẩn cấp",
"Ghi họ tên người bị giữ trong trường hợp khẩn cấp",
"Nêu lý do, căn cứ không phê chuẩn Lệnh bắt người bị giữ trong trường hợp khẩn cấp (khi không có một trong các căn cứ quy định tại khoản 1 Điều 110 của Bộ luật Tố tụng hình sự)",
"Ghi chức danh người ký"
]
},
"tt03-033": {
"art": "",
"bl": "41, 118, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 118 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 137 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định tạm giữ số … ngày … tháng … năm … và Quyết định gia hạn tạm giữ lần thứ … số … ngày … tháng … năm … của [6]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên ࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐돑鷑暅㡐ᔮ器두ᘀ䩨尶㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ器두ᘀ䩨尶伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ器두ᘀ䩨尶 ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ器두ᘀ䩨尶䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ器두ᘀ䩨尶伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀ器두ᘀ䩨尶 ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮ器두ᘀ䩨尶㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ैᘆViện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giữ là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định gia hạn tạm giữ",
"Ghi họ tên người bị tạm giữ",
"Nêu lý do, căn cứ phê chuẩn Quyết định gia hạn tạm giữ",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định gia hạn tạm giữ, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-034": {
"art": "",
"bl": "41, 118, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 118 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 137 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định tạm giữ số … ngày … tháng … năm … và Quyết định gia hạn tạm giữ lần thứ … số … ngày … tháng … năm … của[6]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐돑鷑暅㡐ᔮ졨୬ᘀ聨쐄㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ졨୬ᘀ聨쐄伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ졨୬ᘀ聨쐄 ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ졨୬ᘀ聨쐄䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ졨୬ᘀ聨쐄伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀ졨୬ᘀ聨쐄 ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮ졨୬ᘀ聨쐄㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ैᘆ灨魅̤jᔀ졨୬ᘀ灨魅唀Ĉ䡭ên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giữ là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định gia hạn tạm giữ",
"Ghi họ tên người bị tạm giữ",
"Nêu lý do, căn cứ không phê chuẩn Quyết định gia hạn tạm giữ",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định gia hạn tạm giữ, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-035": {
"art": "",
"bl": "125",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 117/125 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 137 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Gࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐돑鷑暅㡐ᔮ뱨찾ᘀ뽨㠝㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ뱨찾ᘀ뽨㠝伀J儀J尀脈䩡䡭Љhi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp hủy bỏ Quyết định tạm giữ/Quyết định gia hạn tạm giữ của cơ quan, người có thẩm quyền điều tra theo khoản 4 Điều 117 và Điều 125 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giữ là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm giữ/Quyết định gia hạn tạm giữ",
"Ghi họ tên người bị tạm giữ",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm giữ/Quyết định gia hạn tạm giữ, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-036": {
"art": "",
"bl": "118",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 118 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 137 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp Viện kiểm sát đã phê chuẩn Quyết định gia hạn tạm giữ",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giữ là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định gia hạn tạm giữ",
"Ghi họ tên người bị tạm giữ được trả tự do",
"Nêu lý do phải trả tự do theo khoản 3 Điều 118 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định gia hạn tạm giữ, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-037": {
"art": "",
"bl": "173, 174",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 113, 119, 165 và 173[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại thì căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh bắt bị can để tạm giam",
"Không quá thời hạn tạm giam theo quy định tại Điều 173 của Bộ luật Tố tụng hình sự và Điều 138 của Luật Tư pháp người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh bắt bị can để tạm giam, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-038": {
"art": "",
"bl": "174",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 113, 119, 165 và 173[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại thì căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh bắt bị can để tạm giam",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh bắt bị can để tạm giam, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-039": {
"art": "",
"bl": "240, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 113, 119 và 165[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[7];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[8]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[9]… đối với[10]… về tội … quy định tại khoản … Điều … của Bộ luật H"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên cơ quan, người có trách nhiệm thực hiện Lệnh bắt bị can để tạm giam",
"Ghi tên cơ sở giam giữ",
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp Viện kiểm sát yêu cầu cơ quan, người có thẩm quyền điều tra ra Lệnh bắt bị can để tạm giam nhưng không thực hiện hoặc trường hợp Viện kiểm sát ra Lệnh bắt bị can để tạm giam trong giai đoạn truy tố",
"Trường hợp ra Lệnh bắt bị can để tạm giam trong giai đoạn truy tố thì bổ sung căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Trường hợp trong giai đoạn truy tố thì ghi rõ số ngày tạm giam",
"Không quá thời hạn tạm giam theo quy định tại Điều 173 và Điều 240 của Bộ luật Tố tụng hình sự, Điều 138 của Luật Tư pháp người chưa thành niên"
]
},
"tt03-040": {
"art": "",
"bl": "174",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 113, 119, 165 và 173[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại thì căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-041": {
"art": "",
"bl": "41, 113, 119, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 113, 119 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam, cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-042": {
"art": "",
"bl": "173, 174",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 173[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Lệnh tạm giam/Lệnh bắt bị can để tạm giam số … ngày … tháng … năm … của7…;",
"Căn cứ Quyết định gia hạn tạm giam lần thứ … số … ngày … tháng … năm … của Viện kiểm sát8… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại thì căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam/Lệnh bắt bị can để tạm giam",
"Ghi tên Viện kiểm sát gia hạn",
"Ghi tên cơ quan, người có thẩm quyền đề nghị gia hạn thời hạn tạm giam",
"Ghi họ tên bị can bị tạm giam",
"Trường hợp gia hạn theo khoản 5 và khoản 6 Điều 173 của Bộ luật Tố tụng hình sự thì ghi: “Gia hạn tạm giam trong trường hợp đặc biệt”",
"Ghi tên cơ sở giam giữ",
"Ghi chức danh người ký"
]
},
"tt03-043": {
"art": "",
"bl": "125, 174, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 125, 165[6] và 173[7] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên8;",
"Căn cứ Lệnh tạm giam/Lệnh bắt bị can để tạm giam số … ngày … tháng … năm … của9… đối với10… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;",
"Căn cứ Quyết định gia hạn tạm giam lần thứ … /Quyết định gia hạn thời hạn tạm giam để truy tố số … ngày … tháng … năm … của11… (nếu có) đối với10... về tội… quy định tại khoản … Điều … của Bộ luật Hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp hủy bỏ biện pháp tạm giam ở giai đoạn điều tra và truy tố",
"Trường hợp hủy bỏ biện pháp tạm giam trong giai đoạn truy tố thì bổ sung Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại thì căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam/ Lệnh bắt bị can để tạm giam",
"Ghi họ tên bị can đang bị tạm giam",
"Ghi tên Viện kiểm sát có thẩm quyền gia hạn tạm giam",
"Ghi lý do hủy bỏ biện pháp tạm giam theo Điều 125 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền có trách nhiệm thực hiện Lệnh/Quyết định, cơ sở giam giữ",
"Không ghi Điều 3 trong trường hợp người bị buộc tội không còn là bị can",
"Ghi chức danh người ký"
]
},
"tt03-044": {
"art": "",
"bl": "122, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 125 và 165[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 138 và Điều 139 của Luật Tư pháp người chưa thành niên[7];",
"Căn cứ Lệnh tạm giam/Lệnh bắt bị can để tạm giam số … ngày … tháng … năm … của[8]… đối với[9]... về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;",
"Căn cứ Quyết định gia hạn tạm giam lần thứ …/Quyết định gia hạn thời hạn tạm giam để truy tố số … ngày … tháng … năm … của Viện kiểm sát[10]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp thay thế biện pháp tạm giam bằng biện pháp bảo lĩnh/đặt tiền để bảo đảm/giám sát điện tử đối với người bị tạm giam là người chưa thành niên",
"Trường hợp thay thế biện pháp tạm giam trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh tạm giam/Lệnh bắt bị can để tạm giam",
"Ghi họ tên bị can",
"Ghi tên Viện kiểm sát có thẩm quyền gia hạn tạm giam",
"Ghi tên cơ quan, người có thẩm quyền điều tra đề nghị; nếu thay thế biện pháp tạm giam trong giai đoạn truy tố thì không ghi căn cứ này",
"Bảo lĩnh/đặt tiền để bảo đảm/giám sát điện tử đối với người bị tạm giam là người chưa thành niên",
"Không quá thời hạn quy định tại Điều 121, Điều 122 của Bộ luật Tố tụng hình sự hoặc Điều 139 của Luật Tư pháp người chưa thành niên",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-045": {
"art": "",
"bl": "41, 121, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 121 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … Bộ luật Hình s"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp cơ quan, người có thẩm quyền điều tra ra Quyết định về việc bảo lĩnh theo quy định tại khoản 4 Điều 121 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định về việc bảo lĩnh",
"Ghi chức danh người ký"
]
},
"tt03-046": {
"art": "",
"bl": "41, 121, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 121 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp cơ quan, người có thẩm quyền điều tra ra Quyết định về việc bảo lĩnh theo quy định tại khoản 4 Điều 121 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định về việc bảo lĩnh",
"Ghi chức danh người ký"
]
},
"tt03-047": {
"art": "",
"bl": "41, 121, 236, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 121, 236 và 241 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên5;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của6… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của7… đối với8… về tội … quy định tại khoản … Điều … của Bộ luật Hình s"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, tổ chức, cá nhân nhận bảo lĩnh"
]
},
"tt03-048": {
"art": "",
"bl": "125, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 121, 125 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định về việc bảo lĩnh số … ngày … tháng … năm … của[7]… đối với[8]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định về việc bảo lĩnh",
"Ghi họ tên bị can",
"Nêu lý do hủy bỏ Quyết định về việc bảo lĩnh theo quy định tại Điều 121 và Điều 125 Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-049": {
"art": "",
"bl": "41, 122, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 122 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp cơ quan, người có thẩm quyền điều tra ra Quyết định về việc đặt tiền để bảo đảm theo quy định tại khoản 3 Điều 122 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định về việc đặt tiền để bảo đảm",
"Ghi chức danh người ký"
]
},
"tt03-050": {
"art": "",
"bl": "41, 121, 122, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 121 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp cơ quan, người có thẩm quyền điều tra ra Quyết định về việc đặt tiền để bảo đảm theo quy định tại khoản 3 Điều 122 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định về việc đặt tiền để bảo đảm",
"Ghi chức danh người ký"
]
},
"tt03-051": {
"art": "",
"bl": "41, 122, 236, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 122, 236 và 241 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi họ tên người đặt tiền để bảo đảm thay thế biện pháp tạm giam đối với bị can",
"Ghi chức danh người ký"
]
},
"tt03-052": {
"art": "",
"bl": "125, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 121, 125 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định về việc đặt tiền để bảo đảm số … ngày … tháng … năm … của[7]… đối với[8]...;"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định về việc đặt tiền để bảo đảm",
"Ghi họ tên bị can",
"Nêu lý do hủy bỏ biện pháp đặt tiền để bảo đảm (Điều 122 và Điều 125 của Bộ luật Tố tụng hình sự)",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-053": {
"art": "",
"bl": "123, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 123, 165[5] và 168 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …,nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật H",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp ra Lệnh cấm đi khỏi nơi cư trú trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi rõ địa điểm mà cấm bị can đi khỏi"
]
},
"tt03-054": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Ủy ban nhân dân cấp xã nơi bị can cư trú/đơn vị Quân đội được giao quản lý bị can",
"Ghi họ tên bị can",
"Ghi chức danh người ký"
]
},
"tt03-055": {
"art": "",
"bl": "125, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 123, 125 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Lệnh cấm đi khỏi nơi cư trú số … ngày … tháng … năm … của[7]…;",
"Căn cứ Quyết định[8]… số … ngày … tháng … năm … của[9]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp quyết định việc cấm đi khỏi nơi cư trú trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị cấm đi khỏi nơi cư trú là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh cấm đi khỏi nơi cư trú",
"Ghi một trong các quyết định theo quy định tại các điểm a, b và c khoản 1 Điều 125 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định không khởi tố vụ án hình sự, Quyết định đình chỉ điều tra vụ án hình sự/đình chỉ vụ án hình sự, Quyết định đình chỉ vụ án hình sự điều tra đối với bị can/đình chỉ vụ án hình sự đối với bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-056": {
"art": "",
"bl": "241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 124 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp tạm hoãn xuất cảnh trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm hoãn xuất cảnh là người chưa thành niên",
"Ghi họ tên người bị tạm hoãn xuất cảnh",
"Ghi tên cơ quan quản lý xuất, nhập cảnh",
"Ghi chức danh người ký"
]
},
"tt03-057": {
"art": "",
"bl": "241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 124, 125 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định tạm hoãn xuất cảnh số … ngày … tháng … năm … của[7]… đối với[8]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp tạm hoãn xuất cảnh trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp bị áp dụng biện pháp tạm hoãn xuất cảnh là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm hoãn xuất cảnh",
"Ghi họ tên người bị áp dụng biện pháp tạm hoãn xuất cảnh",
"Ghi lý do hủy bỏ biện pháp tạm hoãn xuất cảnh",
"Ghi tên cơ quan quản lý xuất, nhập cảnh; cơ quan, tổ chức, cá nhân liên quan",
"Ghi chức danh người ký"
]
},
"tt03-058": {
"art": "",
"bl": "241, 459",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 119 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của8… đối với9… về tội … quy định tại khoản … Điều … của Bộ luật Hình s"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp quyết định tạm giam bị can trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự; trường hợp vụ án áp dụng thủ tục rút gọn thì căn cứ Điều 459 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, người có thẩm quyền điều tra; cơ sở giam giữ; cơ quan, tổ chức, cá nhân có liên quan"
]
},
"tt03-059": {
"art": "",
"bl": "41, 119, 236, 240, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 119, 236, 240 và 241 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 138 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Lệnh bắt bị can để tạm giam/Lệnh tạm giam số … ngày … tháng … năm … của Viện kiểm sát2…;",
"Căn cứ Quyết định gia hạn thời hạn quyết định việc truy tố số … ngày … tháng … năm … của Viện kiểm sát2… đối với8…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên cơ sở giam giữ; cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị tạm giam là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can bị tạm giam"
]
},
"tt03-060": {
"art": "",
"bl": "42, 127, 182",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 127 và 182 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 141 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (hoặc Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật Hìn",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (hoặc Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ lu"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị áp giải là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi lý do cần áp giải theo quy định tại Điều 127 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có trách nhiệm thực hiện việc áp giải"
]
},
"tt03-061": {
"art": "",
"bl": "127, 440",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 66[6] và 127 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 và Điều 141 của Luật Tư pháp người chưa thành niên[7];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự (nếu có);"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ Người làm chứng, người bị tố giác, người bị kiến nghị khởi tố, người bị hại hoặc người đại diện theo pháp luật của pháp nhân",
"Hoặc Điều 57 hoặc Điều 62 hoặc Điều 440 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị dẫn giải là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi họ tên người cần dẫn giải",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi lý do cần dẫn giải theo quy định tại Điều 127 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có trách nhiệm thực hiện việc dẫn giải"
]
},
"tt03-062": {
"art": "",
"bl": "128, 241, 437",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 128 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (hoặc Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (hoặc Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ lu"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Nội dung phân công Kiểm sát viên chỉ ghi trong trường hợp kê biên tài sản trong giai đoạn truy tố",
"Ghi rõ: chủ tài sản, người quản lý hợp pháp hoặc người thân thích của bị can",
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp ra Lệnh kê biên tài sản trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự; trường hợp ra Lệnh kê biên tài sản của pháp nhân thì bổ sung căn cứ Điều 436 và Điều 437 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị kê biên là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can, tên pháp nhân bị khởi tố",
"Nêu lý do, căn cứ kê biên tài sản theo quy định tại Điều 128 của Bộ luật Tố tụng hình sự",
"Liệt kê tài sản bị kê biên; trường hợp tài sản có đăng ký quyền sở hữu, quyền sử dụng thì cần phải ghi rõ giấy chứng nhận số … ngày … nơi cấp … người được cấp …",
"Ghi họ tên người có tài sản bị kê biên; trường hợp kê biên tài sản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi tên cơ quan, người có trách nhiệm thi hành Lệnh kê biên tài sản; cơ quan, tổ chức, cá nhân có liên quan"
]
},
"tt03-063": {
"art": "",
"bl": "128",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi họ tên bị can; trường hợp kê biên tài sản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi rõ tên gọi, số lượng, tình trạng từng tài sản bị kê biên",
"Ghi rõ: chủ tài sản, người quản lý hợp pháp hoặc người thân thích của người bị kê biên tài sản"
]
},
"tt03-064": {
"art": "",
"bl": "130, 241, 437",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 128, 130 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Lệnh kê biên tài sản số … ngày … tháng … năm … của[7]… đối với[8]...;"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp ra Lệnh kê biên tài sản trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự; trường hợp ra Lệnh kê biên tài sản của pháp nhân thì bổ sung căn cứ Điều 436 và Điều 437 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị kê biên là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh kê biên tài sản",
"Ghi họ tên bị can; trường hợp kê biên tài sản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Nêu lý do hủy bỏ Lệnh kê biên tài sản theo quy định tại Điều 130 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-065": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi cơ quan có thẩm quyền ra Quyết định hủy bỏ biện pháp kê biên tài sản",
"Ghi họ tên bị can; trường hợp kê biên tài sản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi họ tên của người được giao bảo quản tài sản bị kê biên gồm: chủ tài sản hoặc người quản lý hợp pháp hoặc người thân thích"
]
},
"tt03-066": {
"art": "",
"bl": "241, 438",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 129 và 165[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[7];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (hoặc Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[8]… về tội … quy định tại khoản … Điều … của Bộ ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (hoặc Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[9]… đối với[10]… về tội … quy định tại khoản … Điều … của Bộ l"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Lệnh này được áp dụng đối với người bị buộc tội hoặc người khác liên quan đến hành vi phạm tội của người bị buộc tội",
"Trường hợp ra Lệnh phong tỏa tài khoản trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự; trường hợp ra Lệnh phong tỏa tài khoản đối với pháp nhân thì bổ sung căn cứ Điều 436 và Điều 438 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị phong tỏa tài khoản là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can, tên pháp nhân bị khởi tố",
"Ghi căn cứ và lý do cần áp dụng biện pháp phong tỏa tài khoản theo quy định tại Điều 129 và Điều 438 của Bộ luật Tố tụng hình sự",
"Ghi họ tên người có tài khoản bị phong tỏa; trường hợp phong tỏa tài khoản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Nội dung phân công Kiểm sát viên chỉ ghi trong trường hợp phong tỏa tài khoản trong giai đoạn truy tố; trường hợp Viện kiểm sát ra Lệnh trong giai đoạn khởi tố, điều tra thì Viện kiểm sát chuyển lệnh cho cơ quan, người có thẩm quyền điều tra để tổ chức thực hiện",
"Ghi rõ Tổ chức tín dụng/Kho bạc Nhà nước đang quản lý tài khoản bị phong tỏa",
"Ghi chức danh người ký"
]
},
"tt03-067": {
"art": "",
"bl": "178",
"rel": "",
"canCu": [
"Căn cứ Điều 129 và Điều 178 của Bộ luật Tố tụng hình sự, chúng tôi đã đọc Lệnh phong tỏa tài khoản và tiến hành lập biên bản phong tỏa tài khoản như sau:"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi tên Tổ chức tín dụng/Kho bạc Nhà nước đang quản lý tài khoản bị phong tỏa",
"Ghi họ tên người bị phong tỏa; trường hợp phong tỏa tài khoản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi rõ thông tin tài khoản, số lượng tài khoản bị phong tỏa, số tiền hiện có trong tài khoản bị phong tỏa"
]
},
"tt03-068": {
"art": "",
"bl": "130, 236, 438",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 129, 130 và 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Viện kiểm sát hủy bỏ Lệnh phong tỏa tài khoản trong giai đoạn truy tố thì căn cứ Điều 236 của Bộ luật Tố tụng hình sự; huỷ bỏ Lệnh phong tỏa tài khoản đối với pháp nhân thì bổ sung căn cứ Điều 438 của Bộ luật Tố tụng hình sự.",
"Chỉ ghi căn cứ này trong trường hợp người bị phong tỏa tài khoản là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh phong tỏa tài khoản",
"Ghi họ tên người, tên pháp nhân có tài khoản bị phong tỏa",
"Nêu lý do hủy bỏ Lệnh phong tỏa tài khoản theo quy định tại Điều 130 của Bộ luật Tố tụng hình sự",
"Trường hợp phong tỏa tài khoản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật, …)",
"Ghi tên Tổ chức tín dụng/Kho bạc Nhà nước đang quản lý tài khoản bị phong tỏa"
]
},
"tt03-069": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi tên Tổ chức tín dụng/Kho bạc Nhà nước đang quản lý tài khoản bị phong tỏa",
"Ghi họ tên người bị phong tỏa; trường hợp phong tỏa tài khoản của pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi rõ thông tin tài khoản, số lượng tài khoản, số tiền được hủy bỏ biện pháp phong tỏa"
]
},
"tt03-070": {
"art": "",
"bl": "41, 165, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 236 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của[5]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi họ tên Phó Viện trưởng được phân công",
"Ghi chức danh người ký"
]
},
"tt03-071": {
"art": "",
"bl": "41, 42, 43, 165, 236",
"rel": "Phân công giai đoạn điều tra – truy tố; xét xử dùng QC09-02",
"canCu": [
"Căn cứ các điều 41, 42, 43, 165 và 236 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của[6]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tùy từng trường hợp ghi Kiểm sát viên, Kiểm tra viên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi họ tên Kiểm sát viên, Kiểm tra viên được phân công",
"Trường hợp phân công nhiều Kiểm sát viên thì ghi rõ Kiểm sát viên thụ lý chính",
"Ghi chức danh người ký"
]
},
"tt03-072": {
"art": "",
"bl": "41, 42, 43, 49, 52, 165, 236",
"rel": "Xét xử dùng QC09-03",
"canCu": [
"Căn cứ các điều 41, 42, 43, 49, 52, 165 và 236 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của[6]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;",
"Căn cứ Quyết định phân công/Thông báo thực hành quyền công tố, kiểm sát việc giải quyết vụ án hình sự số … ngày … tháng … năm … của Viện kiểm sát[7]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tùy từng trường hợp thay đổi thì ghi Viện trưởng, Phó Viện trưởng, Kiểm sát viên, Kiểm tra viên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên Viện kiểm sát ra Quyết định phân công/thông báo thực hành quyền công tố, kiểm sát việc giải quyết vụ án hình sự",
"Ghi lý do cần thay đổi",
"Ghi họ tên người được phân công",
"Ghi họ tên người bị thay đổi",
"Ghi chức danh người ký"
]
},
"tt03-073": {
"art": "",
"bl": "51, 166",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 51 và 160[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định phân công5… số … ngày … tháng … năm … của[7]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp yêu cầu thay đổi Thủ trưởng, Cấp trưởng, Phó Thủ trưởng, Cấp phó, Điều tra viên, cán bộ điều tra trong giai đoạn điều tra thì căn cứ Điều 166 của Bộ luật Tố tụng hình sự",
"Ghi cơ quan, người có thẩm quyền ra Quyết định phân công",
"Ghi rõ lý do yêu cầu thay đổi theo quy định tại Điều 51 của Bộ luật Tố tụng hình sự",
"Hoặc Cấp trưởng",
"Ghi tên cơ quan ra Quyết định thay đổi",
"Trong trường hợp yêu cầu Điều tra viên là Trưởng/Phó trưởng Công an cấp xã",
"Ghi họ tên, chức danh người bị thay đổi",
"Ghi rõ nhiệm vụ giải quyết vụ việc/điều tra vụ án nào",
"Ghi chức danh người ký"
]
},
"tt03-074": {
"art": "",
"bl": "70",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 70 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi lý do cử người phiên dịch/người dịch thuật theo quy định tại Điều 70 của ࠀࠂࠄࠆࠈࠊࠤࠦࠨࠪࠬ࠮࢐뗍떗榁㑊ᔫ침뜫ᘀ써뽣伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ침뜫ᘀ써뽣 ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ침뜫ᘀ써뽣䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ침뜫ᘀ써뽣伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀ침뜫ᘀ써뽣 ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮ침뜫ᘀ써뽣㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ै̯jᔀ침Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, tổ chức phiên dịch/dịch thuật",
"Ghi họ tên người tham gia tố tụng được phiên dịch",
"Ghi tên tài liệu cần dịch thuật",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự"
]
},
"tt03-075": {
"art": "",
"bl": "70",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 70 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi lý do cần thay đổi người phiên dịch/người dịch thuật",
"Ghi têࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐꿍駍抁㙌ᔪⱨ㩆ᘀ뽨ﰀ㔀脈䩏䩑࡜涁ै渄ै猄ै琄ैᔫⱨ㩆ᘀ뽨ﰀ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀⱨ㩆ᘀ뽨ﰀ ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯⱨ㩆ᘀ뽨ﰀ䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫⱨ㩆ᘀ뽨ﰀ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀⱨ㩆ᘀ뽨ﰀ ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮⱨ㩆ᘀ뽨ﰀ㔀脈䩏䩑࡜憁ᩊ洀ै渄n cơ quan, người có thẩm quyền điều tra",
"Ghi họ tên người phiên dịch/người dịch thuật phải thay đổi",
"Ghi họ tên người tham gia tố tụng được phiên dịch",
"Ghi tên tài liệu cần dịch thuật",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự"
]
},
"tt03-076": {
"art": "",
"bl": "70",
"rel": "",
"canCu": [
"Căn cứ Điều 41, khoản 4 và khoản 5 Điều 70 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi lý do cần thay đổi người phiên dịch/người dịch thuật theo quy định tại khoản 4 Điều 70 của Bộ luật Tố tụng hình sự",
"Ghi họ tên người đang được cử làm phiên dịch/dịch thuật",
"Ghi họ tên người tham gia tố tụng được phiên dịch",
"Ghi tên tài liệu cần dịch thuật",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi tên cơ quan, tổ chức phiên dịch/dịch thuật",
"Ghi chức danh người ký"
]
},
"tt03-077": {
"art": "",
"bl": "42, 76, 243",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 76[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp tổ chức thuộc điểm a và điểm bࠀࠂࠄࠆࠈࠊࠤࠦࠨࠪࠬ࠮࢐뗍떗榁㑊ᔫ콨ሏᘀ╨ᵵ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ콨ሏᘀ╨ᵵ ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ콨ሏᘀ╨ᵵ䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ콨ሏᘀ╨ᵵ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀ콨ሏᘀ╨ᵵ ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮ콨ሏᘀ╨ᵵ㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ै̯jᔀ콨ሏᘀ쭨⩓伀J儀J唀Ĉ࡜憁ᩊ洀H渄H甄Ĉᘆ︼̫jᔀ졣ᘀ︼䌀ᩊ khoản 2 Điều 76 của Bộ luật Tố tụng hình sự thì yêu cầu; thuộc",
"Trường hợp người bị buộc tội là người chưa thành niên thì căn cứ Điều 42, Điều 76 của Bộ luật Tố tụng hình sự và Điều 14 của Luật Tư pháp người chưa thành niên; trường hợp truy tố vắng mặt bị can thì căn cứ các điều 42, 76 và 243 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên cơ quan, tổ chức theo quy định tại khoản 2 Điều 76 của Bộ luật Tố tụng hình sự"
]
},
"tt03-078": {
"art": "",
"bl": "42, 72, 73, 78",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 72, 73 và 78 của Bộ luật Tố tụng hình sự."
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người bào chữa",
"Ghi họ tên người bị tố giác, bị kiến nghị khởi tố/người bị buộc tội được bào chữa",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi tên cơ sở giam giữ"
]
},
"tt03-079": {
"art": "",
"bl": "42, 72, 73, 78",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 72, 73 và 78 của Bộ luật Tố tụng hình sự;",
"Căn cứ Thông báo về việc đăng ký người bào chữa số … ngày … tháng … năm … của[5]…;"
],
"fields": [
"Họ tên bị can/bị cáo/người bị giữ",
"Bị hại, người làm chứng, người bào chữa…"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người ra Thông báo về việc đăng ký người bào chữa",
"Ghi họ tên người đăng ký bào chữa",
"Ghi họ tên người bị buộc tội được bào chữa",
"Ghi tên cơ sở giam giữ"
]
},
"tt03-080": {
"art": "",
"bl": "42, 72, 78",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 72 và 78 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người bào chữa",
"Ghi họ tên người bị buộc tội được bào chữa",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi lý do từ chối việc đăng ký bào chữa theo quy định tại khoản 5 Điều 78 của Bộ luật Tố tụng hình sự"
]
},
"tt03-081": {
"art": "",
"bl": "74",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 74 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp cần giữ bí mật điều tra theo Điều 74 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền điều tra; cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-082": {
"art": "",
"bl": "79",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 79 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 131 của Luật Tư pháp người chưa thành niên[5],"
],
"fields": [
"Họ tên bị can/bị cáo/người bị giữ",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi căn cứ này trong trường hợp thông báo hoạt động tố tụng cho người bào chữa của người chưa thành niên",
"Ghi rõ hoạt động tố tụng (hỏi cung, lấy lời khai, đối chất,...)",
"Ghi họ tên người bị buộc tội"
]
},
"tt03-083": {
"art": "",
"bl": "42, 68, 69",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 68 và 69 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)",
"Vật chứng, tài sản",
"Giám định, định giá"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi lý do yêu cầu thay đổi người giám định/người định giá tài sản",
"Ghi tên cơ quan, người có thẩm quyền trưng cầu giám định/yêu cầu định giá tài sản",
"Họ tên người giám định/người định giá tài sản cần thay đổi",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi chức danh người ký"
]
},
"tt03-084": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 68/69 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định trưng cầu giám định/Yêu cầu định giá tài sản số … ngày … tháng … năm … của[5]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)",
"Vật chứng, tài sản",
"Giám định, định giá"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tên cơ quan, người có thẩm quyền ra Quyết định trưng cầu giám định/Yêu cầu định giá tài sản",
"Ghi lý do thay đổi người giám định/người định giá tài sản theo quy định tại Điều 68/69 của Bộ luật Tố tụng hình sự",
"Ghi họ tên người đang được cử giám định/định giá tài sản",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi tên tổ chức giám định/định giá tài sản",
"Ghi chức danh người ký"
]
},
"tt03-085": {
"art": "",
"bl": "41, 165, 169",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 169 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên ࠀࠂࠄࠞࠠࠢࠤࠦࠨࢊࢌࢎ럕ꇕ檉㱔&̫jᔀ䁨ᘀ륨唀Ĉ࡜憁ᩊ洀H渄H猄ै甄Ĉᔮ䁨ᘀﵨ吷㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ䁨ᘀﵨ吷伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ䁨ᘀﵨ吷 ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ䁨ᘀﵨ吷䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮ЉViện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi lý do chuyển vụ án hình sự để điều tra theo thẩm quyền quy định tại khoản 1 Điều 169 của Bộ luật Tố tụng hình sự",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số… ngày… tháng… năm…",
"Ghi tên cơ quan, người có thẩm quyền đang tiến hành điều tra vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-086": {
"art": "",
"bl": "41",
"rel": "",
"canCu": [
"Căn cứ Điều 41 của Bộ luật Tố tụng hình sự;",
"Căn cứ khoản 2 Điều 10 của Thông tư số 02/2025/TT-VKSTC ngày 30/6/2025 của Viện trưởng Viện kiểm sát nhân dân tối cao quy định thẩm quyền của Viện kiểm sát nhân dân các cấp trong thực hành quyền công tố và kiểm sát việc "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi tên Viện kiểm sát đang thực hành quyền công tố, kiểm sát việc giải quyết vụ việc/vụ án",
"Ghi tên Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát việc giải quyết vụ việc/vụ án",
"Ghi chức danh người ký"
]
},
"tt03-087": {
"art": "",
"bl": "165",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Đánh giá chứng cứ (phần viết)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do yêu cầu điều tra",
"Ghi tên cơ quan, người có thẩm quyền điều tra"
]
},
"tt03-088": {
"art": "",
"bl": "170",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 170 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định nhập vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án và ghi rõ số … ngày … tháng … năm … của từng Quyết định khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-089": {
"art": "",
"bl": "170",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 170 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 143 của Luật Tư pháp người chưa thành niên[5];"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tách vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-090": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 179[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên của người hoặc tên pháp nhân bị khởi tố",
"Ghi chức danh người ký"
]
},
"tt03-091": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên của người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định thay đổi Quyết định khởi tố bị can",
"Trường hợp thay đổi họ tên, tuổi, nhân thân bị can thì ghi rõ nội dung thay đổi",
"Ghi chức danh người ký"
]
},
"tt03-092": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên của người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định bổ sung Quyết định khởi tố bị can",
"Ghi chức danh người ký"
]
},
"tt03-093": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định thay đổi Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi chức danh người ký"
]
},
"tt03-094": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định bổ sung Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi chức danh người ký"
]
},
"tt03-095": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 165[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/ࠀࠂࠄࠆࠠࠢࠤࠦࠨࠪࢆ࢈ࢊ퇩톳薝偦∸̫jᔀ퉨ꄗᘀ荨묿唀Ĉ࡜憁ᩊ洀H渄H猄ै甄Ĉᔮ퉨ꄗᘀ���㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैthành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan ra Quyết định hủy bỏ Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can bị hủy",
"Trường hợp Viện kiểm sát cấp trên hủy bỏ Quyết định hủy bỏ Quyết định khởi tố bị can của Viện kiểm sát cấp dưới thì yêu cầu Viện kiểm sát cấp dưới phê chuẩn Quyết định khởi tố bị can của cơ quan, người có thẩm quyền điều tra để tiến hành điều tra; trường hợp Viện kiểm sát hủy bỏ Quyết định hủy bỏ Qu",
"Ghi chức danh người ký"
]
},
"tt03-096": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 179[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi lý do đưa ra yêu cầu khởi tố bị can theo quy định tại Điều 179 và Điều 433 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người bị buộc tội. Trường hợp pháp nhân thì ghi đầy đủ thông tin của pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)"
]
},
"tt03-097": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 179[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi, bổ sung Quyết định khởi tố vụ án số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Nội dung vụ án, hành vi (phần viết)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp bị can là pháp nhân thì ghi đầy đủ thông tin pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Nêu rõ hành vi phạm tội và lý do khởi tố bị can theo quy định tại Điều 179 và Điều 433 của Bộ luật Tố tụng hình sự",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố"
]
},
"tt03-098": {
"art": "",
"bl": "180, 433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi căn cứ thay đổi Quyết định khởi tố bị can theo quy định tại khoản 1 Điều 180 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-099": {
"art": "",
"bl": "180, 433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi căn cứ thay đổi Quyết định khởi tố bị can theo quy định tại Điều 180 của Bộ luật Tố tụng hình sự",
"Trường hợp thay đổi họ tên, tuổi, nhân thân bị can thì ghi rõ nội dung thay đổi",
"Ghi chức danh người ký"
]
},
"tt03-100": {
"art": "",
"bl": "180, 433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Gࠀࠂࠄࠆࠠࠢࠤࠦࠨࠪࢌࢎ࢐࢒ﳼ颰捹㍋(ᔔ䝨蕔ᘀᡨἋ伀J儀J̯jᔀ䝨蕔ᘀᡨἋ伀J儀J唀Ĉ࡜憁ᩊ洀H渄H甄Ĉᔮ䝨蕔ᘀБ㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ䝨蕔ᘀБ伀J儀J尀hi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do bổ sung Quyết định khởi tố bị can (theo quy định tại khoản 2 Điều 180 của Bộ luật Tố tụng hình sự)",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-101": {
"art": "",
"bl": "180, 433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 180[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát ࠀࠂࠄࠆࠠࠢࠤࠦࠨࠪࢌࢎ࢐࢒ﳼ颰捹㍋(ᔔꥨᘀ潨㜬伀J儀J̯jᔀꥨᘀ潨㜬伀J儀J唀Ĉ࡜憁ᩊ洀H渄H甄Ĉᔮꥨᘀ≨鱬㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫꥨᘀ≨鱬伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀꥨᘀ≨鱬 ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯꥨᘀ≨鱬䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫꥨᘀ≨鱬伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̻jᔀꥨᘀ≨鱬 ቊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮꥨcấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do bổ sung Quyết định khởi tố bị can (theo quy định tại khoản 2 Điều 180 của Bộ luật Tố tụng hình sự)",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-102": {
"art": "",
"bl": "433",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 179[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp bị can là pháp nhân thì bổ sung căn cứ Điều 433 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên của người hoặc tên pháp nhân bị khởi tố",
"Ghi chức danh người ký"
]
},
"tt03-103": {
"art": "",
"bl": "172",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 172 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định gia hạn thời hạn điều tra vụ án hình sự lần thứ … số … ngày … tháng … năm … của Viện kiểm sát2…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền đề nghị gia hạn thời hạn điều tra vụ án hình sự",
"Trường hợp gia hạn theo khoản 3 Điều 172 của Bộ luật Tố tụng hình sự thì ghi là “gia hạn trong trường hợp đặc biệt”",
"Ghi chức danh người ký"
]
},
"tt03-104": {
"art": "",
"bl": "172, 174",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 172[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định phục hồi điều tra vụ án hình sự số … ngày … tháng … năm … của[8]…. (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị ࠀࠆࠠࠢࠤࠦࠨࠪࢌࢎ࢐࢒������醩屲ⱄ!ᔔ㕨덪ᘀ㙨댬伀J儀J̯jᔀ㕨덪ᘀ㙨댬伀J儀J唀Ĉ࡜憁ᩊ洀H渄H甄Ĉᔮ㕨덪ᘀ偨＾㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ㕨덪ᘀ偨＾伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ㕨덪ᘀ偨＾ ቊ䌀phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ lần gia hạn; trường hợp gia hạn đối với vụ án phục hồi điều tra thì không cần ghi mục này; trường hợp gia hạn lần thứ 2 trở đi phải ghi rõ căn cứ gia hạn lần liền kề trước đó",
"Trường hợp vụ án phục hồi điều tra thì bổ sung căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định phục hồi điều tra vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền đề nghị gia hạn thời hạn điều tra vụ án hình sự",
"Trường hợp gia hạn theo khoản 3 Điều 172 của Bộ luật Tố tụng hình sự thì ghi là “gia hạn trong trường hợp đặc biệt”",
"Ghi tên cơ quan, người có thẩm quyền điều tra. Trường hợp Viện kiểm sát cấp trên gia hạn điều tra theo đề nghị của Viện kiểm sát cấp dưới thì ghi tên cơ quan có thẩm quyền điều tra và Viện kiểm sát đã đề nghị gia hạn thời hạn điều tra vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-105": {
"art": "",
"bl": "174",
"rel": "",
"canCu": [
"Căn cứ Điều 41, 165, 172[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định phục hồi điều tra vụ án hình sự số … ngày … tháng … năm … của[7]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Đối với vụ án phục hồi điều tra thì bổ sung căn cứ Điều 174 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định phục hồi điều tra vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền đề nghị gia hạn thời hạn điều tra",
"Ghi theo quy định tại Điều 172 hoặc Điều 174 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra, Viện kiểm sát (nếu có)",
"Ghi chức danh người ký"
]
},
"tt03-106": {
"art": "",
"bl": "42, 165, 231, 236, 247",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 165, 231, 236 và 247 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với:"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi lý do truy nã bị can theo Điều 231 hoặc Điều 247 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra"
]
},
"tt03-107": {
"art": "",
"bl": "41, 165, 229",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 229 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ điều tra vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-108": {
"art": "",
"bl": "443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 229[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ Quyết định tạm đình chỉ điều tra bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ điều tra bị can",
"Ghi chức danh người ký"
]
},
"tt03-109": {
"art": "",
"bl": "443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 229[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ Quyết định tạm đình chỉ điều tra vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ điều tra vụ án hình sự đối với bị can",
"Ghi chức danh người ký"
]
},
"tt03-110": {
"art": "",
"bl": "41, 165, 230",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 230 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đình chỉ điều tra vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-111": {
"art": "",
"bl": "443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 230[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ Quyết định đình chỉ điều tra bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đình chỉ điều tra bị can",
"Ghi chức danh người ký"
]
},
"tt03-112": {
"art": "",
"bl": "443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 229[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ Quyết định đình chỉ điều tra vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đình chỉ điều tra vụ án hình sự đối với bị can",
"Ghi chức danh người ký"
]
},
"tt03-113": {
"art": "",
"bl": "229, 230, 235",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 229[5] và 235 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự số … ngày … tháng … năm … của[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;",
"Căn cứ Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự số … ngày … tháng … năm … của[8] … về tội … quy định tại khoản … Điều … của Bộ luật Hình sự (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp việc điều tra bị tạm đình chỉ thì căn cứ Điều 229 của Bộ luật Tố tụng hình sự; trường hợp bị đình chỉ thì căn cứ Điều 230 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự",
"Ghi lý do phục hồi điều tra vụ án hình sự theo quy định tại Điều 235 của Bộ luật Tố tụng hình sự",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-114": {
"art": "",
"bl": "229, 230, 235, 431",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 229[5] và 235[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều …của Bộ luật Hìn",
"Căn cứ Quyết định tạm đình chỉ (hoặc Quyết định đình chỉ) điều tra bị can số … ngày … tháng … năm … của[10]…;",
"Căn cứ Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra bị can số … ngày … tháng … năm … của[11]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp việc điều tra bị tạm đình chỉ thì căn cứ Điều 229 của Bộ luật Tố tụng hình sự; trường hợp bị đình chỉ thì căn cứ Điều 230 của Bộ luật Tố tụng hình sự",
"Trường hợp yêu cầu phục hồi điều tra vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 431 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra bị can",
"Ghi lý do phục hồi điều tra bị can",
"Ghi chức danh người ký"
]
},
"tt03-115": {
"art": "",
"bl": "229, 230, 235, 431",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 229[5] và 235[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều …của Bộ luật Hìn",
"Căn cứ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự đối với bị can số … ngày … tháng … năm … của[10]…;",
"Căn cứ Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự đối với bị can số … ngày … tháng … năm … của[11]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp việc điều tra bị tạm đình chỉ thì căn cứ Điều 229 của Bộ luật Tố tụng hình sự; trường hợp bị đình chỉ thì căn cứ Điều 230 của Bộ luật Tố tụng hình sự",
"Trường hợp yêu cầu phục hồi điều tra vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 431 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự đối với bị can",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) điều tra vụ án hình sự đối với bị can",
"Ghi lý do phục hồi điều tra vụ án hình sự đối với bị can",
"Ghi chức danh người ký"
]
},
"tt03-116": {
"art": "",
"bl": "41, 157, 165, 235",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 157, 165 và 235 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định đình chỉ điều tra vụ án hình sự số … ngày … tháng … năm … của[6]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đình chỉ điều tra vụ án hình sự",
"Ghi lý do, căn cứ phục hồi điều tra vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra và cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-117": {
"art": "",
"bl": "41, 157, 165, 235",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 157, 165 và 235 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Quyết định đình chỉ điều tra bị can số … ngày … tháng … năm … của8… đối với7... về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đình chỉ điều tra bị can",
"Ghi lý do, căn cứ phục hồi điều tra bị can đã đình chỉ theo khoản 5 và khoản 6 Điều 157 của Bộ luật Tố tụng hình sự mà bị can không đồng ý và yêu cầu điều tra lại",
"Trường hợp bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi tên cơ quan, người có thẩm quyền điều tra và cơ quan, tổ chức, cá nhân có liên quan"
]
},
"tt03-118": {
"art": "",
"bl": "41, 157, 165, 235",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 157, 165 và 235 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Quyết định đình chỉ điều tra vụ án hình sự đối với bị can số … ngày … tháng … năm … của8 … đối với7 ... về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đình chỉ điều tra vụ án hình sự đối với bị can",
"Ghi lý do, căn cứ phục hồi điều tra vụ án đối với bị can đã đình chỉ theo khoản 5 và khoản 6 Điều 157 của Bộ luật Tố tụng hình sự mà bị can không đồng ý và yêu cầu điều tra lại",
"Trường hợp bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi tên cơ quan, người có thẩm quyền điều tra và cơ quan, tổ chức, cá nhân có liên quan"
]
},
"tt03-119": {
"art": "",
"bl": "195",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 192, 193 và 194[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp khám xét chỗ ở, nơi làm việc, địa điểm, phương tiện thì bổ sung căn cứ Điều 195 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh khám xét",
"Ghi họ tên người bị khám xét",
"Ghi lý do, căn cứ phê chuẩn Lệnh khám xét",
"Ghi chức danh người ký"
]
},
"tt03-120": {
"art": "",
"bl": "195",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 192, 193 và 194[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp khám xét chỗ ở, nơi làm việc, địa điểm, phương tiện thì bổ sung căn cứ Điều 195 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh khám xét",
"Ghi họ tên người bị khám xét",
"Ghi lý do, căn cứ không phê chuẩn Lệnh khám xét (không có căn cứ hoặc không đúng thẩm quyền)",
"Ghi chức danh người ký"
]
},
"tt03-121": {
"art": "",
"bl": "41, 165, 192, 197",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 192 và 197 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tùy từng trường hợp thì ghi rõ thu giữ thư tín, điện tín, bưu kiện, bưu phẩm",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh thu giữ",
"Ghi lý do, căn cứ phê chuẩn Lệnh thu giữ",
"Ghi chức danh người ký"
]
},
"tt03-122": {
"art": "",
"bl": "41, 165, 192, 197",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 192 và 197 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tùy từng trường hợp thì ghi rõ thu giữ thư tín, điện tín, bưu kiện, bưu phẩm",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh thu giữ",
"Ghi lý do, căn cứ không phê chuẩn Lệnh thu giữ (không có căn cứ hoặc không đúng thẩm quyền)",
"Ghi chức danh người ký"
]
},
"tt03-123": {
"art": "",
"bl": "204, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 204[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp quyết định thực nghiệm điều tra trong giai đoạn truy tố thì bổ sung căn cứ Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ ánhình sự",
"Ghi rõ thành phần quy định tại khoản 2 và khoản 3 Điều 204 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-124": {
"art": "",
"bl": "204",
"rel": "",
"canCu": [
"Căn cứ Điều 178 và Điều 204 của Bộ luật Tố tụng hình sự, tiến hành lập biên bản thực nghiệm điều tra về tình tiết/sự việc[5]"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Bị hại, người làm chứng, người bào chữa…"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi họ tên nhà chuyên môn tham gia (nếu có)",
"Ghi họ tên người bị tạm giữ, bị can, người bào chữa, bị hại, người làm chứng (nếu có)",
"Nội dung tình tiết/sự việc thực nghiệm điều tra",
"Ghi rõ điều kiện về thời tiết, khí hậu, ánh sáng",
"Ghi rõ phương pháp đo đạc, chụp ảnh, vẽ sơ đồ"
]
},
"tt03-125": {
"art": "",
"bl": "222",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 214/Điều 222 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Vật chứng, tài sản",
"Giám định, định giá"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người đề nghị trưng cầu giám định/yêu cầu định giá tài sản",
"Ghi lý do không chấp nhận đề nghị trưng cầu giám định/yêu cầu định giá tài sản theo quy định tại Điều 214/Điều 222 của Bộ luật Tố tụng hình sự"
]
},
"tt03-126": {
"art": "",
"bl": "68, 147, 205, 207, 208, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 68, 165/236[5], 205, 206, 208, 209, 213 và 214 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định trưng cầu giám định trong giai đoạn truy tố thì ghi Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp trưng cầu giám định theo quy định tại điểm d khoản 3 Điều 147 của Bộ luật Tố tụng hình sự thì không cần căn cứ này",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi họ tên, tư cách tham gia tố tụng của người đề nghị theo quy định tại Điều 207 của Bộ luật Tố tụng hình sự",
"Ghi lý do cần phải trưng cầu giám định",
"Ghi tên tổ chức, họ tên cá nhân được trưng cầu giám định; trường hợp trưng cầu giám định tổ chức thì ghi rõ địa chỉ, họ tên người đứng đầu tổ chức",
"Ghi rõ các nội dung trưng cầu giám định theo quy định tại khoản 2 Điều 205 của Bộ luật Tố tụng hình sự (tên và đặc điểm của đối tượng cần giám định, nội dung yêu cầu giám định,.....)",
"Ghi tóm tắt, diễn biến sự việc liên quan đến việc giám định",
"Ghi rõ tên, số lượng, nơi thu, đặc điểm, cách phát hiện, thu lượm, bảo quản, tình trạng niêm phong; có phải giữ nguyên vẹn không?",
"Ghi rõ các câu hỏi, yêu cầu giám định",
"Ghi rõ thời hạn giám định theo quy định tại Điều 208 của Bộ luật Tố tụng hình sự và Luật Giám định tư pháp",
"Ghi chức danh người ký"
]
},
"tt03-127": {
"art": "",
"bl": "147, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 69, 165/236[5], 215, 216 và 217 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Vật chứng, tài sản",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định yêu cầu định giá tài sản trong giai đoạn truy tố thì ghi căn cứ Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp trưng cầu giám định theo quy định tại điểm d khoản 3 Điều 147 của Bộ luật Tố tụng hình sự thì không cần căn cứ này",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi họ tên, tư cách tham gia tố tụng của người đề nghị",
"Ghi tên Hội đồng định giá được yêu cầu định giá tài sản",
"Ghi chức danh người ký"
]
},
"tt03-128": {
"art": "",
"bl": "222",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 214/Điều 222 của Bộ luật Tố tụng hình sự;",
"Căn cứ Bản kết luận giám định/kết luận định giá tài sản số … ngày … tháng … năm … của[5] ........................................................................................................................."
],
"fields": [
"Vật chứng, tài sản",
"Giám định, định giá"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, tổ chức, họ tên cá nhân ra Bản kết luận giám định/kết luận định giá tài sản",
"Ghi họ tên, tư cách tham gia tố tụng của người được thông báo theo quy định tại Điều 214/Điều 222 của Bộ luật Tố tụng hình sự"
]
},
"tt03-129": {
"art": "",
"bl": "68, 147, 207, 208, 210, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165/236[5], 205, 206, 208, 209, 210, 213 và 214 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định trưng cầu giám định bổ sung trong giai đoạn truy tố thì ghi căn cứ Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp trưng cầu giám định theo quy định tại điểm d khoản 3 Điều 147 của Bộ luật Tố tụng hình sự thì không cần căn cứ này",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi họ tên, tư cách tham gia tố tụng theo quy định tại Điều 207 của Bộ luật Tố tụng hình sự",
"Ghi tên tổ chức, cá nhân được trưng cầu giám định",
"Ghi lý do cần giám định bổ sung theo quy định tại khoản 1 Điều 210 của Bộ luật Tố tụng hình sự",
"Ghi tên tổ chức, cá nhân được trưng cầu giám định bổ sung, trường hợp trưng cầu tổ chức giám định bổ sung thì ghi rõ địa chỉ, họ tên người đứng đầu tổ chức",
"Ghi rõ mẫu vật cần giám định và mẫu vật so sánh",
"Ghi rõ những nội dung, yêu cầu giám định bổ sung",
"Ghi thời hạn giám định theo quy định tại Điều 208 của Bộ luật Tố tụng hình sự và Luật Giám định tư pháp",
"Ghi chức danh người ký"
]
},
"tt03-130": {
"art": "",
"bl": "68, 147, 207, 208, 211, 212, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165/236[6], 205, 206, 208, 209, 211, 213 và 214 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[9]… đối với[10]… về tội … quy định tại khoản … Điều … của Bộ luật H"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp giám định lại lần 2 thì ghi rõ quyết định giám định lại “lần thứ 2”",
"Trường hợp Qࠀࠂࠄࠆࠈࠊࠤࠦࠪࠬ࠮࢐࢖퓩ꊺꊄ䭪‵ᘨꡨꌔ㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫꡨꌔᘀ歨✛伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀꡨꌔᘀ歨✛ ᅊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔲꡨꌔᘀ歨✛㔀脈䩃䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ै̻jᔀꡨꌔᘀ歨✛ ᅊ㔀脈䩏䩑ࡕ封脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔮꡨꌔᘀ歨✛㔀脈䩏䩑࡜憁ᩊ洀ै渄ै猄ै琄ै̲jᔀꡨꌔᘀꡨuyết định trưng cầu giám định lại trong giai đoạn truy tố thì ghi căn cứ Điều 236 của Bộ luật Tố tụng hình sự, trường hợp giá",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp trưng cầu giám định theo quy định tại điểm d khoản 3 Điều 147 của Bộ luật Tố tụng hình sự thì không cần căn cứ này",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi họ tên, tư cách tham gia tố tụng theo quy định tại Điều 207 của Bộ luật Tố tụng hình sự",
"Ghi tên tổ chức, họ tên cá nhân được trưng cầu giám định",
"Ghi lý do cần giám định lại theo quy định tại khoản 1 Điều 211 của Bộ luật Tố tụng hình sự",
"Ghi tên tổ chức, cá nhân được trưng cầu giám định lại, trường hợp trưng cầu tổ chức giám định lại thì ghi rõ địa chỉ, họ tên người đứng đầu tổ chức",
"Ghi rõ những nội dung, yêu cầu giám định lại và tài liệu kèm theo (nếu có)",
"Ghi thời hạn giám định lại theo quy định tại Điều 208 của Bộ luật Tố tụng hình sự",
"Trường hợp trưng cầu giám định lại lần thứ hai thì ghi: “Hội đồng giám định có quyền và nghĩa vụ theo quy định của pháp luật”",
"Ghi chức danh người ký"
]
},
"tt03-131": {
"art": "",
"bl": "147, 216, 218, 236",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 69, 165/236[6], 215, 216, 217 và 218 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]…về tội … quy định tại khoản … Điều … Bộ luật Hình ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[9]… đối với[10]… về tội … quy định tại khoản … Điều … của Bộ luật H"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Vật chứng, tài sản",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp định giá lại tài sản lần 2 thì ghi rõ Quyết định định giá lại tài sản “lần thứ 2”",
"Trường hợp Quyết định yêu cầu định giá lại tài sản trong giai đoạn truy tố thì ghi căn cứ Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Trường hợp định giá lại tài sản theo quy định tại điểm d khoản 3 Điều 147 của Bộ luật Tố tụng hình sự thì không cần căn cứ này",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi họ tên, tư cách tham gia tố tụng của người đề nghị",
"Ghi tên tổ chức, họ tên cá nhân ra Kết luận định giá tài sản",
"Nêu lý do cần định giá lại tài sản lại theo quy định tại Điều 218 của Bộ luật Tố tụng hình sự",
"Ghi tên Hội đồng định giá được yêu cầu định giá lại tài sản",
"Ghi rõ thông tin, đặc điểm các loại tài sản cần định giá lại và nơi bảo quản các tài sản này, nội dung yêu cầu định giá lại,....",
"Ghi thời hạn định giá lại tài sản theo quy định tại Điều 216 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-132": {
"art": "",
"bl": "220",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 220 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[2]…về tội … quy định tại khoản … Điều … Bộ luật Hình ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[3]… đối với[4]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Vật chứng, tài sản",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do định giá lại trong trường hợp đặc biệt theo Điều 220 của Bộ luật Tố tụng hình sự",
"Ghi rõ thông tin và đặc điểm của tài sản cần định giá",
"Ghi tên Hội đồng định giá được yêu cầu",
"Ghi chức danh người ký"
]
},
"tt03-133": {
"art": "",
"bl": "68, 212",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 212 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[2]…về tội … quy định tại khoản … Điều … Bộ luật Hình ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[3]… đối với[4]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Giám định, định giá",
"Pháp nhân thương mại"
],
"notes": [
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do giám định lại trong trường hợp đặc biệt",
"Ghi tên Hội đồng giám định lại trong trường hợp đặc biệt",
"Ghi rõ những nội dung trưng cầu giám định lại trong trường hợp đặc biệt",
"Ghi chức danh người ký"
]
},
"tt03-134": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi rõ người đại diện, người bào chữa, người phiên dịch,..."
]
},
"tt03-135": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi rõ người đại diện, người bào chữa, người phiên dịch,..."
]
},
"tt03-136": {
"art": "",
"bl": "189",
"rel": "",
"canCu": [
"Căn cứ Điều 178 và Điều 189 của Bộ luật Tố tụng hình sự, tiến hành đối chất giữa:"
],
"fields": [
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi tên những người tham gia tố tụng khác tham gia buổi đối chất (Ví dụ: người phiên dịch,…)"
]
},
"tt03-137": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi rõ nội dung cần xác minh/làm việc",
"Cơ quan, tổ chức, cá nhân cung cấp thông tin/thực hiện công việc hoặc người tham gia tố tụng",
"Người tiến hành xác minh/làm việc"
]
},
"tt03-138": {
"art": "",
"bl": "41, 166, 167",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 166 và 167 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do yêu cầu cung cấp tài liệu theo quy định tại khoản 5 Điều 166 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan/tổ chức/người có trách nhiệm phải cung cấp tài liệu",
"Ghi chức danh người ký"
]
},
"tt03-139": {
"art": "",
"bl": "237",
"rel": "Bản đúng Công báo số 124 ngày 26/02/2026; cùng loại QC09-42 (xét xử)",
"canCu": [
"Căn cứ Điều 41 và Điều 160/Điều 161/Điều 166/Điều 237 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền tiếp nhận, giải quyết nguồn tin về tội phạm/khởi tố/điều tra bị kiến nghị",
"Ghi họ tên người tham gia tố tụng có vi phạm",
"Cơ quan, tổ chức, cá nhân có thẩm quyền xử lý vi phạm",
"Ghi chức danh người ký"
]
},
"tt03-140": {
"art": "",
"bl": "166",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 166 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người đứng đầu cơ quan, tổ chức cần áp dụng biện pháp phòng ngừa tội phạm và vi phạm pháp luật",
"Nêu rõ lĩnh vực cần áp dụng biện pháp phòng ngừa tội phạm và vi phạm pháp luật",
"Ghi chức danh người ký"
]
},
"tt03-141": {
"art": "",
"bl": "41, 236, 239",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236 và 239 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật H",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Bản kết luận điều tra vụ án hình sự đề nghị truy tố số … ngày … tháng … năm … của[8]...;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Bản kết luận điều tra vụ án hình sự đề nghị truy tố",
"Ghi tên Viện kiểm sát đang giải quyết vụ án",
"Ghi tên Viện kiểm sát có thẩm quyền truy tố",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-142": {
"art": "",
"bl": "242",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và khoản 1 Điều 242 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6] … về tội … quy định tại khoản … Điều … của Bộ luật"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi lý do nhập vụ án hình sự theo khoản 1 Điều 242 của Bộ luật Tố tụng hình sự",
"Nếu nhiều vụ án được nhập với nhau thì ghi theo thứ tự thời gian vụ án được khởi tố",
"Ghi chức danh người ký"
]
},
"tt03-143": {
"art": "",
"bl": "242",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và khoản 2 Điều 242 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do tách vụ án hình sự theo khoản 2 Điều 242 của Bộ luật Tố tụng hình sự",
"Ghi rõ lý do tách vụ án hình sự",
"Ghi chức danh người ký"
]
},
"tt03-144": {
"art": "",
"bl": "41, 236, 240",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236 và 240 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 129 của Luật Tư pháp người chưa thành niên[5];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Bản kết luận điều tra vụ án hình sự đề nghị truy tố số … ngày … tháng … năm … của[9]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Bản kết luận điều tra",
"Ghi lý do gia hạn thời hạn quyết định việc truy tố theo Điều 240 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-145": {
"art": "",
"bl": "246, 431",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 174, 240 và 245[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Bản kết luận điều tra vụ án hình sự đề nghị truy tố số … ngày … tháng … năm … của[6]...;",
"Căn cứ Quyết định trả hồ sơ vụ án để điều tra bổ sung số … ngày … tháng … năm … của Tòa án[7]... (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Tòa án, bản án, phiên tòa",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Tòa án trả hồ sơ điều tra bổ sung thì thay Điều 245 bằng Điều 246 của Bộ luật Tố tụng hình sự; trường hợp quyết định trả hồ sơ để điều tra bổ sung đối với bị can là pháp nhân thì bổ sung căn cứ Điều 431 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Bản kết luận điều tra",
"Ghi tên Tòa án ra Quyết định trả hồ sơ vụ án để điều tra bổ sung",
"Nêu rõ lý do trả hồ sơ vụ án để điều tra bổ sung theo quy định tại khoản 1 Điều 245 hoặc khoản 1 Điều 246 của Bộ luật Tố tụng hình sự",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-146": {
"art": "",
"bl": "41, 236, 240, 247",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 240 và 247 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Vật chứng, tài sản",
"Giám định, định giá"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi rõ lý do, căn cứ theo quy định tại khoản 1 Điều 247 của Bộ luật Tố tụng hình sự",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ nội dung theo khoản 1 Điều 247 của Bộ luật Tố tụng hình sự",
"Từ ngày 01/7/2026, trường hợp tạm đình chỉ do chưa kết thúc việc tương trợ tư pháp thì ghi Điều 2 như sau: “Việc tương trợ tư pháp tiếp tục được tiến hành cho đến khi kết thúc theo quy định của Luật Tương trợ tư pháp về hình sự”",
"Ghi các vấn đề khác có liên quan cần xử lý như: xử lý vật chứng, tài sản thu giữ, tạm giữ; biện pháp ngăn chặn; biện pháp cưỡng chế;…",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-147": {
"art": "",
"bl": "41, 247, 249",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 247 và 249 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … theo quy định tại khoản … Điều … của Bộ "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên Viện kiểm sát ra Quyết định tạm đình chỉ vụ án hình sự",
"Ghi lý do hủy bỏ Quyết định tạm đình chỉ vụ án hình sự",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định tạm đình chỉ vụ án hình sự của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-148": {
"art": "",
"bl": "247, 443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 240 và 247[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Giám định, định giá",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp quyết định tạm đình chỉ vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do ra Quyết định tạm đình chỉ vụ án đối với bị can theo quy định tại khoản 1 Điều 247 của Bộ luật Tố tụng hình sự",
"Trường hợp tạm đình chỉ vụ án hình sự đối với bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Từ ngày 01/7/2026, trường hợp tạm đình chỉ do chưa kết thúc việc tương trợ tư pháp thì ghi Điều 2 như sau: “Việc tương trợ tư pháp tiếp tục được tiến hành cho đến khi kết thúc theo quy định của Luật Tương trợ tư pháp về hình sự”",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan"
]
},
"tt03-149": {
"art": "",
"bl": "443",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 247[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[7];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[8]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[9]… đối với[10]… về tội … quy định tại khoản … Điều … của Bộ luật H"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này được dùng trong trường hợp hủy bỏ Quyết định tạm đình chỉ của cơ quan, người có thẩm quyền không có căn cứ và trái pháp luật",
"Trường hợp hủy bỏ Quyết định tạm đình chỉ vụ án hình sự đối với bị can là pháp nhân thương mại thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên Viện kiểm sát ra Quyết định tạm đình chỉ vụ án hình sự đối với bị can",
"Ghi lý do hủy bỏ Quyết định tạm đình chỉ vụ án hình sự đối với bị can",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định tạm đình chỉ vụ án hình sự đối với bị can của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-150": {
"art": "",
"bl": "41, 236, 240, 248",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 240 và 248 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do, căn cứ đình chỉ vụ án hình sự theo quy định tại khoản 1 Điều 248 của Bộ luật Tố tụng hình sự",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ vật chứng, tài liệu, đồ vật đã tạm giữ, các vấn đề khác có liên quan (nếu có)",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-151": {
"art": "",
"bl": "248",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 248 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật "
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên Viện kiểm sát ra Quyết định đình chỉ vụ án hình sự",
"Ghi rõ lý do, căn cứ huỷ bỏ Quyết định đình chỉ vụ án hình sự",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định đình chỉ vụ án hình sự của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-152": {
"art": "",
"bl": "248, 443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 240 và 248[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định đình chỉ vụ án đối với bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi lý do, căn cứ đình chỉ vụ án hình sự đối với bị can theo quy định tại khoản 1 Điều 248 của Bộ luật Tố tụng hình sự",
"Trường hợp đình chỉ vụ án hình sự đối với bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi rõ vật chứng, tài liệu, đồ vật đã tạm giữ, các vấn đề khác có liên quan (nếu có)",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan"
]
},
"tt03-153": {
"art": "",
"bl": "443",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 240 và 248[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[6];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp hủy bỏ Quyết định đình chỉ vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 443 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp người bị khởi tố là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên Viện kiểm sát ra Quyết định đình chỉ vụ án hình sự đối với bị can",
"Ghi lý do, căn cứ hủy bỏ Quyết định đình chỉ vụ án hình sự đối với bị can",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định đình chỉ vụ án hình sự đối với bị can của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-154": {
"art": "",
"bl": "41, 236, 247, 249",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 247 và 249 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự số … ngày … tháng … năm … của[6] …;",
"Căn cứ Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự số … ngày … tháng … năm … của[7]… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự",
"Ghi lý do phục hồi vụ án hình sự",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ nội dung các vấn đề khác có liên quan cần giải quyết",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-155": {
"art": "",
"bl": "248, 249, 431",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 247[5] và 249[6] của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên[7];",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của[8]… (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[9]… đối với[10]… về tội … quy định tại khoản … Điều … của Bộ luật H",
"Căn cứ Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự đối với bị can số … ngày … tháng … năm … của[11] …;",
"Căn cứ Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự đối với bị can số … ngày … tháng … năm … của[12] … (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định phục hồi vụ án hình sự đối với bị can bị đình chỉ thì căn cứ Điều 248 của Bộ luật Tố tụng hình sự",
"Trường hợp Quyết định phục hồi vụ án hình sự đối với bị can là pháp nhân thì bổ sung căn cứ Điều 431 của Bộ luật Tố tụng hình sự",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người ra Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự đối với bị can",
"Ghi tên cơ quan, người ra Quyết định hủy bỏ Quyết định tạm đình chỉ (hoặc đình chỉ) vụ án hình sự đối với bị can",
"Ghi lý do phục hồi vụ án hình sự đối với bị can theo quy định tại Điều 249 của Bộ luật Tố tụng hình sự",
"Trường hợp Quyết định phục hồi vụ án hình sự đối với bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi rõ nội dung các vấn đề khác có liên quan cần giải quyết",
"Ghi tên cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-156": {
"art": "",
"bl": "41, 236, 239, 243, 246",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236, 239 và 243 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Quyết định nhập vụ án hình sự số … ngày … tháng … năm … của[8] … (nếu có);",
"Căn cứ Quyết định phục hồi vụ án hình sự số … ngày … tháng … năm … của[9]… (nếu có);",
"Căn cứ Bản kết luận điều tra vụ án hình sự đề nghị truy tố số … ngày … tháng … năm … (Bản kết luận điều tra bổ sung số … ngày … tháng … năm …, nếu có) của[10]...;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Vật chứng, tài sản",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định nhập vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định phục hồi vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Bản kết luận điều tra vụ án hình sự đề nghị truy tố (Bản kết luận điều tra bổ sung, nếu có)",
"Ghi rõ bút lục để chứng minh",
"Trường truy tố bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi tên Tòa án có thẩm quyền xét xử",
"Chỉ ghi phần này nếu thuộc trường hợp quy định tại khoản 1 Điều 246 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-157": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [],
"notes": []
},
"tt03-158": {
"art": "",
"bl": "",
"rel": "Gần trùng QC09-01 (giống ~65%)",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"KIỂM SÁT VIÊN4",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành 3 Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành 4 Kiểm sát viên ký trong trường hợp không đi kèm Cáo trạng (hoặc Quyết định truy tố); nếu đi kèm Cáo trạng (hoặc Quyết định truy tố) thì không cần có mục này mà đóng dấu giáp lai cùng Cáo tr"
]
},
"tt03-159": {
"art": "",
"bl": "239",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 239 của Bộ luật Tố tụng hình sự;",
"Căn cứ Cáo trạng số … ngày … tháng … năm … của Viện kiểm sát2...,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"QĐ khởi tố vụ án (số, ngày)",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành quyết định",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Viện kiểm sát được phân công",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-160": {
"art": "",
"bl": "243",
"rel": "",
"canCu": [
"Căn cứ Điều 140[3] của Bộ luật Tố tụng hình sự, tiến hành niêm yết công khai văn bản tố tụng[4]:"
],
"fields": [
"Cáo trạng / QĐ truy tố"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Trường hợp niêm yết Cáo trạng thì bổ sung căn cứ Điều 243 của Bộ luật Tố tụng hình sự",
"Ghi rõ tên văn bản tố tụng; số … ngày … tháng … năm … của … và trích yếu nội dung của văn bản tố tụng"
]
},
"tt03-161": {
"art": "",
"bl": "236",
"rel": "",
"canCu": [
"Căn cứ Điều 159/Điều 160/Điều 165/Điều 236 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp Kiểm sát viên được phân công thụ lý có yêu cầu trích xuất bị can đang bị tạm giam hoặc người bị tạm giữ để tiến hành các hoạt động tố tụng tại Nhà tạm giữ/Trại tạm giam/Phân trại thuộc Trại tạm giam",
"Ghi tên cơ sở giam giữ"
]
},
"tt03-162": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/ࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐뇏鯏撃㙎ᔮ㩨ᘀꍨᡨ㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ���ほᘀꍨᡨ伀Jthành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người được mời. Trường hợp mời cơ quan, tổ chức thì ghi đầy đủ thông tin của cơ quan, tổ chức (gồm: tên, địa chỉ đặt trụ sở chính; số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật (nếu có),…)",
"Ghi rõ tên, địa chỉ nơi tiến hành hoạt động tố tụng",
"Ghi rõ lý do mời",
"Ghi họ tên, chức danh người được phân công làm việc với người được mời"
]
},
"tt03-163": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp triệu tập và hỏi cung bị can; triệu tập và lấy lời khai người tố giác, báo tin vềࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢐������Ʂ釅婹ⱄᔮ깨꡵ᘀꍨᡨ㔀脈䩏䩑࡜憁ᡊ洀ै渄ै猄ै琄ैᔫ깨꡵ᘀꍨᡨ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ깨꡵ᘀꍨᡨ ᙊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ깨꡵ᘀꍨᡨ䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љᔫ깨꡵ᘀꍨᡨ伀 tội phạm, người bị tố giác, người bị kiến nghị khởi tố, người ",
"Ghi họ tên người được triệu tập; trường hợp triệu tập cơ quan, tổ chức, pháp nhân thì ghi đầy đủ thông tin của cơ quan, tổ chức, pháp nhân (gồm: tên, địa chỉ đặt trụ sở chính; số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật (nếu có),…)",
"Ghi rõ tư cách tham gia tố tụng",
"Ghi tóm tắt nội dung vụ việc; trường hợp vụ án thì ghi rõ khởi tố theo theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ tên, địa chỉ nơi tiến hành hoạt động tố tụng",
"Ghi rõ lý do triệu tập",
"Ghi họ tên, chức danh người được phân công làm việc với người được mời"
]
},
"tt03-164": {
"art": "",
"bl": "60",
"rel": "",
"canCu": [],
"fields": [
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cáo trạng / QĐ truy tố",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi rõ Cáo trạng/Quyết định truy tố theo thủ tục rút gọn/Quyết định tạm đình chỉ/Quyết định đình chỉ vụ án hình sự…",
"Trường hợp bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)"
]
},
"tt03-165": {
"art": "",
"bl": "244",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 244 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Tòa án có thẩm quyền xét xử vụ án",
"Ghi họ tên bị can",
"Ghi rõ Lệnh tạm giam hoặc Quyết định gia hạn thời hạn tạm giam để quyết định việc truy tố",
"Ghi tên cơ sở giam giữ"
]
},
"tt03-166": {
"art": "",
"bl": "431",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 174[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Bản án/Quyết định[6]… số … ngày … tháng … năm … của Tòa án[7]… về việc hủy Bản án/Quyết định[8] … số … ngày … tháng … năm … của Toà án[9]… để điều tra lại,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Tòa án, bản án, phiên tòa",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định trả hồ sơ để điều tra lại đối với vụ án có bị can là pháp nhân thì bổ sung căn cứ Điều 431 của Bộ luật Tố tụng hình sự",
"Ghi rõ phúc thẩm hoặc giám đốc thẩm hoặc tái thẩm",
"Ghi tên Tòa án xét xử phúc thẩm hoặc giám đốc thẩm hoặc tái thẩm",
"Ghi rõ sơ thẩm, phúc thẩm",
"Ghi tên Tòa án xét xử sơ thẩm hoặc phúc thẩm",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-167": {
"art": "",
"bl": "240",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và khoản 2 Điều 240 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 2 của Luật Tư pháp người chưa thành niên;",
"Căn cứ… số … ngày … tháng … năm … của2…,"
],
"fields": [
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ về việc truy tố bị can/trả hồ sơ vụ án để điều tra bổ sung/đình chỉ hoặc tạm đình chỉ vụ án hình sự/đình chỉ hoặc tạm đình chỉ vụ án hình sự đối với bị can…",
"Ghi tên cơ quan, tổ chức, cá nhân được thông báo",
"Chỉ ghi căn cứ này trong trường hợp vụ án có bị can là người chưa thành niên",
"Ghi tên văn bản cần thông báo"
]
},
"tt03-168": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Tên vụ án, tội danh",
"Vật chứng, tài sản"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành"
]
},
"tt03-169": {
"art": "",
"bl": "41, 90, 106, 248",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 90, 106 và 248 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Bản kết luận điều tra vụ án hình sự đề nghị truy tố số … ngày … tháng … năm … của[8]…;",
"Căn cứ Quyết định đình chỉ/tạm đình chỉ vụ án hình sự số … ngày … tháng … năm … của2… (nếu có);",
"Căn cứ Quyết định đình chỉ/tạm đình chỉ vụ án hình sự đối với bị can số … ngày … tháng … năm … của2… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Bản kết luận điều tra vụ án hình sự đề nghị truy tố",
"Ghi lý do xử lý vật chứng theo quy định tại khoản 2, các điểm b, c và d khoản 3 Điều 106 của Bộ luật Tố tụng hình sự",
"Ghi cụ thể cơ quan, người có thẩm quyền bảo quản, xử lý vật chứng; cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký"
]
},
"tt03-170": {
"art": "",
"bl": "41, 106, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 106 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi, bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật H"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định xử lý vật chứng",
"Ghi cụ thể cơ quan có thẩm quyền bảo quản, xử lý vật chứng; cơ quan, người có thẩm quyền điều tra; cơ quan, người có thẩm quyền ra Quyết định xử lý vật chứng",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định xử lý vật chứng của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án hình sự theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-171": {
"art": "",
"bl": "106, 248",
"rel": "",
"canCu": [
"Căn cứ Điều 41, Điều 106[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Bản kết luận điều tra vụ án hình sự đề nghị truy tố số … ngày … tháng … năm … của[9]...;",
"Căn cứ Quyết định đình chỉ/tạm đình chỉ vụ án hình sự số … ngày … tháng … năm … của Viện kiểm sát2… (nếu có);",
"Căn cứ Quyết định đình chỉ/tạm đình chỉ vụ án hình sự đối với bị can số … ngày … tháng … năm … của Viện kiểm sát2… (nếu có);"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi cụ thể cơ quan, người có thẩm quyền bảo quản, xử lý vật chứng; cơ quan, tổ chức, cá nhân có liên quan",
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định trả lại tài sản trong giai đoạn truy tố thì bổ sung căn cứu Điều 248 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Bản Kết luận điều tra vụ án hình sự đề nghị truy tố",
"Ghi rõ lý do trả lại tài sản theo điểm a khoản 3 Điều 106 của Bộ luật Tố tụng hình sự hoặc trong trường hợp tạm đình chỉ/đình chỉ vụ án hình sự theo quy định của pháp luật",
"Ghi họ tên người được trả lại tài sản; trường hợp trả cho cơ quan, tổ chức thì ghi đầy đủ thông tin của cơ quan, tổ chức (gồm: tên, địa chỉ đặt trụ sở chính; số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật (nếu có),…)"
]
},
"tt03-172": {
"art": "",
"bl": "41, 106, 165",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 106 và 165 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định trả lại tài sản",
"Ghi họ tên người hoặc tên cơ quan, tổ chức được trả lại tài sản",
"Ghi tên cơ quan, người có trách nhiệm thu hồi lại tài sản",
"Ghi họ tên người được trả lại tài sản; trường hợp là cơ quan, tổ chức thì ghi đầy đủ thông tin gồm: tên, địa chỉ đặt trụ sở chính; số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật (nếu có),…",
"Ghi chức danh người ký"
]
},
"tt03-173": {
"art": "",
"bl": "41, 90, 106",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 90 và 106 của Bộ luật Tố tụng hình sự;",
"Căn cứ Cáo trạng/Quyết định truy tố theo thủ tục rút gọn số … ngày… tháng … năm … của Viện kiểm sát2…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Cơ quan, người có thẩm quyền điều tra",
"Vật chứng, tài sản",
"Cáo trạng / QĐ truy tố"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ vụ án theo Quyết định khởi tố số … ngày … tháng … năm … của …",
"Ghi tên cơ quan thi hành án có thẩm quyền",
"Ghi rõ vật chứng cần chuyển, trường hợp nhiều vật chứng thì lập bảng thống kê kèm theo",
"Ghi tên cơ quan, người có thẩm quyền điều tra đang quản lý vật chứng",
"Ghi chức danh người ký"
]
},
"tt03-174": {
"art": "",
"bl": "41, 165, 223, 224, 225",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 223, 224 và 225 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát cấp tỉnh",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên biện pháp điều tra tố tụng đặc biệt yêu cầu áp dụng (Ghi âm, ghi hình bí mật/nghe điện thoại bí mật/thu thập bí mật dữ liệu điện tử)",
"Ghi tên cơ quan có thẩm quyền quyết định áp dụng biện pháp điều tra tố tụng đặc biệt",
"Trường hợp áp dụng biện pháp điều tra tố tụng đặc biệt đối với pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi chức danh người ký"
]
},
"tt03-175": {
"art": "",
"bl": "41, 165, 223, 224, 225",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 223, 224 và 225 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Cơ quan, người có thẩm quyền điều tra",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban ࠀࠂࠄࠆࠠࠢࠤࠦࠨࠪࢌࢎ࢐ﳼ銪孳⥁hành",
"Ghi tên biện pháp được áp dụng: Ghi âm, ghi hình bí mật/nghe điện thoại bí mật/thu thập bí mật dữ liệu điện tử",
"Ghi tên cơ quan có thẩm quyền ra Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi họ tên người hoặc tên pháp nhân bị áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi tên Cơ quan điều tra và cơ quan chuyên trách trong Công an nhân dân/Quân đội nhân dân có trách nhiệm thi hành",
"Ghi chức danh người ký"
]
},
"tt03-176": {
"art": "",
"bl": "41, 165, 223, 224, 225",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 223, 224 và 225 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên ࠀࠂࠄࠆࠈࠢࠤࠦࠨࠪࠬࢎ࢔ﳼ꫊鋊孺⹃ᘩ⍨᜶䌀ᡊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴ЉᔯṨᘀŨ␞䌀ᡊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳Љ䡴Љ̼jᔀ뱨찾ᘀŨ␞ ቊ䌀ᙊ伀J儀J唀Ĉ࡜憁ᡊ洀ै渄ै猄ै琄ैᔯ뱨찾ᘀŨ␞䌀ᙊ伀J儀J尀脈䩡䡭Љ䡮Љ䡳ЉViện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên biện pháp được áp dụng: Ghi âm, ghi hình bí mật/nghe điện thoại bí mật/thu thập bí mật dữ liệu điện tử",
"Ghi tên cơ quan có thẩm quyền ra Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi họ tên người hoặc tên pháp nhân bị áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi lý do không phê chuẩn Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt theo quy định tại các điều 223, 224 và 225 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"tt03-177": {
"art": "",
"bl": "226",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 226 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt số … ngày … tháng … năm … của[6]… và Quyết định phê chuẩn Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt số … ngày … tháng … năm … của Viện kiểm sát2…"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan ra Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi họ tên người hoặc tên pháp nhân bị áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi tên biện pháp được áp dụng: Ghi âm, ghi hình bí mật/nghe điện thoại bí mật/thu thập bí mật dữ liệu điện tử",
"Ghi tên Cơ quan điều tra đề nghị gia hạn và cơ quan chuyên trách trong Công an nhân dân/Quân đội nhân dân có trách nhiệm thi hành",
"Ghi chức danh người ký"
]
},
"tt03-178": {
"art": "",
"bl": "41, 165, 228",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165 và 228 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Cơ quan, người có thẩm quyền điều tra",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặtࠀࠂࠄࠆࠈࠊࠤࠦࠨࠪࠬ࠮࢐볖벜沄㕍ᔯ䩨ခᘀ潨恒䌀ᡊ trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan ra Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi họ tên người hoặc tên pháp nhân bị áp dụng biện pháp điều tra tố tụng đặc biệt",
"Ghi lý do hủy bỏ Quyết định áp dụng biện pháp điều tra tố tụng đặc biệt theo quy định tại Điều 228 của Bộ luật Tố tụng hình sự",
"Ghi tên Cơ quan điều tra và cơ quan chuyên trách trong Công an nhân dân/Quân đội nhân dân có trách nhiệm thi hành",
"Ghi rõ tên biện pháp được áp dụng: Ghi âm, ghi hình bí mật/nghe điện thoại bí mật/thu thập bí mật dữ liệu điện tử",
"Ghi chức danh người ký"
]
},
"tt03-179": {
"art": "",
"bl": "450",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165, 447 và 449[5] của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Bản kết luận giám định pháp y tâm thần số … ngày … tháng … năm … của9…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Giám định, định giá"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp ra Quyết định trong giai đoạn truy tố thì căn cứ Điều 450 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên tổ chức, họ tên cá nhân ra Bản kết luận giám định pháp y tâm thần",
"Ghi tên cơ quan, người có thẩm quyền đề nghị ra Quyết định áp dụng biện pháp bắt buộc chữa bệnh",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi tên cơ quan, tổ chức có trách nhiệm thi hành Quyết định này"
]
},
"tt03-180": {
"art": "",
"bl": "454",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 454 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Quyết định áp dụng biện pháp bắt buộc chữa bệnh số … ngày … tháng … năm … của Viện kiểm sát2… đối với7...;",
"Căn cứ Bản kết luận giám định pháp y tâm thần số … ngày … tháng … năm … của8…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Giám định, định giá"
],
"notes": [
"Ghi chức danh người ký",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can",
"Ghi tên tổ chức, họ tên cá nhân ra Bản kết luận giám định pháp y tâm thần",
"Ghi lý do đình chỉ thi hành biện pháp bắt buộc chữa bệnh theo quy định tại Điều 454 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi tên cơ quan, tổ chức có trách nhiệm thi hành Quyết định này"
]
},
"tt03-181": {
"art": "",
"bl": "165, 236, 456",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165/236[6], 456 và 457 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp ra Quyết định áp dụng thủ tục rút gọn trong giai đoạn điều tra thì căn cứ Điều 165 của Bộ luật Tố tụng hình sự; trong giai đoạn truy tố thì căn cứ Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi căn cứ áp dụng thủ tục rút gọn theo quy định tại khoản 1 Điều 456 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Trường hợp Viện kiểm sát ra Quyết định áp dụng thủ tục rút gọn trong giai đoạn truy tố thì ghi: “Viện kiểm sát2... giải quyết vụ án hình sự theo quy định của Bộ luật Tố tụng hình sự”",
"Ghi chức danh người ký"
]
},
"tt03-182": {
"art": "",
"bl": "165, 236, 458",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165/236[6], 456, 457 và 458 của Bộ luật Tố tụng hình sự/khoản 7 Điều 55 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[7]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[8]… đối với[9]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùngࠀࠂࠄࠆ trong trường hợp Viện kiểm sát hủy bỏ Quyết định áp dụng thủ tục rút gọn do cơ quan, người có thẩm quyền điều tra ra hoặc Viện kiểm sát tự hủy bỏ Quyết định áp dụng thủ tục rút gọn do mình ra hoặc Viện kiểm sát cấp trên hủy bỏ Quyết định áp dụng thủ tục rút gọn do Viện kiểm sát cấp ",
"Trường hợp hủy bỏ Quyết định áp dụng thủ tục rút gọn trong giai đoạn điều tra thì căn cứ Điều 165 của Bộ luật Tố tụng hình sự; trong giai đoạn truy tố thì căn cứ Điều 236 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người ra Quyết định áp dụng thủ tục rút gọn",
"Ghi căn cứ hủy bỏ Quyết định áp dụng thủ tục rút gọn theo quy định tại khoản 3 Điều 457 và Điều 458 của Bộ luật Tố tụng hình sự/khoản 7 Điều 55 của Luật Tư pháp người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền điều tra, Viện kiểm sát cấp dưới (nếu có)",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định áp dụng thủ tục rút gọn của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án theo thủ tục chung”",
"Ghi chức danh người ký"
]
},
"tt03-183": {
"art": "",
"bl": "41, 236, 461",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236 và 461 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì",
"Căn cứ Quyết định áp dụng thủ tục rút gọn số … ngày … tháng … năm … của[8]…;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định áp dụng thủ tục rút gọn",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định đề nghị truy tố",
"Ghi nội dung Quyết định truy tố theo quy định tại khoản 2 Điều 461 của Bộ luật Tố tụng hình sự",
"Ghi tên Tòa án có thẩm quyền xét xử",
"Trường hợp truy tố bị can là pháp nhân thì ghi đầy đủ thông tin về pháp nhân (gồm: tên pháp nhân, địa chỉ đặt trụ sở chính, số đăng ký kinh doanh, quốc tịch, họ tên người đại diện theo pháp luật,…)",
"Ghi chức danh người ký"
]
},
"tt03-184": {
"art": "",
"bl": "484, 485, 486, 487",
"rel": "",
"canCu": [
"Căn cứ các điều 484, 485, 486 và 487 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan có thẩm quyền ra Quyết định áp dụng biện pháp bảo vệ theo quy định tại Điều 485 và Điều 487 của Bộ luật Tố tụng hình sự",
"Ghi họ tên người được bảo vệ theo quy định tại khoản 1 Điều 484 của Bộ luật Tố tụng hình sự",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,…). Trường hợp vụ án thì ghi rõ theo Quyết định khởi tố vụ án số … ngày … tháng … năm … của … về tội … quy định tại … khoản … Điều … của Bộ luật Hình sự",
"Ghi lý do bảo vệ theo quy định tại Điều 486 của Bộ luật Tố tụng hình sự",
"Nêu cụ thể biện pháp bảo vệ cần áp dụng theo quy định tại khoản 1 Điều 486 của Bộ luật Tố tụng hình sự"
]
},
"tt03-185": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 4 Điều 54 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi lý do yêu cầu",
"Ghi họ tên người làm công tác xã hội được yêu cầu",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-186": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 35, 37, 38, 39, 52 và 55 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi lý do, căn cứ ra Thông báo",
"Ghi họ tên, nơi cư trú/nơi làm việc (nếu có) của người đại diện",
"Ghi họ tên, nơi làm việc (nếu có) của người bào chữa",
"Ghi họ tên bị can, người đại diện của bị can, người bào chữa, người làm công tác xã hội, cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-187": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 55 và Điều 58 của Luật Tư pháp người chưa thành niên;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Nêu tóm tắt nội dung vụ án; tính chất, mức độ hành vi của người chưa thành niên có hành vi phạm tội; căn cứ áp dụng, tên biện pháp xử lý chuyển hướng tại cộng đồng",
"Ghi lý do yêu cầu xây dựng Kế hoạch xử lý chuyển hướng/Kế hoạch xử lý chuyển hướng bổ sung",
"Ghi họ tên người làm công tác xã hội được yêu cầu",
"Ghi họ tên người chưa thành niên",
"Ghi rõ 07 ngày đối với Kế hoạch xử lý chuyển hướng, 03 ngày đối với Kế hoạch xử lý chuyển hướng bổ sung",
"Ghi chức danh người ký"
]
},
"tt03-188": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 35, 37, 38, 39 và 55 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Vật chứng, tài sản",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Tòa án có thẩm quyền áp dụng biện pháp xử lý chuyển hướng và giải quyết vấn đề bồi thường thiệt hại, tịch thu tài sản",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi chức danh người ký"
]
},
"tt03-189": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ điều 35, 37, 39, 51, 55 và 63 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền điều tra",
"Ghi chức danh người ký"
]
},
"tt03-190": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 35, 37, 39, 51, 55 và 63 của Luật Tư pháp người chưa thành niên.",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Tòa án có thẩm quyền ra Quyết định áp dụng biện pháp giáo dục tại trường giáo dưỡng",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-191": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 52, 56 và 60 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi lý do, căn cứ ra Quyết định theo quy định tại các điều 35, 37, 38 và 39 của Luật Tư pháp người chưa thành niên",
"Ghi tên biện pháp xử lý chuyển hướng tại cộng đồng được áp dụng",
"Ghi họ tên, nơi cư trú/nơi làm việc (nếu có) của người đại diện",
"Ghi họ tên, nơi làm việc (nếu có) của người bào chữa",
"Ghi các nội dung quyết định về những vấn đề liên quan trong vụ án theo điểm h khoản 1 Điều 56 của Luật Tư pháp người chưa thành niên gồm: đình chỉ vụ án hình sự đối với bị can được áp dụng biện pháp xử lý chuyển hướng; việc hủy bỏ biện pháp ngăn chặn, biện pháp cưỡng chế, trả lại tài liệu, đồ vật đã",
"Ghi tên cơ quan, tổ chức, cá nhân liên quan có trách nhiệm thi hành Quyết định này",
"Ghi chức danh người ký"
]
},
"tt03-192": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 52, 56 và 60 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi lý do, căn cứ ra Quyết định theo quy định tại các điều 35, 37, 38 và 39 của Luật Tư pháp người chưa thành niên",
"Ghi họ tên, nơi cư trú/nơi làm việc (nếu có) của người đại diện",
"Ghi họ tên, nơi làm việc (nếu có) của người bào chữa",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi chức danh người ký"
]
},
"tt03-193": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 85 và Điều 142 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi tên Ủy ban nhân dân cấp xã nơi có thẩm quyền lập hồ sơ đề nghị thay đổi",
"Ghi tên biện pháp xử lý chuyển hướng tại cộng đồng đang áp dụng với người chưa thành niên",
"Ghi tên biện pháp xử lý chuyển hướng tại cộng đồng được thay đổi theo hồ sơ đề nghị của Chủ tịch Ủy ban nhân dân cấp xã",
"Ghi họ tên, nơi làm việc (nếu có) của người bào chữa",
"Ghi các nội dung quyết định khác có liên quan",
"Ghi tên cơ quan, tổ chức, cá nhân có trách nhiệm liên quan trong việc thi hành Quyết định này",
"Ghi chức danh người ký"
]
},
"tt03-194": {
"art": "",
"bl": "41",
"rel": "",
"canCu": [
"Căn cứ Điều 41 của Bộ luật Tố tụng hình sự và khoản 4 Điều 56 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi tên cơ quan, người ra Quyết định áp dụng biện pháp xử lý chuyển hướng",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định áp dụng biện pháp xử lý chuyển hướng của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết theo quy định của Bộ luật Tố tụng hình sự và Luật Tư pháp người chưa thành niên/mở lại phiên họp xem xét, quyết định áp",
"Ghi chức danh người ký"
]
},
"tt03-195": {
"art": "",
"bl": "41",
"rel": "",
"canCu": [
"Căn cứ Điều 41 của Bộ luật Tố tụng hình sự và khoản 4 Điều 56 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi tên cơ quan, người ra Quyết định không áp dụng biện pháp xử lý chuyển hướng",
"Trường hợp Viện trưởng Viện kiểm sát hủy bỏ Quyết định áp dụng biện pháp xử lý chuyển hướng của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết theo quy định của Bộ luật Tố tụng hình sự và Luật Tư pháp người chưa thành niên”",
"Ghi chức danh người ký"
]
},
"tt03-196": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 59 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[5] … về tội … quy định tại khoản … Điều … của Bộ luật",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[6]… đối với[7]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi họ tên, nơi cư trú/nơi làm việc (nếu có) của người đại diện",
"Ghi họ tên, nơi làm việc (nếu có) của người bào chữa",
"Thành phần tham gia phiên họp theo khoản 3 Điều 59 của Luật Tư pháp người chưa thành niên (ghi rõ họ tên người tham gia phiên họp)",
"Ghi họ tên, nơi làm việc (nếu có) của người làm công tác xã hội",
"Ghi chức danh người ký"
]
},
"tt03-197": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi họ tên người chưa thành niên bị khởi tố",
"Ghi họ tên, nơi cư trú/nơi làm việc của người đại diện",
"Ghi họ tên, nơi làm việc (nếu có) của người bào chữa",
"Ghi họ tên, nơi làm việc (nếu có) của người làm công tác xã hội"
]
},
"tt03-198": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 4 và khoản 5 Điều 60 của Luật Tư pháp người chưa thành niên;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ lý do, căn cứ hoãn theo khoản 4 Điều 60 của Luật Tư pháp người chưa thành niên",
"Ghi họ tên người chưa thành niên",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ thời gian, địa điểm mở lại phiên họp (ví dụ: Thời gian, địa điểm phiên họp sẽ được mở lại vào hồi … giờ … phút ngày … tháng … năm … tại trụ sở Viện kiểm sát2…, địa chỉ …); trường hợp chưa ấn định được thì ghi: “Thời gian, địa điểm mở lại phiên họp sẽ được Viện kiểm sát thông báo sau”.",
"Ghi chức danh người ký"
]
},
"tt03-199": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ khoản 1 Điều 69 và khoản 3 Điều 71 của Luật Tư pháp người chưa thành niên;",
"Căn cứ hồ sơ vụ án[6]… và nội dung phiên họp xem xét, quyết định áp dụng biện pháp xử lý chuyển hướng ngày … tháng … năm … tại … đối với:"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên chức danh, chức vụ người có thẩm quyền giải quyết kiến nghị theo khoản 3 Điều 71 của Luật Tư pháp người chưa thành niên",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi họ tên người chưa thành niên",
"Ghi nội dung kiến nghị: kiến nghị hủy bỏ/sửa đổi/xem xét lại Quyết định áp dụng/không áp dụng biện pháp xử lý chuyển hướng",
"Nêu rõ lý do, căn cứ pháp luật, nhận định của Viện kiểm sát",
"Ghi chức danh người ký"
]
},
"tt03-200": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 69 và Điều 71 của Luật Tư pháp người chưa thành niên,"
],
"fields": [
"Cơ quan, người có thẩm quyền điều tra",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người khiếu nại; trường hợp cơ quan, tổ chức là bị hại khiếu nại thì ghi rõ tên, địa chỉ của cơ quan, tổ chức và họ tên người đại diện của cơ quan, tổ chức/tên cơ quan, người có thẩm quyền điều tra đã kiến nghị",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định áp dụng/không áp dụng biện pháp xử lý chuyển hướng tại cộng đồng"
]
},
"tt03-201": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 69, 70, 71 và 72 của Luật Tư pháp người chưa thành niên;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp giải quyết khiếu nại/kiến nghị về Quyết định áp dụng/Quyết định không áp dụng biện pháp xử lý chuyển hướng tại cộng đồng của Viện kiểm sát và của Thủ trưởng Cơ quan điều tra",
"Ghi họ tên người khiếu nại; trường hợp cơ quan, tổ chức là bị hại khiếu nại thì ghi rõ tên, địa chỉ của cơ quan, tổ chức và họ tên người đại diện của cơ quan, tổ chức/tên cơ quan, người có thẩm quyền điều tra đã kiến nghị",
"Ghi tên cơ quan, người ra Quyết định áp dụng/không áp dụng biện pháp xử lý chuyển hướng tại cộng đồng",
"Ghi lý do chấp nhận/không chấp nhận khiếu nại/kiến nghị và hủy bỏ/giữ nguyên Quyết định áp dụng/không áp dụng biện pháp xử lý chuyển hướng tại cộng đồng",
"Ghi họ tên người chưa thành niên",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Trường hợp Viện trưởng Viện kiểm sát giải quyết khiếu nại/kiến nghị Quyết định của Phó Viện trưởng Viện kiểm sát cấp mình thì ghi: “Viện kiểm sát2… tiếp tục giải quyết vụ án/mở lại phiên họp xem xét, quyết định áp dụng biện pháp xử lý chuyển hướng theo quy định của Bộ luật Tố tụng hình sự và Luật Tư",
"Ghi chức danh người ký"
]
},
"tt03-202": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 69, 70, 71 và 72 của Luật Tư pháp người chưa thành niên;"
],
"fields": [
"Kiểm sát viên / người ký",
"Cơ quan, người có thẩm quyền điều tra",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người khiếu nại; trường hợp cơ quan, tổ chức là bị hại khiếu nại thì ghi rõ tên, địa chỉ của cơ quan, tổ chức và họ tên người đại diện của cơ quan, tổ chức/tên cơ quan, người có thẩm quyền điều tra đã kiến nghị",
"Ghi tên cơ quan, người ra Quyết định áp dụng/không áp dụng biện pháp xử lý chuyển hướng tại cộng đồng",
"Ghi lý do đình chỉ việc giải quyết khiếu nại/kiến nghị theo khoản 4 Điều 72 của Luật Tư pháp người chưa thành niên",
"Ghi tên cơ quan kiến nghị/người khiếu nại; cơ quan đã ra Quyết định bị khiếu nại/kiến nghị; người chưa thành niên và người đại diện hợp pháp của họ; các cơ quan, tổ chức, cá nhân liên quan khác (nếu có)",
"Ghi chức danh người ký"
]
},
"tt03-203": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 131 của Luật Tư pháp người chưa thành niên,"
],
"fields": [
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp thông báo cho người bào chữa/người đại diện/người bảo về quyền và lợi ích hợp pháp của người chưa thành niên là người bị tố giác, người bị kiến nghị khởi tố, người bị giữ trong trường hợp khẩn cấp, người bị buộc tội biết về thời gian, địa điểm tiến hành hoạt động tố tụn",
"Ghi họ tên người được thông báo",
"Ghi rõ người đại diện/người bào chữa/người bảo về quyền và lợi ích hợp pháp",
"Ghi họ tên người chưa thành niên",
"Ghi rõ tư cách tham gia tố tụng",
"Ghi tóm tắt nội dung vụ việc; trường hợp vụ án thì ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ tên, địa chỉ nơi tiến hành hoạt động tố tụng",
"Ghi rõ hoạt động tố tụng",
"Ghi họ tên, chức danh người tiến hành hoạt động tố tụng"
]
},
"tt03-204": {
"art": "",
"bl": "41",
"rel": "",
"canCu": [
"Căn cứ Điều 41 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 132 và Điều 133 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Tùy từng trường hợp ghi rõ theo quy định tại Điều 133 của Luật Tư pháp người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên",
"Ghi rõ tư cách tham gia tố tụng (người bị tố giác/người bị kiến nghị khởi tố/người bị giữ trong trường hợp khẩn cấp/ người bị buộc tội)",
"Ghi tóm tắt nội dung vụ việc; trường hợp vụ án thì ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi họ tên người đại diện/họ tên người đại diện của tổ chức nơi người chưa thành niên học tập, lao động và sinh hoạt",
"Ghi rõ tư cách tham gia tố tụng",
"Ghi chức danh người ký"
]
},
"tt03-205": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 135 của Luật Tư pháp người chưa thành niên,"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ gia đình người chưa thành niên, Ủy ban nhân dân cấp xã nơi chưa thành niên cư trú/cơ quan, tổ chức nơi người đó làm việc, học tập",
"Ghi rõ tên biện pháp ngăn chặn",
"Ghi họ tên người chưa thành niên",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …"
]
},
"tt03-206": {
"art": "",
"bl": "41, 236, 241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 236 và 241 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 139 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Quyết định này áp dụng từ 01/01/2028",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên",
"Ghi tên Ủy ban nhân dân cấp xã nơi bị can cư trú",
"Ghi họ tên, chức danh người được phân công giải quyết vụ án",
"Ghi chức danh người ký"
]
},
"tt03-207": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 139 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Quyết định này áp dụng từ 01/01/2028",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định áp dụng biện pháp giám sát điện tử đối với người chưa thành niên",
"Ghi tên cơ quan, tổ chức, cá nhân có trách nhiệm liên quan trong việc thi hành Quyết định này",
"Ghi chức danh người ký"
]
},
"tt03-208": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 139 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật ",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Quyết định này áp dụng từ 01/01/2028",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên bị can là người chưa thành niên",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định áp dụng biện pháp giám sát điện tử đối với người chưa thành niên",
"Ghi chức danh người ký"
]
},
"tt03-209": {
"art": "",
"bl": "241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165[5] và 168 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 140 của Luật Tư pháp người chưa thành niên;",
"Căn cứ Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án số … ngày … tháng … năm …, nếu có) của[6]… về tội … quy định tại khoản … Điều … của Bộ luật Hình sự;",
"Căn cứ Quyết định khởi tố bị can số … ngày … tháng … năm … (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số … ngày … tháng … năm …, nếu có) của[7]… đối với[8]… về tội … quy định tại khoản … Điều … của Bộ luật Hì"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định áp dụng biện pháp giám sát bởi người đại diện trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố bị can",
"Ghi họ tên người chưa thành niên",
"Ghi họ tên người đại diện được giao giám sát người chưa thành niên",
"Ghi tên Ủy ban nhân dân cấp xã nơi bị can cư trú",
"Ghi họ tên, chức danh người được phân công giải quyết vụ án",
"Ghi chức danh người ký"
]
},
"tt03-210": {
"art": "",
"bl": "241",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 165[5] và 168 của Bộ luật Tố tụng hình sự;",
"Căn cứ Điều 140 của Luật Tư pháp người chưa thành niên;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trường hợp Quyết định áp dụng biện pháp giám sát bởi người đại diện trong giai đoạn truy tố thì căn cứ Điều 236 và Điều 241 của Bộ luật Tố tụng hình sự",
"Ghi họ tên người đại diện bị thay đổi",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định áp dụng biện pháp giám sát bởi người đại diện",
"Ghi họ tên người đại diện được giao giám sát người chưa thành niên",
"Ghi họ tên người chưa thành niên",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi tên Ủy ban nhân dân cấp xã nơi bị can cư trú",
"Ghi họ tên, chức danh người được phân công giải quyết vụ án",
"Ghi chức danh người ký"
]
},
"tt03-211": {
"art": "",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Tên vụ án, tội danh",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp thông báo cho người đại diện/người bảo vệ quyền và lợi ích hợp pháp của người chưa thành niên là bị hại hoặc thông báo cho người đại diện của người chưa thành niên là người làm chứng biết về việc thụ lý vụ án hoặc biết về việc tiến hành hoạt động tố tụng để tham gia",
"Ghi họ tên người được thông báo",
"Ghi rõ người đại diện/người bảo vệ quyền và lợi ích hợp pháp",
"Ghi họ tên người chưa thành niên",
"Ghi rõ tư cách tham gia tố tụng",
"Ghi tóm tắt nội dung vụ việc; trường hợp vụ án thì ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi rõ hoạt động tố tụng",
"Trường hợp thông báo về việc thụ lý vụ án thì ghi: “Để tham gia tố tụng theo quy định của Bộ luật Tố tụng hình sự và Luật Tư pháp người chưa thành niên”",
"Ghi họ tên, chức danh người tiến hành hoạt động tố tụng"
]
},
"tt03-212": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 154 của Luật Tư pháp người chưa thành niên,"
],
"fields": [
"Tên vụ án, tội danh",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người làm công tác xã hội tham gia tố tụng, chuyên gia y tế, tâm lý, giáo dục, xã hội học",
"Ghi họ tên người chưa thành niên",
"Ghi rõ bị hại/người làm chứng",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi họ tên, chức danh người tiến hành hoạt động tố tụng"
]
},
"tt03-213": {
"art": "",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 155 của Luật Tư pháp người chưa thành niên;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"QĐ khởi tố vụ án (số, ngày)",
"Bị hại, người làm chứng, người bào chữa…",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên người chưa thành niên",
"Ghi rõ khởi tố theo Quyết định khởi tố vụ án hình sự số … ngày … tháng … năm … của …",
"Ghi tên cơ quan, người có thẩm quyền áp dụng các biện pháp kỹ thuật�",
"Ghi tên cơ quan, tổ chức, cá nhân liên quan",
"Ghi chức danh người ký"
]
},
"qc06-01": {
"art": "Đ.35",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-003",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Cơ quan, người có thẩm quyền điều tra",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát",
"Dùng trong nguồn tin mới thụ lý; nguồn tin phục hồi kiểm tra, xác minh",
"Nếu có nhiều Kiểm sát viên cùng thụ lý thì ghi Kiểm sát viên thụ lý chính lên đầu và lần lượt các Kiểm sát viên thụ lý vụ việc",
"Tóm tắt nội dung nguồn tin về tội phạm (nguồn tin xuất phát từ nguồn thông tin nào? thời gian, không gian, địa điểm xảy ra? người bị tình nghi thực hiện hành vi theo đơn tố giác, tin báo hoặc kiến nghị khởi tố; diễn biến việc thực hiện hành vi; hậu quả; điều luật mà hành vi mô tả trong nguồn tin có ",
"Ghi rõ: Ngày tiếp nhận, ngày phân công, sơ bộ kết quả kiểm tra, xác minh ban đầu, ý kiến của Cơ quan điều tra, ý kiến khác (nếu có),...",
"Ghi rõ: Nhận xét về tính chất, đặc điểm của vụ việc; những nội dung cần yêu cầu kiểm tra, xác minh làm rõ (nếu cụ thể từng nội dung); những vấn đề cần lưu ý trong quá trình kiểm sát việc giải quyết; ký, ghi rõ họ tên người đề xuất"
]
},
"qc06-02": {
"art": "Đ.36–39",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-005, 006, 021, 023, 030",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Cơ quan, người có thẩm quyền điều tra",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Thời hạn (từ ngày… đến ngày…)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát",
"Dùng trong trường hợp gia hạn thời hạn kiểm tra, xác minh tin báo; đường lối giải quyết trước khi ra Quyết định khởi tố hoặc không khởi tố vụ án hình sự; việc kiểm sát Quyết định tạm đình chỉ; kiểm sát Quyết định không khởi tố vụ án hình sự",
"Nếu có nhiều Kiểm sát viên cùng thụ lý thì ghi Kiểm sát viên thụ lý chính lên đầu và lần lượt các Kiểm sát viên thụ lý vụ việc",
"Nội dung này đã nêu ở báo cáo thụ lý mẫu báo cáo về việc thụ lý thực hành quyền công tố, kiểm sát việc tiếp nhận, giải quyết nguồn tin về tội phạm, nên phần này cần nêu tóm tắt nội dung vụ việc trên cơ sở tổng hợp kết quả kiểm tra, xác minh",
"Có thể nêu từ đầu hoặc nêu quá trình giải quyết tiếp theo sau phần báo cáo tại mẫu báo cáo về việc thụ lý thực hành quyền công tố, kiểm sát việc tiếp nhận, giải quyết nguồn tin về tội phạm (ghi rõ số, ngày tháng Quyết định Cơ quan điều tra phân công, Viện kiểm sát phân công; kết quả kiểm tra, xác mi",
"Cần nêu rõ các vấn đề mà cơ quan, người có thẩm quyền điều tra đề nghị (ghi rõ quan điểm và đề nghị với Lãnh đạo đơn vị). Đồng thời, nêu rõ các tình tiết thuộc chứng cứ buộc tội, chứng cứ gỡ tội, căn cứ áp dụng, trên cơ sở đó đề xuất hướng giải quyết. Trong trường hợp Viện kiểm sát trực tiếp tiến hà"
]
},
"qc06-03": {
"art": "Đ.15",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-031, 032",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Nêu hành vi vi phạm pháp luật của đối tượng bị giữ trong trường hợp khẩn cấp? những tài liệu, chứng cứ đã thu thập được để xác định hành vi của đối tượng bị giữ trong trường hợp khẩn cấp?",
"Đề nghị của cơ quan, người có thẩm quyền điều tra, thể hiện tại văn bản nào?",
"Cần đánh giá về thủ tục tiến hành việc bắt, giữ khẩn cấp: có đảm bảo đúng quy định của tố tụng hình sự không? Có căn cứ để phê chuẩn Lệnh bắt người bị giữ trong trường hợp khẩn cấp của cơ quan, người có thẩm quyền điều tra không? Hành vi gì và theo quy định nào của Bộ luật Tố tụng hình sự? Nếu từ ch",
"Đề xuất những vấn đề yêu cầu cơ quan, người có thẩm quyền điều tra tiếp tục điều tra làm rõ sau khi bất đối tượng; ký, ghi rõ họ tên người đề xuất"
]
},
"qc06-04": {
"art": "Đ.16",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-033 đến 036",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Lý lịch (ngày sinh, cư trú, nghề, tiền án…)",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Ghi rõ hành vi có dấu hiệu về tội... theo quy định tại Điều... của Bộ luật Hình sự",
"Nêu tóm tắt hành vi vi phạm pháp luật của người bị tạm giữ? những tài liệu, chứng cứ đã thu thập được để xác định hành vi của người bị tạm giữ (có thể nêu nội dung đã được thể hiện ở trong báo cáo, phiếu đề xuất ngày, tháng, năm nào và có bổ sung gì mới)",
"Đề nghị của cơ quan, người có thẩm quyền (thể hiện tại văn bản nào)?",
"Ghi rõ có cần thiết phải gia hạn tạm giữ không? kể từ ngày nào đến ngày nào? Nếu không phê chuẩn gia hạn tạm giữ thì nêu rõ lý do",
"Những vấn đề yêu cầu cơ quan, người có thẩm quyền điều tra tiếp tục điều tra làm rõ trong thời gian gia hạn để ra quyết định xử lý tiếp theo; ký, ghi rõ họ tên người đề xuất"
]
},
"qc06-05": {
"art": "Đ.40",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-017 đến 029",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Dùng trong trường hợp vụ án mới có Quyết định khởi tố vụ án hình sự, chưa có Quyết định khởi tố bị can",
"Nội dung vụ án (vụ án được phát hiện từ nguồn thông tin nào? thời gian, không gian, địa điểm xảy ra tội phạm? người thực hiện hành vi phạm tội; diễn biến việc thực hiện hành vi phạm tội)",
"Tính hợp pháp, trình tự, thủ tục tố tụng, căn cứ của việc khởi tố vụ án",
"Những nội dung cần yêu cầu cơ quan, người có thẩm quyền điều tra làm rõ (nêu cụ thể từng nội dung); ký, ghi rõ họ tên người đề xuất"
]
},
"qc06-06": {
"art": "Đ.42",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-090 đến 095",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Bị hại, người làm chứng, người bào chữa…"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Trường hợp cùng với đề xuất phê chuẩn Quyết định khởi tố bị can còn có đề xuất phê chuẩn Lệnh tạm giam, Lệnh bắt bị can để tạm giam thì báo cáo thêm nội dung liên quan ở Mẫu số 07/HS.",
"Nêu diễn biến nội dung vụ án và hành vi phạm tội của bị can (hoặc từng bị can) cần đề nghị phê chuẩn Quyết định khởi tố bị can",
"Nêu tóm tắt những tài liệu chứng cứ đã thu thập được làm căn cứ để khởi tố bị can (hoặc từng bị can), bao gồm cả chứng cứ gỡ tội, chứng cứ buộc tội. Nhận xét hành vi của bị can (hoặc từng bị can) phạm tội gì? Khoản, điều luật nào? Trích ghi lời khai của người làm chứng, bị hại, người có quyền lợi, n",
"Ghi rõ nội dung đề nghị của cơ quan, người có thẩm quyền điều tra, thể hiện tại văn bản nào?",
"Có căn cứ để phê chuẩn quyết định khởi tố bị can chưa? hay cần phải điều tra làm rõ thêm vấn đề gì? nếu từ chối phê chuẩn quyết định khởi tố thì nêu rõ lý do?",
"Những vấn đề cần tiếp tục yêu cầu cơ quan, người có thẩm quyền điều tra làm rõ trong quá trình điều tra (nếu đồng ý phê chuẩn hoặc từ chối phê chuẩn)"
]
},
"qc06-07": {
"art": "Đ.17–21",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-037, 038, 040, 041, 043–057",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Tóm tắt nội dung vụ án và hành vi phạm tội của bị can (hoặc từng bị can) đang xem xét đề nghị áp dụng/thay đổi/hủy bỏ biện pháp ngăn chặn; áp dụng/hủy bỏ biện pháp điều tra tố tụng đặc biệt. Ghi rõ hành vi phạm tội của bị can (hoặc từng bị can) phạm vào loại tội gì (ít nghiêm trọng, nghiêm trọng, rấ",
"Ghi rõ nội dung đề nghị của cơ quan, người có thẩm quyền điều tra, thể hiện tại văn bản nào?",
"Cần làm rõ: Căn cứ, điều kiện áp dụng, thay đổi hoặc hủy bỏ biện pháp ngăn chặn đối với bị can (hoặc từng bị can) (ví dụ: Biện pháp ngăn chặn hiện đang áp dụng là biện pháp ngăn chặn gì? đã áp dụng biện pháp ngăn chặn đó kể từ ngày nào? nay thay đổi sang biện pháp ngăn chặn nào?); căn cứ, điều kiện "
]
},
"qc06-08": {
"art": "Đ.22, 54",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-042, 103–105",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Mẫu này có thể dùng trong trường hợp gia hạn thời hạn điều tra vụ án chưa có bị can hoặc đùng riêng cho 01 bị can đã hết bạn tạm giam cần phải tiếp tục gia hạn",
"Tóm tắt nội dung vụ án và hành vi phạm tội của bị can (hoặc từng bị can) đang xem xét đề xuất gia hạn thời hạn điều tra và gia hạn tạm giam, bổ sung những vấn đề chưa báo cáo trong các đề xuất trước đó",
"Đề nghị của cơ quan, người có thẩm quyền điều tra (ngày, tháng, năm đề nghị), thời gian đề nghị gia hạn?",
"Kiểm sát viên cần phân tích đánh giá rõ: Vụ án thuộc loại tội nào? Hành vi phạm tội của bị can (hoặc từng bị can) phạm vào loại tội gì (ít nghiêm trọng, nghiêm trọng, rất nghiêm trọng, đặc biệt nghiêm trọng) theo điều khoản nào của Bộ luật Hình sự",
"Những nội dung yêu cầu Cơ quan, người có thẩm quyền điều tra làm rõ trong thời gian gia hạn điều tra, gia hạn tạm giam; ký, ghi rõ họ tên người đề xuất",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao); ký, ghi rõ họ tên Lãnh đạo"
]
},
"qc06-09": {
"art": "Đ.40, 42",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-018, 019, 024, 025, 096–101",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Yêu cầu của Báo cáo này có thể nêu nội dung đã được thể hiện ở trong báo cáo, phiếu đề xuất ngày ... tháng ... năm ... nào? và có bổ sung gì mới",
"Tóm tắt nội dung vụ án và hành vi phạm tội của bị can hoặc của đối tượng đang xem xét, lý lịch bị can.",
"Nêu rõ quan điểm của cơ quan, người có thẩm quyền điều tra thể hiện tại văn bản nào? Lý do cơ quan, người có thẩm quyền điều tra đề nghị thay đổi tội danh (hoặc khởi tố bổ sung tội danh, khởi tố thêm bị can)",
"Nêu những căn cứ cụ thể có tại hồ sơ để làm cơ sở cho việc xem xét đề xuất thay đổi tội danh/khởi tố bổ sung tội danh/khởi tố thêm bị can.... Quan điểm, đánh giá của Kiểm sát viên",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao)"
]
},
"qc06-10": {
"art": "Đ.5, 76",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Giám định, định giá"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Tóm tắt nội dung vụ án cho đến thời điểm làm báo cáo tiến độ",
"Nêu rõ các hoạt động tố tụng đến thời điểm báo cáo",
"So với báo cáo tiến độ lần trước (hoặc báo cáo án mới khởi tố, báo cáo gia hạn điều tra...) thì đã điều tra thêm được những vấn đề gì có liên quan đến vụ án và hành vi phạm tội của bị can (nêu tóm tắt những nội dung liên quan đã làm rõ được)",
"Báo cáo những hoạt động nghiệp vụ của Kiểm sát viên trong quá trình điều tra (kiểm sát khám nghiệm hiện trường, khám nghiệm tử thi, giám định, đối chất, nhận dạng, hỏi cung, ghi lời khai, khám xét,...), kết quả từ các hoạt động này",
"Nêu cụ thể những vướng mắc và đề xuất cách giải quyết như: tổ chức họp, xin ý kiến thỉnh thị, báo cáo cấp có thẩm quyền, những hoạt động cần phải tiến hành thêm...",
"Những vấn đề cần được tiếp tục yêu cầu điều tra làm rõ (kèm theo dự thảo Yêu cầu điều tra)",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao); ký, ghi rõ họ tên Lãnh đạo"
]
},
"qc06-11": {
"art": "Đ.64, 66",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-058, 059, 144",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát",
"Mẫu này cũng được áp dụng trong trường hợp đề xuất bắt bị can để tạm giam phục vụ cho việc truy tố",
"Tóm tắt nội dung vụ án và hành vi phạm tội của bị can (hoặc từng bị can) đang xem xét đề nghị ra lệnh tạm giam để truy tố hoặc vụ án đề nghị gia hạn thời hạn quyết định việc truy tố",
"Quá trình tố tụng của vụ án và lý lịch bị can (chỉ nêu những đặc điểm chính về nhân thân bị can)",
"Nhận xét, đề xuất của Kiểm sát viên: Trường hợp vụ án không có bị can bị tạm giam thì lý do đề nghị gia hạn thời hạn quyết định việc truy tố? Những vấn đề cần làm trong thời gian gia hạn?; ký, ghi rõ họ tên người đề xuất",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao); ký, ghi rõ họ tên Lãnh đạo"
]
},
"qc06-12": {
"art": "Đ.67",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-145, 146, 150, 152, 156, 183",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Cáo trạng / QĐ truy tố"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố noi đặt trụ sở của Viện kiểm sát",
"Nêu nội dung vụ án: Thời gian, không gian, địa điểm xảy ra vụ án; diễn biến việc thực hiện hành vi phạm tội của bị can (hoặc từng bị can); hậu quả do tội phạm gây ra",
"Đánh giá hành vi phạm tội của từng bị can: Lý lịch bị can (chỉ nêu những đặc điểm chính về nhân thân bị can), các căn cứ để xác định hành vi phạm tội của bị can hoặc từng bị can (nêu tóm tắt nội dung những tài liệu, chứng cứ phản ánh liên quan đến việc xác định hành vi phạm tội của bị can). Đối với ",
"Những vi phạm rút ra trong quá trình điều tra: Kiểm sát viên phải nêu có hay không có nhũng vi phạm tố tụng trong quá trình điều tra vụ án của cơ quan điều tra và của điều tra viên. Nếu có vi phạm thì nêu từng vi phạm cụ thể, vi phạm đã được khắc phục hay chưa?",
"Đề xuất của Kiểm sát viên về giải quyết vụ án:",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao); ký, ghi rõ họ tên Lãnh đạo."
]
},
"qc06-13": {
"art": "Đ.39",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Cơ quan, người có thẩm quyền điều tra",
"Nguồn tin (tố giác, tin báo, kiến nghị KT)",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)"
],
"notes": [
"Dùng trong trường hợp trước khi ra Quyết định khởi tố hoặc không khởi tố vụ án hình sự hoặc Quyết định tạm đình chỉ việc giải quyết nguồn tin về tội phạm",
"Thời gian để hai bên lập biên bản trao đổi, đánh giá chứng cứ là ít nhất 10 ngày trước khi ra Quyết định khởi tố hoặc không khởi tố vụ án hình sự hoặc Quyết định tạm đình chỉ việc giải quyết nguồn tin về tội phạm",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát/Cơ quan điều tra.",
"Nêu tóm tắt nội dung nguồn tin về tội phạm (xuất phát từ nguồn thông tin nào? thời gian, không gian, địa điểm xảy ra? người thực hiện hành vi theo đơn tố giác, tin báo; diễn biến việc thực hiện hành vi, những vấn đề vướng mắc, khó khăn, biện pháp giải quyết,...)",
"Quan điểm của Điều tra viên thụ lý về đường lối giải quyết nguồn tin về tội phạm",
"Những vấn đề Điều tra viên, Kiểm sát viên đặt ra để tiếp tục xác minh, kiểm tra chứng cứ, tài liệu làm cơ sở giải quyết tin báo đúng pháp luật, những vấn đề cần lưu ý trong quá trình giải quyết tin báo (nếu có).",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao); ký, ghi rõ họ tên Lãnh đạo. Ý kiến"
]
},
"qc06-14": {
"art": "Đ.59, 67",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Vật chứng, tài sản"
],
"notes": [
"Dùng trong trường hợp trước khi kết thúc điều tra hoặc ra quyết định đình chỉ điều tra vụ án hình sự, đình chỉ điều tra bị can, đình chỉ điều tra vụ án đối với bị can",
"Thời gian để hai bên lập biên bản trao đổi, đánh giá chứng cứ thực hiện theo Thông tư liên ngành trung ương (trong trường hợp kết thúc điều tra đề nghị truy tố)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát/Cơ quan điều tra",
"Những vấn đề Điều tra viên, Kiểm sát viên đặt ra để tiếp tục điều tra, những vấn đề cần lưu ý trong quá trình điều tra (nếu có)",
"Ý kiến của Phó Viện trưởng, Viện trưởng Viện kiểm sát nhân dân khu vực; của Phó Trưởng phòng, Trưởng phòng, Phó Viện trưởng phụ trách (ở Viện kiểm sát nhân dân cấp tỉnh); của Phó Vụ trưởng, Vụ trưởng Vụ Công tố, kiểm sát điều tra (ở Viện kiểm sát nhân dân tối cao); ký, ghi rõ họ tên Lãnh đạo. Ý kiến"
]
},
"qc06-15": {
"art": "Đ.44",
"bl": "",
"rel": "Báo cáo trước khi ban hành: TT03-087",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo"
],
"notes": [
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát."
]
},
"qc06-16": {
"art": "Đ.55",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 172 (hoặc Điều 17491) của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định khởi tố vụ án hình sự số ngày .... tháng .... năm ………"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"Thời hạn (từ ngày… đến ngày…)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Sử dụng trong các vụ án phức tạp, nhiều bị can, nhiều tội danh với khung hình phạt khác nhau hoặc trong trường hợp cần thiết",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền điều tra"
]
},
"qc06-17": {
"art": "Đ.22, 55",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 42 và Điều 173 (hoặc Điều 17499) của Bộ luật Tố tụng hình sự năm 2015;",
"Căn cứ Quyết định khởi tố vụ án hình sự số... ngày... tháng... năm... (Quyết định thay đổi/bổ sung Quyết định khởi tố vụ án số….. ngày….. tháng…..năm……, nếu có) của100………. về tội………. quy định tại khoản………. Điều………….. của",
"Căn cứ Quyết định khởi tố bị can số……….. ngày………. tháng…….. năm………. (Quyết định thay đổi/bổ sung Quyết định khởi tố bị can số………. ngày......tháng……. năm……. , nếu có) của101……………….. đối với102………………. về tội …………….. quy đị",
"Căn cứ Lệnh tạm giam/Lệnh bắt bị can để tạm giam số.... ngày……..tháng…….. năm…… của103………………..;",
"Căn cứ Quyết định gia hạn tạm giam lần thứ số... ngày... tháng...năm…….. của Viện kiểm sát104……………………..; (nếu có);"
],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cơ quan, người có thẩm quyền điều tra",
"QĐ khởi tố vụ án (số, ngày)",
"QĐ khởi tố bị can (số, ngày)",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát nhân dân ban hành",
"Sử dụng trong các vụ án phức tạp, nhiều bị can, áp dụng biện pháp tạm giam vào nhiều thời điểm khác nhau hoặc trong trường hợp cần thiết",
"Trường hợp vụ án phục hồi điều tra, điều tra bổ sung, điều tra lại",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tố vụ án hình sự",
"Ghi tên cơ quan, người có thẩm quyền ra Quyết định khởi tổ bị can",
"Ghi họ tên người hoặc tên pháp nhân bị khởi tố",
"Ghi tên cơ quan, người có thẩm quyền ra Lệnh",
"Ghi tên Viện kiểm sát gia hạn",
"Ghi rõ Lệnh tạm giam, Lệnh bắt bị can để tạm giam hoặc Quyết định gia hạn thời hạn tạm giam.",
"Ghi tên cơ sở đang thi hành biện pháp tạm giam.",
"Ghi tên cơ quan, người có thẩm quyền điều tra"
]
},
"qc06-18": {
"art": "Đ.13",
"bl": "",
"rel": "QC09-32 (cùng loại, giai đoạn xét xử)",
"canCu": [],
"fields": [
"Tên vụ án, tội danh",
"QĐ khởi tố vụ án (số, ngày)",
"Nội dung vụ án, hành vi (phần viết)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp hoặc Viện kiểm sát nhân dân tối cao",
"Ghi tên Viện kiểm sát ban hành. Trường hợp Viện kiểm sát nhân dân tối cao ban hành thì bỏ mục này",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Trích dẫn ngắn gọn nội dung vụ việc (nguồn cung cấp, thời gian, địa điểm, hành vi có dấu hiệu tội phạm,...)/Ghi rõ theo Quyết định khởi tố vụ án hình sự số ... ngày... tháng... năm...của...",
"Nêu tóm tắt nội dung vụ việc/vụ án. Trường hợp Thông báo rút kinh nghiệm chung thì bỏ mục này",
"Phân tích, lập luận rõ ràng, cụ thể về vi phạm của cơ quan tiến hành tố tụng trong việc giải quyết vụ việc, vụ án; lỗi của Viện kiểm sát cấp dưới trong công tác thực hành quyền công tố, kiểm sát việc giải quyết vụ việc, vụ án",
"Xác định rõ rút kinh nghiệm về chỉ đạo điều hành, kỹ năng nghiệp vụ, áp dụng pháp luật",
"Trường hợp Phó Viện trưởng được Viện trưởng ủy quyền ký thay thì ghi như sau:"
]
},
"qc09-01": {
"art": "Đ.12",
"bl": "",
"rel": "Gần trùng TT03-158 (giống ~65%)",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"KIỂM SÁT VIÊN",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành 4 Trường hợp triệu tập “người có thẩm quyền tiến hành tố tụng” đến phiên tòa thì dùng cụm từ này 5 Ghi rõ nơi thường trú/nơi tạm trú/nơi ở hiện tại, nếu cùng một địa chỉ, thì ghi nơi cư trú 6 Kiểm sát viên ký trong trường h"
]
},
"qc09-02": {
"art": "Đ.7",
"bl": "41, 42, 289",
"rel": "Khác TT03-071 (giai đoạn điều tra), TT03-159 (giao VKS cấp dưới)",
"canCu": [
"Căn cứ các điều 41, 42 và 289 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này được ban hành sau khi Viện kiểm sát truy tố, chuyển hồ sơ để Tòa án thụ lý xét xử sơ thẩm",
"Ghi họ tên Kiểm sát viên được phân công, trường hợp phân công nhiều Kiểm sát viên thì ghi rõ Kiểm sát viên thụ lý chính",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị cáo đầu vụ và đồng phạm",
"Ghi họ tên Kiểm sát viên dự khuyết",
"Trường hợp không phân công Kiểm sát viên dự khuyết thì không ghi mục này",
"Ghi họ tên cán bộ giúp việc: Kiểm tra viên, chuyên viên … trường hợp thay đổi người giúp việc thì Kiểm sát viên có trách nhiệm thông báo cho Toà án trước khi mở phiên toà",
"Ghi tên Tòa án xét xử sơ thẩm vụ án",
"Ghi chức danh người ký"
]
},
"qc09-03": {
"art": "Đ.7",
"bl": "",
"rel": "Khác TT03-072",
"canCu": [
"Căn cứ các điều 41, 42, 49 và 52 của Bộ luật của Tố tụng hình sự;",
"Căn cứ Quyết định số …… ngày …… tháng …… năm …… của Viện trưởng Viện kiểm sát2 ………. về việc phân công Kiểm sát viên thực hành quyền công tố, kiểm sát xét xử sơ thẩm (hoặc phúc thẩm/giám đốc thẩm/tái thẩm) vụ án ……… về tộ"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Nêu lý do thay đổi Kiểm sát viên",
"Ghi rõ mã ngạch Kiểm sát viên",
"Ghi tên Tòa án có thẩm quyền xét xử vụ án",
"Ghi chức danh người ký"
]
},
"qc09-04": {
"art": "Đ.12, 18",
"bl": "41, 157, 240, 285",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 240 và 285 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành – đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở Viện kiểm sát ban hành",
"Mẫu này áp dụng trong trường hợp trước khi mở phiên tòa",
"Trường hợp cấp trên rút, đình chỉ, hủy bỏ các quyết định theo Điều 240 của Bộ luật Tố tụng hình sự",
"Nêu tóm tắt nội dung quyết định truy tố; phân tích lý do, căn cứ khi xét thấy có một trong các căn cứ quy định tại Điều 157 của Bộ luật Tố tụng hình sự hoặc Điều 16, Điều 29 của Bộ luật Hình sự",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi tên Tòa án thụ lý xét xử",
"Ghi họ tên bị can/bị cáo được đình chỉ (đình chỉ toàn bộ hoặc đình chỉ vụ án đối với từng bị can/bị cáo)",
"Ghi chức danh người ký"
]
},
"qc09-05": {
"art": "Đ.18",
"bl": "240",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 240 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Đánh giá chứng cứ (phần viết)",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Quyết định này áp dụng đối với trường hợp Viện kiểm sát cấp trên hủy Quyết định rút quyết định truy tố của Viện kiểm sát cấp dưới",
"Ghi tên Viện kiểm sát đã rút quyết định truy tố",
"Ghi họ tên bị can/bị cáo đầu vụ bị truy tố, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Phân tích lý do, căn cứ dẫn đến việc hủy Quyết định rút quyết định truy tố",
"Ghi tên Viện kiểm sát bị rút quyết quyết định truy tố",
"Ghi tên Tòa án có thẩm quyền xét xử",
"Ghi chức danh người ký"
]
},
"qc09-06": {
"art": "Đ.18",
"bl": "41, 283, 326",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 283 và 326 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở Viện kiểm sát ban hành",
"Quyết định này dùng trong trường hợp Tòa án kiến nghị theo quy định tại khoản 4 Điều 326 của Bộ luật Tố tụng hình sự",
"Ghi tên Tòa án đã kiến nghị",
"Ghi tên Viện kiểm sát đã rút Quyết định truy tố",
"Ghi tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Phân tích lý do, căn cứ dẫn đến việc hủy Quyết định truy tố",
"Ghi chức danh người ký"
]
},
"qc09-07": {
"art": "Đ.12",
"bl": "279",
"rel": "Khác TT03-007 (nguồn tin)",
"canCu": [
"Căn cứ Điều 42 và Điều 279 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Thời hạn (từ ngày… đến ngày…)",
"Đánh giá chứng cứ (phần viết)",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phát hành (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành 5 Ghi tên cơ quan, tổ chức, cá nhân bị yêu cầu 6 Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm 7 Nêu rõ chứng cứ cần cung cấp, bổ sung 8 Ghi tên Tòa án có thẩm quyền x"
]
},
"qc09-08": {
"art": "Đ.12, 14",
"bl": "280",
"rel": "Khác TT03-145 (VKS tự trả hồ sơ cho CQĐT)",
"canCu": [
"Căn cứ Điều 41 và Điều 280 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Dùng trong giai đoạn chuẩn bị xét xử khi Viện kiểm sát phát hiện có căn cứ trả hồ sơ để điều tra bổ sung theo quy định tại khoản 2 Điều 280 của Bộ luật Tố tụng hình sự",
"Ghi địa danh là tên tỉnh/ thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Toà án thụ lý xét xử",
"Nêu tóm tắt nội dung truy tố; phân tích lý do, căn cứ đề nghị Tòa án trả hồ sơ để điều tra bổ sung",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi chức danh người ký"
]
},
"qc09-09": {
"art": "Đ.12",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Vật chứng, tài sản",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này sử dụng trong giai đoạn xét xử sơ thẩm",
"Ghi họ tên bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị cáo đầu vụ và đồng phạm",
"Ghi đủ các tội danh",
"Ghi tên tỉnh/thành phố nơi xảy ra hành vi phạm tội",
"Ghi họ, tên, chức vụ của lãnh đạo Viện",
"Ghi tên Vụ (thuộc Viện kiểm sát tối cao), Phòng (Viện kiểm sát cấp tỉnh), Ban (Viện kiểm sát quân sự Quân khu) và tương đương;",
"Ghi họ tên, chức danh, chức vụ, đơn vị công tác"
]
},
"qc09-10": {
"art": "Đ.12, 17",
"bl": "441",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Bị hại, người làm chứng, người bào chữa…",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi họ tên bị can/bị cáo đầu vụ",
"Kiểm sát viên phải báo cáo, xin ý kiến lãnh đạo đơn vị, lãnh đạo Viện về đề cương xét hỏi đối với những vụ án thuộc diện Ban Chỉ đạo phòng, chống tham nhũng, lãng phí, tiêu cực theo dõi, chỉ đạo và những vụ án khác trong trường hợp cần thiết."
]
},
"qc09-11": {
"art": "Đ.19",
"bl": "106, 321",
"rel": "",
"canCu": [
"Căn cứ Điều 321 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Giám định, định giá",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tênViện kiểm sát cấp ban hành",
"Ghi tên Tòa án xét xử vụ án",
"Ghi họ tên bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị cáo đầu vụ và đồng phạm",
"Kiểm sát viên phải báo cáo, xin ý kiến lãnh đạo đơn vị, lãnh đạo Viện về bản luận tội đối với những vụ án thuộc diện Ban Chỉ đạo phòng, chống tham nhũng, lãng phí, tiêu cực theo dõi, chỉ đạo và những vụ án khác trong trường hợp cần thiết."
]
},
"qc09-12": {
"art": "Đ.20",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Bị hại, người làm chứng, người bào chữa…",
"Tòa án, bản án, phiên tòa",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)"
],
"notes": [
"Ghi tên Viện kiểm sát ban hành",
"Ghi rõ phiên tòa sơ thẩm/ phúc thẩm",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu có đồng phạm thì ghi họ tên bị can/bị cáo đầu vụ và đồng phạm",
"Kiểm sát viên phải báo cáo, xin ý kiến lãnh đạo đơn vị, lãnh đạo Viện về đề cương tranh luận đối với những vụ án thuộc diện Ban Chỉ đạo phòng, chống tham nhũng, lãng phí, tiêu cực theo dõi, chỉ đạo và những vụ án khác trong trường hợp cần thiết."
]
},
"qc09-13": {
"art": "Đ.15, 22",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ phiên tòa sơ thẩm/phúc thẩm/giám đốc thẩm/ tái thẩm",
"Ghi tên Tòa án có thẩm quyền xét xử sơ thẩm/phúc thẩm/giám đốc thẩm/tái thẩm",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm"
]
},
"qc09-14": {
"art": "Đ.8",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Nơi nhận:",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành.",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Tòa án xét xử sơ thẩm",
"Ghi rõ nơi thường trú/nơi tạm trú/nơi ở hiện tại, nếu cùng một địa chỉ, thì ghi nơi cư trú",
"Ghi chức danh người ký"
]
},
"qc09-15": {
"art": "Đ.23",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tênViện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Ghi rõ bản án, quyết định sơ thẩm hoặc phúc thẩm.",
"Nếu có nhiều bị can thì ghi việc truy tố với từng bị can",
"Nếu có nhiều bị cáo thì báo cáo kết quả xét xử với từng bị cáo",
"Thời hạn giao bản án, quyết định theo quy định của Bộ luật Tố tụng hình sự, ghi rõ giao đúng hay muộn so với quy định",
"Ghi rõ hình thức bản án, quyết định có đúng theo quy định của Bộ luật Tố tụng hình sự, quy định về kỹ thuật xây dựng văn bản và hướng dẫn khác (nếu có) hay không",
"Đánh giá về nội dung vụ án, nhận định của Tòa án về vấn đề nêu trong bản án, quyết định có chính xác không, nêu rõ vi phạm, thiếu sót",
"Đề xuất rõ: Nhất trí với bản án, quyết định; Không nhất trí với bản án, quyết định: Đánh giá vi phạm, thiếu sót và đề xuất kiến nghị hoặc, kháng nghị đối với bản án, quyết định"
]
},
"qc09-16": {
"art": "Đ.29",
"bl": "41, 42, 335",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42 và 335 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh, thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này được ban hành sau khi Tòa án thụ lý vụ án",
"Ghi rõ mã ngạch Kiểm sát viên",
"Ghi họ tên bị can/bị cáo có kháng cáo quá hạn",
"Ghi tên Tòa án xét xử sơ thẩm",
"Trường hợp không phân công Kiểm sát viên dự khuyết thì không ghi mục này",
"Chức danh người ký"
]
},
"qc09-17": {
"art": "Đ.29",
"bl": "41, 42, 52, 335",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42, 335 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định số ……ngày …… tháng …… năm …… của Viện trưởng Viện kiểm sát2 ………. về việc phân công Kiểm sát viên thực hành quyền công tố, kiểm sát việc tuân theo pháp luật tại phiên họp xét kháng cáo quá hạn đối với bị"
],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi họ tên bị can/bị cáo có kháng cáo quá hạn",
"Ghi lý do thay đổi theo Điều 52 của Bộ luật Tố tụng hình sự",
"Ghi rõ mã ngạch Kiểm sát viên",
"Ghi tên Tòa án có thẩm quyền xét xử",
"Ghi chức danh người ký"
]
},
"qc09-18": {
"art": "Đ.49",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Vật chứng, tài sản",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Tên viết tắt Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Dùng trong trường hợp xác minh, thu thập tài liệu chứng cứ phục vụ công tác kháng nghị phúc thẩm/giám đốc thẩm/tái thẩm",
"Ghi tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ cùng đồng phạm",
"Ghi đầy đủ tội danh bị kết án",
"Ghi địa danh là tên tỉnh/thành phố nơi xảy ra hành vi phạm tội",
"Ghi chức danh người ký"
]
},
"qc09-19": {
"art": "Đ.24, 27, 28",
"bl": "41, 336, 338",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 336 và 338 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở Viện kiểm sát ban hành",
"Ghi tên Tòa án đã xét xử sơ thẩm vụ án",
"Ghi tên bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị cáo đầu vụ và đồng phạm",
"Ghi rõ nơi thường trú/nơi tạm trú/nơi ở hiện tại, nếu cùng một địa chỉ, thì ghi nơi cư trú",
"Nội dung trong quyết định kháng nghị phải nêu cụ thể, rõ ràng, không được nói chung chung",
"Ghi tên Tòa án đã xét xử phúc thẩm 11 Ghi chức danh người ký"
]
},
"qc09-20": {
"art": "Đ.7",
"bl": "41, 42, 350",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42 và 350 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ ngạch Kiểm sát viên. Nếu có nhiều Kiểm sát viên được phân công thì ghi tên từng Kiểm sát viên",
"Ghi họ tên bị cáo đầu vụ. nếu vụ án có đồng phạm thì ghi tên bị cáo đầu vụ và đồng phạm",
"Trường hợp không phân công Kiểm sát viên dự khuyết thì không ghi mục này",
"Ghi họ tên, chức danh cán bộ giúp việc: Kiểm tra viên, Chuyên viên….Trường hợp thay đổi người giúp việc thì Kiểm sát viên có trách nhiệm thông báo cho Toà án trước khi mở phiên toà",
"Ghi tên Tòa án có thẩm quyền xét xử phúc thẩm",
"Ghi chức danh người ký"
]
},
"qc09-21": {
"art": "Đ.31",
"bl": "342",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 342 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nội dung vụ án, hành vi (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/ thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tênViện kiểm sát đã ban hành kháng nghị phúc thẩm",
"Ghi tên Tòa án có thẩm quyền xét xử phúc thẩm",
"Trường hợp rút toàn bộ kháng nghị và không có kháng cáo",
"Trường hợp rút một phần hoặc còn có kháng cáo",
"Ghi tên Tòa án đã xét xử sơ thẩm",
"Ghi chức danh người ký"
]
},
"qc09-22": {
"art": "Đ.31",
"bl": "342",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 342 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Viện kiểm sát đã ban hành kháng nghị phúc thẩm",
"Ghi rõ nội dung thay đổi, bổ sung quyết định kháng nghị. Việc thay đổi, bổ sung kháng nghị không được làm xấu hơn tình trạng của bị cáo",
"Ghi tên Tòa án xét xử phúc thẩm vụ án",
"Ghi tên Tòa án xét xử sơ thẩm vụ án",
"Ghi chức danh người ký"
]
},
"qc09-23": {
"art": "Đ.30",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ pháp lý, chấp nhận hay không chấp nhận kháng cáo, kháng nghị; hướng giải quyết (giữ nguyên hay hủy, sửa bản án sơ thẩm…; kiến nghị; thông báo rút kinh nghiệm …)"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếucó)",
"Ghi tên địa danh là tên tỉnh/ thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong giai đoạn xét xử phúc thẩm",
"Ghi họ tên bị cáo đầu vụ, nếu nhiều bị cáo thì ghi họ tên bị cáo đầu vụ cùng đồng phạm",
"Ghi đủ các tội danh",
"Ghi tên tỉnh/ thành phố nơi xảy ra hành vi phạm tội",
"Ghi họ tên, chức vụ của lãnh đạo Viện",
"Ghi tên Vụ (Viện kiểm sát tối cao), Phòng (VKS tỉnh), Ban (Viện kiểm sát Quân khu) và tương đương",
"Ghi họ tên, chức danh, chức vụ, đơn vị công tác",
"Ghi chức danh người ký"
]
},
"qc09-24": {
"art": "Đ.36",
"bl": "42, 350, 354",
"rel": "",
"canCu": [
"Căn cứ các điều 42, 350 và 354 của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Đánh giá chứng cứ (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Tòa án xét xử phúc thẩm",
"Ghi họ tên bị can/bị cáo đầu vụ; nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi tên Viện kiểm sát thực hành quyền công tố, kiểm sát xét xử phúc thẩm"
]
},
"qc09-25": {
"art": "Đ.8, 38",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Nơi nhận:",
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành 3 Viết tắt tên Viện kiểm sát ban hành – đơn vị phụ trách (nếu có) 4 Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành"
]
},
"qc09-26": {
"art": "Đ.39",
"bl": "",
"rel": "Liên quan TT03-166 (trả hồ sơ điều tra lại)",
"canCu": [
"Căn cứ Bản án/Quyết định phúc thẩm/giám đốc thẩm/tái thẩm số ….. ngày….. tháng… năm… của Toà án ….. đã quyết định hủy Bản án số ….. ngày….. tháng … năm … của Tòa án…… để điều tra lại."
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Vật chứng, tài sản",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tênViện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này dùng trong trường hợp Viện kiểm sát đã thực hành quyền công tố, kiểm sát xét xử theo thủ tục phúc thẩm/giám đốc thẩm/tái thẩm hướng dẫn Viện kiểm sát có thẩm quyền kiểm sát điều tra lại.",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi rõ tội danh đã xét xử",
"Ghi tên tỉnh/thành phố nơi xảy ra hành vi phạm tội",
"Ghi tên Toà án ban hành Bản án, Quyết định phúc thẩm/giám đốc thẩm/tái thẩm",
"Ghi tên Toà án ban hành Bản án, Quyết định bị huỷ để điều tra lại",
"Ghi tên Viện kiểm sát thực hành quyền công tố, kiểm sát điều tra lại",
"Ghi chức danh người ký"
]
},
"qc09-27": {
"art": "Đ.10, 46",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Viện kiểm sát có thẩm quyền kháng nghị giám đốc thẩm (hoặc tái thẩm)",
"Ghi tên Tòa án ban hành Bản án (hoặc Quyết định) bị xem xét kháng nghị giám đốc thẩm (hoặc tái thẩm)",
"Ghi họ tên của bị cáo bị đề nghị kháng nghị giám đốc thẩm (hoặc tái thẩm). Nếu là pháp nhân thương mại thì ghi đầy đủ tên pháp nhân thương mại đó và tên của người đại diện theo pháp luật",
"Ghi đầy đủ nơi thường trú/nơi tạm trú/nơi ở hiện tại, nếu cùng một địa chỉ thì ghi nơi cư trú",
"Nêu rõ phần quyết định nào của Bản án (hoặc Quyết định) đề nghị kháng nghị (hình sự, dân sự…)",
"Tùy theo từng trường hợp để đề nghị hướng giải quyết cụ thể theo thẩm quyền của Hội đồng giám đốc thẩm/tái thẩm",
"Ghi chức danh người ký"
]
},
"qc09-28": {
"art": "Đ.48",
"bl": "376",
"rel": "",
"canCu": [
"Căn cứ Điều 267 và Điều 376 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Tòa án quản lý hồ sơ vụ án",
"Trường hợp yêu cầu chuyển hồ sơ theo thủ tục phúc thẩm thì không ghi Điều 376 của Bộ luật Tố tụng hình sự",
"Tùy theo thủ tục phúc thẩm/giám đốc thẩm/tái thẩm hoặc trường hợp khác (nếu có) thì ghi cho phù hợp.",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi họ tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi chức danh người ký"
]
},
"qc09-29": {
"art": "Đ.7",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 42 và 383 (hoặc 403) của Bộ luật Tố tụng hình sự,"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Nếu kháng nghị giám đốc thẩm thì ghi Điều 383, nếu kháng nghị tái thẩm thì ghi Điều 403",
"Ghi rõ ngạch Kiểm sát viên. Nếu có nhiều Kiểm sát viên được phân công thì ghi tên từng Kiểm sát viên",
"Ghi họ tên bị cáo/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi họ tên bị cáo/bị cáo đầu vụ và đồng phạm",
"Trường hợp không phân công Kiểm sát viên dự khuyết thì không ghi mục này",
"Ghi họ tên cán bộ giúp việc: Kiểm tra viên, chuyên viên … trường hợp thay đổi người giúp việc thì Kiểm sát viên có trách nhiệm thông báo cho Tòa án trước khi mở phiên toà",
"Ghi tên Tòa án xét xử giám đốc thẩm/tái thẩm",
"Ghi chức danh người ký"
]
},
"qc09-30": {
"art": "Đ.50",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Đánh giá chứng cứ (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Cáo trạng / QĐ truy tố",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Mẫu này sử dụng trong giai đoạn xét xử giám đốc thẩm/tái thẩm",
"Ghi họ tên bị cáo đầu vụ, nếu vụ án có đông phạm thì ghi họ tên bị cáo đầu vụ cùng đồng phạm",
"Ghi đủ các tội danh",
"Ghi tên tỉnh, thành phố nơi xảy ra hành vi phạm tội",
"Ghi họ, tên, chức vụ của lãnh đạo Viện",
"Ghi tên Vụ (Viện kiểm sát tối cao), Phòng (Viện kiểm sât tỉnh), Ban (Viện kiểm sát Quân khu) và tương đương;",
"Ghi họ và tên, chức danh, chức vụ, đơn vị công tác",
"Ghi họ tên người bị kết án đầu vụ, nếu nhiều người bị kết án thì ghi cùng đồng phạm, xét xử về tội/các tội"
]
},
"qc09-31": {
"art": "Đ.55",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 42, Điều 386 (hoặc Điều 403) của Bộ luật Tố tụng hình sự",
"Căn cứ Điều 388 (hoặc Điều 402) của Bộ luật Tố tụng hình sự"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Thời hạn (từ ngày… đến ngày…)",
"Đánh giá chứng cứ (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Nếu kháng nghị giám đốc thẩm thì ghi Điều 383, nếu kháng nghị tái thẩm thì ghi Điều 403",
"Ghi tênTòa án có thẩm quyền xét xử vụ án",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi tên Viện kiểm sát hoặc Tòa án có thẩm quyền kháng nghị",
"Ghi tên Viện kiểm sát có thẩm quyền thực hành quyền công tố, kiểm sát xét xử giám đốc thẩm/ tái thẩm",
"Ghi rõ về thời hạn kháng nghị, thẩm quyền kháng nghị…",
"Nếu kháng nghị giám đốc thẩm thì ghi Điều 388, nếu kháng nghị tái thẩm thì ghi Điều 402"
]
},
"qc09-32": {
"art": "Đ.66",
"bl": "",
"rel": "Cùng loại QC06-18",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Bị hại, người làm chứng, người bào chữa…",
"Vật chứng, tài sản",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi rõ theo thủ tục sơ thẩm/phúc thẩm/giám đốc thẩm/tái thẩm",
"Ghi tên Tòa án đã xét xử bản án bị rút kinh nghiệm",
"Ghi họ tên bị can/bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi họ tên bị can/bị cáo đầu vụ và đồng phạm",
"Ghi phần quyết định của bản án cần rút nghiệm",
"Ghi tên Viện kiểm sát bị rút kinh nghiệm hoặc rút kinh nghiệm chung",
"Ghi rõ nội dung cần rút kinh nghiệm",
"Ghi tên Viện kiểm sát ban hành kháng nghị phúc thẩm",
"Ghi rõ Bản án hình sự phúc thẩm/giám đốc thẩm/tái thẩm",
"Ghi rõ Tòa án xét xử phúc thẩm/giám đốc thẩm/tái thẩm",
"Ghi chức danh người ký"
]
},
"qc09-33": {
"art": "Đ.49",
"bl": "399",
"rel": "",
"canCu": [
"Căn cứ Điều 41và Điều 399 của Bộ luật Tố tụng hình sự;",
"Căn cứ thông báo tình tiết mới của………….;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, tổ chức, cá nhân, người bị kết án cung cấp tình tiết mới",
"Ghi họ tên bị cáo đầu vụ, nếu vụ án có đồng phạm thì ghi họ tên bị cáo đầu vụ và đồng phạm",
"Ghi tên Tòa án đã xét xử theo thủ tục sơ thẩm/phúc thẩm",
"Ghi rõ xét xử sơ thẩm/phúc thẩm/giám đốc thẩm",
"Ghi rõ nội dung cần xác minh",
"Ghi tên cơ quan, tổ chức có trách nhiệm xác minh",
"Ghi tên cơ quan, tổ chức phối hợp",
"Ghi chức danh người ký"
]
},
"qc09-34": {
"art": "Đ.49",
"bl": "399",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 399 của Bộ luật Tố tụng hình sự;",
"Căn cứ thông báo tình tiết mới của……….…. ;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Cơ quan, người có thẩm quyền điều tra",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên cơ quan, tổ chức, cá nhân, người bị kết án cung cấp tình tiết mới",
"Ghi tên Tòa án xét xử sơ thẩm/phúc thẩm",
"Ghi tên Cơ quan điều tra có thẩm quyền xác minh tình tiết mới",
"Ghi rõ nội dung cần xác minh",
"Ghi chức danh người ký"
]
},
"qc09-35": {
"art": "Đ.52, 53",
"bl": "41, 371, 373, 378, 388",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 371, 373 và 378 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Giám định, định giá",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viết tắt tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)",
"Ghi địa danh là tên tỉnh/thành phố nơi đặt trụ sở của Viện kiểm sát ban hành",
"Ghi tên Tòa án ban hành Bản án (hoặc Quyết định) hình sự có hiệu lực pháp luật bị kháng nghị",
"Ghi họ tên của người bị kết án bị kháng nghị. Nếu là pháp nhân thương mại bị kháng nghị thì ghi đầy đủ họ tên pháp nhân thương mại đó và họ tên của người đại diện theo pháp luật",
"Ghi đầy đủ nơi thường trú/nơi tạm trú/nơi ở hiện tại, nếu cùng một địa chỉ thì ghi nơi cư trú"
]
},
"qc09-36": {
"art": "Đ.52, 53",
"bl": "41, 378, 398, 400, 402",
"rel": "",
"canCu": [
"Căn cứ các điều 41, 378, 398 và 400 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Nội dung vụ án, hành vi (phần viết)",
"Giám định, định giá",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành.",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)"
]
},
"qc09-37": {
"art": "Đ.53",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 377 (và Điều 403)5 của Bộ luật Tố tụng hình sự;",
"Căn cứ Quyết định kháng nghị giám đốc thẩm/tái thẩm số ... ngày…. tháng …… năm … của Viện kiểm sát2………"
],
"fields": [
"Kiểm sát viên / người ký",
"Thời hạn (từ ngày… đến ngày…)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)"
]
},
"qc09-38": {
"art": "Đ.46, 51",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Đánh giá chứng cứ (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)"
]
},
"qc09-39": {
"art": "Đ.54",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 381 (và Điều 403)5 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nội dung vụ án, hành vi (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị",
"Người chưa thành niên (căn cứ, người đại diện – nếu có)",
"Pháp nhân thương mại"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)"
]
},
"qc09-40": {
"art": "Đ.54",
"bl": "",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 381 (và Điều 403)5 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Nội dung vụ án, hành vi (phần viết)",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên cơ quan ban hành – Viện kiểm sát phụ trách (nếu có)"
]
},
"qc09-41": {
"art": "Đ.56",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành.",
"Viết tắt tên Viện kiểm sát ban hành – đơn vị phụ trách (nếu có)"
]
},
"qc09-42": {
"art": "Đ.9",
"bl": "267",
"rel": "Cùng loại TT03-139 (giai đoạn điều tra, truy tố)",
"canCu": [
"Căn cứ Điều 41 và Điều 267 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Thời hạn (từ ngày… đến ngày…)",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi tên Viện kiểm sát cấp trên trực tiếp",
"Ghi tên Viện kiểm sát ban hành",
"Viết tắt tên Viện kiểm sát ban hành - đơn vị phụ trách (nếu có)"
]
},
"qc09-43": {
"art": "Đ.59",
"bl": "404, 411",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 404 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Họ tên bị can/bị cáo/người bị giữ",
"Nội dung vụ án, hành vi (phần viết)",
"Giám định, định giá",
"Tòa án, bản án, phiên tòa"
],
"notes": [
"Ghi lý lịch bị cáo hoặc các bị cáo",
"Ghi tên Tòa án đã xét xử",
"Ghi rõ điểm, khoản, Điều luật theo quy định của Bộ luật Hình sự",
"Ghi cụ thể hình phạt",
"Ghi rõ tội danh theo Bộ luật Hình sự",
"Ghi rõ hướng đề nghị theo một trong các điểm b, c, d khoản 2 Điều 411 của Bộ luật Tố tụng hình sự",
"Ghi chức danh người ký"
]
},
"qc09-44": {
"art": "Đ.51",
"bl": "367",
"rel": "",
"canCu": [
"Căn cứ Điều 41 và Điều 367 của Bộ luật Tố tụng hình sự;"
],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi tên Tòa án đã ra Bản án có hiệu lực pháp luật",
"Ghi họ tên người bị kết án tử hình theo Bản án có hiệu lực pháp luật",
"Ghi đầy đủ nơi thường trú, nơi tạm trú, nơi ở hiện tại, nếu cùng một địa chỉ ghi nơi cư trú",
"Ghi rõ bản án hình sự sơ thẩm/phúc thẩm có hiệu lực pháp luật",
"Ghi chức danh người ký"
]
},
"qc09-45": {
"art": "—",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Tên vụ án, tội danh",
"Điểm, khoản, Điều BLHS",
"Họ tên bị can/bị cáo/người bị giữ",
"Lệnh bắt, tạm giữ, tạm giam, BPNC khác",
"Thời hạn (từ ngày… đến ngày…)",
"Nội dung vụ án, hành vi (phần viết)",
"Nhận xét, đề xuất, ý kiến lãnh đạo",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi họ tên người bị kết án tử hỉnh",
"Ghi rõ tội danh",
"Ghi tên tỉnh/ thành phố nơi xảy ra hành vi phạm tội"
]
},
"qc09-46": {
"art": "—",
"bl": "",
"rel": "",
"canCu": [],
"fields": [
"Kiểm sát viên / người ký",
"Họ tên bị can/bị cáo/người bị giữ",
"Tòa án, bản án, phiên tòa",
"Kháng cáo, kháng nghị"
],
"notes": [
"Ghi rõ người bị kết án tử hình có đơn xin thi hành án án sớm hoặc không có đơn xin ân giảm hình phạt tử hình",
"Ghi họ tên người bị kết án tử hình",
"Ghi có đơn xin thi hành án tử hình sớm",
"Ghi chức danh người ký"
]
}
};

export const FORM_DETAILS: Record<string, FormDetail> = { ...HS_DETAILS, ...THAHS_DETAILS };
