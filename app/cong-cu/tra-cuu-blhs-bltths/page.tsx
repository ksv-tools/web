import type { Metadata } from "next";
import Link from "next/link";
import { Fold } from "@/components/Fold";
import { LawCompare } from "@/components/LawCompare";
import { PageHead } from "@/components/PageHead";
import { AUTHOR } from "@/lib/config";

export const metadata: Metadata = {
  title: "So sánh BLHS, BLTTHS 2015 và 2026",
  description:
    "Tra cứu, so sánh từng điều Bộ luật Hình sự, Bộ luật Tố tụng hình sự 2015 và 2026: nguyên văn cũ, mới, nội dung sửa đổi, quy định thi hành và chuyển tiếp.",
};

const VAN_BAN = [
  ["blhs-2026-36-qh16", "Bộ luật Hình sự số 36/2026/QH16"],
  ["bltths-2026-50-qh16", "Bộ luật Tố tụng hình sự số 50/2026/QH16"],
  ["nq-54-2026-qh16", "Nghị quyết số 54/2026/QH16 về thi hành Bộ luật Hình sự"],
  ["nq-60-2026-qh16", "Nghị quyết số 60/2026/QH16 về thi hành Bộ luật Tố tụng hình sự"],
  ["cv-732-2026-tandtc", "Công văn số 732/TANDTC-PC về áp dụng một số quy định từ ngày 03/12/2026"],
  ["blhs-hop-nhat", "Bộ luật Hình sự 2015, văn bản hợp nhất"],
  ["bltths-hop-nhat", "Bộ luật Tố tụng hình sự 2015, văn bản hợp nhất"],
  ["bang-so-sanh-blhs-2015-2026", "Bảng so sánh Bộ luật Hình sự 2015 và 2026 (bản PDF đủ các điều)"],
];

export default function LawComparePage() {
  return (
    <>
      <PageHead
        compact
        title="So sánh BLHS, BLTTHS 2015 và 2026"
        image="/anh/cong-cu/tra-cuu-blhs-bltths.jpg"
        lead="Gõ số điều, tên tội hoặc từ khóa để xem nguyên văn cũ, mới, nội dung sửa đổi và quy định chuyển tiếp."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/tra-cuu-blhs-bltths", label: "So sánh BLHS, BLTTHS" },
        ]}
      />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <LawCompare />
          <p className="sl-by">Biên tập, bổ sung: {AUTHOR}</p>
          <div className="prose tg-law">
            <Fold title="Cách dùng và lưu ý">
              <ul>
                <li>
                  Gõ <strong>số điều</strong> (174, Điều 237) để tìm theo cả luật mới và luật cũ; gõ từ khóa để tìm trong toàn bộ nội
                  dung, có dấu hay không dấu đều được. Tích <strong>Tìm cụm từ chính xác</strong> để chỉ lấy đúng nguyên cụm, đúng dấu.
                </li>
                <li>
                  <strong>Tô khác biệt</strong> là so sánh tự động theo từ: phần bỏ gạch ngang, phần thêm gạch chân. Chỉ để đọc nhanh;
                  căn cứ áp dụng là nguyên văn văn bản.
                </li>
                <li>
                  Bộ luật Hình sự, Bộ luật Tố tụng hình sự 2026 có hiệu lực từ <strong>01/3/2027</strong>; một số quy định áp dụng từ{" "}
                  <strong>03/12/2026</strong>. Nhãn trên từng mục gắn tự động theo nội dung phần Thi hành và chuyển tiếp.
                </li>
                <li>
                  Phần Tố tụng hình sự: mục gắn nhãn <strong>Ghép tự động</strong> do máy đặt cả điều cũ và điều mới cạnh nhau, chưa
                  biên tập nội dung sửa đổi. Điều giữ nguyên lời văn thì trang báo riêng.
                </li>
                <li>Tài liệu tham khảo, không phải văn bản quy phạm. Đối chiếu văn bản gốc trước khi viện dẫn.</li>
              </ul>
            </Fold>
            <Fold title="Văn bản căn cứ">
              <ul>
                {VAN_BAN.map(([id, ten]) => (
                  <li key={id}>
                    <Link href={`/van-ban/xem?id=${id}`}>{ten}</Link>
                  </li>
                ))}
              </ul>
            </Fold>
          </div>
        </div>
      </section>
    </>
  );
}
