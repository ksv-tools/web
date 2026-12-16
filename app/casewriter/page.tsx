import type { Metadata } from "next";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { Fold } from "@/components/Fold";
import { PageHead } from "@/components/PageHead";
import { withBase } from "@/lib/config";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "CaseWriter",
  description:
    "CaseWriter: app soạn văn bản tố tụng hình sự theo mẫu Thông tư 03/2026/TT-VKSTC, Quy chế 06. Nhập thông tin vụ án một lần, xuất Word đúng thể thức; hồ sơ không rời máy.",
};

const STAGES = [
  { name: "Tin báo", note: "Tiếp nhận, giải quyết nguồn tin; bắt, tạm giữ, gia hạn tạm giữ" },
  { name: "Điều tra", note: "Phê chuẩn, biện pháp ngăn chặn, văn bản giai đoạn điều tra; gia hạn, yêu cầu điều tra" },
  { name: "Truy tố", note: "Kết luận điều tra, cáo trạng, gia hạn truy tố, trả hồ sơ, đình chỉ" },
  { name: "Xét xử", note: "Luận tội, đề cương xét hỏi, tranh luận, kiểm sát bản án, kháng nghị" },
];

export default async function CaseWriterPage() {
  const release = await latestRelease("casewriter");

  return (
    <>
      <PageHead
        title="CaseWriter"
        image="/anh/cong-cu/mau-van-ban.jpg"
        lead="Nhập thông tin vụ án một lần, chọn mẫu, bấm Xuất Word — văn bản tố tụng ra đúng mẫu, đúng thể thức."
        crumbs={[{ href: "/casewriter", label: "CaseWriter" }]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag">Hình sự</span>
          <span className="tag">Đủ 4 giai đoạn</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap tool-layout">
          <article className="prose">
            <img
              src={withBase("/anh/casewriter-app.jpg")}
              alt="Cửa sổ CaseWriter với vụ án mẫu"
              style={{ width: "100%", borderRadius: 8, border: "1px solid var(--line)", marginBottom: 24 }}
            />

            <h2>Tính năng</h2>
            <ul className="feature-list">
              <li>
                <b>Đúng mẫu chính thức</b>
                <span>Mẫu Thông tư 03/2026/TT-VKSTC và Quy chế 06; văn bản tự căn lề, cỡ chữ theo thể thức. Ô chưa có dữ liệu để &quot;…&quot; để điền tay.</span>
              </li>
              <li>
                <b>Nhập một lần, dùng cho mọi văn bản</b>
                <span>Thông tin đơn vị, cán bộ, vụ án, bị can nhập một lần; câu đề xuất, nhận xét, mốc thời hạn tạm giữ, tạm giam, gia hạn tự điền.</span>
              </li>
              <li>
                <b>Nhập thông tin từ văn bản</b>
                <span>Đọc văn bản của cơ quan điều tra, kết luận điều tra, bản án, lệnh và quyết định đã ký (PDF scan, ảnh, Word) ngay trên máy để điền sẵn.</span>
              </li>
              <li>
                <b>Báo thiếu trước khi xuất</b>
                <span>Thiếu ô bắt buộc thì app không xuất, báo đỏ và khoanh đúng ô cần điền.</span>
              </li>
              <li>
                <b>Hồ sơ không rời máy</b>
                <span>Hồ sơ và văn bản lưu trên máy (không để trong OneDrive). Đọc lại bằng AI là tùy chọn, chỉ gửi dòng số/ngày cắt ra khi bấm.</span>
              </li>
            </ul>

            <h2>Các giai đoạn</h2>
            <ul className="feature-list">
              {STAGES.map((s) => (
                <li key={s.name}>
                  <b>{s.name}</b>
                  <span>{s.note}</span>
                </li>
              ))}
            </ul>

            <Fold title="Cách dùng">
              <ol>
                <li>
                  Tải app ở khung bên cạnh, giải nén cả thư mục rồi bấm đúp <strong>CaseWriter.exe</strong>. Giữ thư mục{" "}
                  <strong>screen_ai</strong> cạnh file exe.
                </li>
                <li>Lần đầu mở app, đăng nhập bằng tài khoản KSV Tools đã được duyệt.</li>
                <li>Điền Thông tin đơn vị (tên Viện kiểm sát, địa danh, lãnh đạo, Kiểm sát viên, Kiểm tra viên).</li>
                <li>
                  Tạo vụ án, nhập thông tin theo giai đoạn (gõ tay hoặc bấm <strong>Nhập thông tin từ văn bản</strong>), rồi chọn mẫu và bấm{" "}
                  <strong>Xuất Word</strong>.
                </li>
              </ol>
              <p>
                App tự kiểm tra bản mới; bấm <strong>Cập nhật app</strong> để cài.
              </p>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                Thông tin đọc từ văn bản scan có thể sai ở chỗ viết tay hoặc mờ: app đánh dấu chỗ không chắc để bạn xem lại. Luôn{" "}
                <strong>đối chiếu hồ sơ trước khi ký</strong>. Biên bản vụ việc chưa đọc được tự động. Mỗi tài khoản dùng tối đa 2 máy.
              </p>
            </Fold>
          </article>

          <aside className="aside">
            <DownloadPanel slug="casewriter" initial={release} />
            <div className="panel">
              <h3>Yêu cầu máy</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Windows 10 hoặc 11 (64 bit), có trình duyệt Edge hoặc Chrome (Windows có sẵn Edge). Không cần quyền quản trị máy.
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
