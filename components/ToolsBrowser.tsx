import { READY_TOOLS } from "@/lib/tools";
import { FeedbackButton } from "./Feedback";
import { PageHead } from "./PageHead";
import { ToolCard } from "./ToolCard";

/** Trang Bộ công cụ: chỉ hiện công cụ đã dùng được (công cụ "Sắp có" ẩn hẳn). */
export function ToolsView() {
  return (
    <>
      <PageHead
        title="Bộ công cụ"
        image="/anh/cong-cu.jpg"
        lead="Công cụ hỗ trợ nghiệp vụ: tải app về máy hoặc dùng ngay trên web."
        crumbs={[{ href: "/cong-cu", label: "Bộ công cụ" }]}
      >
        <div className="fb-head-btn">
          <FeedbackButton className="btn btn-primary" />
          <span>Cần sửa hoặc thêm tính năng gì, cứ gửi.</span>
        </div>
      </PageHead>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="tool-grid">
            {READY_TOOLS.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
