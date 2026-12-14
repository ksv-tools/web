/**
 * "Nội dung chính" của từng văn bản: các vấn đề văn bản quy định, hướng dẫn hoặc giải đáp (chỉ nêu vấn đề,
 * không nêu kết luận — đọc toàn văn để biết cách giải quyết). Hiện ở ô bên phải danh sách và dùng khi tìm kiếm.
 * Thêm văn bản mới: thêm một mục theo id; mỗi ý ngắn gọn, viết như tiêu đề.
 */
export const POINTS: Record<string, string[]> = {
  // ---------------- Luật, bộ luật ----------------
  "nd-28-2026-ma-tuy": [
    "Danh mục I–IV: chất ma túy tuyệt đối cấm, chất dùng hạn chế, chất hướng thần, tiền chất",
    "Phụ lục có mã số CAS, mã số hàng hóa, cơ quan quản lý từng chất",
    "Phân công quản lý nhà nước: Bộ Công an, Bộ Y tế, Bộ Công Thương, Bộ Nông nghiệp và Môi trường, Bộ Quốc phòng",
    "Thay Nghị định 57/2022 và 90/2024; mốc chuyển tiếp riêng cho Carisoprodol, Etomidate (từ 01/6/2026)",
  ],
  "cv-3933-2025-vkstc": [
    "Người sử dụng trái phép chất ma túy: khái niệm theo Luật Phòng, chống ma túy",
    "Căn cứ xác định có chất ma túy trong cơ thể: trưng cầu giám định, không chỉ dựa que test nhanh",
    "Thời điểm áp dụng các điểm a, b, c, d khoản 1 Điều 256a (từ “đang”)",
    "Đánh giá toàn diện khi xử lý; họp liên ngành, thỉnh thị liên ngành Trung ương khi có ý kiến khác nhau",
  ],
  "nd-333-2025-chuyen-huong": [
    "Biện pháp xử lý chuyển hướng tại cộng đồng đối với người chưa thành niên phạm tội",
    "Trách nhiệm, trình tự, thủ tục xử lý chuyển hướng",
    "Giám sát điện tử; tái hòa nhập cộng đồng (Chương IV từ 01/01/2028)",
    "Hỗ trợ tái hòa nhập: trường hợp đặc biệt, chuyển nơi cư trú",
  ],
  "ttlt-12-2025-tp-nctn": [
    "Phối hợp xem xét, áp dụng thủ tục xử lý chuyển hướng",
    "Thời hạn điều tra, truy tố, chuẩn bị xét xử, tạm giam đối với người chưa thành niên",
    "Chuyển vụ án; tách vụ án có người chưa thành niên phạm tội",
    "Thẩm quyền của Điều tra viên, Trưởng và Phó Trưởng Công an cấp xã",
  ],
  "qd-457-2025-vkstc-quy-che": [
    "Phối hợp giữa VKS cấp trên và VKS cấp dưới khi VKS cấp trên thực hành quyền công tố, kiểm sát khởi tố, điều tra, truy tố",
    "Phân công VKS cấp dưới thực hành quyền công tố, kiểm sát xét xử sơ thẩm (khoản 1 Điều 239 BLTTHS)",
    "Đánh giá, khen thưởng, xử lý Kiểm sát viên khi thực hiện nhiệm vụ",
    "Thay Quy chế 314/QĐ-VKSTC năm 2018",
  ],
  "nd-355-2025-tp-nctn": [
    "Biện pháp giáo dục tại trường giáo dưỡng đối với người chưa thành niên",
    "Thi hành án phạt tù tại trại giam đối với người chưa thành niên",
    "Chuẩn bị tái hòa nhập cộng đồng",
    "Bãi bỏ một số quy định về người dưới 18 tuổi trong Nghị định 118/2024/NĐ-CP",
  ],
  "nd-282-2025-xlvphc-an-ninh": [
    "Hành vi vi phạm, hình thức và mức xử phạt về an ninh, trật tự, an toàn xã hội",
    "Phòng, chống tệ nạn xã hội; phòng, chống bạo lực gia đình",
    "Thẩm quyền xử phạt; điều khoản chuyển tiếp",
    "Thay Nghị định 144/2021/NĐ-CP; hiệu lực 15/12/2025",
  ],
  "ct-ln-ninh-binh-2026": [
    "Chương trình phối hợp đấu tranh phòng, chống tội phạm năm 2026 của Liên ngành Công an – VKSND – TAND tỉnh Ninh Bình",
    "Nhiệm vụ trọng tâm: chống oan sai, chống bỏ lọt tội phạm, phòng, chống tham nhũng, tiêu cực",
    "Phân công theo dõi, tổng hợp kết quả thực hiện ở hai cấp",
  ],
  "kl-ln-ninh-binh-q2-2026": [
    "Thực hiện Công văn 250/TANDTC-PC (giải đáp trực tuyến của TAND tối cao)",
    "Hình phạt, án treo (thời gian thử thách) đối với người chưa thành niên: BLHS và Luật Tư pháp người chưa thành niên",
    "Hình phạt bổ sung: áp dụng trong giới hạn điều luật",
    "Thực hiện Luật Tư pháp người chưa thành niên: 12 biện pháp xử lý chuyển hướng tại cộng đồng",
  ],
  "bb-ln-ninh-binh-06-02-2026": [
    "Chủ trương xử lý hành vi sử dụng dao có tính sát thương cao (Thông tư 75/2024/TT-BCA, Công văn 01/TANDTC-PC)",
    "Chuẩn bị, sử dụng dao gây thương tích: khi nào chỉ xử lý tội tàng trữ, sử dụng trái phép vũ khí quân dụng",
    "Vụ gây rối trật tự công cộng có dùng dao: phân hóa đối tượng cầm dao",
    "Kiến nghị xin ý kiến TAND tối cao về hồi tố với vụ đã truy tố trước 05/01/2026",
  ],
  "tb-26-2026-vkstc-hang-gia-thuoc": [
    "Buôn bán hàng giả là thuốc chữa bệnh: Điều 194 BLHS không quy định mức giá trị tối thiểu",
    "Phân biệt với xử phạt hành chính hàng giả từ 30.000.000 đồng (Nghị định 98/2020/NĐ-CP)",
    "Khởi tố vụ án, bị can khi Viện kiểm sát không phê chuẩn do nhận thức sai",
    "Thỉnh thị liên ngành tư pháp Trung ương",
  ],
  "tb-60-2026-vkstc-huy-hoai": [
    "Hủy hoại tài sản giá trị nhỏ, tranh chấp lối đi: tính chất nguy hiểm không đáng kể (khoản 2 Điều 8 BLHS)",
    "Đã bị xử phạt hành chính chưa hết thời hạn xóa tiền sử: căn cứ định tội (điểm b khoản 1 Điều 178)",
    "Bị cáo là phụ nữ đơn thân, dân tộc thiểu số, nhận thức pháp luật hạn chế",
    "Kháng nghị giám đốc thẩm, hủy án điều tra lại, nhập hai vụ án",
  ],
  "tb-01-2025-vpt1-tien-tam-giu": [
    "Xử lý số tiền tạm giữ do bị đơn dân sự nộp để giải quyết bồi thường",
    "Bồi thường thiệt hại tính mạng, sức khỏe có yếu tố nước ngoài; ủy thác tư pháp",
    "Vật chứng: Điều 47, 48 BLHS, Điều 106 BLTTHS",
    "Tách phần trách nhiệm dân sự (Điều 30 BLTTHS)",
  ],
  "tb-2699-2026-p2-cao-trang": [
    "Chế độ thông tin, báo cáo: thiếu báo cáo án mới, quyết định không khởi tố, cáo trạng",
    "Chất lượng cáo trạng: mô tả hung khí không thống nhất, chứng cứ điện tử, thiếu số tiền đánh bạc, thiếu kết luận hành vi bị can",
    "Cướp tài sản: thiếu giám định thương tích để định khung",
    "Thao tác trên nền tảng Quản lý án hình sự: ký số, nhập tội danh, báo cáo đề xuất kiểm sát quyết định tố tụng",
  ],
  "tb-512-2026-p2-gay-roi": [
    "Bỏ lọt hành vi, đối tượng trong vụ án gây rối trật tự công cộng nhiều người",
    "Yêu cầu khởi tố bị can bổ sung của VKSND cấp tỉnh",
    "Đánh giá từng hành vi và tài liệu, chứng cứ; người có mặt, không can ngăn mà tham gia đánh nhau",
  ],
  "tb-116-2025-p3-hoa-don": [
    "Cáo trạng tội mua bán trái phép hóa đơn, trốn thuế: xử lý vật chứng, tiền thu lợi bất chính đã nộp",
    "Tình tiết giảm nhẹ tự nguyện khắc phục hậu quả (điểm b khoản 1 Điều 51)",
    "Hình phạt bổ sung (khoản 3 Điều 203, khoản 4 Điều 200)",
    "Tách nhóm bị can theo tội danh trong cáo trạng (mẫu 144/HS)",
  ],
  "blhs-hop-nhat": [
    "Toàn bộ Bộ luật Hình sự đã cập nhật sửa đổi 2017, 2025",
    "Phần chung: tội phạm, hình phạt, án treo, tha tù trước thời hạn, xóa án tích",
    "Phần các tội phạm: từ Điều 108 đến Điều 425",
    "Sửa đổi 2025: bỏ hình phạt tử hình ở một số tội, tội mới về ma túy (Điều 256a)",
  ],
  "luat-ttatgtdb-hop-nhat": [
    "Quy tắc giao thông đường bộ; tốc độ, khoảng cách, nồng độ cồn, ma túy khi lái xe",
    "Điều kiện phương tiện, người lái xe; giấy phép lái xe, điểm giấy phép lái xe",
    "Tuần tra, kiểm soát; giải quyết tai nạn giao thông đường bộ",
    "Sửa đổi 2025 (hiệu lực 01/7/2026): thời gian lái xe liên tục, một số quy định về đăng ký xe",
  ],
  "luat-xlvphc-hop-nhat": [
    "Nguyên tắc, thời hiệu, tình tiết giảm nhẹ, tăng nặng trong xử phạt vi phạm hành chính",
    "Hình thức xử phạt, biện pháp khắc phục hậu quả; thẩm quyền xử phạt",
    "Chuyển hồ sơ vụ vi phạm có dấu hiệu tội phạm để truy cứu trách nhiệm hình sự và ngược lại",
    "Biện pháp xử lý hành chính: giáo dục tại xã, trường giáo dưỡng, cơ sở cai nghiện bắt buộc",
    "Biện pháp ngăn chặn: tạm giữ người, tạm giữ tang vật, phương tiện",
  ],
  "blhs-2026-36-qh16": [
    "Bộ luật Hình sự mới 417 điều: 25 chương, chia 3 phần: quy định chung, các tội phạm, điều khoản thi hành",
    "Hiệu lực từ 01/3/2027; Bộ luật Hình sự 2015 hết hiệu lực từ ngày đó (Điều 414)",
    "Điều 415: sửa Luật Thi hành án hình sự (tạm đình chỉ chấp hành án phạt tù, giảm thời hạn chấp hành án…)",
    "Điều 416, 417: sửa Luật Đặc xá, Luật Tư pháp người chưa thành niên",
  ],
  "nq-54-2026-qh16": [
    "Áp dụng Bộ luật Hình sự 2026 cho hành vi từ 0 giờ ngày 01/3/2027",
    "Quy định có lợi áp dụng cả cho hành vi trước 01/3/2027; quy định không có lợi không áp dụng hồi tố",
    "Chuyển tiếp: tội liên tục, kéo dài; giám đốc thẩm; tội khủng bố nhằm chống chính quyền nhân dân; nhóm điều luật còn xử lý theo Bộ luật 2015",
    "Từ khi Bộ luật công bố: không áp dụng tử hình ở tội đã bỏ; tử hình đã tuyên chưa thi hành chuyển thành tù chung thân",
    "Không xử lý hình sự hành vi không còn là tội phạm; miễn chấp hành hình phạt, coi như không có án tích",
    "Rà soát các trường hợp được áp dụng quy định có lợi",
  ],
  "bltths-2026-50-qh16": [
    "Bộ luật Tố tụng hình sự mới 527 điều, 9 phần: từ quy định chung đến hợp tác quốc tế",
    "Khởi tố, điều tra; truy tố; xét xử; thi hành bản án; xét lại bản án đã có hiệu lực; thủ tục đặc biệt",
    "Hiệu lực từ 01/3/2027 (Điều 526); Điều 134 từ 01/01/2028; một số điều từ 03/12/2026",
    "Bộ luật Tố tụng hình sự 2015 hết hiệu lực từ 01/3/2027; Nghị quyết 164/2024/QH15 (thí điểm xử lý vật chứng) hết hiệu lực từ 03/12/2026",
  ],
  "bltths-hop-nhat": [
    "Toàn bộ Bộ luật Tố tụng hình sự đã cập nhật sửa đổi 2021, 2024, 2025",
    "Tiếp nhận, giải quyết nguồn tin về tội phạm; khởi tố, điều tra, truy tố, xét xử",
    "Biện pháp ngăn chặn, cưỡng chế; chứng cứ, hồ sơ vụ án điện tử",
    "Thủ tục đặc biệt: rút gọn, người dưới 18 tuổi, pháp nhân",
  ],
  "luat-cqdths-hop-nhat": [
    "Hệ thống cơ quan điều tra, cơ quan được giao nhiệm vụ điều tra",
    "Nhiệm vụ, quyền hạn của Cơ quan điều tra VKSND tối cao, Cơ quan điều tra quân sự",
    "Điều tra viên, cán bộ điều tra: tiêu chuẩn, bổ nhiệm",
    "Sửa đổi 2025 theo việc không tổ chức Công an cấp huyện",
  ],
  "luat-vksnd-hop-nhat": [
    "Chức năng thực hành quyền công tố, kiểm sát hoạt động tư pháp",
    "Tổ chức VKSND các cấp sau sửa đổi 2025 (VKSND khu vực)",
    "Kiểm sát viên, Kiểm tra viên: tiêu chuẩn, nhiệm vụ, quyền hạn",
  ],
  "luat-tp-nctn-hop-nhat": [
    "Xử lý chuyển hướng người dưới 18 tuổi phạm tội",
    "Thủ tục tố tụng thân thiện; tạm giữ, tạm giam, thời hạn với người chưa thành niên",
    "Biện pháp giáo dục tại trường giáo dưỡng; thi hành án, tái hòa nhập",
  ],
  "luat-pcmt-hop-nhat": [
    "Quản lý người sử dụng trái phép chất ma túy",
    "Cai nghiện tự nguyện, bắt buộc; người nghiện từ đủ 12 đến dưới 18 tuổi",
    "Trách nhiệm phòng, chống ma túy của cơ quan, tổ chức",
  ],
  "luat-vu-khi-hop-nhat": [
    "Khái niệm vũ khí, vũ khí quân dụng, vũ khí thô sơ, vật liệu nổ, công cụ hỗ trợ",
    "Dao có tính sát thương cao: khái niệm, quản lý",
    "Các hành vi bị nghiêm cấm; trang bị, sử dụng, thu hồi vũ khí",
  ],
  "luat-thahs-2025": [
    "Thi hành án phạt tù, tử hình, án treo, cải tạo không giam giữ, cấm cư trú, quản chế",
    "Tha tù trước thời hạn có điều kiện; giảm thời hạn chấp hành án",
    "Thi hành án đối với pháp nhân thương mại; biện pháp tư pháp",
    "Kiểm sát thi hành án hình sự; khiếu nại, tố cáo",
  ],
  "luat-thtg-tg-2025": [
    "Thi hành tạm giữ, tạm giam và cấm đi khỏi nơi cư trú",
    "Chế độ quản lý giam giữ; quyền, nghĩa vụ người bị tạm giữ, tạm giam",
    "Thăm gặp, tiếp xúc lãnh sự; trích xuất; người bị kết án tử hình",
    "Kiểm sát việc tạm giữ, tạm giam; khiếu nại, tố cáo",
  ],
  "nq-60-2026-qh16": [
    "BLTTHS 2026 có hiệu lực 01/3/2027; vụ việc, vụ án chưa kết thúc đến ngày đó áp dụng BLTTHS 2026",
    "Văn bản tố tụng, chứng cứ lập trước 01/3/2027 vẫn có giá trị; thời hạn tố tụng tính tiếp theo luật mới",
    "Bị can, bị cáo tạm giam tội ít nghiêm trọng mà luật mới không cho tạm giam: hủy bỏ hoặc đổi biện pháp ngăn chặn",
    "Từ 03/12/2026: xử lý sớm vật chứng, tài sản theo BLTTHS 2026; tố tụng điện tử toàn quốc trước 31/12/2028",
  ],
  "nq-41-2017-qh14": [
    "Hiệu lực thi hành Bộ luật Hình sự 2015 (sửa đổi 2017)",
    "Áp dụng các quy định có lợi cho người phạm tội",
    "Các trường hợp không xử lý, đình chỉ, miễn chấp hành hình phạt khi BLHS mới có hiệu lực",
    "Hiệu lực BLTTHS, Luật Tổ chức CQĐTHS, Luật Thi hành tạm giữ, tạm giam",
  ],

  // ---------------- Thông tư, TTLT, nghị định ----------------
  "ttlt-14-2026-dat-dai": [
    "Cơ chế không truy cứu, tạm hoãn truy cứu TNHS trong vụ án vi phạm pháp luật đất đai",
    "Điều kiện áp dụng theo Nghị quyết 29/2026/QH16",
    "Trình tự giải quyết nguồn tin, khởi tố, điều tra, truy tố",
    "Thẩm quyền ban hành quyết định tố tụng; chuyển tiếp",
  ],
  "ttlt-13-2026-thong-ke-giam-dinh": [
    "Chỉ tiêu, biểu mẫu thống kê giám định tư pháp trong tố tụng hình sự",
    "Kỳ báo cáo, nguồn số liệu, đối chiếu số liệu",
    "Cơ sở dữ liệu thống kê và chia sẻ dữ liệu",
  ],
  "ttlt-11-2026-ly-lich": [
    "Tra cứu, xác minh thông tin lý lịch tư pháp, tiền án của người phạm tội",
    "Thông tin do Tòa án, VKS, Công an, thi hành án dân sự cung cấp",
    "Thời hạn cung cấp thông tin; rà soát dữ liệu",
  ],
  "tt-03-2026-vkstc-bieu-mau": [
    "Biểu mẫu văn bản tố tụng của VKS trong khởi tố, điều tra, truy tố",
    "Biểu mẫu văn bản nghiệp vụ công tố, kiểm sát điều tra",
    "Mẫu đối với người dưới 18 tuổi",
  ],
  "ttlt-01-2017-nguon-tin": [
    "Trách nhiệm tiếp nhận, thẩm quyền giải quyết tố giác, tin báo, kiến nghị khởi tố",
    "Phân loại, giải quyết nguồn tin; thời hạn giải quyết",
    "Thực hành quyền công tố, kiểm sát việc giải quyết nguồn tin",
    "Tạm đình chỉ, phục hồi giải quyết nguồn tin",
  ],
  "ttlt-01-2021-nguon-tin": ["Sửa đổi, bổ sung TTLT 01/2017 về tiếp nhận, giải quyết nguồn tin về tội phạm"],
  "ttlt-07-2025-quan-doi": [
    "Phối hợp giải quyết nguồn tin liên quan người trong và ngoài Quân đội",
    "Chuyển giao nguồn tin; nguồn tin chưa rõ thẩm quyền",
    "Ủy thác điều tra, tách, chuyển vụ án",
    "Phối hợp khi bắt, khám xét, tạm giữ, tạm giam; truy tố, xét xử",
  ],
  "ttlt-02-2017-tra-ho-so": [
    "Các trường hợp trả hồ sơ để điều tra bổ sung (thiếu chứng cứ, đồng phạm, tội khác…)",
    "Vi phạm nghiêm trọng thủ tục tố tụng",
    "Phối hợp thực hiện quyết định trả hồ sơ",
  ],
  "ttlt-01-2026-cqdt-vks": [
    "Phối hợp Cơ quan điều tra – VKS trong khởi tố, điều tra",
    "Khởi tố bị can, phê chuẩn; thay đổi, bổ sung quyết định khởi tố",
    "Yêu cầu điều tra; VKS trực tiếp tiến hành một số hoạt động điều tra",
    "Giữ người khẩn cấp, bắt, tạm giữ, tạm giam",
  ],
  "ttlt-03-2018-ghi-am": [
    "Ghi âm, ghi hình có âm thanh khi hỏi cung bị can",
    "Hành vi bị nghiêm cấm; quản lý, sử dụng bản ghi",
  ],
  "ttlt-04-2026-chi-tiet-bltths": [
    "Ký số văn bản tố tụng; xác nhận điện tử của người tham gia tố tụng",
    "Số hóa hồ sơ vụ án; giá trị pháp lý hồ sơ vụ án điện tử",
    "Giao, chuyển, đọc, sao chụp, lưu trữ hồ sơ điện tử",
  ],
  "ttlt-04-2026-thong-ke": [
    "Thống kê hình sự liên ngành: chỉ tiêu, biểu mẫu",
    "Nguồn số liệu, đối chiếu, hiệu chỉnh số liệu",
    "Thời hạn, phương thức gửi báo cáo",
  ],
  "ttlt-01-2017-giam-dinh-tham-nhung": [
    "Trường hợp cần thiết phải trưng cầu giám định trong vụ án tham nhũng, kinh tế",
    "Giao nhận quyết định trưng cầu, hồ sơ, đối tượng giám định",
    "Đánh giá, sử dụng kết luận giám định",
  ],
  "ttlt-02-2026-giam-dinh": [
    "Phân cấp, các trường hợp trưng cầu giám định tư pháp",
    "Giám định mẫu đại diện; đối tượng giám định không còn",
    "Niêm phong, giao nhận hồ sơ, kết luận giám định",
    "Quyền yêu cầu giám định; đánh giá kết luận giám định",
  ],
  "ttlt-01-2025-giam-dinh": [
    "Phối hợp trưng cầu, thực hiện giám định trong tố tụng hình sự",
    "Đánh giá, sử dụng kết luận giám định",
  ],
  "ttlt-05-2025-vang-mat": [
    "Kết luận điều tra đề nghị truy tố vắng mặt bị can",
    "Truy tố vắng mặt bị can",
    "Xét xử vắng mặt bị cáo bỏ trốn ra nước ngoài",
  ],
  "ttlt-03-2025-tham-quyen": [
    "Thẩm quyền xét xử sơ thẩm vụ án hình sự của Tòa án cấp tỉnh",
    "Chuyển vụ án giữa các Tòa án trong giai đoạn xét xử",
  ],
  "ttlt-11-2025-lang-phi": [
    "Dấu hiệu vi phạm gây lãng phí trong ngân sách, tài sản công, đất đai",
    "Xác định hậu quả lãng phí qua giám định, định giá và không qua giám định",
  ],
  "tt-02-2025-vkstc": [
    "Thẩm quyền của VKSND tối cao, VKSND cấp tỉnh, VKSND khu vực",
    "Phân định thẩm quyền công tố, kiểm sát sau sắp xếp bộ máy",
  ],
  "tt-28-2020-bca": [
    "Tiếp nhận, phân loại, xử lý tố giác, tin báo trong Công an nhân dân",
    "Thời hạn phân công, giải quyết; kế hoạch kiểm tra, xác minh",
    "Biện pháp áp dụng khi giải quyết tố giác, tin báo",
  ],
  "tt-75-2024-bca": [
    "Danh mục dao có tính sát thương cao",
    "Trang bị, sử dụng, thu hồi vũ khí, vật liệu nổ, công cụ hỗ trợ",
    "Phân loại, bảo quản, tiêu hủy vũ khí thu hồi",
  ],
  "nd-19-2018-ma-tuy": [
    "Nguyên tắc tính tổng khối lượng, thể tích chất ma túy",
    "Trường hợp có nhiều chất ma túy khác nhau trong một vụ án",
  ],
  "nd-115-2017-phap-nhan": [
    "Mức tiền pháp nhân thương mại phạm tội nộp bảo đảm thi hành án",
    "Trình tự nộp, tạm giữ, hoàn trả, nộp ngân sách số tiền bảo đảm",
  ],

  // ---------------- Nghị quyết HĐTP, văn bản hướng dẫn ----------------
  "nq-04-2025-hdtp": [
    "Áp dụng từng tình tiết giảm nhẹ tại Điều 51 BLHS",
    "Áp dụng từng tình tiết tăng nặng tại Điều 52 BLHS",
    "Thành khẩn khai báo, ăn năn hối cải; bồi thường, khắc phục hậu quả",
  ],
  "nq-04-2024-hdtp": [
    "Xuất cảnh trái phép đi khai thác thủy sản ở vùng biển nước ngoài",
    "Khai thác, mua bán, vận chuyển thủy sản trái phép",
    "Truy cứu TNHS người nước ngoài khai thác thủy sản trái phép",
  ],
  "nq-02-2024-hdtp": [
    "Vi phạm quy định về phòng cháy, chữa cháy (Điều 313 BLHS)",
    "Truy cứu theo khoản 1, 2, 3 và khoản 4 Điều 313",
    "Một số trường hợp cụ thể",
  ],
  "nq-03-2022-hdtp": [
    "Từ ngữ: vũ khí quân dụng, vật liệu nổ, súng săn, vũ khí thô sơ",
    "Tình tiết định tội, định khung các Điều 304–308",
    "Một số trường hợp cụ thể",
  ],
  "nq-01-2021-hdtp": [
    "Nguyên tắc xử lý tội cho vay lãi nặng (Điều 201)",
    "Tư cách tố tụng của người vay",
    "Xác định số tiền thu lợi bất chính; xử lý vật, tiền",
  ],
  "nq-03-2020-hdtp": [
    "Tình tiết định tội, định khung trong tội tham nhũng, chức vụ",
    "Nguyên tắc xử lý; miễn TNHS, quyết định hình phạt",
    "Phạm tội nhiều lần; xác định trị giá tài sản chiếm đoạt, thiệt hại",
    "Xử lý vật, tiền liên quan",
  ],
  "nq-07-2019-hdtp": [
    "Khái niệm gây tình trạng hoảng sợ trong công chúng",
    "Tình tiết định khung tội khủng bố, tài trợ khủng bố",
    "Một số trường hợp cụ thể",
  ],
  "nq-06-2019-hdtp": [
    "Giải thích: xâm hại tình dục, bộ phận sinh dục, quan hệ tình dục khác, dâm ô",
    "Tình tiết định tội, định khung các Điều 141–147",
    "Trường hợp loại trừ xử lý hình sự",
    "Tổ chức xét xử vụ án có bị hại dưới 18 tuổi",
  ],
  "nq-05-2019-hdtp": [
    "Gian lận bảo hiểm xã hội, bảo hiểm thất nghiệp, bảo hiểm y tế",
    "Trốn đóng bảo hiểm cho người lao động",
    "Tư cách tố tụng của cơ quan bảo hiểm xã hội",
  ],
  "nq-03-2019-hdtp": ["Tội rửa tiền: thuật ngữ, tội phạm nguồn", "Tình tiết định tội, định khung"],
  "nq-02-2019-hdtp": [
    "Tình tiết định tội, định khung mua bán người, mua bán người dưới 16 tuổi",
    "Thủ đoạn lừa đưa sang nước ngoài, mua bán bào thai",
    "Phạm tội có nhiều hành vi; mua bán người và cố ý gây thương tích",
  ],
  "nq-05-2018-hdtp": [
    "Động vật hoang dã, nguy cấp, quý, hiếm (Điều 234, 244)",
    "Chiếm đoạt cá thể, bộ phận cơ thể, sản phẩm",
    "Thu giữ nhiều loài động vật; xử lý vật chứng",
  ],
  "cv-732-2026-tandtc": [
    "Từ 03/12/2026 không áp dụng tử hình với 5 tội: bạo loạn, hiếp dâm người dưới 16 tuổi, mua bán trái phép chất ma túy, chống loài người, phạm tội chiến tranh",
    "Án tử hình đã tuyên về 5 tội này mà chưa thi hành thì không thi hành, Chánh án TANDTC xét chuyển thành tù chung thân",
    "Không xử lý hình sự hành vi mà Bộ luật 2026 không còn coi là tội phạm; đang xét xử thì đình chỉ (phụ lục I, II liệt kê)",
    "Người đang chấp hành án về các hành vi đó được xét miễn chấp hành; người đã chấp hành xong được coi là không có án tích",
    "Biện pháp xử lý sớm vật chứng, tài sản theo Bộ luật TTHS 2026 thực hiện ngay; Nghị quyết 164/2024/QH15 hết hiệu lực từ 03/12/2026",
  ],
  "nq-04-2026-hdtp": [
    "Cơ chế đặc thù khi xét xử vi phạm pháp luật đất đai",
    "Miễn TNHS; đình chỉ, tạm đình chỉ vụ án",
    "Giảm thời hạn để xóa án tích",
  ],
  "nq-08-2021-ubtvqh15": ["Giải thích hành vi xâm nhập trái phép mạng máy tính (khoản 1 Điều 289)", "Lấy dữ liệu chứa bí mật kinh doanh"],
  "cv-662-2026-tandtc": ["Dùng dao có tính sát thương cao giết người", "Xét giảm thời hạn chấp hành hình phạt tù"],
  "cv-250-2026-tandtc": [
    "Dao có tính sát thương cao gây rối trật tự công cộng",
    "Xử lý vật, tiền trong tội cho vay lãi nặng",
    "Giao cấu, quan hệ tình dục đồng thuận với người dưới 16 tuổi",
    "Sử dụng trái phép chất ma túy (Điều 256a); người đang cai nghiện",
    "Làm giả con dấu, tài liệu; tái phạm, tình tiết định tội",
    "Tàng trữ súng kíp, thuốc nổ; đua xe, lạng lách",
    "Phạm nhân phạm tội mới; bắt buộc chữa bệnh",
    "Kháng cáo một phần trong vụ nhiều bị cáo; người chưa thành niên",
  ],
  "cv-01-2026-tandtc": [
    "Dùng dao có tính sát thương cao xâm phạm tính mạng, sức khỏe",
    "Buôn bán, tàng trữ, vận chuyển thuốc lá điếu nhập lậu",
  ],
  "cv-163-2024-tandtc": [
    "Phá két sắt trộm cắp tài sản",
    "Làm cho quan hệ hôn nhân dẫn đến ly hôn (Điều 182)",
    "Làm giả căn cước công dân; chuẩn bị phạm tội (khoản 6 Điều 134)",
    "Tai nạn giao thông chết người; thời hiệu đối với tội kéo dài",
    "Tạm giam để bảo đảm thi hành án sau xét xử sơ thẩm",
    "Thi hành án: quyết định thi hành án phạt tù, tổng hợp hình phạt",
  ],
  "cv-174-2023-tandtc": ["Tình tiết thành khẩn khai báo, ăn năn hối cải (điểm s khoản 1 Điều 51)"],
  "cv-02-2021-tandtc": [
    "Người nghiện cho người nghiện khác sử dụng địa điểm",
    "Mua ma túy hộ người khác",
    "Bị cáo phạm tội khi chưa đủ 70 tuổi",
    "Thế nào là đã bồi thường xong; tai nạn với phương tiện mượn",
    "Trả tự do khi thời hạn tù không quá thời gian tạm giam",
    "Thẩm quyền tổng hợp hình phạt (khoản 3 Điều 56)",
  ],
  "cv-89-2020-tandtc": [
    "Đưa ma túy cho người khác sử dụng; rủ nhau sử dụng ma túy",
    "Tình tiết “đối với 02 người trở lên” (Điều 255)",
    "Ma túy dạng viên nén, trộn lẫn, nhiều chất ma túy",
    "Bắt quả tang bán ma túy; buôn lậu hàng đã tiêu thụ",
    "Đánh bạc: căn cứ số tiền; buôn bán pháo nổ",
    "Giới hạn xét xử; rút một phần quyết định truy tố; hoãn chấp hành án",
  ],
  "cv-196-2018-tandtc": ["Tình tiết sử dụng mạng internet, mạng viễn thông trong tội đánh bạc, tổ chức đánh bạc (Điều 321, 322)"],
  "gd-01-2017-tandtc": [
    "Miễn chấp hành hình phạt và hình phạt bổ sung",
    "Buôn lậu; tình tiết phạm tội lần đầu, ít nghiêm trọng",
    "Hành vi trái pháp luật nghiêm trọng của nạn nhân",
    "Giới hạn xét xử; Hội đồng xét xử khởi tố vụ án",
    "Hoãn chấp hành án đối với phụ nữ có thai, nuôi con nhỏ",
    "Phần dân sự, tố tụng dân sự, hành chính",
  ],
  "cv-1179-2024-vkstc": [
    "Lợi dụng chức vụ, quyền hạn; tổ chức sử dụng trái phép chất ma túy",
    "Gây rối trật tự công cộng; tình tiết tăng nặng có tính chất côn đồ",
    "Đối chất, nhận dạng trong giải quyết nguồn tin; vật chứng vũ khí quân dụng",
    "Giám định, định giá chậm; rửa tiền; làm giả con dấu, tài liệu",
    "Phần dân sự: chi phí, thời hạn giám định",
  ],
  "cv-2667-2025-vkstc": [
    "Tổ chức sử dụng trái phép chất ma túy bị bắt quả tang, còn lượng ma túy mua để dùng chưa dùng hết",
    "Lượng còn lại đủ định lượng Điều 249: chỉ truy cứu một tội theo Điều 255, không thêm tội tàng trữ",
  ],
  "cv-4962-2023-vkstc": [
    "Tình tiết “người phạm tội là người có thành tích xuất sắc”",
    "Thời hạn coi là chưa bị xử phạt vi phạm hành chính",
    "Đương nhiên được xóa án tích; tình tiết có tính chất côn đồ",
    "Làm giả, sử dụng con dấu, tài liệu giả",
    "Vụ án tạm đình chỉ; ghi âm, ghi hình hỏi cung",
    "Phần dân sự, tố tụng dân sự",
  ],
  "cv-2160-2023-vkstc": [
    "Xử lý phương tiện; hiếp dâm; giao cấu với người 13 tuổi có thai",
    "Lừa đảo bằng hóa đơn khống; lãi suất hụi, họ",
    "Xe máy chuyên dùng, nồng độ cồn (Điều 260)",
    "Số lô, số đề trong tội đánh bạc; tái phạm",
    "Thẩm quyền Hạt Kiểm lâm; vật chứng là tiền",
    "Thi hành án: giảm thời hạn, tử hình kêu oan, khiếu nại tha tù",
  ],
  "cv-5442-2020-vkstc": [
    "Miễn TNHS; xúi giục người dưới 18 tuổi phạm tội",
    "Công ty TNHH có là pháp nhân thương mại",
    "Người từ 14 đến dưới 16 tuổi phạm tội; hình phạt với người dưới 18 tuổi",
    "Đánh bạc số đề nhiều lần; để 10 người đánh bạc cùng lúc",
    "Tàng trữ ma túy; người nghiện cho người nghiện khác sử dụng địa điểm",
    "Án phí hình sự, dân sự trong vụ án hình sự",
  ],
  "cv-4688-2020-vkstc": [
    "Xác định số tiền thu lợi bất chính trong tội cho vay lãi nặng",
    "Xử lý tiền gốc và tiền thu lợi bất chính",
  ],
  "cv-5887-2019-vkstc": [
    "Tình tiết “đã bị xử phạt vi phạm hành chính”; cố tình trốn tránh",
    "Án tích người từ 16 đến dưới 18 tuổi",
    "Động vật hoang dã; sử dụng người dưới 16 tuổi phạm tội",
    "Ma túy “đối với 02 người trở lên”; bắt quả tang ma túy",
    "Chống người thi hành công vụ khi cưỡng chế; nghĩa vụ quân sự",
    "Tố tụng: giữ người khẩn cấp, ủy thác điều tra, khởi tố bị can, khám xét",
  ],
  "cv-5024-2018-vkstc": [
    "Người bị giữ trong trường hợp khẩn cấp, người bị bắt",
    "Thời điểm người bào chữa tham gia tố tụng",
    "Thay thế biện pháp ngăn chặn; tạm giữ, tạm giam",
    "Nghiệp vụ thực hành quyền công tố, kiểm sát điều tra, xét xử",
  ],
  "cv-2189-2026-vkstc": [
    "Không thay thế tạm giữ bằng cấm đi khỏi nơi cư trú",
    "Hủy bỏ tạm giữ, quyết định gia hạn tạm giữ khi khởi tố bị can",
    "Cập nhật trên Nền tảng Quản lý án hình sự",
  ],
  "hd-21-2026-vkstc-trinh-chieu": [
    "Điều kiện, trường hợp trình chiếu tài liệu, chứng cứ tại phiên tòa",
    "Trình chiếu lời khai, dữ liệu điện tử, camera, vật chứng",
    "Xử lý khi có đề nghị, khiếu nại; phân công, thiết bị",
  ],
  "hd-14-2022-lua-dao-mang": [
    "Thẩm quyền tiếp nhận tố giác lừa đảo qua mạng, viễn thông",
    "Nội dung kiểm tra, xác minh",
    "Kiểm sát việc giải quyết tố giác, tin báo",
  ],

  // ---------------- TBRKN, liên ngành Ninh Bình ----------------
  "tb-149-2025-rkn-ninh-binh": [
    "Không đề nghị áp dụng Điều 38 khi phạt tù có thời hạn",
    "Không đề nghị Điều 58 khi quyết định hình phạt đồng phạm",
    "Áp dụng chưa đủ Điều 47, 48 BLHS, Điều 106 BLTTHS khi xử lý vật chứng",
    "Áp dụng sai điều luật khi đề nghị án treo, phạt tù",
  ],
  "kl-ln-ninh-binh-q4-2025": [
    "Mua bán giấy khám sức khỏe giả; làm giả tài liệu",
    "Đánh bạc qua mạng; lô đề; tính tiền đánh bạc",
    "Chiếm đoạt nhiều lần; lừa đặt cọc qua mạng; tiêu thụ tài sản nhiều lần",
    "Gây ảnh hưởng xấu đến an ninh trật tự; hung khí gây rối, gây thương tích",
    "Tai nạn giao thông, xe tự chế; chết chưa rõ nguyên nhân",
    "Thời hạn tạm giam; vật chứng; ghi âm, ghi hình hỏi cung",
    "Thi hành án hình sự: rút ngắn thử thách, tạm đình chỉ, ủy thác",
  ],
  "kl-ln-ninh-binh-q3-2026": [
    "Thông tin nguồn tin; thỉnh thị; vụ việc tạm đình chỉ; không khởi tố",
    "Kiềm chế tai nạn giao thông; hướng dẫn Công an cấp xã",
    "Dao có tính sát thương cao theo CV 01, 250/TANDTC-PC",
    "Phạm nhân bị khởi tố tội mới: biện pháp ngăn chặn",
    "Người chưa thành niên phạm tội, khi khởi tố đã thành niên",
    "Thẩm quyền kiểm sát vụ án xảy ra ở hai khu vực; gây rối và cố ý gây thương tích",
  ],
  "tb-01-2026-ln-ninh-binh": [
    "Không hình sự hóa quan hệ kinh tế, dân sự (Nghị quyết 68-NQ/TW)",
    "Tư pháp người chưa thành niên: tách vụ án, xử lý chuyển hướng",
    "Dao có tính sát thương cao: áp dụng tạm thời",
  ],

  // ---------------- VB khác, quy chế ----------------
  "qd-06-vkstc-quy-che": [
    "Thực hành quyền công tố, kiểm sát việc tiếp nhận, giải quyết nguồn tin",
    "Kiểm sát khởi tố, điều tra; phê chuẩn, quyết định tố tụng",
    "Truy tố; trách nhiệm Kiểm sát viên",
    "Kèm 18 biểu mẫu",
  ],
  "qd-69-2026-vkstc-thinh-thi": [
    "Hướng dẫn, giải đáp vướng mắc về pháp luật, nghiệp vụ trong ngành Kiểm sát",
    "Báo cáo thỉnh thị và trả lời thỉnh thị",
  ],
  "qd-297-2026-vkstc-truc": ["Trực ngoài giờ hành chính trong ngành Kiểm sát nhân dân"],
  "nd-151-2024-giao-thong": [
    "Chi tiết Luật Trật tự, an toàn giao thông đường bộ",
    "Cơ sở dữ liệu giao thông; thiết bị giám sát hành trình",
    "Xe ưu tiên, xe ô tô người nước ngoài",
  ],

  // ---------------- Thi hành án hình sự ----------------
  "nd-170-2026-thahs": [
    "Chế độ, chính sách đối với phạm nhân",
    "Xếp loại chấp hành án phạt tù; xử lý phạm nhân vi phạm",
  ],
  "nd-213-2026-tam-giu": [
    "Kinh phí quản lý, thi hành tạm giữ, tạm giam",
    "Thông báo tạm giữ, tạm giam; người nước ngoài, tiếp xúc lãnh sự",
  ],
  "tt-57-2026-bca": [
    "Tiếp nhận, quản lý giam giữ người bị tạm giữ, tạm giam",
    "Trích xuất, điều chuyển; thăm gặp",
    "Quản lý người bị kết án tử hình; hồ sơ quản lý",
  ],
  "ttlt-13-2026-so-hoa-tam-giu": [
    "Số hóa hồ sơ, ký số trong tạm giữ, tạm giam, thi hành án tại cộng đồng",
    "Kết nối, chia sẻ dữ liệu; an toàn thông tin",
  ],
  "ttlt-12-2026-so-hoa-thahs": [
    "Số hóa hồ sơ thi hành án hình sự; ký số",
    "Gửi, nhận văn bản điện tử; kết nối, chia sẻ dữ liệu",
  ],
  "ttlt-10-2026-khieu-nai-tha": [
    "Quyết định, hành vi có thể bị khiếu nại trong thi hành án phạt tù",
    "Thẩm quyền, trình tự giải quyết khiếu nại lần đầu, lần hai",
    "Giải quyết tố cáo; kiểm sát việc giải quyết",
  ],
  "ttlt-09-2026-tu-hinh": [
    "Quyết định, kế hoạch thi hành án tử hình bằng tiêm thuốc độc",
    "Hoãn thi hành án tử hình; biên bản, hồ sơ",
    "Nhận tử thi, tro cốt, hài cốt",
  ],
  "ttlt-08-2026-tha-tu": [
    "Hồ sơ, lập hồ sơ đề nghị tha tù trước thời hạn có điều kiện",
    "Hội đồng xét, thẩm định hồ sơ",
    "Thi hành quyết định tha tù",
  ],
  "ttlt-07-2026-chuyen-doi-hinh-phat": [
    "Chuyển đổi hình phạt tù khi chuyển giao người chấp hành án",
    "Người thành niên, người chưa thành niên; trả tự do",
  ],
  "ttlt-05-2026-tam-giu": [
    "Bàn giao, tiếp nhận, điều chuyển người bị tạm giữ, tạm giam",
    "Quản lý bị cáo khi trích xuất ra phiên tòa",
    "Trực tiếp kiểm sát; huy động lực lượng cơ sở giam giữ",
  ],
  "ttlt-01-2026-truong-giao-duong": [
    "Khiếu nại trong thi hành biện pháp giáo dục tại trường giáo dưỡng",
    "Thẩm quyền, thời hạn, thủ tục giải quyết; kiểm sát",
  ],
  "ttlt-03-2026-trich-xuat": [
    "Thủ tục yêu cầu, ra lệnh, gia hạn trích xuất phạm nhân",
    "Quản lý phạm nhân được trích xuất; trả lại trại giam",
  ],
  "ttlt-04-2025-phoi-hop": [
    "Phối hợp tố tụng hình sự khi không tổ chức Công an cấp huyện",
    "Thẩm quyền giải quyết nguồn tin, khởi tố, điều tra",
    "Cơ quan quản lý, thi hành tạm giữ, tạm giam; thẩm quyền kiểm sát",
  ],
  "nq-03-2025-hdtp": [
    "Chuyển hình phạt tử hình thành tù chung thân theo Luật 86/2025/QH15",
    "Rà soát, lập danh sách, xem xét quyết định chuyển",
  ],
  "nq-03-2024-hdtp": [
    "Thời hiệu thi hành bản án",
    "Miễn chấp hành hình phạt; giảm mức hình phạt đã tuyên",
    "Hoãn, tạm đình chỉ chấp hành hình phạt tù",
  ],
  "nq-01-2018-hdtp": [
    "Điều kiện tha tù trước thời hạn có điều kiện",
    "Hủy bỏ quyết định tha tù; rút ngắn thời gian thử thách",
  ],
  "nq-an-treo-hop-nhat": [
    "Điều kiện cho hưởng án treo; trường hợp không cho hưởng",
    "Thời gian thử thách; nội dung bản án",
    "Rút ngắn thời gian thử thách",
  ],
  // ---------------- Án lệ ----------------
  "an-le-01-2016": [
    "Tình huống: Người chủ mưu thuê người khác dùng dao đâm vào chân, tay bị hại để trả thù; người thực hành làm đúng yêu cầu nhưng bị hại chết.",
    "Điều luật liên quan: Điểm m, n khoản 1 Điều 93 của Bộ luật Hình sự năm 1999; Khoản 3 Điều 104 của Bộ luật Hình sự năm 1999",
    "Nguồn: Quyết định giám đốc thẩm số 04/2014/HS-GĐT ngày 16-4-2014 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Giết người”",
  ],
  "an-le-17-2018": [
    "Tình huống: Trong vụ án có đồng phạm, chỉ vì mâu thuẫn nhỏ trong sinh hoạt, các đồng phạm đã rủ nhau đánh dằn mặt bị hại. Khi thực hiện tội phạm, người thực hành dùng mã tấu chém liên tiếp vào vùng đầu, mặt, chân, tay của bị hại; việc bị hại không chết là ngoài ý muốn chủ quan của người thực hành. Người xúi giục không có mặt khi người thực hành thực hiện tội phạm, không biết việc người thực hành sử dụng mã tấu chém vào những vùng trọng yếu trên cơ thể bị hại nhưng đã để mặc cho hậu quả xảy ra.",
    "Điều luật liên quan: Điểm n khoản 1 Điều 93 Bộ luật Hình sự năm 1999 (tương ứng điểm n khoản 1 Điều 123 Bộ luật Hình sự năm 2015); Khoản 2 Điều 93 Bộ luật Hình sự năm 1999 (tương ứng với khoản 2 Điều 123 Bộ luật Hình sự năm 2015)",
    "Nguồn: Quyết định giám đốc thẩm số 07/2018/HS-GĐT ngày 20-3-2018 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Giết người”",
  ],
  "an-le-18-2018": [
    "Tình huống: Bị cáo bị cảnh sát giao thông yêu cầu dừng xe để xử lý vi phạm nhưng không chấp hành mà điều khiển xe đâm thẳng vào cảnh sát giao thông. Khi cảnh sát giao thông bám vào cọng gương chiếu hậu của xe, bị cáo tiếp tục điều khiển xe chạy với tốc độ cao, bất ngờ đánh lái sát giải phân cách nhằm hất cảnh sát giao thông xuống đường. Cảnh sát giao thông rơi khỏi xe, va vào giải phân cách cứng giữa đường, bị đa chấn thương.",
    "Điều luật liên quan: Điểm d khoản 1 Điều 93 Bộ luật Hình sự năm 1999 (tương ứng với khoản d khoản 1 Điều 123 Bộ luật Hình sự năm 2015)",
    "Nguồn: Bản án phúc thẩm số 331/2018/HS-PT ngày 28-5-2018 của Tòa án nhân dân cấp cao tại Hà Nội về vụ án “Giết người”",
  ],
  "an-le-19-2018": [
    "Tình huống: Bị cáo lợi dụng sơ hở trong quản lý của ngân hàng, nhiều lần trực tiếp làm thủ tục rút và chi tiền tiết kiệm từ quỹ của chi nhánh ngân hàng do bị cáo quản lý nhưng thực tế không chi trả cho bất kỳ ai mà bị cáo đã sử dụng số tiền này. Quá trình điều tra bị cáo đã khắc phục được một phần số tiền mà bị cáo đã chiếm đoạt.",
    "Điều luật liên quan: Điểm b, p khoản 1, khoản 2 Điều 46; Điều 47; Điều 60; điểm c khoản 2 Điều 278 Bộ luật Hình sự năm 1999 (tương ứng với điểm b, s Điều 51; Điều 54; Điều 65, điểm c khoản 2 Điều 353 Bộ luật Hình sự năm 2015)",
    "Nguồn: Quyết định giám đốc thẩm số 09/2015/HS-GĐT ngày 23-4-2015 của Tòa Hình sự Tòa án nhân dân tối cao về vụ án “Tham ô tài sản”",
  ],
  "an-le-28-2019": [
    "Tình huống: Bị hại đã thực hiện một chuỗi hành vi trái pháp luật tấn công bị cáo liên tục, kéo dài làm cho bị cáo bị ức chế tâm lý, kích động về tinh thần. Trong trạng thái bị mất khả năng tự chủ, bị cáo dùng dao đâm bị hại nhằm thoát khỏi sự tấn công. Bị cáo không nhận thức hết được tính chất và mức độ nguy hiểm của hành vi mà mình đã thực hiện. Hậu quả dẫn đến bị hại chết.",
    "Điều luật liên quan: Khoản 1 Điều 95 Bộ luật Hình sự năm 1999 (tương ứng với khoản 1 Điều 125 Bộ luật Hình sự năm 2015)",
    "Nguồn: Quyết định giám đốc thẩm số 16/2018/HS-GĐT ngày 25-9-2018 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Giết người trong trạng thái tinh thần bị kích động mạnh”",
  ],
  "an-le-29-2019": [
    "Tình huống: Bị cáo có hành vi dùng vũ lực tấn công bị hại, làm bị hại lâm vào tình trạng không thể chống cự được nhằm mục đích không trả số tiền mà bị cáo có nghĩa vụ phải thanh toán cho bị hại.",
    "Điều luật liên quan: Điều 133 Bộ luật Hình sự năm 1999 (tương ứng với Điều 168 Bộ luật Hình sự năm 2015)",
    "Nguồn: Quyết định giám đốc thẩm số 20/2018/HS-GĐT ngày 15-10-2018 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Cướp tài sản”",
  ],
  "an-le-30-2020": [
    "Tình huống: Sau khi gây ra tai nạn giao thông cho bị hại, bị cáo dừng xe xuống kiểm tra thấy bị hại nằm dưới gầm xe ô tô, không xác định được bị hại còn sống hay đã chết, bị cáo tiếp tục điều khiển xe chèn lên người bị hại. Hậu quả là bị hại chết.",
    "Điều luật liên quan: Các điều 93, 202 Bộ luật Hình sự năm 1999 (tương ứng với các điều 123, 260 Bộ luật Hình sự năm 2015, sửa đổi, bổ sung năm 2017)",
    "Nguồn: Bản án phúc thẩm số 280/2019/HSPT ngày 16-5-2019 của Tòa án nhân dân cấp cao tại Hà Nội về vụ án “Giết người”",
  ],
  "an-le-45-2021": [
    "Tình huống: Bị cáo cố ý thực hiện hành vi nhằm tước đoạt tính mạng của bị hại, bị hại bị tổn hại sức khỏe với tỷ lệ là 100%.",
    "Điều luật liên quan: Điều 15, Điều 123 Bộ luật Hình sự năm 2015 sửa đổi, bổ sung năm 2017",
    "Nguồn: Bản án hình sự phúc thẩm số 395/2021/HS-PT ngày 24/9/2021 của Tòa án nhân dân cấp cao tại Hà Nội về vụ án hình sự “Giết người”",
  ],
  "an-le-46-2021": [
    "Tình huống: Bị cáo là giáo viên nơi bị hại là trẻ em theo học, không trực tiếp giảng dạy bị hại, có hành vi dâm ô đối với bị hại.",
    "Điều luật liên quan: Điểm c khoản 2 Điều 116 Bộ luật Hình sự năm 1999 về tội “Dâm ô đối với trẻ em” (tương ứng với khoản 1, điểm d khoản 2 Điều 146 Bộ luật Hình sự năm 2015 sửa đổi, bổ sung năm 2017 về tội “Dâm ô đối với người dưới 16 tuổi”); Điểm đ, điểm e khoản 1 Điều 31 Thông tư 12/2011/TT-BGDĐT ngày 28/3/2011 của Bộ Giáo dục và Đào tạo ban hành Điều lệ Trường trung học cơ sở, Trường trung học phổ thông và trường phổ thông có nhiều cấp học",
    "Nguồn: Quyết định giám đốc thẩm số 12/2020/HS-GĐT ngày 07/8/2020 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Dâm ô đối với trẻ em”",
  ],
  "an-le-47-2021": [
    "Tình huống: Bị cáo dùng dao là hung khí nguy hiểm đâm vào vùng bụng của bị hại là vùng trọng yếu của cơ thể con người. Bị hại không chết là ngoài ý muốn chủ quan của bị cáo.",
    "Điều luật liên quan: Điều 18; điểm a, n khoản 1 Điều 93 Bộ luật Hình sự năm 1999 (tương ứng với Điều 15; điểm a, n khoản 1 Điều 123 Bộ luật Hình sự năm 2015)",
    "Nguồn: Quyết định giám đốc thẩm số 15/2020/HS-GĐT ngày 07/8/2020 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Giết người”",
  ],
  "an-le-48-2021": [
    "Tình huống: Bị can, bị cáo nộp lại tiền thu lợi bất chính từ hành vi phạm tội.",
    "Điều luật liên quan: Khoản 2 Điều 46 Bộ luật Hình sự năm 1999 (tương ứng với khoản 2 Điều 51 Bộ luật Hình sự năm 2015, sửa đổi, bổ sung năm 2017); Điểm c mục 5 Nghị quyết 01/2000/NQ-HĐTP ngày 04/8/2000 hướng dẫn áp dụng một số quy định trong Phần chung của Bộ luật Hình sự năm 1999",
    "Nguồn: Quyết định giám đốc thẩm số 03/2020/HS-GĐT ngày 22/4/2020 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án “Đánh bạc” và “Tổ chức đánh bạc”",
  ],
  "an-le-57-2023": [
    "Tình huống: Bị cáo dùng thủ đoạn gian dối để người quản lý tài sản chuyển giao tài sản cho bị cáo, sau đó lợi dụng sơ hở để nhanh chóng tẩu thoát.",
    "Điều luật liên quan: Điều 171 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017)",
    "Nguồn: Bản án hình sự phúc thẩm số 590/2020/HS-PT ngày 18/12/2020 của Tòa án nhân dân Thành phố Hồ Chí Minh về vụ án “Cướp giật tài sản” đối với bị cáo Nguyễn Thành Quốc B",
  ],
  "an-le-58-2023": [
    "Tình huống: Bị cáo có hành vi vận chuyển 05 cá thể hổ và 01 bộ phận không thể tách rời sự sống của cá thể hổ thứ 06.",
    "Điều luật liên quan: Điều 244 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017); Điều 4 Nghị quyết số 05/2018/NQ-HĐTP ngày 05/11/2018 của Hội đồng Thẩm phán Tòa án nhân dân tối cao hướng dẫn áp dụng Điều 234 về tội vi phạm quy định về bảo vệ động vật hoang dã và Điều 244 về tội vi phạm quy định về bảo vệ động vật nguy cấp, quý, hiếm của Bộ luật Hình sự",
    "Nguồn: Bản án hình sự sơ thẩm số 179/2018/HSST ngày 14/9/2018 của Tòa án nhân dân thành phố Hạ Long, tỉnh Quảng Ninh về vụ án “Vi phạm quy định về bảo vệ động vật nguy cấp, quý, hiếm”",
  ],
  "an-le-59-2023": [
    "Tình huống: Bị cáo dùng hung khí nguy hiểm tấn công bị hại. Bị hại điều khiển xe mô tô bỏ chạy, bị cáo tiếp tục truy đuổi làm bị hại lo sợ phải tăng tốc bỏ chạy. Khi bị hại bị tai nạn thì bị cáo mới dừng việc truy đuổi. Bị hại tử vong trên đường đi cấp cứu.",
    "Điều luật liên quan: Điều 123 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017)",
    "Nguồn: Bản án phúc thẩm số 50/2020/HS-PT ngày 10/12/2020 của Tòa án nhân dân tỉnh Yên Bái về vụ án “Giết người”",
  ],
  "an-le-64-2023": [
    "Tình huống: Bị cáo lên kế hoạch, chuẩn bị các công cụ, phương tiện phạm tội để bắt cóc bị hại nhằm chiếm đoạt tài sản nhưng chưa chiếm đoạt được tài sản.",
    "Điều luật liên quan: Điều 169 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017)",
    "Nguồn: Quyết định giám đốc thẩm số 15/2022/HS-GĐT ngày 04/10/2022 của Hội đồng Thẩm phán Tòa án nhân dân tối cao về vụ án hình sự “Bắt cóc nhằm chiếm đoạt tài sản”",
  ],
  "an-le-65-2023": [
    "Tình huống: Bị cáo thông qua trung gian đưa ra lời đề nghị với bị hại về một công việc nên bị hại nhận lời. Sau đó, bị cáo chuyển giao bị hại cho người khác, buộc làm công việc trái ý muốn của bị hại nhằm mục đích kiếm lời.",
    "Điều luật liên quan: Điều 150 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017); Nghị quyết số 02/2019/NQ-HĐTP ngày 11/01/2019 của Hội đồng Thẩm phán Tòa án nhân dân tối cao hướng dẫn áp dụng Điều 150 về tội mua bán người và Điều 151 về tội mua bán người dưới 16 tuổi của Bộ luật Hình sự",
    "Nguồn: Bản án hình sự sơ thẩm số 42/2018/HSST ngày 03/12/2018 của Tòa án nhân dân huyện Đông Hải, tỉnh Bạc Liêu về vụ án“Mua bán người”",
  ],
  "an-le-66-2023": [
    "Tình huống: Bị cáo có hành vi lừa gạt, hứa hẹn về lợi ích với bị hại làm cho bị hại tin tưởng và tự nguyện theo bị cáo ra nước ngoài, sau đó bị cáo giao bị hại cho người khác để nhận tiền.",
    "Điều luật liên quan: Điều 150 và Điều 349 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017); Nghị quyết số 02/2019/NQ-HĐTP ngày 11/01/2019 của Hội đồng Thẩm phán Tòa án nhân dân tối cao hướng dẫn áp dụng Điều 150 về tội mua bán người và Điều 151 về tội mua bán người dưới 16 tuổi của Bộ luật Hình sự",
    "Nguồn: Bản án hình sự phúc thẩm số 86/2022/HS-PT ngày 17/02/2022 của Tòa án nhân dân cấp cao tại Hà Nội về vụ án “Mua bán người”",
  ],
  "an-le-73-2025": [
    "Tình huống: Bị cáo dùng hung khí nguy hiểm tấn công vào vùng trọng yếu trên cơ thể bị hại làm bị hại rơi xuống biển, sau đó bị cáo đe dọa người khác không cho cứu giúp bị hại.",
    "Điều luật liên quan: Điểm e khoản 1 Điều 52, Điều 123 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung các năm 2017, 2024 và 2025)",
    "Nguồn: Bản án hình sự sơ thẩm số 02/2020/HS-ST ngày 08/01/2020 của Tòa án nhân dân tỉnh Cà Mau về vụ án “Giết người”",
  ],
  "an-le-74-2025": [
    "Tình huống: Cơ quan có thẩm quyền lập biên bản vi phạm hành chính trong lĩnh vực giao thông và tạm giữ phương tiện vi phạm của bị cáo để xử lý. Sau đó, bị cáo lén lút vào khu vực tạm giữ phương tiện vi phạm của cơ quan có thẩm quyền, lấy phương tiện của mình mang đi cất giấu.",
    "Điều luật liên quan: Khoản 1 Điều 173 Bộ luật Hình sự năm 2015",
    "Nguồn: Bản án hình sự phúc thẩm số 116/2023/HS-PT ngày 31/3/2023 của Tòa án nhân dân cấp cao tại Đà Nẵng về vụ án “Giết người”, “Trộm cắp tài sản”",
  ],
  "an-le-75-2025": [
    "Tình huống: Chủ sở hữu tài sản không trông coi, quản lý tài sản của mình và cũng không giao cho ai trông coi, quản lý tài sản. Bị cáo dùng thủ đoạn gian dối đưa ra các thông tin không đúng để người không được giao trông coi, quản lý tài sản tin rằng bị cáo là người thân quen của chủ sở hữu tài sản và giao tài sản này cho bị cáo. Bị cáo đã chiếm đoạt tài sản này.",
    "Điều luật liên quan: Khoản 1 Điều 173 Bộ luật Hình sự năm 2015",
    "Nguồn: Bản án hình sự phúc thẩm số 488/2021/HS-PT ngày 09/12/2021 của Tòa án nhân dân cấp cao tại Đà Nẵng về vụ án “Trộm cắp tài sản”",
  ],
  "an-le-76-2025": [
    "Tình huống: Bị cáo mua xe ô tô nhưng chưa làm thủ tục sang tên theo quy định, người bán xác nhận đã bán xe ô tô cho bị cáo và không tranh chấp về quyền sở hữu tài sản. Sau đó, bị cáo sử dụng xe ô tô này làm công cụ, phương tiện phạm tội.",
    "Điều luật liên quan: Điểm a khoản 1 Điều 47 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung các năm 2017, 2024 và 2025); Điểm a khoản 2 Điều 106 Bộ luật Tố tụng hình sự năm 2015 (sửa đổi, bổ sung các năm 2021, 2024 và 2025)",
    "Nguồn: Bản án hình sự phúc thẩm số 282/2021/HS-PT ngày 06/12/2021 của Tòa án nhân dân tỉnh Đồng Nai về vụ án “Cướp tài sản”, “Bắt giữ người trái pháp luật”",
  ],
  // ---------------- Thư mục Thông báo rút kinh nghiệm - Giải đáp (12/2026) ----------------
  "tb-849-2020-vkstc": [
    "Tội “Thiếu trách nhiệm gây hậu quả nghiêm trọng” (Điều 360 BLHS): bị can đã khắc phục toàn bộ thiệt hại",
    "Căn cứ miễn trách nhiệm hình sự: điểm a khoản 2 hay khoản 3 Điều 29 BLHS",
    "Trách nhiệm của Viện kiểm sát khi thống nhất đình chỉ, miễn trách nhiệm hình sự",
  ],
  "tb-767-2020-vkstc": [
    "Mua bán ngoại tệ giả (USD giả): xác định tội “Lưu hành tiền giả” theo Điều 180 BLHS 1999 và Nghị quyết 02/2003",
    "Sử dụng thẻ tiết kiệm giả để rút tiền ngân hàng: có phải “giấy tờ có giá giả” không",
    "Hành vi xâm phạm hai khách thể: quản lý con dấu, tài liệu và quyền sở hữu – xác định tội danh",
  ],
  "tb-892-2020-vkstc": [
    "Tài liệu xác nhận bị cáo cung cấp thông tin giúp phát hiện tội phạm xuất trình tại phiên tòa phúc thẩm: kiểm tra tính xác thực",
    "Áp dụng tình tiết giảm nhẹ mới tại phiên tòa phúc thẩm (điểm t khoản 1 Điều 51 BLHS)",
    "Đánh giá tính chất hành vi, nhân thân (tái phạm) khi giảm từ tử hình xuống tù chung thân",
    "Kiểm sát viên phát hiện sai lầm, đề xuất kháng nghị giám đốc thẩm",
  ],
  "tb-893-2020-vkstc": [
    "Quyết định hình phạt đối với người chủ mưu, cầm đầu so với đồng phạm khác trong vụ án “Giết người”",
    "Nhân thân xấu, tái phạm nguy hiểm khi phúc thẩm giảm từ tử hình xuống tù chung thân",
    "Áp dụng tình tiết giảm nhẹ không đúng (Điều 51 BLHS) ở cấp phúc thẩm",
  ],
  "tb-894-2020-vkstc": [
    "Lập khống phụ lục hợp đồng để chiếm đoạt tiền thanh toán dự án: tội “Lừa đảo chiếm đoạt tài sản”",
    "Đánh giá chứng cứ không đầy đủ, để lọt tội phạm, người phạm tội khi kiểm sát điều tra",
    "Xử lý tình huống tranh tụng tại phiên tòa sơ thẩm; mức án nhẹ nhưng không kháng nghị",
  ],
  "tb-895-2020-vkstc": [
    "Đánh bạc qua mạng Internet với tiền đánh bạc từ 50 triệu đồng (điểm b, c khoản 2 Điều 321 BLHS)",
    "Kết luận giám định bệnh do bị cáo tự đi khám: giá trị làm căn cứ kháng nghị giám đốc thẩm, giảm hình phạt",
    "Kiểm tra, xác minh tài liệu trước khi kháng nghị giám đốc thẩm",
  ],
  "tb-897-2020-vkstc": [
    "Vận chuyển hàng cấm (thuốc lá ngoại, khối lượng rất lớn) theo điểm b khoản 3 Điều 191 BLHS",
    "Tình tiết “Phạm tội nhưng chưa gây thiệt hại” khi bị bắt ngay sau khi đưa hàng lên xe",
    "Áp dụng Điều 54 và cho hưởng án treo ở cấp phúc thẩm; ý kiến của Kiểm sát viên tại phiên tòa",
  ],
  "tb-902-2020-vkstc": [
    "Ủy thác điều tra khi đồng phạm cư trú ở tỉnh khác",
    "Căn cứ tách vụ án hình sự (Điều 170 BLTTHS) – bán tiền giả cho nhiều đối tượng",
    "Báo cáo thỉnh thị, nhập lại vụ án để giải quyết toàn diện",
  ],
  "tb-373-2020-vkstc": [
    "Chế độ báo cáo kiến nghị, kháng nghị về Vụ 8 trong kiểm sát thi hành án treo, cải tạo không giam giữ, tha tù trước thời hạn có điều kiện",
    "Hình thức kiến nghị theo Biểu mẫu 56/TH: số, ký hiệu, tiêu đề, người nhận",
    "Nội dung kiến nghị: viện dẫn điều luật bị vi phạm, yêu cầu khắc phục, xử lý người vi phạm",
    "Kiến nghị việc Tòa án không gửi quyết định rút ngắn thời gian thử thách án treo",
  ],
  "tb-294-2020-vkstc": [
    "Thời gian tạm giữ không được trừ vào thời hạn chấp hành án phạt tù",
    "Nhận định sai “phạm tội trong thời gian thử thách” khi tổng hợp hình phạt (Điều 7 Nghị quyết 01/2013/NQ-HĐTP)",
    "Trừ thời gian tại ngoại vào thời hạn chấp hành án phạt tù",
    "Thẩm quyền xử lý khi phạm nhân đang chấp hành bản án có vi phạm; báo cáo thỉnh thị",
  ],
  "cv-2993-2020-vkstc": [
    "Thời gian bắt buộc chữa bệnh có được trừ vào thời hạn chấp hành án phạt tù không (khoản 3 Điều 49 BLHS, khoản 3 Điều 453 BLTTHS)",
    "Phạm nhân bỏ trốn khỏi cơ sở chữa bệnh; quyết định bắt buộc chữa bệnh bị hủy",
    "Bản án tổng hợp hình phạt sai: đề nghị đính chính",
  ],
  "cv-989-2021-vkstc": [
    "Tàng trữ lựu đạn mô hình nhưng tưởng là thật",
    "Giao nộp vũ khí quân dụng theo vận động sau một thời gian tàng trữ",
    "Tàng trữ nhiều loại vật liệu nổ; bom, mìn sót lại sau chiến tranh: Điều 304 hay Điều 305 BLHS",
    "Tàng trữ rồi mang súng đi bán; đầu đạn, đầu ngòi nổ có phải là đạn không",
    "Thẩm quyền điều tra khi khởi tố cùng tội khác; súng và đạn trong cùng một vụ",
  ],
  "cv-2396-2020-vkstc": [
    "Tài liệu tham khảo của ENV về xử lý vi phạm pháp luật về động vật hoang dã",
    "Căn cứ pháp lý và cách xử lý một số vi phạm thường gặp liên quan động vật hoang dã",
  ],
  "hd-218-2024-vkstc-bca": [
    "Tiếp nhận, thụ lý, thẩm quyền giải quyết tố giác, tin báo về tội phạm (tin trên báo chí, đơn gửi nhiều nơi, quan hệ dân sự)",
    "Khám nghiệm hiện trường, tử thi trước khi phân công; đóng dấu bút lục, kiểm sát tài liệu giai đoạn tin báo",
    "Tạm đình chỉ giải quyết nguồn tin; nhập nguồn tin tội phạm công nghệ cao",
    "Bị hại từ chối giải phẫu tử thi, từ chối giám định thương tích",
    "Tình tiết định khung tội Giết người, Cố ý gây thương tích “02 lần trở lên”, tội Vi phạm quy định về tham gia giao thông đường bộ",
    "Trộm cắp xe không thu hồi được (định giá), cá độ bóng đá qua mạng, làm giả tài liệu trên phương tiện điện tử",
    "Không tống đạt được cáo trạng cho bị can bỏ trốn",
  ],
  "tb-5-2021-vc1": [
    "Mua bán trái phép chất ma túy khối lượng đặc biệt lớn (trên 2 kg Heroine)",
    "Quyết định hình phạt: tù chung thân hay tử hình đối với người trực tiếp mua bán, nhân thân xấu",
    "Kháng nghị phúc thẩm tăng hình phạt",
  ],
  "tb-9-2021-vc1": [
    "Cố ý gây thương tích tỷ lệ 50% bằng hung khí nguy hiểm (điểm c khoản 3 Điều 134 BLHS)",
    "Áp dụng Điều 54 BLHS xử dưới khung và cho hưởng án treo không đúng",
    "Kiểm sát bản án, đề nghị kháng nghị giám đốc thẩm về phần hình phạt",
  ],
  "tb-4-2020-vc1": [
    "Tổng hợp hình phạt của nhiều bản án (Điều 56 BLHS): tổng hợp nhầm bản án đã được tổng hợp",
    "Trách nhiệm của Hội đồng xét xử và Kiểm sát viên khi kiểm sát bản án",
  ],
  "tb-6-2021-vc1": [
    "Xác minh nhân thân, lý lịch bị can là người nước ngoài (khai tên giả)",
    "Hợp tác quốc tế trong tố tụng hình sự: thẩm quyền theo Điều 493 BLTTHS",
    "Kháng nghị tái thẩm để sửa bản án sơ thẩm",
  ],
  "tb-2-2020-p2-ninh-binh": [
    "Có được thay thế biện pháp tạm giữ bằng tạm giam không",
    "Thủ tục hủy bỏ tạm giữ khi cho bị can tại ngoại; chuyển từ tạm giữ sang tạm giam",
    "Trách nhiệm phát hiện vi phạm của Viện kiểm sát cấp huyện",
  ],
  "tb-99-2019-p8-ninh-binh": [
    "Kế hoạch và phụ lục số liệu trực tiếp kiểm sát thi hành án hình sự",
    "Nội dung kiến nghị vượt quá vi phạm trong kết luận",
    "Kết luận trực tiếp kiểm sát không đúng mẫu, thiếu căn cứ pháp lý",
  ],
  "gd-ma-tuy-2019-2020-vkstc": [
    "Giải đáp vướng mắc về Bộ luật Hình sự, Bộ luật Tố tụng hình sự, thi hành án hình sự",
    "Giải đáp vướng mắc trong giải quyết các vụ án về tội phạm ma túy",
    "Giải đáp một số lĩnh vực khác: dân sự, tố tụng dân sự, hành chính, hôn nhân gia đình, đất đai, tín dụng",
  ],
  "tl-giai-dap-thqct-ksxx-2020-vkstc": [
    "Thời hiệu truy cứu trách nhiệm hình sự; miễn trách nhiệm hình sự theo khoản 3 Điều 29 BLHS",
    "Tình tiết giảm nhẹ, tăng nặng (Điều 51, 52 BLHS); áp dụng Điều 54, 56, 59 BLHS",
    "Án treo, cải tạo không giam giữ, tổng hợp hình phạt, trừ thời gian tạm giữ, tạm giam",
    "Các tội phạm cụ thể: hung khí nguy hiểm, axit, ma túy, tái phạm",
    "Vướng mắc tố tụng hình sự trong thực hành quyền công tố, kiểm sát xét xử",
  ],
};
