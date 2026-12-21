/**
 * Văn bản pháp luật và hướng dẫn nghiệp vụ, chia theo 6 lĩnh vực; mỗi lĩnh vực chia nhóm: luật, thông tư, hướng dẫn.
 *
 * Thêm văn bản: thêm một mục vào DOCUMENTS (chọn lĩnh vực `field` và nhóm `group`). Chỉ ghi văn bản đã đối chiếu bản gốc.
 * Văn bản được đọc ngay trên web: file PDF đặt trong public/van-ban-goc/ (tên file = `id`), trang /van-ban/xem?id=...
 * hiển thị toàn văn. Văn bản quy phạm pháp luật và văn bản hành chính không thuộc đối tượng bảo hộ quyền tác giả
 * (Luật Sở hữu trí tuệ, Điều 15) nên được đăng lại toàn văn; lấy bản từ nguồn chính thức (Công báo, vbpl.vn, cổng
 * thông tin của cơ quan ban hành).
 */

import { RELATED_CLUSTERS, SIGNERS } from "./doc-extra";
import { POINTS } from "./doc-points";
import INTERNAL_IDS from "../data/van-ban-noi-bo.json";
import { HINH_SU, THA_HINH_SU, VB_KHAC } from "./documents-hinh-su";

/** Sáu lĩnh vực của mục Văn bản. `ready: false` thì hiện "Đang xây dựng". */
export type FieldId = "hinh-su" | "dan-su" | "tha-hinh-su" | "tha-dan-su" | "khieu-nai" | "khac";

export const FIELDS: { id: FieldId; name: string; ready: boolean }[] = [
  { id: "hinh-su", name: "Hình sự", ready: true },
  { id: "dan-su", name: "Dân sự", ready: false },
  { id: "tha-hinh-su", name: "Thi hành án hình sự", ready: true },
  { id: "tha-dan-su", name: "Thi hành án dân sự", ready: false },
  { id: "khieu-nai", name: "Khiếu nại, tố cáo", ready: false },
  { id: "khac", name: "Văn bản khác", ready: true },
];

/** Nhóm văn bản trong một lĩnh vực. */
export type GroupId = "luat" | "thong-tu" | "huong-dan" | "an-le" | "quy-che" | "dia-phuong" | "cntt" | "khac";

export const GROUPS: { id: GroupId; name: string }[] = [
  { id: "luat", name: "Luật, Bộ luật" },
  { id: "thong-tu", name: "Thông tư, TTLT" },
  { id: "huong-dan", name: "Văn bản hướng dẫn, giải đáp" },
  { id: "an-le", name: "Án lệ" },
  { id: "quy-che", name: "TBRKN" },
  { id: "dia-phuong", name: "Liên ngành Ninh Bình" },
  { id: "cntt", name: "CNTT" },
  { id: "khac", name: "VB khác" },
];

export type IssuerId = "quoc-hoi" | "chinh-phu" | "lien-nganh" | "hdtp" | "tandtc" | "vksndtc" | "bo-nganh" | "dia-phuong";

export const ISSUERS: { id: IssuerId; name: string }[] = [
  { id: "quoc-hoi", name: "Quốc hội, UBTVQH" },
  { id: "chinh-phu", name: "Chính phủ" },
  { id: "lien-nganh", name: "Liên ngành trung ương" },
  { id: "hdtp", name: "Hội đồng Thẩm phán TANDTC" },
  { id: "tandtc", name: "Tòa án nhân dân tối cao" },
  { id: "vksndtc", name: "Viện kiểm sát nhân dân tối cao" },
  { id: "bo-nganh", name: "Bộ, ngành khác" },
  { id: "dia-phuong", name: "Ngành, liên ngành địa phương" },
];

export type DocTypeId =
  | "bo-luat"
  | "luat"
  | "phap-lenh" | "nq-qh"
  | "nghi-dinh"
  | "ttlt"
  | "thong-tu"
  | "nghi-quyet"
  | "giai-dap"
  | "huong-dan"
  | "quy-che"
  | "an-le"
  | "khac";

export const DOC_TYPES: { id: DocTypeId; name: string }[] = [
  { id: "bo-luat", name: "Bộ luật" },
  { id: "luat", name: "Luật" },
  { id: "phap-lenh", name: "Pháp lệnh" },
  { id: "nq-qh", name: "Nghị quyết Quốc hội, UBTVQH" },
  { id: "nghi-dinh", name: "Nghị định" },
  { id: "ttlt", name: "Thông tư liên tịch" },
  { id: "thong-tu", name: "Thông tư" },
  { id: "nghi-quyet", name: "Nghị quyết HĐTP" },
  { id: "giai-dap", name: "Giải đáp, công văn" },
  { id: "huong-dan", name: "Hướng dẫn" },
  { id: "quy-che", name: "Quy chế, quyết định" },
  { id: "an-le", name: "Án lệ" },
  { id: "khac", name: "Khác" },
];

/** "con": còn hiệu lực; "sua-doi": còn hiệu lực, đã được sửa đổi; "het": hết hiệu lực. Không ghi nếu chưa rõ. */
export type Effect = "con" | "sua-doi" | "het";

export const EFFECT_LABEL: Record<Effect, { text: string; cls: string }> = {
  con: { text: "Còn hiệu lực", cls: "tag-ready" },
  "sua-doi": { text: "Đã được sửa đổi", cls: "tag-warn" },
  het: { text: "Hết hiệu lực", cls: "tag-err" },
};

export type LegalDoc = {
  /** Mã ngắn, không dấu, dùng làm địa chỉ trang và tên file, ví dụ "nq-02-2018-hdtp". */
  id: string;
  /** Tên dễ tìm, hiện ở danh sách, ví dụ "Bộ luật Hình sự 2015, sửa đổi bổ sung 2025". */
  name: string;
  /** Số hiệu, ví dụ "02/2018/NQ-HĐTP". */
  number: string;
  /** Trích yếu. */
  title: string;
  /** Ngày ban hành, dạng YYYY-MM-DD (chỉ biết năm thì ghi YYYY). */
  date: string;
  field: FieldId;
  group: GroupId;
  issuer: IssuerId;
  /** Tên cơ quan ban hành cụ thể, ghi khi cần (ví dụ cơ quan địa phương, các bộ ký liên tịch). */
  issuerDetail?: string;
  type: DocTypeId;
  effect?: Effect;
  /** Ghi chú ngắn: văn bản sửa đổi, thay thế... */
  note?: string;
  /** Có file toàn văn trong public/van-ban-goc/<id>.pdf. Chưa có thì trang xem hiện "đang cập nhật". */
  hasFile?: boolean;
  /** Toàn văn là trang HTML (<id>.html) thay vì PDF. */
  html?: boolean;
  /** Nguồn của bản toàn văn, ví dụ "Công báo" hoặc "vbpl.vn". */
  source?: string;
  /** Người ký (lib/doc-extra.ts). */
  signers?: string[];
  /** Id các văn bản liên quan (cùng cụm vấn đề trong lib/doc-extra.ts). */
  related?: string[];
  /** Nội dung chính: các vấn đề văn bản đề cập (lib/doc-points.ts). */
  points?: string[];
  /**
   * Văn bản nội bộ (data/van-ban-noi-bo.json): không để file trên web công khai; tài khoản đã duyệt mới xem, tải được,
   * file lấy từ máy chủ Apps Script (người quản trị tải lên ở trang /quan-tri).
   */
  internal?: boolean;
};

/**
 * Danh sách đang được người quản trị duyệt (bản để duyệt: danh-sach-van-ban/*.xlsx).
 * Chỉ thêm vào đây những văn bản đã duyệt "Đăng".
 */
export const DOCUMENTS: LegalDoc[] = [...HINH_SU, ...THA_HINH_SU, ...VB_KHAC].map((d) => {
  const related = [...new Set(RELATED_CLUSTERS.filter((c) => c.ids.includes(d.id)).flatMap((c) => c.ids))].filter((x) => x !== d.id);
  return {
    ...d,
    signers: SIGNERS[d.id],
    related: related.length ? related : undefined,
    points: POINTS[d.id],
    internal: (INTERNAL_IDS as string[]).includes(d.id),
  };
});

export function groupName(id: GroupId): string {
  return GROUPS.find((g) => g.id === id)?.name ?? id;
}

export function issuerName(id: IssuerId): string {
  return ISSUERS.find((i) => i.id === id)?.name ?? id;
}

export function fieldName(id: FieldId): string {
  return FIELDS.find((f) => f.id === id)?.name ?? id;
}

export function typeName(id: DocTypeId): string {
  return DOC_TYPES.find((t) => t.id === id)?.name ?? id;
}

/** Ngày dạng dd/mm/yyyy; chỉ có năm thì giữ năm. */
export function fmtDate(iso: string): string {
  return iso.split("-").reverse().join("/");
}

export function getDoc(id: string | null): LegalDoc | undefined {
  return id ? DOCUMENTS.find((d) => d.id === id) : undefined;
}

/** Trang đọc văn bản trên web. */
export const docHref = (d: LegalDoc) => `/van-ban/xem?id=${d.id}`;

/** Đường dẫn file toàn văn (chưa thêm đường dẫn gốc của web). */
export const docFile = (d: LegalDoc) => `/van-ban-goc/${d.id}.${d.html ? "html" : "pdf"}`;
