import type { Metadata } from "next";
import { FormsBrowser } from "@/components/FormsBrowser";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "Biểu mẫu tố tụng hình sự",
  description:
    "Biểu mẫu nghiệp vụ mới nhất của ngành Kiểm sát nhân dân phục vụ giải quyết án hình sự: Thông tư 03/2026/TT-VKSTC, Quy chế 06 và Quy chế 09 của VKSNDTC. Tải .docx, đối chiếu căn cứ, hướng dẫn điền.",
};

export default function FormsPage() {
  return (
    <>
      <PageHead
        title="Biểu mẫu tố tụng hình sự"
        image="/anh/cong-cu/mau-van-ban.jpg"
        lead="Biểu mẫu nghiệp vụ mới nhất của ngành Kiểm sát nhân dân phục vụ công tác giải quyết án hình sự, từ tiếp nhận nguồn tin đến giám đốc thẩm, tái thẩm. Tải về hoặc đối chiếu; soạn văn bản bằng app CaseWriter."
        crumbs={[{ href: "/bieu-mau", label: "Biểu mẫu tố tụng hình sự" }]}
        compact
      />
      <section className="section vb-section">
        <FormsBrowser />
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
