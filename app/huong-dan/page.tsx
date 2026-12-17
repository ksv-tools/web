import type { Metadata } from "next";
import { Fold } from "@/components/Fold";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Hướng dẫn" };

export default function GuidePage() {
  return (
    <>
      <PageHead
        title="Hướng dẫn sử dụng"
        image="/anh/huong-dan.jpg"
        lead="Đăng nhập, tải và kích hoạt app, và tạo khóa API khi cần dùng chức năng AI."
        crumbs={[{ href: "/huong-dan", label: "Hướng dẫn" }]}
      />
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <article className="prose" style={{ maxWidth: 760 }}>
            <Fold title="1. Đăng nhập">
              <p>
                Văn bản công khai xem tự do. Muốn dùng app tải về máy và xem văn bản nội bộ, vào{" "}
                <Link href="/dang-nhap?tab=dang-ky" className="link">Tạo tài khoản</Link>: điền họ tên, đơn vị, email, mật khẩu,
                hoặc bấm <em>Tiếp tục với Google</em>. Người quản trị duyệt xong sẽ có email báo; từ đó đăng nhập dùng không
                hết hạn trên trình duyệt đó. Quên mật khẩu thì bấm <em>Quên mật khẩu?</em> để nhận mã qua email.
              </p>
            </Fold>

            <Fold title="2. Dùng công cụ">
              <ul>
                <li>
                  <strong>Công cụ dùng ngay</strong> chạy trong trình duyệt; dữ liệu bạn nhập không gửi lên trang.
                </li>
                <li>
                  <strong>Công cụ tải về máy</strong> là app Windows. Bấm <em>Tải về</em> ở trang của công cụ; mở app lần đầu thì
                  kích hoạt bằng tài khoản đã được duyệt. App có sẵn chức năng tự cập nhật nên thường chỉ cần tải một lần.
                </li>
              </ul>
            </Fold>

            <Fold title="3. Tạo khóa API cho chức năng AI" id="khoa-api">
              <p>
                Một số công cụ có chức năng nâng cao dùng AI (ví dụ đọc chữ viết tay). Chức năng này <strong>tắt sẵn</strong>;
                muốn dùng thì bạn tạo một khóa API (một dãy ký tự bí mật) rồi dán vào phần <em>Cài đặt</em> của công cụ.
                Không có khóa, công cụ vẫn chạy bình thường.
              </p>

              <h3>Khóa Gemini (Google)</h3>
              <p>Công cụ Tách hồ sơ scan dùng loại khóa này. Có gói miễn phí, giới hạn số lượt dùng mỗi ngày.</p>
              <ol>
                <li>
                  Mở{" "}
                  <a href="https://aistudio.google.com/apikey" className="link" target="_blank" rel="noopener noreferrer">
                    aistudio.google.com/apikey
                  </a>{" "}
                  và đăng nhập bằng tài khoản Google.
                </li>
                <li>Lần đầu vào, đọc và đồng ý điều khoản của Google AI Studio.</li>
                <li>
                  Bấm <strong>Create API key</strong> (Tạo khóa API). Nếu được hỏi chọn dự án, chọn dự án có sẵn hoặc để
                  Google tạo dự án mới.
                </li>
                <li>
                  Khóa hiện ra, bắt đầu bằng <code>AIza</code> hoặc <code>AQ.</code> (kiểu mới). Bấm biểu tượng sao chép.
                </li>
                <li>
                  Mở công cụ, vào <strong>Cài đặt</strong>, dán khóa vào ô khóa Gemini và lưu.
                </li>
              </ol>
              <p>
                Muốn dùng nhiều hơn hạn mức miễn phí: trong AI Studio chọn <em>Set up billing</em> để gắn thẻ thanh toán cho
                dự án; khi đó tính phí theo lượng dùng.
              </p>

              <h3>Khóa ChatGPT (OpenAI)</h3>
              <p>
                Dành cho công cụ có hỗ trợ ChatGPT. Lưu ý: khóa API <strong>tính phí riêng</strong>, không đi kèm gói
                ChatGPT Plus, và phải nạp tiền trước mới dùng được.
              </p>
              <ol>
                <li>
                  Mở{" "}
                  <a href="https://platform.openai.com" className="link" target="_blank" rel="noopener noreferrer">
                    platform.openai.com
                  </a>{" "}
                  và đăng nhập (dùng được tài khoản ChatGPT sẵn có).
                </li>
                <li>
                  Vào <strong>Settings → Billing</strong>, thêm phương thức thanh toán và nạp số tiền tối thiểu.
                </li>
                <li>
                  Vào{" "}
                  <a href="https://platform.openai.com/api-keys" className="link" target="_blank" rel="noopener noreferrer">
                    API keys
                  </a>
                  , bấm <strong>Create new secret key</strong>, đặt tên dễ nhớ (ví dụ tên công cụ), bấm tạo.
                </li>
                <li>
                  Chép khóa ngay (bắt đầu bằng <code>sk-</code>). Khóa <strong>chỉ hiện một lần</strong>; nếu quên, phải tạo
                  khóa mới.
                </li>
                <li>Mở công cụ, vào Cài đặt, dán khóa và lưu.</li>
              </ol>

              <h3>Giữ khóa an toàn</h3>
              <ul>
                <li>Khóa như mật khẩu: không gửi qua tin nhắn, email, không chụp màn hình chia sẻ.</li>
                <li>Mỗi người tự tạo khóa của mình, không dùng chung.</li>
                <li>Nghi bị lộ thì vào trang tạo khóa, xóa khóa cũ và tạo khóa mới.</li>
                <li>Chỉ bật AI khi cần và tuân thủ quy định bảo mật của đơn vị.</li>
              </ul>
            </Fold>

            <Fold title="Câu hỏi thường gặp">
              <h3>Tải về bị Windows cảnh báo?</h3>
              <p>
                App chưa có chữ ký số (chứng thư số mua theo năm) nên lần đầu mở, Windows có thể báo{" "}
                <em>Windows protected your PC</em>. Nếu bạn tải từ trang này: bấm <strong>More info</strong> rồi{" "}
                <strong>Run anyway</strong>; các lần sau không hỏi lại. Trình duyệt báo file &quot;không thường được tải&quot;
                thì chọn <em>Giữ lại</em> (Keep).
              </p>
              <h3>Có được chia sẻ file app cho người khác?</h3>
              <p>
                File app chép sang máy khác không dùng được nếu chưa kích hoạt: mở lần đầu phải đăng nhập bằng tài khoản đã được
                duyệt (email, mật khẩu hoặc mã kích hoạt lấy ở trang Tài khoản), mỗi tài khoản tối đa 2 máy. Mời đồng nghiệp tự
                đăng ký tài khoản.
              </p>
              <h3>App có cần mạng không?</h3>
              <p>
                App kiểm tra tài khoản mỗi lần mở. Không có mạng vẫn dùng được trong 7 ngày kể từ lần kiểm tra gần nhất.
              </p>
              <h3>Có được tải hồ sơ lên trang?</h3>
              <p>Không. Trang không nhận file hồ sơ. Tuyệt đối không đăng tài liệu mật hay hồ sơ vụ án lên bất kỳ đâu trên trang.</p>
            </Fold>
          </article>
        </div>
      </section>
    </>
  );
}
