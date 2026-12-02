/**
 * Mục thu gọn: chỉ hiện tiêu đề (giữ nguyên kiểu chữ tiêu đề của mục), bấm vào mới mở nội dung bên dưới.
 * Dùng thẻ details/summary của trình duyệt nên không cần JavaScript; `id` để liên kết tới (#khoa-api…).
 */
export function Fold({
  title,
  level = 2,
  id,
  open,
  children,
}: {
  title: React.ReactNode;
  level?: 2 | 3;
  id?: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <details className={`fold fold-${level}`} id={id} open={open}>
      <summary>
        <H>{title}</H>
        <span className="fold-icon" aria-hidden="true" />
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
