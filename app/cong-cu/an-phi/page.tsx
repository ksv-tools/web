import type { Metadata } from "next";
import { AnPhiCalc } from "@/components/AnPhiCalc";
import { Fold } from "@/components/Fold";
import { PageHead } from "@/components/PageHead";
import { BIEU, LE_PHI, LINH_TEN, MUC, fmtTien, type Linh } from "@/lib/an-phi/calc";

export const metadata: Metadata = {
  title: "Tính án phí, lệ phí",
  description:
    "Tính án phí hình sự, dân sự, kinh doanh thương mại, lao động, hành chính sơ thẩm và phúc thẩm, tạm ứng án phí, lệ phí Tòa án theo Nghị quyết 326/2016/UBTVQH14. Chạy ngay trên trình duyệt.",
};

const d = (n: number) => `${fmtTien(n)} đồng`;

function BieuGiaNgach({ linh }: { linh: Linh }) {
  const { muc, bac } = BIEU[linh];
  return (
    <>
      <h3>
        {muc}. {LINH_TEN[linh]} có giá ngạch
      </h3>
      <table className="table ap-table">
        <tbody>
          {bac.map((b) => (
            <tr key={b.diem}>
              <td>{b.diem}</td>
              <td>{b.moTa}</td>
              <td>
                {b.bp === 0
                  ? d(b.co)
                  : `${b.co ? `${d(b.co)} + ` : ""}${String(b.bp / 100).replace(".", ",")}% ${
                      b.vuot ? `của phần vượt quá ${d(b.vuot)}` : "giá trị tranh chấp"
                    }${b.toiThieu ? `, không thấp hơn ${d(b.toiThieu)}` : ""}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function AnPhiPage() {
  return (
    <>
      <PageHead
        title="Tính án phí, lệ phí"
        image="/anh/cong-cu/an-phi.jpg"
        lead="Tính án phí hình sự, dân sự, kinh doanh thương mại, lao động, hành chính; sơ thẩm, phúc thẩm, tạm ứng án phí và lệ phí Tòa án theo Nghị quyết 326/2016/UBTVQH14; ra sẵn câu ghi vào bản án. Tính ngay trên trình duyệt, không gửi dữ liệu đi đâu."
        crumbs={[
          { href: "/cong-cu", label: "Bộ công cụ" },
          { href: "/cong-cu/an-phi", label: "Tính án phí, lệ phí" },
        ]}
      />
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap">
          <AnPhiCalc>
            <div className="prose tg-law">
              <Fold title="Cách tính">
                <ul>
                  <li>
                    Vụ án <strong>có giá ngạch</strong> là vụ án mà yêu cầu của đương sự là một số tiền hoặc tài sản xác định
                    được bằng số tiền cụ thể; còn lại là <strong>không có giá ngạch</strong> (Điều 24).
                  </li>
                  <li>
                    Án phí có giá ngạch tính theo biểu lũy tiến: phần vượt mỗi mốc tính theo tỷ lệ của bậc đó, cộng số tiền
                    cố định của bậc. Kết quả làm tròn đến đồng.
                  </li>
                  <li>
                    Yêu cầu được chấp nhận một phần: bị đơn chịu án phí tính trên phần được chấp nhận, nguyên đơn chịu án phí
                    tính trên phần không được chấp nhận, mỗi phần tính riêng theo biểu (khoản 4 Điều 26).
                  </li>
                  <li>
                    Hòa giải thành trước khi mở phiên tòa: chịu 50% mức án phí, kể cả vụ án không có giá ngạch (khoản 7
                    Điều 26). Thỏa thuận tại phiên tòa sơ thẩm vẫn chịu như xét xử (khoản 8). Thuận tình ly hôn: mỗi bên
                    chịu 50% (điểm a khoản 5 Điều 27).
                  </li>
                  <li>
                    Tạm ứng án phí sơ thẩm có giá ngạch bằng 50% án phí tính trên giá trị yêu cầu, không thấp hơn mức không
                    có giá ngạch; thủ tục rút gọn bằng 50% mức đó (khoản 2, 4 Điều 7). Tạm ứng án phí phúc thẩm bằng mức án
                    phí phúc thẩm.
                  </li>
                  <li>
                    Vụ án hình sự: người bị kết án chịu {d(MUC.hsST)} án phí hình sự sơ thẩm; phần bồi thường chịu án phí
                    dân sự sơ thẩm theo biểu dân sự có giá ngạch, trừ số tiền đã tự nguyện nộp trước khi mở phiên tòa; thỏa
                    thuận được bồi thường trước khi mở phiên tòa thì không chịu án phí dân sự (điểm f, g khoản 1 Điều 23).
                  </li>
                  <li>
                    Miễn án phí (Điều 12): người lao động đòi lương, trợ cấp, bảo hiểm, bồi thường tai nạn lao động; người
                    yêu cầu cấp dưỡng, xác định cha mẹ; người yêu cầu bồi thường về tính mạng, sức khỏe, danh dự, nhân phẩm,
                    uy tín; trẻ em, hộ nghèo, cận nghèo, người cao tuổi, người khuyết tật, người có công… Giảm 50% khi gặp
                    sự kiện bất khả kháng, có xác nhận của UBND cấp xã (Điều 13).
                  </li>
                </ul>
                <p>
                  Ví dụ: tranh chấp dân sự 1.000.000.000 đồng, Tòa án chấp nhận 700.000.000 đồng → bị đơn chịu 20.000.000 +
                  4% × 300.000.000 = 32.000.000 đồng; nguyên đơn chịu 5% × 300.000.000 = 15.000.000 đồng.
                </p>
                <p>
                  Căn cứ: Nghị quyết số 326/2016/UBTVQH14 ngày 30/12/2016 của Ủy ban Thường vụ Quốc hội (hiệu lực từ
                  01/01/2017). Kết quả để tham khảo; đối chiếu hồ sơ vụ án và văn bản mới nhất trước khi ký, kiểm sát.
                </p>
              </Fold>
              <Fold title="Biểu mức án phí, lệ phí (Danh mục kèm Nghị quyết 326)">
                <h3>Án phí cố định</h3>
                <table className="table ap-table">
                  <tbody>
                    <tr><td>Án phí hình sự sơ thẩm, phúc thẩm</td><td>{d(MUC.hsST)}</td></tr>
                    <tr><td>Dân sự, hôn nhân và gia đình, lao động sơ thẩm không có giá ngạch</td><td>{d(MUC.dsKhongGiaNgach)}</td></tr>
                    <tr><td>Kinh doanh, thương mại sơ thẩm không có giá ngạch</td><td>{d(MUC.kdtmKhongGiaNgach)}</td></tr>
                    <tr><td>Dân sự, hôn nhân và gia đình, lao động phúc thẩm</td><td>{d(MUC.dsPT)}</td></tr>
                    <tr><td>Kinh doanh, thương mại phúc thẩm</td><td>{d(MUC.kdtmPT)}</td></tr>
                    <tr><td>Án phí hành chính sơ thẩm, phúc thẩm</td><td>{d(MUC.hcST)}</td></tr>
                  </tbody>
                </table>
                <BieuGiaNgach linh="ds" />
                <BieuGiaNgach linh="kdtm" />
                <BieuGiaNgach linh="ld" />
                <h3>Lệ phí Tòa án</h3>
                <table className="table ap-table">
                  <tbody>
                    {LE_PHI.map((x) => (
                      <tr key={x.ma}>
                        <td>{x.ten}</td>
                        <td>
                          {d(x.tien)}
                          {x.donVi ? `/${x.donVi}` : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Fold>
            </div>
          </AnPhiCalc>
        </div>
      </section>
    </>
  );
}
