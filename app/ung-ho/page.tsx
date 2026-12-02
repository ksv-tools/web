import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/config";

/** Trang cũ: phần Ủng hộ đã chuyển vào trang Giới thiệu. Giữ đường dẫn để liên kết cũ không hỏng. */
export const metadata: Metadata = { title: "Ủng hộ tác giả", robots: { index: false } };

export default function DonatePage() {
  return (
    <section className="section">
      <meta httpEquiv="refresh" content={`0; url=${withBase("/gioi-thieu/#ung-ho")}`} />
      <div className="wrap">
        <p>
          Phần ủng hộ đã chuyển vào trang{" "}
          <Link href="/gioi-thieu#ung-ho" className="link">
            Giới thiệu
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
