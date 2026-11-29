import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { PageHead } from "@/components/PageHead";
import { AUTHOR, DONATE, withBase } from "@/lib/config";

export const metadata: Metadata = { title: "Ủng hộ tác giả" };

export default function DonatePage() {
  const ready = Boolean(DONATE.account);
  return (
    <>
      <PageHead
        title="Ủng hộ tác giả"
        image="/anh/don-vi-tap-the.webp"
        lead="Mọi công cụ trên trang đều miễn phí. Nếu thấy hữu ích, anh chị có thể ủng hộ để tác giả có thêm động lực làm tiếp."
        crumbs={[{ href: "/ung-ho", label: "Ủng hộ tác giả" }]}
      />
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="wrap">
          {ready ? (
            <div className="donate">
              <div className="donate-qr">
                <span className="donate-tag">Quét mã VietQR · Napas 247</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={withBase(DONATE.qr)} alt="Mã QR chuyển khoản ủng hộ" width={600} height={600} />
                <p className="muted">Dùng được với mọi app ngân hàng và ví điện tử.</p>
              </div>

              <div className="donate-info">
                <h2>Thông tin chuyển khoản</h2>
                <p className="muted">Nếu không tiện quét mã, anh chị chuyển khoản theo thông tin dưới đây.</p>
                <dl>
                  <div>
                    <dt>Ngân hàng</dt>
                    <dd>
                      {DONATE.bankName}
                      {DONATE.bankShort && <span className="donate-badge">{DONATE.bankShort}</span>}
                    </dd>
                  </div>
                  <div className="is-main">
                    <dt>Số tài khoản</dt>
                    <dd>
                      <span className="donate-acc">{DONATE.account}</span>
                      <CopyButton text={DONATE.account} />
                    </dd>
                  </div>
                  <div>
                    <dt>Chủ tài khoản</dt>
                    <dd className="donate-holder">{DONATE.holder}</dd>
                  </div>
                  <div>
                    <dt>Nội dung chuyển khoản (gợi ý)</dt>
                    <dd>
                      <code>{DONATE.note}</code>
                      <CopyButton text={DONATE.note} />
                    </dd>
                  </div>
                </dl>
                <p className="donate-thanks">
                  Cảm ơn anh chị đã đồng hành. Mọi sự ủng hộ giúp {AUTHOR} duy trì trang và làm thêm công cụ mới cho đồng
                  nghiệp.
                </p>
              </div>
            </div>
          ) : (
            <p className="muted">Thông tin ủng hộ đang được cập nhật.</p>
          )}
        </div>
      </section>
    </>
  );
}
