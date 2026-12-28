import type { Metadata } from "next";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Hỗ trợ Phiếu kiểm sát Thi hành án Hình sự",
  description:
    "Đọc Quyết định thi hành án hình sự (PDF scan) và lập Phiếu kiểm sát Mẫu 77/TH, tự ghi Sổ thụ lý Excel.",
};

export default async function KsThahsPage() {
  const release = await latestRelease("ks-thahs");

  return (
    <>
      <PageHead
        title="Hỗ trợ Phiếu kiểm sát Thi hành án Hình sự"
        image="/anh/cong-cu.jpg"
        lead="Chọn Quyết định thi hành án của Tòa án — app đọc chữ, rà soát và lập Phiếu kiểm sát Mẫu 77/TH, ghi luôn vào Sổ thụ lý."
        crumbs={[
          { href: "/cong-cu", label: "Công cụ" },
          { href: "/cong-cu/ks-thahs", label: "Hỗ trợ Phiếu kiểm sát Thi hành án Hình sự" },
        ]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag">Thi hành án</span>
          <span className="tag">Hình sự</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap tool-layout">
          <article className="prose">
            <h2>App làm được gì</h2>
            <ul className="feature-list">
              <li>
                <b>Đọc Quyết định thi hành án</b>
                <span>
                  PDF scan, ảnh hoặc Word: phạt tù, tù cho hưởng án treo, cải tạo không giam giữ, ủy thác thi hành án.
                  Đọc chữ ngay trên máy, chữ máy đọc chưa chắc được tô vàng để rà lại.
                </span>
              </li>
              <li>
                <b>Lập Phiếu kiểm sát Mẫu 77/TH</b>
                <span>
                  Theo Quyết định 14/QĐ-VKSTC ngày 15/7/2026; câu chữ theo phiếu thực tế, điều luật Luật Thi hành án hình sự
                  năm 2025 theo từng loại quyết định. Xuất file Word để sửa và ký.
                </span>
              </li>
              <li>
                <b>Tự kiểm tra quyết định</b>
                <span>
                  Thời hạn gửi Viện kiểm sát (03 ngày làm việc), căn cứ điều luật, thời gian thử thách, quy đổi ngày tạm giữ
                  sang cải tạo không giam giữ, nơi nhận.
                </span>
              </li>
              <li>
                <b>Ghi Sổ thụ lý Excel</b>
                <span>
                  Chọn sổ của đơn vị, app thêm người mới nối tiếp đúng trang (Phạt tù, Án treo, Cải tạo), STT đánh tiếp,
                  không sửa dữ liệu cũ. Cột “Thời gian” tự tính còn bao lâu; hết hạn tô vàng.
                </span>
              </li>
            </ul>

            <h2>Cách dùng</h2>
            <ol>
              <li>
                Tải app ở khung bên cạnh, giải nén <strong>cả thư mục</strong> (giữ thư mục <code>screen_ai</code> cạnh app)
                rồi bấm đúp <strong>KS-THAHS.exe</strong>. Muốn có biểu tượng trên màn hình thì chạy{" "}
                <strong>Tao-loi-tat.bat</strong> một lần.
              </li>
              <li>
                Bấm <strong>Thông tin đơn vị</strong>: điền tên Viện kiểm sát, địa danh, kiểm sát viên, người ký; chọn Sổ thụ lý
                Excel của đơn vị nếu muốn app ghi sổ.
              </li>
              <li>Chọn file Quyết định, rà lại thông tin app đọc được, nhập ngày Viện kiểm sát nhận quyết định.</li>
              <li>
                Bấm <strong>Xuất phiếu Word</strong>. Phiếu lưu trong thư mục <code>KS-THAHS\Phieu</code> của máy.
              </li>
            </ol>

            <h2>Lưu ý khi sử dụng</h2>
            <p>
              App đọc văn bản <strong>ngay trên máy tính của bạn</strong>, không gửi đi đâu. Phiếu chỉ là bản dự thảo: kiểm sát
              viên đối chiếu hồ sơ trước khi ký. Danh sách ngày nghỉ lễ (file <code>ngay-nghi.json</code>) cần rà lại theo
              thông báo hằng năm.
            </p>
          </article>

          <aside className="aside">
            <DownloadPanel slug="ks-thahs" initial={release} />
            <div className="panel">
              <h3>Yêu cầu máy</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Windows 10 hoặc 11 (64-bit), có trình duyệt Edge (Windows có sẵn). Không cần quyền quản trị máy.
              </p>
            </div>
            <div className="panel">
              <h3>Cần hỗ trợ?</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Xem <Link href="/huong-dan" className="link">hướng dẫn chung</Link> hoặc liên hệ người quản trị trang.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
