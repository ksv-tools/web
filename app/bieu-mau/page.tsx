import type { Metadata } from "next";
import { Suspense } from "react";
import { FormsBrowser } from "@/components/FormsBrowser";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Biểu mẫu",
  description:
    "Biểu mẫu nghiệp vụ mới nhất của ngành Kiểm sát nhân dân theo lĩnh vực. Hình sự: Thông tư 03/2026/TT-VKSTC, Quy chế 06 và Quy chế 09 của VKSNDTC. Thi hành án hình sự: Quyết định 14/QĐ-VKSTC năm 2026. Tải .docx, đối chiếu căn cứ, hướng dẫn điền.",
};

export default function FormsPage() {
  return (
    <>
      <PageHead
        title="Biểu mẫu"
        image="/anh/cong-cu/mau-van-ban.jpg"
        lead="Biểu mẫu nghiệp vụ mới nhất của ngành Kiểm sát nhân dân theo từng lĩnh vực. Tải về hoặc đối chiếu; soạn văn bản tố tụng hình sự bằng app CaseWriter."
        crumbs={[{ href: "/bieu-mau", label: "Biểu mẫu" }]}
        compact
      />
      <section className="section vb-section">
        <Suspense>
          <FormsBrowser />
        </Suspense>
        <div className="wrap">
          <p className="doc-disclaimer">
            Biểu mẫu lấy từ văn bản do VKSND tối cao ban hành, đổi sang định dạng .docx để tiện chỉnh sửa. Trước khi sử dụng,
            hãy đối chiếu văn bản gốc và quy định mới nhất.
          </p>
        </div>
      </section>
    </>
  );
}
