import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { PdfToWordOnline } from "@/components/PdfToWordOnline";

export const metadata: Metadata = {
  title: "Chuyển PDF sang Word trực tuyến",
  description: "Đọc PDF scan, ảnh chụp (kể cả chữ viết tay) bằng AI ngay trên trình duyệt, sửa và tải về Word.",
};

export default function ChuyenTrucTuyenPage() {
  return (
    <>
      <PageHead
        title="Chuyển PDF sang Word trực tuyến"
        compact
        lead="File mở ngay trong trình duyệt của bạn; ảnh trang gửi thẳng tới Google Gemini bằng khóa của bạn để đọc. Trang web không nhận hay lưu hồ sơ."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/chuyen-pdf-sang-word", label: "Chuyển PDF sang Word" },
          { href: "/cong-cu/chuyen-pdf-sang-word/truc-tuyen", label: "Trực tuyến" },
        ]}
      />
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap">
          <PdfToWordOnline />
        </div>
      </section>
    </>
  );
}
