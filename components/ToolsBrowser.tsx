"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AREAS, type AreaId, TOOLS } from "@/lib/tools";
import { FeedbackButton } from "./Feedback";
import { PageHead } from "./PageHead";
import { ToolCard } from "./ToolCard";

/** Danh sách công cụ, lọc theo ?linh-vuc= (lọc trong trình duyệt vì web là trang tĩnh). */
export function ToolsBrowser() {
  const sp = useSearchParams();
  return <ToolsView area={AREAS.find((a) => a.id === sp.get("linh-vuc"))?.id} />;
}

export function ToolsView({ area }: { area?: AreaId }) {
  const list = area ? TOOLS.filter((t) => t.areas.includes(area)) : TOOLS;
  return (
    <>
      <PageHead
        title="Công cụ"
        image="/anh/cong-cu.jpg"
        lead="Công cụ đang dùng và sắp có."
        crumbs={[{ href: "/cong-cu", label: "Công cụ" }]}
      >
        <div className="tool-meta" style={{ marginTop: 28 }}>
          <Link href="/cong-cu" className={`tag ${!area ? "tag-ready" : ""}`}>
            Tất cả
          </Link>
          {AREAS.map((a) => (
            <Link key={a.id} href={`/cong-cu?linh-vuc=${a.id}`} className={`tag ${area === a.id ? "tag-ready" : ""}`}>
              {a.name}
            </Link>
          ))}
        </div>
        <div className="fb-head-btn">
          <FeedbackButton className="btn btn-primary" />
          <span>Cần sửa hoặc thêm tính năng gì, cứ gửi.</span>
        </div>
      </PageHead>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          {list.length ? (
            <div className="tool-grid">
              {list.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          ) : (
            <p className="empty">Chưa có công cụ cho lĩnh vực này.</p>
          )}
        </div>
      </section>
    </>
  );
}
