/**
 * Bản tiếng Anh của giao diện. Khóa = chữ tiếng Việt đúng như hiện trên trang (khoảng trắng thu gọn),
 * giá trị = bản dịch. Chỉ dịch giao diện; tên và nội dung văn bản pháp luật giữ tiếng Việt.
 * Thêm chữ mới vào giao diện thì thêm một dòng ở đây (thiếu thì chữ đó vẫn hiện tiếng Việt).
 */
export const EN: Record<string, string> = {
  // ---- Khung trang ----
  "Trang chủ": "Home",
  "Công cụ": "Tools",
  "Văn bản": "Documents",
  "Hướng dẫn": "Guide",
  "Giới thiệu": "About",
  "Đăng nhập": "Sign in",
  "Đăng xuất": "Sign out",
  "Tài khoản": "Account",
  "Tài khoản của tôi": "My account",
  "Quản trị": "Admin",
  "Mở menu": "Open menu",
  "Menu chính": "Main menu",
  "Đường dẫn": "Breadcrumb",
  "Thông tin": "Information",
  "Đề xuất": "Suggest",
  "Đề xuất tài liệu": "Suggest a document",
  "Chính sách bảo vệ dữ liệu": "Data protection policy",
  "Trang cá nhân chia sẻ công cụ hỗ trợ nghiệp vụ giữa các đồng nghiệp. Không phải trang thông tin chính thức của Viện kiểm sát nhân dân.":
    "A personal site sharing work tools among colleagues. Not an official website of the People's Procuracy.",
  "Không đăng tải tài liệu mật hay hồ sơ vụ án lên trang này.": "Do not upload classified documents or case files to this site.",
  "Nền sáng": "Light theme",
  "Nền tối": "Dark theme",
  "Đổi nền sáng / tối": "Switch light / dark theme",
  "Đổi ngôn ngữ": "Change language",

  // ---- Trang chủ ----
  "Tiện ích số cho Kiểm sát viên": "Digital tools for prosecutors",
  "Đơn giản · Thuận tiện · Hiệu quả": "Simple · Convenient · Effective",
  "Khám phá công cụ": "Explore tools",
  "Tra cứu văn bản": "Look up documents",
  "Công cụ nghiệp vụ": "Work tools",
  "Tất cả công cụ": "All tools",
  "Văn bản hướng dẫn": "Guidance documents",
  "Xử lý ngay trên máy của bạn": "Processed on your own computer",
  "Kích hoạt app bằng tài khoản đã duyệt":
    "Activate apps with an approved account",
  "Không chứa tài liệu mật": "No classified documents",
  "Xem văn bản": "View documents",
  "Đang tổng hợp": "Being compiled",
  "Nguyên tắc": "Principles",
  "Dùng ngay": "Use now",
  "Sắp có": "Coming soon",
  "Tải về máy": "Download",
  "Đang xây dựng": "Under construction",

  // ---- Lĩnh vực, công cụ ----
  "Hình sự": "Criminal",
  "Dân sự": "Civil",
  "Hành chính": "Administrative",
  "Thi hành án": "Judgment enforcement",
  "Dùng chung": "General",
  "Thi hành án hình sự": "Criminal judgment enforcement",
  "Thi hành án dân sự": "Civil judgment enforcement",
  "Khiếu nại, tố cáo": "Complaints and denunciations",
  "Văn bản Đảng": "Party documents",
  "Thực hành quyền công tố, kiểm sát điều tra, truy tố, xét xử": "Prosecution; supervision of investigation, indictment and trial",
  "Kiểm sát giải quyết vụ việc dân sự, hôn nhân gia đình, kinh doanh thương mại, lao động":
    "Supervision of civil, family, business, commercial and labor cases",
  "Kiểm sát giải quyết vụ án hành chính": "Supervision of administrative cases",
  "Kiểm sát tạm giữ, tạm giam, thi hành án hình sự và dân sự": "Supervision of custody, detention, criminal and civil enforcement",
  "Xử lý hồ sơ, văn bản, số liệu cho mọi khâu công tác": "Handling files, documents and figures for every stage of work",
  "Tách hồ sơ scan": "Scanned file splitter",
  "Chia file PDF scan thành từng văn bản, tự đặt tên và lập mục lục.":
    "Splits a scanned PDF into separate documents, names them and builds a table of contents.",
  "Tính thời hạn tố tụng": "Procedural deadline calculator",
  "Tính ngày kết thúc, số ngày tạm giam, trừ ngày tạm giữ; ra sẵn câu ghi vào lệnh.":
    "Calculates the end date and number of detention days, deducts custody days and drafts the order wording.",
  "Tính ngày kết thúc hoặc số ngày tạm giam, trừ ngày tạm giữ, ra sẵn câu ghi vào lệnh. Tính ngay trên trình duyệt, không gửi dữ liệu đi đâu.":
    "Calculate the end date or number of detention days, deduct custody days and get the order wording. Runs in your browser; no data is sent anywhere.",
  "Tính ngày kết thúc tạm giam": "Calculate the detention end date",
  "Tính số ngày tạm giam": "Calculate detention days",
  "Ngày bắt đầu": "Start date",
  "Ngày kết thúc": "End date",
  "Thời hạn tạm giam": "Detention period",
  "Trừ ngày tạm giữ": "Deduct custody days",
  "Tính ngày kết thúc": "Calculate end date",
  "Tính số ngày": "Calculate days",
  "Số ngày tạm giam": "Detention days",
  "Hạn chót đề nghị gia hạn": "Deadline to request an extension",
  "Câu ghi vào lệnh": "Order wording",
  "Thêm vào theo dõi": "Add to tracking",
  "Theo dõi bị can": "Detainee tracking",
  "Tuổi bị can": "Defendant's age",
  "Ngày sinh": "Date of birth",
  "Ngày phạm tội (nếu biết)": "Date of offence (if known)",
  "Tính tuổi đến ngày (để trống = hôm nay)": "Age as of (blank = today)",
  "Riêng tư theo từng tài khoản · cần đăng nhập": "Private to each account · sign-in required",
  "Xóa dòng chọn": "Delete selected row",
  "Xuất file sao lưu": "Export backup file",
  "Nhập file": "Import file",
  "Từ ngày": "From",
  "Đến ngày (hết hạn)": "To (expiry)",
  "Đăng nhập để dùng": "Sign in to use",
  "Khóa lại": "Lock",
  "Mở danh sách": "Open list",
  "Bắt đầu theo dõi": "Start tracking",
  "Danh sách đang được khóa. Nhập mật khẩu theo dõi để mở.": "The list is locked. Enter your tracking password to open it.",
  "Tôi đã ghi nhớ mật khẩu theo dõi": "I have memorised my tracking password",
  "Bị can": "Detainee",
  "Hết hạn": "Expires",
  "Còn lại": "Remaining",
  "Hạn đề nghị gia hạn": "Extension request deadline",
  "Thêm": "Add",
  "Kết quả": "Result",
  "Cách tính": "How it is calculated",
  "Thời hạn": "Period",
  "Tổng hợp hình phạt": "Sentence aggregation",
  "Tổng hợp hình phạt nhiều tội, nhiều bản án; trừ thời gian tạm giam.":
    "Aggregates sentences for multiple offences and judgments; deducts time in detention.",
  "Tính án phí, lệ phí": "Court fee calculator",
  "Án phí sơ thẩm, phúc thẩm, có và không có giá ngạch.": "First-instance and appeal fees, with or without a claim value.",
  "Tính thời hiệu": "Limitation period calculator",
  "Thời hiệu truy cứu TNHS, khởi kiện; hạn kháng cáo, kháng nghị.":
    "Limitation periods for prosecution and lawsuits; deadlines for appeals and protests.",
  "Mẫu văn bản": "Document templates",
  "Mẫu văn bản nghiệp vụ điền nhanh, xuất ra Word.": "Work document templates, filled in quickly and exported to Word.",
  "Chưa có công cụ cho lĩnh vực này.": "No tools for this field yet.",
  "Công cụ đang dùng và sắp có.": "Tools available now and coming soon.",

  // ---- Chuyển PDF sang Word ----
  "Chuyển PDF sang Word": "PDF to Word",
  "Chuyển PDF sang Word trực tuyến": "PDF to Word online",
  "Tải về · Dùng ngay": "Download · Use now",
  "Dùng ngay trên web": "Use on the web",
  "Tải app về máy": "Download the app",
  "Chuyển ngay trên web": "Convert on the web",
  "Mở trang chuyển trực tuyến": "Open the online converter",
  "Nên dùng cách nào?": "Which one to use?",
  "App tải về": "Desktop app",
  "Trên web": "On the web",
  "Trực tuyến": "Online",
  "1. Khóa AI (Google Gemini)": "1. AI key (Google Gemini)",
  "2. Chọn file": "2. Choose files",
  "3. Xác nhận": "3. Confirm",
  "Kiểm tra khóa": "Check key",
  "Nhớ khóa trên trình duyệt này": "Remember the key in this browser",
  "Chọn PDF scan hoặc ảnh": "Choose a scanned PDF or images",
  "Xác nhận tài liệu này KHÔNG phải tài liệu mật.": "Confirm this document is NOT classified.",
  "Tôi xác nhận tài liệu này không phải tài liệu mật": "I confirm this document is not classified",
  "Đọc tất cả bằng AI": "Read all with AI",
  "Dừng đọc": "Stop",
  "Tải Word": "Download Word",
  "Tải TXT": "Download TXT",
  "Đọc lại trang này": "Re-read this page",
  "Bỏ hết tô vàng": "Clear all highlights",
  "Ghi tên trang trước mỗi đoạn": "Label each section with its page",
  "Giữ tô vàng chữ chưa kiểm trong Word": "Keep unchecked highlights in Word",
  // ---- Trang công cụ Sơ đồ tư duy hồ sơ hình sự ----
  "Sơ đồ tư duy hồ sơ hình sự":
    "Criminal case mind maps",
  "Chuyển Cáo trạng, Kết luận điều tra thành sơ đồ XMind: nội dung, diễn biến, chứng cứ.":
    "Turns indictments and investigation conclusions into XMind maps: facts, sequence of events, evidence.",
  "Chuyển Cáo trạng, Kết luận điều tra thành sơ đồ XMind: nội dung, tố tụng, diễn biến hành vi, chứng cứ, nhận xét, đề xuất.":
    "Turns indictments and investigation conclusions into XMind maps: facts, procedure, sequence of events, evidence, assessment and proposals.",
  "Chọn Cáo trạng hoặc Kết luận điều tra, app cấu trúc hóa nội dung để bạn kiểm tra rồi dựng sơ đồ XMind trên máy.":
    "Choose an indictment or investigation conclusion; the app structures its content for you to review, then builds the XMind map on your computer.",
  "Mẫu chuẩn 3 sheet":
    "Standard 3-sheet map",
  "Tổng quát (nội dung, tố tụng, tài liệu chứng cứ, nhận xét đề xuất), Diễn biến hành vi theo thời gian → địa điểm → người → hành vi, Tổng hợp chứng cứ. Các sheet có liên kết qua lại.":
    "Overview (facts, procedure, evidence, assessment and proposals), Sequence of events by time → place → person → act, and Evidence summary. The sheets link to each other.",
  "Chọn sơ đồ theo từng vụ án":
    "Pick maps for each case",
  "Thêm sơ đồ từ thư viện 11 mẫu: hành vi phạm tội, đánh giá chứng cứ, nhóm tội danh, nhóm chủ thể, trích cứu lời khai, mâu thuẫn lời khai, so sánh chỉ ra vi phạm… hoặc dùng file mẫu XMind của bạn.":
    "Add maps from a library of 11 templates: criminal acts, evidence assessment, offence groups, actor groups, statement extracts, conflicting statements, comparison of violations… or use your own XMind template.",
  "Nhận xét, đề xuất đúng nguồn":
    "Assessment taken from the source",
  "Với Cáo trạng lấy quan điểm truy tố trong Cáo trạng; với Kết luận điều tra lấy đề nghị truy tố của cơ quan điều tra. Thiếu căn cứ thì đánh dấu cần kiểm tra, không tự lấp chỗ trống.":
    "For an indictment it uses the indictment's own charging decision; for an investigation conclusion, the investigators' recommendation. Missing grounds are flagged for checking, never filled in.",
  "Kiểm tra trước khi xuất":
    "Review before export",
  "Xem bản tóm tắt và sửa dữ liệu (CASE JSON) trước khi tạo file. Nhánh không có trong tài liệu để trống.":
    "Read the summary and edit the data (CASE JSON) before creating files. Branches not found in the document stay empty.",
  "Xuất XMind, Markdown, JSON":
    "Export to XMind, Markdown, JSON",
  "Gộp tất cả sơ đồ vào một file nhiều sheet, hoặc mỗi sơ đồ một file.":
    "All maps in one multi-sheet file, or one file per map.",
  "Chọn hoặc kéo tài liệu vào cửa sổ app: DOCX, PDF có lớp chữ, TXT, MD. PDF scan cần nhận dạng chữ trước.":
    "Choose or drag a document into the app: DOCX, PDF with a text layer, TXT, MD. Scanned PDFs need OCR first.",
  "Chọn Gemini hoặc OpenAI, dán khóa API của bạn, bấm":
    "Choose Gemini or OpenAI, paste your API key, press",
  "Test API & tải model":
    "Test API & load models",
  "rồi chọn model.":
    "and pick a model.",
  "Ở mục":
    "Under",
  "Sơ đồ cần tạo":
    "Maps to create",
  ", giữ mẫu chuẩn và/hoặc bấm":
    ", keep the standard map and/or press",
  "Chọn sơ đồ từ thư viện mẫu":
    "Choose maps from the template library",
  "để tick các sơ đồ cần dùng.":
    "to tick the maps you need.",
  "Phân tích hồ sơ":
    "Analyse file",
  ", xem kết quả tóm tắt, sửa nếu cần, rồi bấm":
    ", review the summary, edit if needed, then press",
  "Xuất":
    "Export",
  "App tự kiểm tra bản mới khi mở; bấm":
    "The app checks for new versions when it opens; press",
  "Kiểm tra cập nhật":
    "Check for updates",
  "để cài. Khóa API và thư mục kết quả được giữ nguyên.":
    "to install. Your API key and output folder are kept.",
  "Phần chữ của tài liệu được gửi tới nhà cung cấp AI bạn chọn (Google hoặc OpenAI) bằng khóa của bạn; trang web này không nhận hay lưu hồ sơ. Hãy":
    "The document's text is sent to the AI provider you choose (Google or OpenAI) with your own key; this website never receives or stores case files.",
  "ẩn danh tài liệu":
    "Anonymise the document",
  "trước khi phân tích và tuân thủ quy định bảo mật của đơn vị. Sơ đồ chỉ hỗ trợ hệ thống hóa; Kiểm sát viên cần đối chiếu lại với hồ sơ.":
    "before analysing it and follow your unit's security rules. The maps only help organise the file; the prosecutor must check them against the case file.",
  "Windows 10 hoặc 11, có Internet khi phân tích. Mở file kết quả cần phần mềm XMind.":
    "Windows 10 or 11, with Internet access while analysing. Opening the results requires XMind.",

  // ---- Trang công cụ Tách hồ sơ ----
  "Chia file PDF scan nhiều tài liệu thành từng văn bản, đặt tên theo tiêu đề, xếp theo ngày, lập mục lục.":
    "Splits a scanned multi-document PDF into individual documents, names them by title, sorts by date and builds a table of contents.",
  "Thả file PDF scan, nhấn Tách — app chia thành từng văn bản, đặt tên và lập mục lục.":
    "Drop in a scanned PDF and press Split: the app separates the documents, names them and builds a table of contents.",
  "App làm được gì": "What the app does",
  "Tự chia tài liệu": "Automatic splitting",
  "Nhận trang đầu của từng văn bản trong tập scan và cắt thành file riêng, giữ nguyên trang gốc.":
    "Detects the first page of each document in the scan and cuts it into a separate file, keeping the original pages.",
  "Đặt tên theo tiêu đề": "Named by title",
  "Tên file theo tiêu đề và ngày trên văn bản; lời khai có thêm họ tên người khai.":
    "File names follow the title and date on the document; statements also include the person's name.",
  "Xếp theo thời gian": "Sorted by date",
  "Đánh số thứ tự theo ngày; cùng tiêu đề, cùng ngày thì thêm (1), (2), (3).":
    "Numbered by date; documents with the same title and date get (1), (2), (3).",
  "Lập mục lục": "Table of contents",
  "Xuất kèm file mục lục Excel và file nén toàn bộ kết quả.": "Exports an Excel table of contents and a zip of all results.",
  "Xử lý bản scan khó": "Handles difficult scans",
  "Bỏ trang trắng, xoay trang ngược, chia bản scan A3 hai mặt thành trang A4.":
    "Removes blank pages, rotates upside-down pages, splits two-page A3 scans into A4 pages.",
  "Tách nhiều file một lúc": "Batch splitting",
  "Kéo thả nhiều file PDF, app tách lần lượt, mỗi file một thư mục kết quả.":
    "Drag in several PDFs; the app splits them one by one, each into its own result folder.",
  "Cách dùng": "How to use",
  "Tải app ở khung bên cạnh, bấm đúp file": "Download the app from the panel alongside, double-click",
  ". Không cần cài đặt.": ". No installation needed.",
  "Kéo file PDF scan vào cửa sổ app, nhấn": "Drag the scanned PDF into the app window and press",
  "Tách": "Split",
  ". Mỗi trang mất khoảng 3 giây.": ". Each page takes about 3 seconds.",
  "Xem bảng kết quả:": "Review the results table:",
  "ô vàng": "yellow cells",
  "là chỗ app chưa chắc chắn, gõ để sửa hoặc nhấn": "are where the app is unsure; type to correct or press",
  "Đúng rồi": "Correct",
  "Chia sai trang thì mở": "If pages were split wrongly, open",
  ", bấm cây kéo giữa hai trang để cắt hoặc gộp, rồi tách lại.":
    ", click the scissors between two pages to cut or join, then split again.",
  "App tự kiểm tra bản mới trong": "The app checks for new versions under",
  "Cài đặt → Cập nhật app": "Settings → Update app",
  "; cài đặt và kết quả cũ được giữ nguyên.": "; settings and earlier results are kept.",
  "Lưu ý khi sử dụng": "Notes on use",
  "App xử lý hồ sơ": "The app processes files",
  "ngay trên máy tính của bạn": "right on your computer",
  "; trang web này không nhận hay lưu file hồ sơ. Một số chức năng nâng cao là tùy chọn, mặc định tắt và chỉ hoạt động khi bạn tự cài đặt. Khi dùng với hồ sơ thật, hãy tuân thủ quy định về bảo mật của đơn vị.":
    "; this website never receives or stores case files. Some advanced features are optional, off by default and only work once you set them up. When using real case files, follow your unit's security rules.",
  "Yêu cầu máy": "System requirements",
  "Windows 10 hoặc 11, có trình duyệt Edge hoặc Chrome (Windows có sẵn Edge). Không cần quyền quản trị máy.":
    "Windows 10 or 11 with Edge or Chrome (Windows includes Edge). No administrator rights needed.",
  "Cần hỗ trợ?": "Need help?",
  "hướng dẫn chung": "general guide",
  "hoặc liên hệ người quản trị trang.": "or contact the site administrator.",

  // ---- Tải app ----
  "Chưa có bản cài.": "No installer yet.",
  "Mở app lần đầu cần kích hoạt bằng tài khoản đã được duyệt, tối đa 2 máy mỗi tài khoản.":
    "On first launch the app must be activated with an approved account, on up to 2 computers per account.",
  "Lấy mã kích hoạt": "Get an activation code",
  "Kích hoạt app trên máy tính": "Activate desktop apps",
  "Mở app lần đầu thì đăng nhập bằng email, mật khẩu của tài khoản này. Bạn đăng nhập web bằng Google thì lấy mã kích hoạt dưới đây rồi dán vào app. Mỗi tài khoản dùng tối đa 2 máy.":
    "On first launch, sign in with this account's email and password. If you use Google to sign in here, get an activation code below and paste it into the app. Each account can use up to 2 computers.",
  "Mã dùng một lần, hết hạn sau 10 phút.": "Single-use code, expires in 10 minutes.",
  "Đang lấy mã…": "Getting code…",
  "Máy đã kích hoạt:": "Activated computers:",
  "Đổi máy hoặc cài lại Windows mà hết lượt: liên hệ người quản trị để gỡ máy cũ.":
    "Changed computers or reinstalled Windows and out of slots? Ask the administrator to remove an old computer.",
  "Gỡ máy": "Remove",
  "Đã kích hoạt app": "Activated an app",
  "Máy đang dùng": "Computers in use",
  "Nhật ký": "Activity log",
  "Chưa có máy nào kích hoạt.": "No activated computers yet.",
  "Chưa có việc nào được ghi.": "Nothing logged yet.",
  "Chưa kích hoạt máy nào": "No computer activated",
  "File app chép sang máy khác không dùng được nếu chưa kích hoạt: mở lần đầu phải đăng nhập bằng tài khoản đã được duyệt (email, mật khẩu hoặc mã kích hoạt lấy ở trang Tài khoản), mỗi tài khoản tối đa 2 máy. Mời đồng nghiệp tự đăng ký tài khoản.":
    "A copied app file does not work until activated: the first launch requires signing in with an approved account (email and password, or an activation code from the Account page), on up to 2 computers per account. Invite colleagues to register their own account.",
  "App có cần mạng không?": "Do the apps need the internet?",
  "App kiểm tra tài khoản mỗi lần mở. Không có mạng vẫn dùng được trong 7 ngày kể từ lần kiểm tra gần nhất.":
    "Apps check your account at each launch. Without a connection they keep working for 7 days after the last check.",
  "Khi bạn kích hoạt app trên máy tính, trang lưu mã nhận diện máy (đã băm), tên máy và tên người dùng Windows, app và phiên bản đang dùng, ngày kích hoạt và lần mở gần nhất, để giới hạn số máy của mỗi tài khoản. App chỉ gửi các thông tin này, không gửi hồ sơ.":
    "When you activate a desktop app, the site stores a hashed machine identifier, the computer name and Windows user name, the app and version in use, the activation date and last launch, to limit the number of computers per account. Apps send only this information, never case files.",
  "Đăng nhập để tải": "Sign in to download",
  "đang chờ duyệt. Được duyệt xong sẽ kích hoạt được app.":
    "is awaiting approval. You can activate the apps once approved.",
  "Đang đăng nhập:": "Signed in as:",
  "Đổi tài khoản": "Switch account",
  "Tải app": "Download app",
  "Phiên bản": "Version",
  "Ngày phát hành": "Release date",
  "Dung lượng": "Size",
  "Hệ điều hành": "Operating system",
  "Tải về": "Download",

  // ---- Đăng nhập, tài khoản ----
  "Tạo tài khoản": "Create account",
  "Tạo tài khoản bằng email, hoặc dùng tài khoản Google sẵn có": "Create an account with email, or use your Google account",
  "Tài khoản được duyệt: dùng app, xem văn bản nội bộ":
    "Approved accounts: use the apps, view internal documents",
  "Văn bản công khai xem tự do, không cần đăng nhập": "Public documents are open to everyone, no sign-in needed",
  "Hồ sơ xử lý trên máy của bạn, không đưa lên trang": "Case files are processed on your computer, never uploaded",
  "Trang cá nhân, không phải trang thông tin chính thức của Viện kiểm sát nhân dân.":
    "A personal site, not an official website of the People's Procuracy.",
  "Khi đăng ký, đăng nhập, bạn đồng ý với": "By registering or signing in, you agree to the",
  "chính sách bảo vệ dữ liệu": "data protection policy",
  ". Mật khẩu chỉ lưu dạng mã băm, người quản trị cũng không xem được. Lượt tải khi đang đăng nhập được ghi lại kèm họ tên, email.":
    ". Passwords are stored only as hashes; not even the administrator can read them. Downloads made while signed in are logged with your name and email.",
  "Email": "Email",
  "Mật khẩu": "Password",
  "Quên mật khẩu?": "Forgot password?",
  "Quên mật khẩu": "Forgot password",
  "hoặc": "or",
  "Tài khoản cần người quản trị duyệt mới kích hoạt được app và xem văn bản nội bộ. Văn bản công khai xem tự do, không cần tài khoản.":
    "Accounts need administrator approval to activate apps and view internal documents. Public documents are open to everyone without an account.",
  "Họ tên": "Full name",
  "Đơn vị công tác": "Workplace",
  "Chức vụ": "Position",
  "Điện thoại": "Phone",
  "Nhập lại mật khẩu": "Repeat password",
  "hoặc đăng ký bằng Google (điền họ tên, đơn vị ở trên trước)": "or register with Google (fill in your name and workplace above first)",
  "Email đã đăng ký": "Registered email",
  "Nếu email đã đăng ký, mã 6 số vừa được gửi tới hộp thư (kiểm tra cả thư rác).":
    "If this email is registered, a 6-digit code has been sent to it (check your spam folder too).",
  "Mã 6 số": "6-digit code",
  "Mật khẩu mới": "New password",
  "Nhập lại": "Repeat",
  "Quay lại đăng nhập": "Back to sign in",
  "Tài khoản đang chờ duyệt": "Account awaiting approval",
  "Đã nhận đăng ký của": "Registration received for",
  "Xem văn bản công khai": "View public documents",
  "Đang đăng nhập…": "Signing in…",
  "Đang đăng nhập bằng Google…": "Signing in with Google…",
  "Hai lần nhập mật khẩu không khớp.": "The two passwords do not match.",
  "Kiểm sát viên, Kiểm tra viên…": "Prosecutor, inspector…",
  "Đang gửi…": "Sending…",
  "Không gửi được mã.": "Could not send the code.",
  "Không đặt lại được mật khẩu.": "Could not reset the password.",
  "Đang xử lý…": "Processing…",
  "Gửi mã qua email": "Email me a code",
  "Đặt mật khẩu mới": "Set new password",
  "Đang kiểm tra…": "Checking…",
  "Kiểm tra lại": "Check again",
  "Tiếp tục với Google (thử trên máy)": "Continue with Google (local test)",
  "Trang chưa được cấu hình đăng nhập Google.": "Google sign-in is not configured on this site.",
  "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.": "Cannot reach the server. Check your connection and try again.",
  "Không đăng nhập được bằng Google.": "Could not sign in with Google.",
  "Không đăng nhập được.": "Could not sign in.",
  "Không đăng ký được.": "Could not register.",
  "Email hoặc mật khẩu không đúng.": "Incorrect email or password.",
  "Đang tải…": "Loading…",
  "Trạng thái": "Status",
  "Đăng nhập bằng": "Signed in with",
  "Phiên đăng nhập": "Session",
  "không hết hạn trên trình duyệt này; máy dùng chung nhớ bấm Đăng xuất":
    "does not expire in this browser; on shared computers remember to sign out",
  "Duyệt tài khoản đăng ký mới, tải văn bản nội bộ lên máy chủ.": "Approve new accounts and upload internal documents to the server.",
  "Vào trang Quản trị": "Go to Admin",
  "Xem công cụ": "View tools",
  "Bạn đã có thể kích hoạt mọi app và xem văn bản nội bộ.":
    "You can now activate every app and view internal documents.",

  // ---- Quản trị ----
  "Tải lại": "Reload",
  "Duyệt hoặc từ chối thì người đăng ký nhận email báo ngay. Tài khoản đã duyệt dùng không hết hạn; khóa thì mất quyền ngay ở lần mở trang sau.":
    "Approving or rejecting emails the applicant immediately. Approved accounts never expire; locked accounts lose access the next time they open the site.",
  "Không có tài khoản nào.": "No accounts.",
  "Chưa ghi đơn vị": "No workplace given",
  "Duyệt": "Approve",
  "Từ chối": "Reject",
  "Khóa": "Lock",
  "Mở khóa": "Unlock",
  "Đã duyệt": "Approved",
  "Chờ duyệt": "Pending",
  "Từ chối, khóa": "Rejected, locked",
  "Tất cả": "All",
  "Quản trị viên": "Administrator",
  "Không tải được danh sách.": "Could not load the list.",
  "Không cập nhật được.": "Could not update.",
  "Tìm tên, email, đơn vị…": "Search name, email, workplace…",
  "(chưa có tên)": "(no name)",
  "Văn bản nội bộ": "Internal documents",
  "Trên máy chủ": "On server",
  "Tải file lên": "Upload file",
  "Chưa có": "Not yet",
  "Tệp quá 15 MB.": "File is larger than 15 MB.",
  "Đang tải lên…": "Uploading…",
  "Đã tải lên.": "Uploaded.",
  "Lỗi.": "Error.",

  // ---- Văn bản ----
  "Văn bản pháp luật và hướng dẫn nghiệp vụ theo lĩnh vực: hình sự, dân sự, thi hành án, khiếu nại tố cáo, văn bản Đảng.":
    "Legal documents and professional guidance by field: criminal, civil, enforcement, complaints and denunciations, Party documents.",
  "Luật, thông tư, giải đáp nghiệp vụ — tìm trong cả nội dung, đọc toàn văn ngay trên web.":
    "Laws, circulars and professional Q&A — full-text search, read the whole text right on the site.",
  "Danh mục do người quản trị tổng hợp để tham khảo và đang được bổ sung dần. Trước khi áp dụng, hãy đối chiếu bản gốc và tình trạng hiệu lực trên cổng thông tin của cơ quan ban hành.":
    "This list is compiled by the administrator for reference and is being expanded. Before applying a document, check the original and its legal status on the issuing agency's portal.",
  "Tìm kiếm": "Search",
  "Tìm văn bản": "Search documents",
  "Nhập số hiệu, tên văn bản, người ký hoặc nội dung cần tìm (gõ không dấu cũng được)…":
    "Enter a number, title, signer or any text to find (Vietnamese without accents works too)…",
  "Mục này đang được tổng hợp, sẽ cập nhật trong thời gian tới.": "This section is being compiled and will be updated soon.",
  "Văn bản đã lưu": "Saved documents",
  "Bỏ lọc": "Clear filters",
  "Chưa lưu văn bản nào. Bấm ☆ Lưu ở văn bản cần dùng lại để đưa vào đây.":
    "No saved documents yet. Click ☆ Save on a document to keep it here.",
  "Đề xuất văn bản": "Suggest a document",
  "Lọc kết quả": "Filter results",
  "Xóa tìm kiếm": "Clear search",
  "đề xuất văn bản còn thiếu": "suggest a missing document",
  "Đang tìm…": "Searching…",
  "Nội bộ": "Internal",
  "Xem toàn văn": "Read full text",
  "Nội dung chính": "Key content",
  "Kho văn bản": "Document library",
  "Có toàn văn": "Full text available",
  "Lĩnh vực": "Field",
  "Văn bản mới cập nhật": "Recently added",
  "Đề xuất đăng văn bản": "Suggest a document",
  "Văn bản hữu ích chưa có trên trang? Gửi để bổ sung.": "A useful document missing from the site? Send it in.",
  "Văn bản hữu ích chưa có trên trang? Gửi để người quản trị xem xét đăng.":
    "A useful document missing from the site? Send it for the administrator to consider.",
  "Cơ quan ban hành": "Issuing body",
  "Loại văn bản": "Document type",
  "· đang tải nội dung toàn văn…": "· loading full text…",
  "Đã lưu": "Saved",
  "Lưu": "Save",
  "Thu gọn": "Collapse",
  "Luật, Bộ luật": "Laws, Codes",
  "Thông tư, TTLT": "Circulars, joint circulars",
  "Văn bản hướng dẫn, giải đáp": "Guidance, Q&A",
  "TBRKN": "Lessons-learned notices",
  "Án lệ": "Case precedents",
  "Liên ngành Ninh Bình": "Ninh Bình inter-agency",
  "CNTT": "IT",
  "VB khác": "Other",
  "Quốc hội, UBTVQH": "National Assembly, Standing Committee",
  "Chính phủ": "Government",
  "Liên ngành trung ương": "Central inter-agency",
  "Hội đồng Thẩm phán TANDTC": "Supreme Court Judicial Council",
  "Tòa án nhân dân tối cao": "Supreme People's Court",
  "Viện kiểm sát nhân dân tối cao": "Supreme People's Procuracy",
  "Bộ, ngành khác": "Other ministries",
  "Ngành, liên ngành địa phương": "Local agencies",
  "Bộ luật": "Code",
  "Luật": "Law",
  "Nghị quyết Quốc hội, UBTVQH": "National Assembly resolution",
  "Nghị định": "Decree",
  "Thông tư liên tịch": "Joint circular",
  "Thông tư": "Circular",
  "Nghị quyết HĐTP": "Judicial Council resolution",
  "Giải đáp, công văn": "Q&A, official letter",
  "Quy chế, quyết định": "Regulation, decision",
  "Còn hiệu lực": "In force",
  "Đã được sửa đổi": "Amended",
  "Hết hiệu lực": "No longer in force",
  "Văn bản không có hoặc đã được gỡ.": "The document does not exist or has been removed.",
  "Về danh mục văn bản": "Back to documents",
  "Số hiệu": "Number",
  "Người ký": "Signed by",
  "Hiệu lực": "Status",
  "Nguồn bản gốc": "Source",
  "Văn bản liên quan": "Related documents",
  "Mở toàn màn hình": "Open full screen",
  "Mở văn bản": "Open document",
  "Gửi đề xuất": "Send suggestion",
  "Không tìm thấy văn bản": "Document not found",
  "Ngày ban hành": "Issued",
  "Năm": "Year",
  "đang cập nhật": "being updated",
  "Đang tải văn bản từ máy chủ…": "Loading the document from the server…",
  "Tải văn bản": "Download document",
  "Không lấy được văn bản.": "Could not fetch the document.",
  "Tài khoản của bạn đang chờ duyệt. Được duyệt xong sẽ xem và tải được văn bản này.":
    "Your account is awaiting approval. Once approved you can view and download this document.",
  "Chỉ tài khoản đã được duyệt mới xem và tải được văn bản này.": "Only approved accounts can view and download this document.",

  // ---- Đề xuất ----
  "Đăng nhập để gửi đề xuất": "Sign in to send a suggestion",
  "Đề xuất được gửi kèm họ tên, email Google của bạn để người quản trị liên hệ khi cần.":
    "Suggestions are sent with your name and Google email so the administrator can contact you if needed.",
  "Gửi đề xuất khác": "Send another suggestion",
  "Tên tài liệu": "Document title",
  "Số hiệu (nếu có)": "Number (if any)",
  "Khác": "Other",
  "Link xem tài liệu (nếu có)": "Link to the document (if any)",
  "Tệp văn bản (nếu không có link)": "Document file (if there is no link)",
  "PDF, Word hoặc ảnh chụp, tối đa 10 MB. Tệp được gửi thẳng vào email người quản trị, không đăng công khai.":
    "PDF, Word or photo, up to 10 MB. The file goes straight to the administrator's email and is not published.",
  "Tôi xác nhận tệp": "I confirm the file",
  "không chứa bí mật nhà nước": "contains no state secrets",
  "(không có dấu Mật, Tối mật, Tuyệt mật) và không phải hồ sơ vụ án.":
    "(no Confidential, Secret or Top Secret marking) and is not a case file.",
  "Ghi chú": "Notes",
  "Chưa gửi được. Vui lòng thử lại sau.": "Not sent. Please try again later.",
  "Gửi với tên": "Sending as",
  "chính sách dữ liệu": "data policy",
  "Tệp lớn hơn 10 MB. Vui lòng nén lại hoặc gửi link.": "The file is larger than 10 MB. Please compress it or send a link.",
  "Tài liệu dùng vào việc gì, ai ban hành, có file ở đâu…": "What the document is for, who issued it, where to find the file…",

  // ---- Giới thiệu ----
  "Công cụ nhỏ cho những việc lặp đi lặp lại trong công tác kiểm sát.": "Small tools for the repetitive parts of procuracy work.",
  "Vì sao có trang này": "Why this site exists",
  "Tách hồ sơ scan, tính thời hạn, tổng hợp hình phạt, soạn văn bản theo mẫu — những việc tốn thời gian mà không cần chuyên môn. Công cụ ở đây làm thay phần đó, được dùng thử trong công việc thực tế trước khi chia sẻ.":
    "Splitting scanned files, calculating deadlines, aggregating sentences, drafting from templates — time-consuming work that needs no expertise. The tools here take that over, and each is tried in real work before being shared.",
  "Người thực hiện": "Author",
  "Lưu ý": "Note",
  "không phải trang thông tin chính thức của Viện kiểm sát nhân dân": "is not an official website of the People's Procuracy",
  ". Kết quả do công cụ tạo ra chỉ để hỗ trợ; người dùng tự kiểm tra và chịu trách nhiệm với văn bản, số liệu của mình.":
    ". Tool output is for assistance only; users check and remain responsible for their own documents and figures.",
  "Xem thêm": "See also",

  // ---- Hướng dẫn ----
  "Hướng dẫn sử dụng": "User guide",
  "Đăng nhập, tải và kích hoạt app, và tạo khóa API khi cần dùng chức năng AI.":
    "Signing in, downloading and activating apps, and creating an API key for AI features.",
  "1. Đăng nhập": "1. Sign in",
  ": điền họ tên, đơn vị, email, mật khẩu, hoặc bấm": ": fill in your name, workplace, email and password, or click",
  "Tiếp tục với Google": "Continue with Google",
  ". Người quản trị duyệt xong sẽ có email báo; từ đó đăng nhập dùng không hết hạn trên trình duyệt đó. Quên mật khẩu thì bấm":
    ". You get an email once the administrator approves you; from then on your sign-in does not expire in that browser. If you forget your password, click",
  "để nhận mã qua email.": "to receive a code by email.",
  "2. Dùng công cụ": "2. Using tools",
  "Công cụ dùng ngay": "Online tools",
  "chạy trong trình duyệt; dữ liệu bạn nhập không gửi lên trang.": "run in your browser; what you enter is not sent to the site.",
  "Công cụ tải về máy": "Downloadable tools",
  "là app Windows. Bấm":
    "are Windows apps. Click",
  "ở trang của công cụ; mở app lần đầu thì kích hoạt bằng tài khoản đã được duyệt. App có sẵn chức năng tự cập nhật nên thường chỉ cần tải một lần.":
    "on the tool's page; on first launch, activate it with an approved account. Apps update themselves, so you usually download only once.",
  "3. Tạo khóa API cho chức năng AI": "3. Creating an API key for AI features",
  "Một số công cụ có chức năng nâng cao dùng AI (ví dụ đọc chữ viết tay). Chức năng này":
    "Some tools have advanced AI features (for example reading handwriting). These are",
  "tắt sẵn": "off by default",
  "; muốn dùng thì bạn tạo một khóa API (một dãy ký tự bí mật) rồi dán vào phần":
    "; to use them, create an API key (a secret string) and paste it into the",
  "Cài đặt": "Settings",
  "của công cụ. Không có khóa, công cụ vẫn chạy bình thường.": "of the tool. Without a key, the tool still works normally.",
  "Khóa Gemini (Google)": "Gemini key (Google)",
  "Công cụ Tách hồ sơ scan dùng loại khóa này. Có gói miễn phí, giới hạn số lượt dùng mỗi ngày.":
    "The scanned file splitter uses this kind of key. There is a free tier with a daily usage limit.",
  "Lần đầu vào, đọc và đồng ý điều khoản của Google AI Studio.": "On your first visit, read and accept the Google AI Studio terms.",
  "Bấm": "Click",
  "(Tạo khóa API). Nếu được hỏi chọn dự án, chọn dự án có sẵn hoặc để Google tạo dự án mới.":
    "(Create API key). If asked for a project, pick an existing one or let Google create a new one.",
  "Khóa hiện ra, thường bắt đầu bằng": "The key appears, usually starting with",
  ". Bấm biểu tượng sao chép.": ". Click the copy icon.",
  "Mở công cụ, vào": "Open the tool, go to",
  ", dán khóa vào ô khóa Gemini và lưu.": ", paste the key into the Gemini key field and save.",
  "Muốn dùng nhiều hơn hạn mức miễn phí: trong AI Studio chọn": "To go beyond the free quota: in AI Studio choose",
  "để gắn thẻ thanh toán cho dự án; khi đó tính phí theo lượng dùng.":
    "to add a payment card to the project; usage is then billed.",
  "Khóa ChatGPT (OpenAI)": "ChatGPT key (OpenAI)",
  "Dành cho công cụ có hỗ trợ ChatGPT. Lưu ý: khóa API": "For tools that support ChatGPT. Note: API keys are",
  "tính phí riêng": "billed separately",
  ", không đi kèm gói ChatGPT Plus, và phải nạp tiền trước mới dùng được.":
    ", not included in ChatGPT Plus, and require prepaid credit before use.",
  "Vào": "Go to",
  ", thêm phương thức thanh toán và nạp số tiền tối thiểu.": ", add a payment method and top up the minimum amount.",
  ", bấm": ", click",
  ", đặt tên dễ nhớ (ví dụ tên công cụ), bấm tạo.": ", give it a memorable name (such as the tool's name) and create it.",
  "Chép khóa ngay (bắt đầu bằng": "Copy the key straight away (it starts with",
  "). Khóa": "). The key is",
  "chỉ hiện một lần": "shown only once",
  "; nếu quên, phải tạo khóa mới.": "; if you lose it, create a new one.",
  "Mở công cụ, vào Cài đặt, dán khóa và lưu.": "Open the tool, go to Settings, paste the key and save.",
  "Giữ khóa an toàn": "Keep your key safe",
  "Khóa như mật khẩu: không gửi qua tin nhắn, email, không chụp màn hình chia sẻ.":
    "Treat the key like a password: don't send it by message or email, and don't share screenshots of it.",
  "Mỗi người tự tạo khóa của mình, không dùng chung.": "Everyone creates their own key; don't share keys.",
  "Nghi bị lộ thì vào trang tạo khóa, xóa khóa cũ và tạo khóa mới.":
    "If you suspect a leak, go to the key page, delete the old key and create a new one.",
  "Chỉ bật AI khi cần và tuân thủ quy định bảo mật của đơn vị.": "Turn AI on only when needed and follow your unit's security rules.",
  "Câu hỏi thường gặp": "Frequently asked questions",
  "Tải về bị Windows cảnh báo?": "Windows warns about the download?",
  "App chưa ký số nên Windows SmartScreen có thể hiện cảnh báo lần đầu mở. Chọn":
    "The app is not code-signed, so Windows SmartScreen may warn the first time you open it. Choose",
  "Có được chia sẻ file app cho người khác?": "Can I share the app file with others?",
  "Có được tải hồ sơ lên trang?": "Can I upload case files to the site?",
  "Không. Trang không nhận file hồ sơ. Tuyệt đối không đăng tài liệu mật hay hồ sơ vụ án lên bất kỳ đâu trên trang.":
    "No. The site does not accept case files. Never post classified documents or case files anywhere on the site.",

  // ---- Chính sách ----
  "Trang thu thập những gì, dùng vào việc gì, và cách yêu cầu xóa.": "What the site collects, what it is used for, and how to request deletion.",
  "Dữ liệu được lưu": "Data stored",
  "Khi bạn tạo tài khoản, trang lưu họ tên, đơn vị, chức vụ, số điện thoại (nếu điền), email và trạng thái duyệt. Mật khẩu chỉ lưu dạng mã băm một chiều: không ai đọc lại được, kể cả người quản trị. Khi đăng nhập bằng Google, trang nhận họ tên và email do Google xác nhận. Trình duyệt của bạn giữ một vé đăng nhập đến khi bấm Đăng xuất. Khi bạn đang đăng nhập mà tải một công cụ, trang ghi lại:":
    "When you create an account, the site stores your name, workplace, position, phone number (if given), email and approval status. Passwords are stored only as one-way hashes that nobody can read back, including the administrator. When you sign in with Google, the site receives the name and email Google confirms. Your browser keeps a sign-in token until you sign out. When you download a tool while signed in, the site records:",
  "họ tên và địa chỉ email;": "your name and email address;",
  "công cụ, phiên bản và thời điểm tải.": "the tool, version and time of download.",
  "Khi bạn gửi đề xuất tài liệu, trang ghi lại họ tên, email và nội dung đề xuất để người quản trị xem xét và liên hệ khi cần. Tệp bạn đính kèm được gửi thẳng vào email của người quản trị, không lưu trên trang. Không gửi tài liệu chứa bí mật nhà nước hoặc hồ sơ vụ án.":
    "When you suggest a document, the site records your name, email and suggestion so the administrator can review it and contact you. Attached files go straight to the administrator's email and are not stored on the site. Do not send state secrets or case files.",
  "không": "does not",
  "nhận mật khẩu Google của bạn, không đọc thư, danh bạ hay tệp trong tài khoản Google, và không nhận file hồ sơ. Các công cụ xử lý hồ sơ chạy trên máy của bạn.":
    "receive your Google password, read your mail, contacts or files, or receive case files. Tools that process case files run on your computer.",
  "Mục đích": "Purpose",
  "biết ai đang dùng công cụ nào để hỗ trợ khi có lỗi;": "knowing who uses which tool, to help when something goes wrong;",
  "theo dõi việc phát hành công cụ;": "tracking tool releases;",
  "liên hệ khi có bản cập nhật quan trọng hoặc lỗi cần báo.": "contacting you about important updates or bugs.",
  "Dữ liệu không được bán, không chia sẻ cho bên thứ ba, không dùng để quảng cáo.":
    "Data is never sold, shared with third parties or used for advertising.",
  "Nơi lưu và người được xem": "Where it is stored and who can see it",
  "Yêu cầu xóa dữ liệu": "Requesting deletion",
  "Bạn có thể yêu cầu xóa tài khoản và toàn bộ lượt tải gắn với email của mình bất cứ lúc nào bằng cách liên hệ người quản trị trang. Dữ liệu được xóa trong vòng 7 ngày kể từ khi nhận yêu cầu. Bạn cũng có thể gỡ quyền truy cập của trang trong phần cài đặt bảo mật của tài khoản Google.":
    "You can ask for your account and all downloads linked to your email to be deleted at any time by contacting the site administrator. Data is deleted within 7 days of the request. You can also remove the site's access in your Google account's security settings.",
  "Căn cứ": "Legal basis",
  "Chính sách này được xây dựng theo quy định của pháp luật Việt Nam về bảo vệ dữ liệu cá nhân. Khi đăng nhập, bạn đồng ý cho trang xử lý các dữ liệu nêu trên cho các mục đích nêu trên.":
    "This policy follows Vietnamese law on personal data protection. By signing in, you agree to the site processing the data above for the purposes above.",

  // ---- Trang lỗi ----
  "Không tìm thấy trang": "Page not found",
  "Trang bạn tìm không tồn tại hoặc bạn không có quyền xem.": "The page does not exist or you do not have permission to view it.",
  "Về trang chủ": "Back to home",

  // ---- Bổ sung ----
  "KSV Tools, về trang chủ": "KSV Tools, home",
  "Cần tài khoản đã được duyệt.": "Requires an approved account.",
  "văn bản": "documents",
  "Mở": "Open",
  "Tài khoản, lượt tải và đề xuất được ghi vào một bảng tính Google Sheets riêng của người quản trị trang (":
    "Accounts, downloads and suggestions are recorded in a private Google Sheets spreadsheet belonging to the site administrator (",
  "). Chỉ người quản trị xem được.": "). Only the administrator can see it.",
  "Đây là trang cá nhân chia sẻ công cụ giữa các đồng nghiệp,": "This is a personal site sharing tools among colleagues and",
  "Ảnh ở trang chủ, trang Giới thiệu, Văn bản và Đăng nhập do": "Photos on the Home, About, Documents and Sign-in pages are provided by",
  "và người thực hiện cung cấp. Các ảnh minh họa khác lấy từ": "and the author. Other illustrations come from",
  "(miễn phí bản quyền).": "(royalty-free).",
  "Văn bản công khai xem tự do. Muốn dùng app tải về máy và xem văn bản nội bộ, vào":
    "Public documents are open to everyone. To use the desktop apps and view internal documents, go to",
  "và đăng nhập bằng tài khoản Google.": "and sign in with your Google account.",
  "và đăng nhập (dùng được tài khoản ChatGPT sẵn có).": "and sign in (your existing ChatGPT account works).",
  "nếu bạn tải từ trang này.": "if you downloaded it from this site.",
  "Mở ở trang Văn bản": "Open in Documents",
  "Chưa lưu văn bản nào. Ở trang": "No saved documents yet. On the",
  ", bấm ☆ Lưu ở văn bản hay dùng để đưa vào đây; danh sách đi theo tài khoản, đăng nhập máy khác vẫn thấy.":
    "page, click ☆ Save on documents you use often to keep them here; the list follows your account, so it appears on other devices too.",
  "Lọc theo tên, số hiệu…": "Filter by title, number…",
  "Xem": "View",
  "Bỏ lưu": "Unsave",
  "Không có văn bản khớp.": "No matching documents.",
  // ---- Ủng hộ tác giả ----
  "Ủng hộ": "Support",
  "Ủng hộ tác giả": "Support the author",
  "Mọi công cụ trên trang đều miễn phí. Nếu thấy hữu ích, anh chị có thể ủng hộ để tác giả có thêm động lực làm tiếp.": "All tools here are free. If you find them useful, you can support the author to keep the work going.",
  "Quét mã VietQR · Napas 247": "Scan VietQR · Napas 247",
  "Dùng được với mọi app ngân hàng và ví điện tử.": "Works with any banking app or e-wallet.",
  "Thông tin chuyển khoản": "Bank transfer details",
  "Nếu không tiện quét mã, anh chị chuyển khoản theo thông tin dưới đây.": "If you cannot scan the code, transfer using the details below.",
  "Ngân hàng": "Bank",
  "Số tài khoản": "Account number",
  "Chủ tài khoản": "Account holder",
  "Nội dung chuyển khoản (gợi ý)": "Transfer note (suggested)",
  "Sao chép": "Copy",
  "Đã chép": "Copied",
  "Thông tin ủng hộ đang được cập nhật.": "Support details are being updated.",
  // ---- Trang công cụ Cảnh sát chính tả ----
  "Cảnh sát chính tả": "Spelling Police",
  "Soát chính tả, chuẩn hóa và kiểm tra thể thức văn bản Word theo Nghị định 30/2020.": "Spell-check, standardise and check the layout of Word documents under Decree 30/2020.",
  "Thả file Word, xem trước rồi bấm chuẩn hóa — app soát chính tả và chỉnh thể thức theo Nghị định 30.": "Drop a Word file, preview and standardise \u2014 the app spell-checks and fixes the layout under Decree 30.",
  "Soát chính tả trên máy": "Offline spell-check",
  "Bắt cụm từ hay viết sai, lỗi dấu câu; chọn chỗ cần sửa rồi mới sửa. Thêm từ đúng vào từ điển riêng.": "Finds common misspellings and punctuation errors; you choose what to fix. Add correct words to your own dictionary.",
  "Chuẩn hóa văn bản": "Document standardising",
  "Khổ giấy A4, lề, phông Times New Roman, đoạn văn, khoảng cách; đổi phông cũ TCVN3, VNI sang Unicode.": "A4 paper, margins, Times New Roman, paragraphs and spacing; converts legacy TCVN3 and VNI fonts to Unicode.",
  "Tự sửa thể thức": "Automatic layout fixes",
  "Sửa cỡ chữ, đường kẻ ngang của quốc hiệu, tên cơ quan, số ký hiệu, trích yếu, nơi nhận; đậm, nghiêng chỉ đổi khi bạn bật.": "Fixes font size and rules of the national title, agency name, number, subject and recipients; bold and italic change only if you turn that on.",
  "Kiểm tra theo Nghị định 30": "Decree 30 check",
  "Liệt kê chỗ còn phải sửa tay: số trang, căn cứ, tiêu đề điều khoản, phụ lục, dấu khẩn, phạm vi lưu hành.": "Lists what still needs manual work: page numbers, legal bases, article headings, appendices, urgency and circulation marks.",
  "Giữ nguyên file gốc": "Original file untouched",
  "Kết quả lưu thành file mới trong thư mục output cạnh app.": "Results are saved as a new file in the output folder next to the app.",
  "Soát thêm bằng AI (tùy chọn)": "AI check (optional)",
  "Dùng khóa Google Gemini của bạn, app hỏi xác nhận trước khi gửi văn bản.": "Uses your own Google Gemini key; the app asks for confirmation before sending the text.",
};
