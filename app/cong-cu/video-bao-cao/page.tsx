import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Video báo cáo",
  description: "Làm video báo cáo tổng kết và tin ngắn của đơn vị từ lời viết sẵn, ảnh và clip: tự đọc giọng tiếng Việt, tự dựng nháp, xuất video.",
};

export default async function VideoBaoCaoPage() {
  const release = await latestRelease("video-bao-cao");

  return (
    <>
      <PageHead
        title="Video báo cáo"
        image="/anh/cong-cu.jpg"
        lead="Đưa lời viết sẵn và thư mục ảnh, clip vào, app đọc giọng tiếng Việt, dựng nháp rồi xuất video báo cáo tổng kết hoặc tin ngắn."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/video-bao-cao", label: "Video báo cáo" },
        ]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag">Dùng chung</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap tool-layout">
          <article className="prose">
            <h2>Tính năng</h2>
            <ul className="feature-list">
              <li>
                <b>Báo cáo dài và tin ngắn</b>
                <span>Báo cáo tổng kết nhập từ file Word chia theo Phần. Tin ngắn 1–3 phút dán lời là làm được, xuất cỡ ngang và cỡ dọc cho điện thoại.</span>
              </li>
              <li>
                <b>Giọng đọc tiếng Việt</b>
                <span>7 giọng nam, nữ miền Bắc. Tự đọc đúng số, ngày tháng, chữ viết tắt; có từ điển để sửa cách đọc.</span>
              </li>
              <li>
                <b>Tự dựng nháp</b>
                <span>Ghép ảnh, clip theo tên thư mục và tên tệp cho khớp lời đọc. Thay ảnh, đổi đoạn clip, chỉnh từng cảnh dễ dàng.</span>
              </li>
              <li>
                <b>Số liệu trên hình</b>
                <span>Khung số, biểu đồ vành khuyên, cột, thanh tiến độ; tít, tên người phát biểu, logo và tên đơn vị.</span>
              </li>
              <li>
                <b>Chỉnh hình và soát lỗi</b>
                <span>Cắt khung, làm mờ mặt, chống rung. App chỉ ra hình lặp, clip hết sớm, thiếu tệp trước khi xuất.</span>
              </li>
              <li>
                <b>Chạy trên máy</b>
                <span>Ảnh, clip, lời đọc xử lý ngay trên máy, không gửi đi đâu.</span>
              </li>
            </ul>

            <Fold title="Cách dùng">
              <ol>
                <li>Tải app ở khung bên cạnh, giải nén cả thư mục rồi bấm đúp file <strong>Video báo cáo.exe</strong>.</li>
                <li>Lần đầu mở app, đăng nhập bằng tài khoản đã được duyệt hoặc dán mã kích hoạt, rồi nhập tên đơn vị.</li>
                <li>Bấm <strong>Dự án mới</strong>, chọn Báo cáo tổng kết hoặc Tin ngắn, đưa lời và thư mục ảnh vào.</li>
                <li>Bấm <strong>Dựng nháp</strong>: app đọc giọng rồi xếp cảnh. Xem lại từng cảnh, sửa chỗ chưa đúng.</li>
                <li>Bấm <strong>Xuất video</strong>.</li>
              </ol>
              <p>
                Trong app có nút <strong>Hướng dẫn</strong> (phím F1) chỉ từng bước: viết lời, đặt tên ảnh, quay cảnh nào, soát gì trước khi xuất.
              </p>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                App ghép ảnh theo <strong>tên tệp</strong>, không nhìn được nội dung trong ảnh: luôn tự xem lại cả video trước khi chiếu hoặc
                đăng. Không đưa hình rõ mặt bị can, bị hại, người liên quan trong vụ án; cần dùng thì làm mờ mặt và xem lại hết đoạn. Nghe
                kỹ tên người, chức vụ, con số.
              </p>
            </Fold>
          </article>

          <aside className="aside">
            <DownloadPanel slug="video-bao-cao" initial={release} />
            <div className="panel">
              <h3>Yêu cầu máy</h3>
              <p className="panel-msg" style={{ marginTop: 0 }}>
                Windows 10 hoặc 11 bản 64-bit, RAM từ 8 GB (nên có 16 GB), ổ đĩa trống 10 GB. File tải nặng vì đã kèm sẵn giọng đọc. Không cần
                quyền quản trị máy.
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
