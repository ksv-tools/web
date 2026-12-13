import type { Release } from "@/lib/release";
import { READY_TOOLS } from "@/lib/tools";
import { DownloadPanel } from "./DownloadPanel";
import { FeedbackButton } from "./Feedback";
import { PageHead } from "./PageHead";
import { ToolCard } from "./ToolCard";

/** Trang Bộ công cụ: chỉ hiện công cụ đã dùng được (công cụ "Sắp có" ẩn hẳn). */
export function ToolsView({ bundle }: { bundle: Release | null }) {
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
          <div className="bundle">
            <div>
              <h2>Bộ công cụ KS: tải một lần, đủ các app</h2>
              <p>
                Một file nén gồm 7 app chạy trên máy: Tách hồ sơ scan, Chuyển PDF sang Word, Sơ đồ tư duy hồ sơ hình sự,
                CaseWriter, Cảnh sát chính tả, Ẩn danh văn bản, Tính thời hạn, tính tuổi.
              </p>
              <ul>
                <li>Mở mọi công cụ từ một cửa sổ chung, có lối tắt trên Desktop.</li>
                <li>Kích hoạt tài khoản một lần cho cả bộ.</li>
                <li>Kiểm tra, cập nhật tất cả công cụ ở một chỗ.</li>
                <li>Giải nén cả thư mục rồi bấm đúp file “Bộ công cụ KS.exe”.</li>
              </ul>
            </div>
            <DownloadPanel slug="bo-cong-cu" initial={bundle} />
          </div>
        </div>
      </section>
    </>
  );
}
