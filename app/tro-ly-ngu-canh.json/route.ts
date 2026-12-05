/** Tài liệu nền cho Trợ lý KSV (AI), dựng sẵn lúc build; trình duyệt lọc rồi mới gửi. Xem lib/tro-ly/CLAUDE.md. */
import { buildPieces } from "@/lib/tro-ly/ngu-canh";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildPieces());
}
