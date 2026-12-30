/**
 * Danh mục công cụ. Thêm công cụ mới: thêm một mục vào TOOLS (trạng thái "soon" để hiện là "Sắp có"),
 * rồi khi làm xong thì tạo trang app/cong-cu/<slug>/page.tsx và đổi trạng thái thành "ready".
 */

export type AreaId = "hinh-su" | "dan-su" | "hanh-chinh" | "thi-hanh-an" | "chung";

export const AREAS: { id: AreaId; name: string; note: string }[] = [
  { id: "hinh-su", name: "Hình sự", note: "Thực hành quyền công tố, kiểm sát điều tra, truy tố, xét xử" },
  { id: "dan-su", name: "Dân sự", note: "Kiểm sát giải quyết vụ việc dân sự, hôn nhân gia đình, kinh doanh thương mại, lao động" },
  { id: "hanh-chinh", name: "Hành chính", note: "Kiểm sát giải quyết vụ án hành chính" },
  { id: "thi-hanh-an", name: "Thi hành án", note: "Kiểm sát tạm giữ, tạm giam, thi hành án hình sự và dân sự" },
  { id: "chung", name: "Dùng chung", note: "Xử lý hồ sơ, văn bản, số liệu cho mọi khâu công tác" },
];

export type ToolStatus = "ready" | "soon";
/** "desktop": app tải về chạy trên máy (tính lượt tải). "web": dùng ngay trên trang. "both": có cả hai. */
export type ToolKind = "desktop" | "web" | "both";

export type Tool = {
  slug: string;
  name: string;
  short: string;
  /** Câu rất ngắn cho thẻ ở trang chủ (không có thì dùng short). */
  brief?: string;
  areas: AreaId[];
  status: ToolStatus;
  kind: ToolKind;
  icon: IconName;
};

export type IconName = "scissors" | "clock" | "scale" | "coins" | "file" | "book" | "list" | "mindmap" | "film";

export const TOOLS: Tool[] = [
  {
    slug: "tach-ho-so",
    name: "Tách hồ sơ scan",
    short: "Chia file PDF scan thành từng văn bản, tự đặt tên và lập mục lục.",
    brief: "Chia PDF scan thành từng văn bản, lập mục lục.",
    areas: ["chung", "hinh-su", "dan-su", "hanh-chinh"],
    status: "ready",
    kind: "desktop",
    icon: "scissors",
  },
  {
    slug: "so-do-ho-so",
    name: "Sơ đồ tư duy hồ sơ hình sự",
    short: "Chuyển Cáo trạng, Kết luận điều tra thành sơ đồ XMind: nội dung, diễn biến, chứng cứ.",
    brief: "Cáo trạng, Kết luận điều tra thành sơ đồ XMind.",
    areas: ["hinh-su"],
    status: "ready",
    kind: "desktop",
    icon: "mindmap",
  },
  {
    slug: "chuyen-pdf-sang-word",
    name: "Chuyển PDF sang Word",
    short: "Đọc hồ sơ scan (kể cả chữ viết tay) thành chữ, sửa và xuất ra Word. Tải app hoặc chuyển ngay trên web.",
    brief: "Đọc PDF scan, cả chữ viết tay, ra Word.",
    areas: ["chung", "hinh-su", "dan-su", "hanh-chinh"],
    status: "ready",
    kind: "both",
    icon: "file",
  },
  {
    slug: "canh-sat-chinh-ta",
    name: "Cảnh sát chính tả",
    short: "Soát chính tả, chuẩn hóa và kiểm tra thể thức văn bản Word theo Nghị định 30/2020.",
    brief: "Soát chính tả, thể thức theo Nghị định 30/2020.",
    areas: ["chung", "hinh-su", "dan-su", "hanh-chinh", "thi-hanh-an"],
    status: "ready",
    kind: "desktop",
    icon: "book",
  },
  {
    slug: "an-danh-van-ban",
    name: "Ẩn danh văn bản",
    short: "Ẩn tên người, địa danh, số giấy tờ trong bản án, cáo trạng (Word, PDF) như bản án công bố trên Cổng thông tin của Tòa án.",
    brief: "Ẩn tên người, địa danh trong bản án, cáo trạng.",
    areas: ["chung", "hinh-su", "dan-su", "hanh-chinh"],
    status: "ready",
    kind: "desktop",
    icon: "file",
  },
  {
    slug: "tra-cuu-blhs-bltths",
    name: "So sánh BLHS, BLTTHS 2015 và 2026",
    short: "Gõ số điều hoặc tên tội: nguyên văn cũ, mới đặt cạnh nhau, tô chỗ khác, kèm nội dung sửa đổi và quy định chuyển tiếp.",
    brief: "Điều luật cũ, mới cạnh nhau, kèm quy định chuyển tiếp.",
    areas: ["hinh-su", "thi-hanh-an"],
    status: "ready",
    kind: "web",
    icon: "book",
  },
  {
    slug: "video-bao-cao",
    name: "Video báo cáo",
    short: "Làm video báo cáo tổng kết, tin ngắn từ lời viết sẵn, ảnh và clip: tự đọc giọng, dựng nháp, xuất video.",
    brief: "Từ lời, ảnh và clip ra video báo cáo, tin ngắn.",
    areas: ["chung"],
    status: "ready",
    kind: "desktop",
    icon: "film",
  },
  {
    slug: "ks-thahs",
    name: "Hỗ trợ Phiếu kiểm sát Thi hành án Hình sự",
    short: "Đọc Quyết định thi hành án hình sự (PDF scan), lập Phiếu kiểm sát Mẫu 77/TH và ghi Sổ thụ lý Excel.",
    brief: "Từ QĐ thi hành án ra Phiếu kiểm sát Mẫu 77/TH.",
    areas: ["thi-hanh-an", "hinh-su"],
    status: "ready",
    kind: "desktop",
    icon: "list",
  },
  {
    slug: "thoi-han-tam-giam",
    name: "Tính thời hạn, tính tuổi",
    short: "Tính ngày kết thúc, số ngày tạm giam, trừ ngày tạm giữ; tính tuổi bị can; ra sẵn câu ghi vào lệnh.",
    brief: "Tính hạn tạm giam, ra sẵn câu ghi vào lệnh.",
    areas: ["hinh-su", "thi-hanh-an"],
    status: "ready",
    kind: "web",
    icon: "clock",
  },
  {
    slug: "tong-hop-hinh-phat",
    name: "Tổng hợp hình phạt",
    short: "Tổng hợp hình phạt nhiều tội, nhiều bản án; trừ thời gian tạm giam.",
    areas: ["hinh-su", "thi-hanh-an"],
    status: "soon",
    kind: "web",
    icon: "scale",
  },
  {
    slug: "an-phi",
    name: "Tính án phí, lệ phí",
    short: "Án phí hình sự, dân sự, hành chính sơ thẩm, phúc thẩm; có và không có giá ngạch; tạm ứng án phí, lệ phí Tòa án.",
    brief: "Án phí, tạm ứng án phí, lệ phí Tòa án.",
    areas: ["hinh-su", "dan-su", "hanh-chinh"],
    status: "ready",
    kind: "web",
    icon: "coins",
  },
  {
    slug: "thoi-hieu",
    name: "Tính thời hiệu",
    short: "Thời hiệu truy cứu TNHS, khởi kiện; hạn kháng cáo, kháng nghị.",
    areas: ["hinh-su", "dan-su", "hanh-chinh"],
    status: "soon",
    kind: "web",
    icon: "list",
  },
  {
    slug: "mau-van-ban",
    name: "Mẫu văn bản",
    short: "Mẫu văn bản nghiệp vụ điền nhanh, xuất ra Word.",
    areas: ["chung", "hinh-su", "dan-su", "hanh-chinh", "thi-hanh-an"],
    status: "soon",
    kind: "web",
    icon: "file",
  },
];

/** Công cụ đã dùng được. Công cụ "Sắp có" không hiện ở đâu trên web cho đến khi làm xong. */
export const READY_TOOLS = TOOLS.filter((t) => t.status === "ready");

/** Ảnh minh họa của công cụ: public/anh/cong-cu/<slug>.jpg (ảnh Unsplash giấy phép miễn phí, hoặc ảnh chụp giao diện app với dữ liệu bịa). */
export const toolImage = (t: Tool) => `/anh/cong-cu/${t.slug}.jpg`;

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function areaName(id: AreaId): string {
  return AREAS.find((a) => a.id === id)?.name ?? id;
}
