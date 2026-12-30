/**
 * Kho kiến thức của Trợ lý KSV (giai đoạn 1: tra cứu, không dùng AI).
 *
 * Mỗi mục gồm:
 *  - q: câu hỏi mẫu (hiện ở nút gợi ý);
 *  - keys: cụm từ người dùng hay gõ (viết có dấu hay không đều được, bộ tìm tự bỏ dấu);
 *  - a: câu trả lời. Dòng bắt đầu bằng "- " thành gạch đầu dòng, **chữ** thành chữ đậm;
 *  - links: nút đi tới trang liên quan;
 *  - pages: trang mà mục này hay được hỏi (đầu đường dẫn), để gợi ý đúng chỗ.
 *
 * Thêm câu hỏi: xem Sheet "Hỏi trợ lý" (những câu trợ lý chưa trả lời được) rồi thêm mục mới hoặc thêm từ khóa.
 * Khi sửa nội dung trang (công cụ mới, đổi cách dùng) thì sửa mục tương ứng ở đây.
 */

export type Entry = {
  id: string;
  q: string;
  keys: string[];
  a: string;
  links?: { href: string; label: string }[];
  pages?: string[];
};

const L = {
  dangKy: { href: "/dang-nhap?tab=dang-ky", label: "Tạo tài khoản" },
  dangNhap: { href: "/dang-nhap", label: "Đăng nhập" },
  taiKhoan: { href: "/tai-khoan", label: "Trang Tài khoản" },
  huongDan: { href: "/huong-dan", label: "Hướng dẫn" },
  khoaApi: { href: "/huong-dan#khoa-api", label: "Cách tạo khóa API" },
  congCu: { href: "/cong-cu", label: "Tất cả công cụ" },
  vanBan: { href: "/van-ban", label: "Tra cứu văn bản" },
  bieuMau: { href: "/bieu-mau", label: "Biểu mẫu" },
  deXuat: { href: "/de-xuat", label: "Đề xuất tài liệu" },
  chinhSach: { href: "/chinh-sach", label: "Chính sách dữ liệu" },
  gioiThieu: { href: "/gioi-thieu", label: "Giới thiệu" },
  tach: { href: "/cong-cu/tach-ho-so", label: "Tách hồ sơ scan" },
  soDo: { href: "/cong-cu/so-do-ho-so", label: "Sơ đồ tư duy hồ sơ" },
  pdf: { href: "/cong-cu/chuyen-pdf-sang-word", label: "Chuyển PDF sang Word" },
  pdfWeb: { href: "/cong-cu/chuyen-pdf-sang-word/truc-tuyen", label: "Chuyển trực tuyến" },
  chinhTa: { href: "/cong-cu/canh-sat-chinh-ta", label: "Cảnh sát chính tả" },
  anDanh: { href: "/cong-cu/an-danh-van-ban", label: "Ẩn danh văn bản" },
  videoBaoCao: { href: "/cong-cu/video-bao-cao", label: "Video báo cáo" },
  thoiHan: { href: "/cong-cu/thoi-han-tam-giam", label: "Tính thời hạn, tính tuổi" },
  soSanhLuat: { href: "/cong-cu/tra-cuu-blhs-bltths", label: "So sánh BLHS, BLTTHS 2015 và 2026" },
  anPhi: { href: "/cong-cu/an-phi", label: "Tính án phí, lệ phí" },
  caseWriter: { href: "/casewriter", label: "CaseWriter" },
};

export const ENTRIES: Entry[] = [
  /* ---------------- Chung ---------------- */
  {
    id: "chao",
    q: "Xin chào",
    keys: ["xin chao", "chao", "hello", "hi", "alo", "chao ban"],
    a: "Chào anh/chị! Tôi là Trợ lý KSV Tools: hướng dẫn dùng trang web và các công cụ. Anh/chị gõ câu hỏi, hoặc bấm một gợi ý bên dưới.",
  },
  {
    id: "cam-on",
    q: "Cảm ơn",
    keys: ["cam on", "thank", "thanks", "ok cam on", "duoc roi", "hay qua"],
    a: "Không có gì ạ. Cần gì thêm anh/chị cứ hỏi.",
  },
  {
    id: "trang-la-gi",
    q: "KSV Tools là gì?",
    keys: ["ksv tools la gi", "trang nay la gi", "trang web nay", "gioi thieu", "trang lam gi", "muc dich", "ai lam trang", "tac gia", "nguoi thuc hien"],
    a:
      "KSV Tools là trang **cá nhân** chia sẻ tiện ích số cho Kiểm sát viên: công cụ xử lý hồ sơ, tính thời hạn, soát văn bản và kho văn bản hướng dẫn. Mọi công cụ đều **miễn phí**.\n" +
      "Đây **không phải** trang thông tin chính thức của Viện kiểm sát nhân dân. Kết quả công cụ chỉ để hỗ trợ, người dùng tự kiểm tra lại.",
    links: [L.gioiThieu, L.congCu],
  },
  {
    id: "mien-phi",
    q: "Dùng trang có mất phí không?",
    keys: ["mien phi", "mat phi", "tra phi", "tra tien", "bao nhieu tien", "gia", "phi", "co mat tien"],
    a:
      "Mọi công cụ và văn bản trên trang đều **miễn phí**. Riêng chức năng AI (tùy chọn) trong một số app dùng khóa API của chính anh/chị: khóa Gemini có gói miễn phí, khóa ChatGPT tính phí riêng.",
    links: [L.khoaApi],
  },
  {
    id: "ung-ho",
    q: "Ủng hộ tác giả thế nào?",
    keys: ["ung ho", "donate", "chuyen khoan ung ho", "moi cafe", "ung ho tac gia"],
    a: "Vào trang Giới thiệu, mục **Ủng hộ tác giả**, bấm *Bấm vào đây để ủng hộ* để xem thông tin. Ủng hộ hoàn toàn tự nguyện.",
    links: [{ href: "/gioi-thieu#ung-ho", label: "Ủng hộ tác giả" }],
  },
  {
    id: "lien-he",
    q: "Liên hệ người quản trị thế nào?",
    keys: ["lien he", "quan tri vien", "nguoi quan tri", "admin", "hotro", "ho tro", "can giup"],
    a:
      "Người quản trị trang ghi ở trang **Giới thiệu** (mục Người thực hiện). Muốn đề xuất văn bản thì dùng trang **Đề xuất tài liệu**. Báo lỗi, góp ý công cụ thì bấm **Góp ý** ở trang công cụ đó. Gỡ máy đã kích hoạt, xóa dữ liệu… thì liên hệ trực tiếp người quản trị.",
    links: [L.gioiThieu, L.deXuat],
  },
  {
    id: "gop-y",
    q: "Góp ý, báo lỗi công cụ thế nào?",
    keys: ["gop y", "bao loi", "bao loi app", "app bi loi", "loi app", "gop y cong cu", "bi loi", "bi treo", "khong chay", "phan hoi", "loi cong cu", "sua cong cu", "them tinh nang", "y kien", "kien nghi",
      // Tên công cụ (chỉ để cộng điểm từ đơn): "báo lỗi app Tách hồ sơ" ra mục này thay vì mục giới thiệu công cụ.
      "loi tach ho so so do tu duy pdf word canh sat chinh ta an danh thoi han an phi casewriter"],
    a:
      "- Ở trang **Công cụ** hoặc cuối mỗi trang công cụ, bấm **Góp ý** (dòng *Cần sửa hoặc thêm tính năng cho công cụ này?*).\n" +
      "- Chọn công cụ (hoặc *Chung* để đề nghị công cụ mới), viết góp ý; họ tên, email/điện thoại không bắt buộc — để lại nếu muốn được trả lời.\n" +
      "- Bấm **Gửi góp ý**. Không cần đăng nhập. Không ghi thông tin vụ án, tên người, hồ sơ vào góp ý.",
    links: [L.congCu],
    pages: ["/cong-cu"],
  },
  {
    id: "luot-xem",
    q: "Số lượt xem, lượt truy cập là gì?",
    keys: ["luot xem", "luot truy cap", "dem luot", "so nguoi xem", "bao nhieu nguoi dung", "thong ke"],
    a: "Thẻ mỗi công cụ hiện **lượt xem**, chân trang hiện **Lượt truy cập**, đếm từ ngày 11/12/2026. Mỗi lần mở trình duyệt tính 1 lượt truy cập và 1 lượt xem cho mỗi công cụ; không ghi ai xem.",
    links: [L.congCu],
  },
  {
    id: "bao-mat",
    q: "Trang có lưu hồ sơ vụ án không?",
    keys: ["bao mat", "luu ho so", "gui ho so", "tai ho so len", "an toan", "lo du lieu", "tai lieu mat", "bi mat", "ho so vu an", "du lieu cua toi"],
    a:
      "**Không.** Trang không nhận, không lưu file hồ sơ. Các app chạy ngay trên máy của anh/chị.\n" +
      "Chỉ khi anh/chị **tự bật chức năng AI** thì nội dung mới được gửi tới Google/OpenAI bằng khóa của anh/chị, nên **không dùng AI với tài liệu mật**, hồ sơ chưa ẩn danh.\n" +
      "Tuyệt đối không đăng tài liệu mật, hồ sơ vụ án lên bất kỳ đâu trên trang.",
    links: [L.chinhSach],
  },
  {
    id: "du-lieu-ca-nhan",
    q: "Trang thu thập dữ liệu gì của tôi?",
    keys: ["thu thap", "du lieu ca nhan", "chinh sach", "xoa du lieu", "xoa tai khoan", "quyen rieng tu", "luu thong tin gi"],
    a:
      "Trang lưu: họ tên, email, đơn vị khi đăng ký; lượt tải công cụ; thông tin máy đã kích hoạt app (mã máy đã băm, tên máy). Không bán, không chia sẻ cho bên thứ ba.\n" +
      "Muốn xóa tài khoản và dữ liệu: liên hệ người quản trị, xóa trong 7 ngày.",
    links: [L.chinhSach],
  },
  {
    id: "giao-dien",
    q: "Đổi nền tối, tiếng Anh ở đâu?",
    keys: ["nen toi", "dark mode", "che do toi", "sang toi", "tieng anh", "english", "doi ngon ngu", "giao dien toi"],
    a: "Ở đầu trang, góc phải có nút **mặt trăng/mặt trời** để đổi nền sáng/tối và nút **EN/VI** để đổi ngôn ngữ giao diện. Tên và nội dung văn bản pháp luật luôn giữ tiếng Việt.",
  },
  {
    id: "dien-thoai",
    q: "Dùng trên điện thoại được không?",
    keys: ["dien thoai", "mobile", "iphone", "android", "may tinh bang", "ipad", "macbook", "mac", "chay tren mac"],
    a:
      "Trang web, tra cứu văn bản và công cụ **Tính thời hạn, tính tuổi** dùng tốt trên điện thoại.\n" +
      "Các **app tải về** (Tách hồ sơ, Sơ đồ tư duy, Chuyển PDF sang Word, Cảnh sát chính tả, Ẩn danh văn bản) chỉ chạy trên **Windows 10/11**, không chạy trên điện thoại hay máy Mac.",
  },

  /* ---------------- Tài khoản ---------------- */
  {
    id: "can-dang-nhap",
    q: "Có cần đăng nhập không?",
    keys: ["can dang nhap", "phai dang nhap", "bat buoc dang nhap", "khong dang nhap", "khach", "chua co tai khoan"],
    a:
      "- Xem văn bản công khai, tải app, dùng công cụ trên web: **không cần** đăng nhập.\n" +
      "- **Kích hoạt app** trên máy tính và xem **văn bản nội bộ**: cần tài khoản đã được người quản trị duyệt.",
    links: [L.dangKy],
  },
  {
    id: "dang-ky",
    q: "Đăng ký tài khoản thế nào?",
    keys: ["dang ky", "tao tai khoan", "lap tai khoan", "mo tai khoan", "register", "sign up", "tai khoan moi"],
    a:
      "Vào **Tạo tài khoản**, điền họ tên, đơn vị, email, mật khẩu (ít nhất 8 ký tự), có thể đặt thêm tên đăng nhập; hoặc bấm **Tiếp tục với Google**.\n" +
      "Sau đó chờ người quản trị duyệt; duyệt xong có email báo.",
    links: [L.dangKy],
    pages: ["/dang-nhap"],
  },
  {
    id: "cho-duyet",
    q: "Bao lâu thì tài khoản được duyệt?",
    keys: ["cho duyet", "duyet", "bao lau duoc duyet", "chua duoc duyet", "chua duyet", "phe duyet", "khi nao duyet", "tai khoan dang cho"],
    a:
      "Người quản trị duyệt thủ công, thường trong ngày. Duyệt xong anh/chị nhận **email báo kết quả** (xem cả hộp thư rác).\n" +
      "Trong lúc chờ vẫn xem được văn bản công khai và tải app; chỉ chưa kích hoạt app và chưa xem văn bản nội bộ được. Chờ lâu thì liên hệ người quản trị.",
    links: [L.taiKhoan],
  },
  {
    id: "dang-nhap",
    q: "Đăng nhập bằng gì?",
    keys: ["dang nhap", "login", "sign in", "vao tai khoan", "dang nhap bang", "khong dang nhap duoc"],
    a:
      "Ô đăng nhập nhận **email hoặc tên đăng nhập**, kèm mật khẩu. Đăng ký bằng Google thì bấm **Tiếp tục với Google**.\n" +
      "Tài khoản đã duyệt đăng nhập một lần là dùng lâu dài trên trình duyệt đó, đến khi bấm Đăng xuất.\n" +
      "Không đăng nhập được: kiểm tra tài khoản đã được duyệt chưa, hoặc dùng **Quên mật khẩu?**",
    links: [L.dangNhap],
    pages: ["/dang-nhap"],
  },
  {
    id: "ten-dang-nhap",
    q: "Đặt tên đăng nhập thế nào?",
    keys: ["ten dang nhap", "dang nhap bang ten", "username", "doi ten dang nhap", "dat ten dang nhap", "ten tai khoan", "nick"],
    a:
      "Vào **Tài khoản → Tên đăng nhập → Đặt tên đăng nhập** (hoặc đặt ngay lúc đăng ký). Tên dài 3–30 ký tự: chữ không dấu, số, dấu chấm, gạch ngang, gạch dưới; không khoảng trắng, không có @.\n" +
      "Sau đó đăng nhập web và app bằng tên này thay cho email. Một số tên như *admin, quantri* được dành riêng.",
    links: [L.taiKhoan],
    pages: ["/tai-khoan"],
  },
  {
    id: "quen-mat-khau",
    q: "Quên mật khẩu thì làm sao?",
    keys: ["quen mat khau", "mat mat khau", "lay lai mat khau", "khoi phuc mat khau", "reset mat khau", "sai mat khau", "khong nho mat khau"],
    a:
      "Ở trang Đăng nhập bấm **Quên mật khẩu?**, nhập email, nhận **mã 6 số** qua email (xem cả thư rác), rồi đặt mật khẩu mới.\n" +
      "Tài khoản đăng ký bằng Google cũng làm được cách này để có thêm mật khẩu.",
    links: [L.dangNhap],
    pages: ["/dang-nhap"],
  },
  {
    id: "doi-mat-khau",
    q: "Đổi mật khẩu ở đâu?",
    keys: ["doi mat khau", "dat mat khau", "thay mat khau", "mat khau moi", "mat khau cho tai khoan google", "google co mat khau"],
    a:
      "Vào **Tài khoản → Mật khẩu**. Đã có mật khẩu thì bấm *Đổi mật khẩu* (nhập mật khẩu cũ). Tài khoản Google chưa có mật khẩu thì bấm *Đặt mật khẩu* — có mật khẩu rồi thì kích hoạt app bằng email + mật khẩu được, không cần mã.",
    links: [L.taiKhoan],
    pages: ["/tai-khoan"],
  },
  {
    id: "dang-xuat",
    q: "Đăng xuất thế nào?",
    keys: ["dang xuat", "thoat tai khoan", "logout", "sign out", "doi tai khoan"],
    a: "Bấm vào tên/ảnh của anh/chị ở góc phải đầu trang, chọn **Đăng xuất**. Dùng máy chung thì nên đăng xuất khi xong việc.",
  },
  {
    id: "bi-khoa",
    q: "Tài khoản bị từ chối hoặc bị khóa?",
    keys: ["bi khoa", "bi tu choi", "tu choi", "khoa tai khoan", "mo khoa"],
    a: "Tài khoản bị từ chối hoặc bị khóa thì không kích hoạt app và không xem văn bản nội bộ được. Liên hệ người quản trị để được xem xét lại.",
    links: [L.gioiThieu],
  },

  /* ---------------- App tải về, kích hoạt ---------------- */
  {
    id: "tai-app",
    q: "Tải và cài app thế nào?",
    keys: ["tai app", "tai ve", "cai dat", "cai app", "download", "tai ung dung", "cach cai", "giai nen", "file zip", "file exe"],
    a:
      "Mở trang của công cụ, bấm **Tải về** ở khung bên phải. Được file nén .zip: **giải nén cả thư mục** rồi bấm đúp file .exe. Không cần cài đặt, không cần quyền quản trị máy.\n" +
      "Lần đầu mở app thì kích hoạt bằng tài khoản đã được duyệt.",
    links: [L.congCu],
    pages: ["/cong-cu/"],
  },
  {
    id: "smartscreen",
    q: "Windows cảnh báo khi mở app?",
    keys: ["windows protected", "canh bao", "smartscreen", "virus", "diet virus", "chan", "khong mo duoc app", "run anyway", "more info", "khong thuong duoc tai", "nguy hiem"],
    a:
      "App chưa có chữ ký số nên lần đầu Windows có thể báo *Windows protected your PC*: bấm **More info** rồi **Run anyway**; các lần sau không hỏi lại.\n" +
      "Trình duyệt báo file \"không thường được tải\" thì chọn **Giữ lại** (Keep). Chỉ làm vậy với file tải từ trang này.",
    links: [L.huongDan],
    pages: ["/cong-cu/"],
  },
  {
    id: "kich-hoat",
    q: "Kích hoạt app thế nào?",
    keys: ["kich hoat", "active", "activate", "ma kich hoat", "nhap ma", "mo app lan dau", "ban quyen", "license"],
    a:
      "Mở app lần đầu, đăng nhập bằng **email (hoặc tên đăng nhập) + mật khẩu** của tài khoản đã duyệt.\n" +
      "Đăng nhập web bằng Google và chưa có mật khẩu: vào **Tài khoản → Lấy mã kích hoạt**, chép mã dán vào app (mã dùng một lần, hết hạn sau 10 phút). Hoặc đặt mật khẩu cho tài khoản rồi đăng nhập app bằng mật khẩu.",
    links: [L.taiKhoan],
    pages: ["/tai-khoan", "/cong-cu/"],
  },
  {
    id: "may-toi-da",
    q: "Dùng app được trên mấy máy?",
    keys: ["may may", "bao nhieu may", "2 may", "hai may", "het luot", "doi may", "may moi", "cai lai win", "go may", "toi da", "may khac"],
    a:
      "Mỗi tài khoản kích hoạt tối đa **2 máy**. Xem danh sách máy ở **Tài khoản → Kích hoạt app trên máy tính**.\n" +
      "Đổi máy hoặc cài lại Windows mà hết lượt: liên hệ người quản trị để gỡ máy cũ.",
    links: [L.taiKhoan],
    pages: ["/tai-khoan"],
  },
  {
    id: "chia-se-app",
    q: "Gửi file app cho đồng nghiệp được không?",
    keys: ["chia se app", "gui app", "copy app", "cho dong nghiep", "dung chung", "chep app"],
    a: "File app chép sang máy khác vẫn phải kích hoạt bằng tài khoản đã duyệt mới dùng được. Mời đồng nghiệp **tự đăng ký tài khoản** trên trang — miễn phí.",
    links: [L.dangKy],
  },
  {
    id: "can-mang",
    q: "App có cần mạng không?",
    keys: ["can mang", "khong co mang", "offline", "mat mang", "internet", "may khong co mang", "mang noi bo"],
    a:
      "App kiểm tra tài khoản mỗi lần mở. Không có mạng vẫn dùng được **7 ngày** kể từ lần kiểm tra gần nhất.\n" +
      "Chức năng AI (nếu bật) và Sơ đồ tư duy cần Internet khi phân tích.",
  },
  {
    id: "cap-nhat",
    q: "Cập nhật app lên bản mới thế nào?",
    keys: ["cap nhat", "update", "ban moi", "phien ban moi", "nang cap", "version"],
    a: "App tự kiểm tra bản mới khi mở; bấm **Cập nhật app** (hoặc *Kiểm tra cập nhật* trong Cài đặt của app) để cài. Cài đặt, khóa API và kết quả cũ được giữ nguyên, thường chỉ cần tải app một lần.",
    pages: ["/cong-cu/"],
  },
  {
    id: "yeu-cau-may",
    q: "Máy cần cấu hình gì?",
    keys: ["cau hinh", "yeu cau may", "win 7", "windows 7", "windows 10", "windows 11", "may yeu", "may cu"],
    a: "Các app tải về cần **Windows 10 hoặc 11** và trình duyệt Edge hoặc Chrome (Windows có sẵn Edge). Không cần quyền quản trị máy. Windows 7 không hỗ trợ.",
    pages: ["/cong-cu/"],
  },

  /* ---------------- Khóa API, AI ---------------- */
  {
    id: "khoa-api",
    q: "Tạo khóa API Gemini thế nào?",
    keys: ["khoa api", "api key", "gemini", "tao khoa", "ai studio", "aiza", "chuc nang ai", "bat ai", "dung ai"],
    a:
      "Chức năng AI **tắt sẵn**; không có khóa công cụ vẫn chạy bình thường. Muốn dùng:\n" +
      "- Mở **aistudio.google.com/apikey**, đăng nhập Google, đồng ý điều khoản.\n" +
      "- Bấm **Create API key**, chép khóa (bắt đầu bằng *AIza* hoặc *AQ.*).\n" +
      "- Mở công cụ → **Cài đặt**, dán khóa và lưu.\n" +
      "Khóa Gemini có gói miễn phí, giới hạn lượt mỗi ngày.",
    links: [L.khoaApi],
  },
  {
    id: "khoa-openai",
    q: "Dùng khóa ChatGPT (OpenAI) được không?",
    keys: ["openai", "chatgpt", "gpt", "sk-", "khoa openai"],
    a: "Công cụ có hỗ trợ ChatGPT (như Sơ đồ tư duy) thì dùng được. Khóa API OpenAI **tính phí riêng**, không đi kèm gói ChatGPT Plus, phải nạp tiền trước ở platform.openai.com. Khóa chỉ hiện một lần lúc tạo.",
    links: [L.khoaApi],
  },
  {
    id: "giu-khoa",
    q: "Giữ khóa API an toàn thế nào?",
    keys: ["lo khoa", "bao mat khoa", "khoa bi lo", "chia se khoa", "xoa khoa"],
    a: "Khóa như mật khẩu: không gửi qua tin nhắn, email; mỗi người tự tạo khóa của mình. Nghi bị lộ thì vào trang tạo khóa, xóa khóa cũ và tạo khóa mới.",
    links: [L.khoaApi],
  },

  /* ---------------- Công cụ ---------------- */
  {
    id: "co-nhung-cong-cu",
    q: "Trang có những công cụ nào?",
    keys: ["cong cu nao", "co nhung gi", "danh sach cong cu", "tien ich", "app nao", "cong cu gi", "lam duoc gi"],
    a:
      "Hiện có:\n" +
      "- **Tách hồ sơ scan** — chia PDF scan thành từng văn bản, đặt tên, lập mục lục.\n" +
      "- **Sơ đồ tư duy hồ sơ hình sự** — Cáo trạng, KLĐT thành sơ đồ XMind.\n" +
      "- **Chuyển PDF sang Word** — đọc bản scan, cả chữ viết tay.\n" +
      "- **Cảnh sát chính tả** — soát chính tả, thể thức theo Nghị định 30.\n" +
      "- **Ẩn danh văn bản** — ẩn tên người, địa danh, số giấy tờ trong bản án, cáo trạng Word.\n" +
      "- **Video báo cáo** — làm video tổng kết, tin ngắn từ lời viết sẵn, ảnh và clip.\n" +
      "- **Tính thời hạn, tính tuổi** — tạm giam, tạm giữ, tuổi bị can (dùng ngay trên web).\n" +
      "- **Tính án phí, lệ phí** — án phí hình sự, dân sự, hành chính, phúc thẩm, tạm ứng, lệ phí Tòa án (dùng ngay trên web).\n" +
      "- **CaseWriter** — app soạn văn bản tố tụng hình sự theo mẫu, xuất Word (có trang riêng trên menu).\n" +
      "Muốn tải một lần được đủ các app: cuối trang **Bộ công cụ** có bản **KSVTools** (một file nén, mở mọi app từ một cửa sổ).\n" +
      "Đang làm thêm: Tổng hợp hình phạt, Tính thời hiệu.",
    links: [L.congCu, L.caseWriter],
  },
  {
    id: "sap-co",
    q: "Khi nào có công cụ tổng hợp hình phạt, thời hiệu?",
    keys: ["sap co", "tong hop hinh phat", "thoi hieu", "khi nao co", "sap ra mat", "cong cu moi"],
    a: "Tổng hợp hình phạt, Tính thời hiệu đang được làm, chưa hiện trên trang. Làm xong sẽ có ngay ở trang **Công cụ**. Cần công cụ nào thì bấm **Góp ý** ở trang Công cụ, chọn *Chung (đề nghị công cụ mới…)*.",
    links: [L.congCu],
  },
  {
    id: "de-xuat-cong-cu",
    q: "Đề xuất công cụ mới được không?",
    keys: ["de xuat cong cu", "y tuong", "lam them cong cu", "can cong cu", "mong muon"],
    a: "Được. Ở trang **Công cụ** bấm **Góp ý**, chọn *Chung (đề nghị công cụ mới…)*, mô tả việc cần làm rồi gửi. Văn bản còn thiếu thì gửi qua trang Đề xuất tài liệu.",
    links: [L.congCu, L.deXuat],
  },
  {
    id: "tach-gioi-thieu",
    q: "Tách hồ sơ scan làm được gì?",
    keys: ["tach ho so", "tach pdf", "chia pdf", "cat pdf", "tach file", "muc luc", "ho so scan", "dat ten file"],
    a:
      "App Windows chia file PDF scan nhiều tài liệu thành **từng văn bản**: đặt tên theo tiêu đề và ngày (lời khai có tên người khai, quyết định và lệnh tố tụng có tên bị can), xếp theo thời gian, lập **mục lục Excel**, bỏ trang trắng, xoay trang ngược, chia bản A3. Kéo thả nhiều file một lúc.\n" +
      "Xử lý ngay trên máy, không gửi hồ sơ đi đâu.",
    links: [L.tach],
    pages: ["/cong-cu/tach-ho-so"],
  },
  {
    id: "tach-cach-dung",
    q: "Cách dùng Tách hồ sơ?",
    keys: ["cach dung tach", "tach sai", "o vang", "chia trang", "gop trang", "tachhoso", "tach lai"],
    a:
      "- Mở **TachHoSo.exe**, kéo file PDF scan vào, bấm **Tách** (khoảng 3 giây mỗi trang). Ảnh chụp (JPG, PNG) thì chọn ở trang đầu, app chuyển sang **Cắt nền ảnh**.\n" +
      "- Bảng kết quả: **ô vàng** là chỗ app chưa chắc, gõ để sửa hoặc bấm *Đúng rồi*.\n" +
      "- Chia sai trang: mở **Chia trang**, bấm cây kéo giữa hai trang để cắt/gộp, rồi tách lại.",
    links: [L.tach],
    pages: ["/cong-cu/tach-ho-so"],
  },
  {
    id: "so-do-gioi-thieu",
    q: "Sơ đồ tư duy hồ sơ làm được gì?",
    keys: ["so do tu duy", "xmind", "mind map", "so do ho so", "cao trang", "ket luan dieu tra", "kldt", "dien bien hanh vi"],
    a:
      "App Windows đọc **Cáo trạng hoặc Kết luận điều tra** (DOCX, DOC, PDF có lớp chữ, TXT) và dựng sơ đồ **XMind**: tổng quát, diễn biến hành vi, tổng hợp chứng cứ; thêm 11 mẫu sơ đồ (mâu thuẫn lời khai, đánh giá chứng cứ…). Xem và sửa trước khi xuất.\n" +
      "Cần khóa API Gemini hoặc OpenAI và Internet; mở kết quả cần phần mềm XMind.",
    links: [L.soDo, L.khoaApi],
    pages: ["/cong-cu/so-do-ho-so"],
  },
  {
    id: "so-do-cach-dung",
    q: "Cách dùng Sơ đồ tư duy hồ sơ?",
    keys: ["cach dung so do", "xmindhoso", "phan tich ho so", "test api", "chon model"],
    a:
      "- Mở **XMindHoSo.exe**, chọn hoặc kéo tài liệu vào (PDF scan phải nhận dạng chữ trước).\n" +
      "- Chọn Gemini hoặc OpenAI, dán khóa, bấm **Test API & tải model**, chọn model.\n" +
      "- Chọn sơ đồ cần tạo, bấm **Phân tích hồ sơ**, xem tóm tắt, sửa nếu cần, bấm **Xuất**.\n" +
      "Nên **ẩn danh tài liệu** trước khi phân tích.",
    links: [L.soDo],
    pages: ["/cong-cu/so-do-ho-so"],
  },
  {
    id: "pdf-gioi-thieu",
    q: "Chuyển PDF sang Word dùng thế nào?",
    keys: ["pdf sang word", "chuyen pdf", "ocr", "nhan dang chu", "doc chu", "chu viet tay", "scan sang word", "loi khai viet tay", "anh chup"],
    a:
      "Có 2 cách:\n" +
      "- **App tải về** (Windows): đọc chữ in **ngay trên máy**, không gửi đi đâu — dùng được với hồ sơ mật; chữ viết tay thì đọc bằng AI (khóa Gemini).\n" +
      "- **Trên web**: không cần cài, đọc bằng AI Gemini bằng khóa của anh/chị — **không dùng với tài liệu mật**.\n" +
      "Chữ chưa chắc được tô vàng để đối chiếu; xuất ra Word. App tải về còn giữ bảng kẻ khung, hai cột, căn lề gần như bản gốc.",
    links: [L.pdf, L.pdfWeb],
    pages: ["/cong-cu/chuyen-pdf-sang-word"],
  },
  {
    id: "pdf-web",
    q: "Chuyển PDF trên web có cần đăng nhập?",
    keys: ["truc tuyen", "online", "tren web", "khong cai", "khong can cai"],
    a: "Trang chuyển trực tuyến **không cần đăng nhập**, chỉ cần khóa Google Gemini và Internet. File PDF mở trong trình duyệt, không tải lên trang này; đóng trang là mất kết quả nên nhớ **tải Word trước**.",
    links: [L.pdfWeb, L.khoaApi],
    pages: ["/cong-cu/chuyen-pdf-sang-word"],
  },
  {
    id: "pdf-loi",
    q: "App Chuyển PDF báo lỗi khi mở?",
    keys: ["screen_ai", "thieu thu muc", "loi mo app pdf"],
    a: "Giải nén **cả thư mục** rồi mới bấm đúp **Chuyển PDF sang Word.exe**, giữ nguyên thư mục *screen_ai* cạnh file exe. Không chạy thẳng từ trong file zip.",
    links: [L.pdf],
    pages: ["/cong-cu/chuyen-pdf-sang-word"],
  },
  {
    id: "chinh-ta",
    q: "Cảnh sát chính tả làm được gì?",
    keys: ["chinh ta", "canh sat chinh ta", "the thuc", "nghi dinh 30", "loi chinh ta", "chuan hoa van ban", "font chu", "tcvn3", "vni", "times new roman", "soat van ban"],
    a:
      "App Windows soát **chính tả** và **thể thức** văn bản Word (.docx, .doc) theo Nghị định 30/2020: khổ A4, lề, phông Times New Roman, đổi phông TCVN3/VNI sang Unicode, sửa quốc hiệu, số ký hiệu, nơi nhận…; liệt kê chỗ còn phải sửa tay. File gốc giữ nguyên, kết quả lưu file mới trong thư mục *output*.",
    links: [L.chinhTa],
    pages: ["/cong-cu/canh-sat-chinh-ta"],
  },
  {
    id: "chinh-ta-cach-dung",
    q: "Cách dùng Cảnh sát chính tả?",
    keys: ["cach dung chinh ta", "chuan hoa toan bo", "kiem tra the thuc", "tu dien rieng"],
    a:
      "- Mở **Cảnh sát chính tả.exe**, chọn file .docx hoặc .doc (.doc cần máy có Microsoft Word).\n" +
      "- Chọn các mục cần chuẩn hóa, xem trước thay đổi.\n" +
      "- Bấm **Chuẩn hóa toàn bộ, lưu file mới**, rồi mở **Kiểm tra thể thức** xem chỗ còn phải sửa tay.\n" +
      "Luôn mở file kết quả bằng Word xem lại.",
    links: [L.chinhTa],
    pages: ["/cong-cu/canh-sat-chinh-ta"],
  },
  {
    id: "an-danh",
    q: "Ẩn danh văn bản làm được gì?",
    keys: ["an danh", "che ten", "an ten", "cong bo ban an", "congbobanan", "bao mat ten", "viet tat ten"],
    a:
      "App Windows ẩn danh tính trong file Word (.docx, .doc) hoặc PDF có chữ như bản án công bố trên Cổng thông tin của Tòa án: tên người giữ họ, tên đệm, tên thành chữ cái đầu; địa danh dưới tỉnh thành chữ cái đầu; che số CCCD, điện thoại, tài khoản, tên công ty. Giữ tên người tiến hành tố tụng. Chạy trên máy, không gửi văn bản đi đâu.",
    links: [L.anDanh],
    pages: ["/cong-cu/an-danh-van-ban"],
  },
  {
    id: "an-danh-cach-dung",
    q: "Cách dùng Ẩn danh văn bản?",
    keys: ["cach dung an danh", "an danh toan bo", "luon giu", "giu nguyen ten", "sot ten"],
    a:
      "- Mở **Ẩn danh văn bản.exe**, chọn file .docx, .doc hoặc PDF (PDF scan phải chuyển chữ trước).\n" +
      "- Rà danh sách bên trái và phần xem trước: bỏ chọn chỗ nhầm, sửa chữ thay, thêm chỗ app chưa nhận ra.\n" +
      "- Bấm **Ẩn danh toàn bộ, lưu file mới**; kết quả ở thư mục *output* cạnh app.\n" +
      "- Từ bản 1.2.0: nút **Dịch ngược danh tính** trả tên thật vào báo cáo AI viết từ bản đã ẩn (bảng tra lưu trên máy).\n" +
      "App có thể sót hoặc nhầm: luôn đọc lại file kết quả trước khi gửi đi.",
    links: [L.anDanh],
    pages: ["/cong-cu/an-danh-van-ban"],
  },
  {
    id: "video-bao-cao-cach-dung",
    q: "Làm video báo cáo, tin ngắn thế nào?",
    keys: ["video bao cao", "lam video", "tin ngan", "dung video", "giong doc", "video tong ket", "doc thanh tieng", "xuat video"],
    a:
      "App Windows **Video báo cáo** ghép lời viết sẵn với ảnh, clip thành video:\n" +
      "- **Dự án mới**: chọn *Báo cáo tổng kết* (nhập file Word) hoặc *Tin ngắn* (dán lời).\n" +
      "- **Thêm thư mục ảnh**: đặt tên tệp theo việc trong hình thì app ghép mới đúng.\n" +
      "- **Dựng nháp**: app đọc giọng rồi xếp cảnh; xem lại, thay ảnh, bấm **Soát lỗi**.\n" +
      "- **Xuất video**.\n" +
      "Ảnh, clip xử lý trên máy, không gửi đi đâu. Nút **Hướng dẫn** trong app (F1) chỉ từng bước.",
    links: [L.videoBaoCao],
    pages: ["/cong-cu/video-bao-cao"],
  },
  {
    id: "thoi-han",
    q: "Tính thời hạn tạm giam thế nào?",
    keys: ["thoi han", "tam giam", "tam giu", "tinh ngay", "het han", "gia han", "lenh tam giam", "tru ngay tam giu", "so ngay"],
    a:
      "Dùng công cụ **Tính thời hạn, tính tuổi** ngay trên web (không cần cài, không gửi dữ liệu đi). Nguyên tắc:\n" +
      "- 01 tháng = **30 ngày**; ngày bắt đầu là ngày thứ nhất (kết thúc = bắt đầu + số ngày − 1).\n" +
      "- Hết hạn đúng ngày ghi trong lệnh, **không lùi** khi rơi vào ngày nghỉ (Điều 134 BLTTHS).\n" +
      "- 01 ngày tạm giữ trừ 01 ngày tạm giam.\n" +
      "Công cụ ra sẵn câu ghi vào lệnh.",
    links: [L.thoiHan],
    pages: ["/cong-cu/thoi-han-tam-giam"],
  },
  {
    id: "tinh-tuoi",
    q: "Tính tuổi bị can thế nào?",
    keys: ["tinh tuoi", "tuoi", "bi can", "tuoi bi can", "duoi 18", "chua thanh nien", "ngay sinh", "du tuoi"],
    a: "Công cụ **Tính thời hạn, tính tuổi** tính tuổi lúc phạm tội và hiện tại theo ngày sinh dương lịch (đủ tuổi đúng ngày sinh nhật), **cảnh báo dưới 18 tuổi**: thời hạn tạm giam không quá một phần hai thời hạn tương ứng.",
    links: [L.thoiHan],
    pages: ["/cong-cu/thoi-han-tam-giam"],
  },
  {
    id: "theo-doi-bi-can",
    q: "Theo dõi bị can lưu ở đâu?",
    keys: ["theo doi bi can", "danh sach bi can", "them vao theo doi", "sao luu", "xuat file sao luu", "nhap file"],
    a:
      "Bấm **Thêm vào theo dõi** ở phần Kết quả; danh sách hiện ở cuối trang công cụ. Danh sách lưu **trong trình duyệt của máy đang dùng**, riêng cho từng tài khoản (phải đăng nhập), không gửi lên máy chủ.\n" +
      "Sang máy khác thì dùng **Xuất file sao lưu** rồi **Nhập file**. Nên ghi họ tên viết tắt hoặc mã hồ sơ.",
    links: [L.thoiHan],
    pages: ["/cong-cu/thoi-han-tam-giam"],
  },
  {
    id: "so-sanh-luat",
    q: "So sánh điều luật BLHS, BLTTHS cũ và mới ở đâu?",
    keys: ["so sanh luat", "so sanh blhs", "so sanh bltths", "blhs 2026", "bltths 2026", "dieu luat moi", "luat cu luat moi", "chuyen tiep"],
    a:
      "Dùng công cụ **So sánh BLHS, BLTTHS 2015 và 2026** ngay trên web: gõ số điều hoặc tên tội để xem nguyên văn cũ, mới đặt cạnh nhau, nội dung sửa đổi và quy định chuyển tiếp.\n" +
      "Điều không có trong bảng thì trang báo giữ nguyên lời văn hay cần đọc toàn văn. Phần Tố tụng hình sự chưa đầy đủ; đối chiếu văn bản gốc trước khi viện dẫn.",
    links: [L.soSanhLuat],
    pages: ["/cong-cu/tra-cuu-blhs-bltths"],
  },
  {
    id: "an-phi",
    q: "Tính án phí thế nào?",
    keys: ["an phi", "le phi", "tinh an phi", "gia ngach", "khong co gia ngach", "an phi dan su", "an phi hinh su", "an phi so tham", "an phi phuc tham", "nghi quyet 326", "326"],
    a:
      "Dùng công cụ **Tính án phí, lệ phí** ngay trên web (không gửi dữ liệu đi), theo Nghị quyết 326/2016/UBTVQH14:\n" +
      "- Hình sự sơ thẩm, phúc thẩm: **200.000 đồng**; phần bồi thường chịu án phí dân sự có giá ngạch, trừ số đã tự nguyện nộp trước phiên tòa (Điều 23).\n" +
      "- Dân sự, HNGĐ, lao động không có giá ngạch **300.000 đồng**, KDTM **3.000.000 đồng**; có giá ngạch tính lũy tiến theo giá trị tranh chấp (từ trên 6 triệu đến 400 triệu là 5%).\n" +
      "- Chấp nhận một phần: bị đơn chịu theo phần được chấp nhận, nguyên đơn theo phần bị bác (khoản 4 Điều 26); hòa giải thành trước phiên tòa chịu 50% (khoản 7 Điều 26).\n" +
      "Công cụ ra sẵn câu ghi vào bản án và số tiền bằng chữ.",
    links: [L.anPhi],
    pages: ["/cong-cu/an-phi"],
  },
  {
    id: "an-phi-tam-ung",
    q: "Tạm ứng án phí, miễn giảm án phí thế nào?",
    keys: ["tam ung an phi", "tam ung", "mien an phi", "giam an phi", "duoc mien", "rut gon", "phuc tham", "rut khang cao"],
    a:
      "- Tạm ứng án phí sơ thẩm có giá ngạch = 50% án phí tính trên giá trị yêu cầu, không thấp hơn mức không có giá ngạch; thủ tục rút gọn bằng 50% mức đó (Điều 7). Bị cáo không nộp tạm ứng (Điều 22).\n" +
      "- Miễn: người lao động đòi lương, trợ cấp; người yêu cầu cấp dưỡng; bồi thường về tính mạng, sức khỏe, danh dự; trẻ em, hộ nghèo, cận nghèo, người cao tuổi, người khuyết tật… (Điều 12). Giảm 50% khi gặp sự kiện bất khả kháng (Điều 13).\n" +
      "- Phúc thẩm dân sự: giữ nguyên thì người kháng cáo chịu; rút kháng cáo trước phiên tòa chịu 50% (Điều 29). Hình sự: rút kháng cáo không phải chịu (Điều 23).\n" +
      "Đối chiếu văn bản gốc trước khi ký, kiểm sát.",
    links: [L.anPhi],
    pages: ["/cong-cu/an-phi"],
  },
  {
    id: "casewriter",
    q: "CaseWriter là gì?",
    keys: ["casewriter", "case writer", "soan van ban", "soan thao"],
    a:
      "CaseWriter là app cài trên máy giúp **soạn văn bản tố tụng hình sự** theo mẫu Thông tư 03/2026/TT-VKSTC, Quy chế 06: " +
      "nhập thông tin vụ án một lần, chọn mẫu, bấm **Xuất Word**. Đủ bốn giai đoạn **Tin báo, Điều tra, Truy tố, Xét xử**. " +
      "Hồ sơ chỉ lưu trên máy; cần tài khoản đã duyệt, tối đa 2 máy.",
    links: [L.caseWriter],
    pages: ["/casewriter"],
  },
  {
    id: "casewriter-nhap",
    q: "CaseWriter nhập thông tin từ văn bản thế nào?",
    keys: ["nhap tu van ban", "nhap thong tin", "doc van ban", "casewriter nhap", "quet", "scan"],
    a:
      "- Ở từng mục nhập (vụ án, người bị giữ, bị can, tạm giam, gia hạn) bấm nút **Nhập từ văn bản**, chọn loại văn bản rồi chọn file " +
      "(PDF scan, ảnh, Word; chọn được nhiều file một lần).\n" +
      "- App đọc chữ ngay trên máy, hiện bảng các ô đọc được; chỗ không chắc (chữ viết tay, mờ) được đánh dấu để bạn xem lại trước khi điền.\n" +
      "- Đọc được: văn bản của cơ quan điều tra, kết luận điều tra, bản án, lệnh và quyết định đã ký. Biên bản vụ việc chưa đọc được.",
    links: [L.caseWriter],
    pages: ["/casewriter"],
  },
  {
    id: "casewriter-cach-dung",
    q: "Cách tải và dùng CaseWriter?",
    keys: ["cach dung casewriter", "tai casewriter", "cai casewriter", "casewriter exe", "screen ai", "xuat word", "thong tin don vi", "tao vu an"],
    a:
      "- Tải app ở trang **CaseWriter**, giải nén cả thư mục rồi bấm đúp **CaseWriter.exe**; giữ thư mục *screen_ai* cạnh file exe.\n" +
      "- Lần đầu mở, đăng nhập bằng tài khoản KSV Tools **đã được duyệt** (tối đa 2 máy).\n" +
      "- Điền **Thông tin đơn vị** (tên Viện kiểm sát, địa danh, lãnh đạo, Kiểm sát viên, Kiểm tra viên).\n" +
      "- Tạo vụ án, nhập thông tin theo giai đoạn (gõ tay hoặc **Nhập thông tin từ văn bản**), chọn mẫu, bấm **Xuất Word**. Thiếu ô bắt buộc thì app báo đỏ đúng ô cần điền.\n" +
      "Hồ sơ lưu trên máy (không để trong OneDrive). Luôn đối chiếu hồ sơ trước khi ký.",
    links: [L.caseWriter],
    pages: ["/casewriter"],
  },

  /* ---------------- Văn bản, biểu mẫu ---------------- */
  {
    id: "tim-van-ban",
    q: "Tìm văn bản pháp luật thế nào?",
    keys: ["tim van ban", "van ban moi", "moi cap nhat", "tra cuu", "van ban phap luat", "luat", "thong tu", "nghi dinh", "bo luat", "tim kiem", "so hieu", "tim trong noi dung"],
    a:
      "Vào **Văn bản**, gõ từ khóa hoặc số hiệu vào ô tìm kiếm — trang tìm cả trong **toàn văn**. Lọc theo lĩnh vực, nhóm (Luật, Thông tư, Văn bản hướng dẫn, TBRKN…), cơ quan ban hành.\n" +
      "Bấm **Xem toàn văn** để đọc ngay trên web; mỗi văn bản có *Nội dung chính* và *Văn bản liên quan*.",
    links: [L.vanBan],
    pages: ["/van-ban"],
  },
  {
    id: "luu-van-ban",
    q: "Lưu văn bản hay dùng thế nào?",
    keys: ["luu van ban", "van ban da luu", "danh dau", "yeu thich", "bo luu", "ngoi sao"],
    a: "Bấm **☆ Lưu** ở văn bản cần dùng lại. Danh sách hiện ở mục *Văn bản đã lưu* và ở trang **Tài khoản**; đã đăng nhập thì danh sách đi theo tài khoản, sang máy khác vẫn thấy.",
    links: [L.vanBan, L.taiKhoan],
    pages: ["/van-ban", "/tai-khoan"],
  },
  {
    id: "van-ban-noi-bo",
    q: "Xem văn bản nội bộ thế nào?",
    keys: ["van ban noi bo", "noi bo", "khong mo duoc van ban", "van ban bi khoa", "can dang nhap de xem"],
    a: "Văn bản nội bộ chỉ mở được khi **đăng nhập bằng tài khoản đã được duyệt**. Đăng nhập rồi mở lại văn bản, trang tự tải từ máy chủ.",
    links: [L.dangNhap, L.vanBan],
    pages: ["/van-ban"],
  },
  {
    id: "tai-van-ban",
    q: "Tải văn bản gốc về máy được không?",
    keys: ["tai van ban", "tai pdf", "ban goc", "in van ban", "download van ban"],
    a: "Được. Ở trang xem văn bản có liên kết **Nguồn bản gốc** để mở/tải file PDF gốc. Luật dùng **văn bản hợp nhất mới nhất**; khi trích dẫn vẫn nên đối chiếu nguồn chính thức.",
    links: [L.vanBan],
    pages: ["/van-ban"],
  },
  {
    id: "de-xuat-van-ban",
    q: "Văn bản cần tìm chưa có trên trang?",
    keys: ["chua co van ban", "khong tim thay", "them van ban", "de xuat van ban", "gui van ban", "bo sung van ban", "thieu van ban"],
    a: "Vào **Đề xuất tài liệu**, điền tên, số hiệu, lĩnh vực, link (nếu có) để người quản trị xem xét đăng. Không gửi tài liệu mật hay hồ sơ vụ án.",
    links: [L.deXuat],
    pages: ["/van-ban", "/de-xuat"],
  },
  {
    id: "bieu-mau",
    q: "Tìm biểu mẫu nghiệp vụ ở đâu?",
    keys: ["bieu mau", "mau bieu", "mau to tung", "kho bieu mau", "quyet dinh mau", "mau lenh", "mau thi hanh an", "mau tha hinh su", "mau tam giam"],
    a: "Vào **Biểu mẫu**: thanh trên cùng chia theo lĩnh vực, hiện có **Hình sự** (biểu mẫu mới nhất của ngành Kiểm sát, từ tiếp nhận nguồn tin đến giám đốc thẩm, tái thẩm) và **Thi hành án hình sự** (89 mẫu theo Quyết định 14/QĐ-VKSTC năm 2026: kiểm sát tạm giữ, tạm giam, thi hành án, trực tiếp kiểm sát, kháng nghị, kiến nghị); Dân sự, Hành chính… sẽ bổ sung. Tìm theo từ khóa, lọc theo giai đoạn, loại (Quyết định, Yêu cầu, Biên bản…), xem và tải về. Muốn điền sẵn thông tin vụ án vào mẫu thì dùng **CaseWriter**.",
    links: [L.bieuMau, L.caseWriter],
    pages: ["/bieu-mau"],
  },
];

/** Gợi ý theo trang (đầu đường dẫn → id), trang khác dùng DEFAULT_TIPS. */
export const PAGE_TIPS: { prefix: string; ids: string[] }[] = [
  { prefix: "/cong-cu/tach-ho-so", ids: ["tach-cach-dung", "kich-hoat", "smartscreen", "cap-nhat"] },
  { prefix: "/cong-cu/so-do-ho-so", ids: ["so-do-cach-dung", "khoa-api", "kich-hoat", "smartscreen"] },
  { prefix: "/cong-cu/chuyen-pdf-sang-word", ids: ["pdf-gioi-thieu", "pdf-web", "khoa-api", "pdf-loi"] },
  { prefix: "/cong-cu/canh-sat-chinh-ta", ids: ["chinh-ta-cach-dung", "kich-hoat", "smartscreen", "cap-nhat"] },
  { prefix: "/cong-cu/an-danh-van-ban", ids: ["an-danh-cach-dung", "kich-hoat", "smartscreen", "cap-nhat"] },
  { prefix: "/cong-cu/video-bao-cao", ids: ["video-bao-cao-cach-dung", "kich-hoat", "smartscreen", "cap-nhat"] },
  { prefix: "/cong-cu/thoi-han-tam-giam", ids: ["thoi-han", "tinh-tuoi", "theo-doi-bi-can"] },
  { prefix: "/cong-cu/tra-cuu-blhs-bltths", ids: ["so-sanh-luat", "tim-van-ban"] },
  { prefix: "/cong-cu/an-phi", ids: ["an-phi", "an-phi-tam-ung"] },
  { prefix: "/cong-cu", ids: ["co-nhung-cong-cu", "tai-app", "kich-hoat", "gop-y"] },
  { prefix: "/van-ban", ids: ["tim-van-ban", "luu-van-ban", "van-ban-noi-bo", "de-xuat-van-ban"] },
  { prefix: "/casewriter", ids: ["casewriter", "casewriter-cach-dung", "casewriter-nhap", "kich-hoat", "smartscreen"] },
  { prefix: "/bieu-mau", ids: ["bieu-mau", "casewriter"] },
  { prefix: "/tai-khoan", ids: ["kich-hoat", "may-toi-da", "ten-dang-nhap", "doi-mat-khau"] },
  { prefix: "/dang-nhap", ids: ["dang-ky", "cho-duyet", "quen-mat-khau", "dang-nhap"] },
  { prefix: "/huong-dan", ids: ["khoa-api", "smartscreen", "kich-hoat", "can-mang"] },
];

export const DEFAULT_TIPS = ["co-nhung-cong-cu", "dang-ky", "kich-hoat", "tim-van-ban"];
