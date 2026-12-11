import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { DownloadPanel } from "@/components/DownloadPanel";
import { Icon } from "@/components/Icon";
import { PageHead } from "@/components/PageHead";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: "Chuyển PDF sang Word",
  description:
    "Đọc hồ sơ scan (PDF, ảnh chụp), kể cả chữ viết tay, thành chữ để sửa và xuất ra Word. Tải app về máy hoặc chuyển ngay trên web.",
};

export default async function ChuyenPdfSangWordPage() {
  const release = await latestRelease("chuyen-pdf-sang-word");

  return (
    <>
      <PageHead
        title="Chuyển PDF sang Word"
        image="/anh/cong-cu.jpg"
        lead="Đọc hồ sơ scan (PDF, ảnh chụp), kể cả lời khai, biên bản viết tay, thành chữ để sửa và xuất ra Word. Chọn một trong hai cách dùng."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/chuyen-pdf-sang-word", label: "Chuyển PDF sang Word" },
        ]}
      >
        <div className="tool-meta" style={{ marginTop: 24 }}>
          <span className="tag tag-ready">Tải về máy</span>
          <span className="tag tag-ready">Dùng ngay trên web</span>
          <span className="tag">Dùng chung</span>
        </div>
      </PageHead>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="choice-grid">
            <div className="choice">
              <div className="choice-head">
                <span>
                  <Icon name="monitor" size={22} />
                </span>
                <h2>Tải app về máy</h2>
              </div>
              <p>Chạy trên Windows, dùng được cả khi hồ sơ không được gửi ra ngoài.</p>
              <ul>
                <li>
                  <b>Đọc bằng máy</b>, xử lý ngay trên máy, không gửi tài liệu đi đâu: đọc tốt chữ in tiếng Việt, tiếng
                  Anh, bản mờ, trang xoay ngang; tự ghép dòng thành đoạn.
                </li>
                <li>
                  <b>Đọc bằng AI</b> (Gemini, khóa của bạn) cho chữ viết tay, mẫu in điền tay.
                </li>
                <li>Chữ chưa chắc chắn tô vàng; <b>Nhớ từ</b> để lần sau tự sửa lỗi máy hay gặp.</li>
                <li>Lưu tiến độ: tắt app mở lại không mất chữ đã đọc, đã sửa.</li>
              </ul>
              <DownloadPanel slug="chuyen-pdf-sang-word" initial={release} />
            </div>

            <div className="choice choice-web">
              <div className="choice-head">
                <span>
                  <Icon name="external" size={22} />
                </span>
                <h2>Chuyển ngay trên web</h2>
              </div>
              <p>Không cần cài đặt, mở bằng trình duyệt trên mọi máy. Dùng AI để đọc.</p>
              <ul>
                <li>File PDF mở ngay trong trình duyệt của bạn, không tải lên trang web này.</li>
                <li>
                  Ảnh trang gửi thẳng tới Google Gemini bằng khóa của bạn để đọc, kể cả chữ viết tay. Tạo khóa miễn phí
                  tại Google AI Studio.
                </li>
                <li>Sửa chữ, đối chiếu chữ tô vàng với ảnh trang, tải về Word hoặc TXT.</li>
                <li>
                  <b>Không dùng với tài liệu mật, hồ sơ chưa ẩn danh.</b> Khi đó dùng app tải về, đọc bằng máy.
                </li>
              </ul>
              <div className="choice-cta panel">
                <Link href="/cong-cu/chuyen-pdf-sang-word/truc-tuyen" className="btn btn-primary">
                  Mở trang chuyển trực tuyến <Icon name="arrow" size={18} />
                </Link>
                <p className="panel-msg" style={{ marginTop: 0 }}>
                  Không cần đăng nhập. Cần khóa Google Gemini và Internet.
                </p>
              </div>
            </div>
          </div>

          <div className="compare prose">
            <Fold title="Nên dùng cách nào?">
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th></th>
                      <th>App tải về</th>
                      <th>Trên web</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Chữ in</td>
                      <td>Đọc bằng máy, 1 đến 2 giây một trang, không gửi đi đâu</td>
                      <td>Đọc bằng AI</td>
                    </tr>
                    <tr>
                      <td>Chữ viết tay</td>
                      <td>Đọc bằng AI</td>
                      <td>Đọc bằng AI</td>
                    </tr>
                    <tr>
                      <td>Tài liệu mật, hồ sơ chưa ẩn danh</td>
                      <td>Dùng được (chỉ đọc bằng máy)</td>
                      <td>Không dùng</td>
                    </tr>
                    <tr>
                      <td>Cài đặt</td>
                      <td>Tải file nén khoảng 64 MB, giải nén, Windows 10/11</td>
                      <td>Không cần, mọi trình duyệt mới</td>
                    </tr>
                    <tr>
                      <td>Lưu tiến độ</td>
                      <td>Có, mở lại file là còn nguyên</td>
                      <td>Không, đóng trang là mất (tải Word trước)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Fold>

            <Fold title="Lưu ý khi sử dụng">
              <p>
                Đọc bằng AI gửi ảnh trang tới Google bằng khóa của bạn; trang web này không nhận hay lưu hồ sơ. Khóa gói
                miễn phí: Google có thể dùng dữ liệu gửi lên để cải thiện sản phẩm. AI chép nguyên văn và tô vàng chỗ không
                chắc, nhưng vẫn có thể đọc sai mà không báo (nhất là dấu thanh của tên riêng). Bản chữ để tra cứu; trích dẫn
                vào văn bản tố tụng phải đối chiếu bản gốc.
              </p>
              <p>
                App tải về: giải nén cả thư mục rồi bấm đúp <strong>Chuyển PDF sang Word.exe</strong>, giữ nguyên thư mục{" "}
                <code>screen_ai</code> cạnh file exe. Nếu Windows báo &quot;Windows protected your PC&quot;, bấm{" "}
                <strong>More info → Run anyway</strong>.
              </p>
            </Fold>
          </div>
        </div>
      </section>
    </>
  );
}
