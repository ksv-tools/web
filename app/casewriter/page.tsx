import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "CaseWriter",
  description: "CaseWriter: trợ lý soạn văn bản nghiệp vụ kiểm sát. Sắp ra mắt.",
};

export default function CaseWriterPage() {
  return (
    <>
      <PageHead
        title="CaseWriter"
        image="/anh/cong-cu/mau-van-ban.jpg"
        lead="Trợ lý soạn văn bản nghiệp vụ kiểm sát."
        crumbs={[{ href: "/casewriter", label: "CaseWriter" }]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-soon">Sắp ra mắt</span>
        </div>
      </PageHead>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="prose" style={{ maxWidth: 760 }}>
            <h2>Sắp ra mắt</h2>
            <p>CaseWriter đang được xây dựng. Khi sẵn sàng, trang này sẽ có hướng dẫn và nút dùng ngay.</p>
            <p>
              Trong lúc chờ, xem các{" "}
              <Link href="/cong-cu" className="link">
                công cụ đã có
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
