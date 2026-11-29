/**
 * Đọc ảnh trang hồ sơ bằng Google Gemini, gọi thẳng từ trình duyệt bằng khóa của người dùng.
 * Trang web không có máy chủ: ảnh đi từ máy người dùng tới Google, không qua đâu khác. Lệnh cho AI giống app
 * "Chuyển PDF sang Word" (core/ai.py): chép nguyên văn, chữ không chắc bọc [[ ]] để tô vàng.
 */

const BASE = "https://generativelanguage.googleapis.com/v1beta";
const TIMEOUT_MS = 300_000; // một nửa trang viết tay có thể mất 2 đến 4 phút

export const PROMPT = `Đây là ảnh scan một trang (hoặc một phần trang) hồ sơ vụ án hình sự ở Việt Nam. Trang có thể có chữ in, chữ viết tay, mẫu in có dòng chấm để điền tay, con dấu, chữ ký, dấu vân tay. Ảnh có thể bị xoay ngang hoặc lộn ngược.

Hãy chép lại TOÀN BỘ chữ trên ảnh theo đúng thứ tự đọc của văn bản.

Quy tắc bắt buộc:
1. Chép nguyên văn từng chữ như trên giấy, giữ cả lỗi chính tả, chữ viết tắt, cách ghi số và ngày của người viết. Không sửa câu, không thêm, không bỏ, không tóm tắt, không giải thích.
2. Không suy đoán tên người, địa danh, số, ngày tháng, số tiền từ ngữ cảnh hoặc từ chỗ khác trên trang. Chỉ chép những gì đọc được ở đúng chỗ đó.
3. Chữ đọc không chắc chắn: vẫn ghi cách đọc gần đúng nhất nhưng đặt trong [[ và ]], ví dụ [[Phụng]]. Chỉ bọc đúng chữ không chắc, không bọc cả câu. Chữ đọc rõ thì không bọc, kể cả họ tên, địa danh. Với chữ viết tay: họ tên người, địa danh, số, ngày tháng mà có nét hoặc dấu thanh chưa nhìn rõ thì phải bọc. Mỗi chỗ đọc độc lập theo nét chữ ở đúng chỗ đó: không lấy cách đọc một cái tên ở dòng khác để điền vào chỗ khó đọc; nét khác thì ghi theo nét và bọc [[ ]].
4. Chữ hoàn toàn không đọc được: ghi [[?]].
5. Mẫu in có dòng chấm: bỏ các dấu chấm dẫn dòng, chỉ giữ chữ in và chữ điền tay, ví dụ "Họ tên: Nguyễn Văn A".
6. Mỗi đoạn văn hoặc mỗi mục của mẫu một dòng. Câu viết tay kéo dài qua nhiều dòng giấy thì nối liền thành một đoạn, chỉ xuống dòng khi người viết sang đoạn hoặc sang mục mới (ví dụ "Hỏi:", "Đáp:").
7. Con dấu ghi (Dấu: chữ đọc được trên dấu). Chữ ký ghi (Chữ ký). Dấu vân tay ghi (Vân tay). Số bút lục viết ở góc trang ghi (BL: số) ở dòng đầu.
8. Trang có hai cột hoặc hai trang đặt cạnh nhau: chép hết cột trái rồi mới sang cột phải. Một tờ in hai liên giống nhau thì chép đủ cả hai liên.
9. Ảnh không có chữ nào thì trả về van_ban rỗng.`;

const SCHEMA = {
  type: "object",
  properties: { van_ban: { type: "string", description: "Toàn bộ chữ trên ảnh, chép nguyên văn" } },
  required: ["van_ban"],
};

export class GeminiError extends Error {
  /** true: khóa sai hoặc không có quyền, thử lại vô ích. */
  fatal: boolean;
  constructor(message: string, fatal = false) {
    super(message);
    this.fatal = fatal;
  }
}

/** Thứ tự thử model: flash mới nhất trước, rồi flash cũ hơn, cuối cùng bản lite. Tên model đổi theo thời gian nên không viết cứng. */
export function rankModels(names: string[]): string[] {
  const full: [number, string][] = [];
  const lite: [number, string][] = [];
  for (const n of names) {
    const m = /^gemini-(\d+(?:\.\d+)?)-flash(-lite)?$/.exec(n);
    if (m) (m[2] ? lite : full).push([parseFloat(m[1]), n]);
  }
  const by = (a: [number, string], b: [number, string]) => b[0] - a[0];
  return [...full.sort(by), ...lite.sort(by)].map((x) => x[1]);
}

async function call(path: string, key: string, body?: unknown, signal?: AbortSignal): Promise<Response> {
  try {
    return await fetch(`${BASE}/${path}`, {
      method: body ? "POST" : "GET",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: body ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (e) {
    if ((e as Error).name === "AbortError") throw new GeminiError("máy chủ phản hồi quá lâu");
    throw new GeminiError("không kết nối được Internet");
  }
}

/** Danh sách model của khóa; đồng thời là cách kiểm tra khóa (không gửi hồ sơ). */
export async function listModels(key: string): Promise<string[]> {
  const res = await call("models?pageSize=200", key);
  if (res.status === 400 || res.status === 401 || res.status === 403) {
    throw new GeminiError("Google báo khóa này không hợp lệ hoặc không có quyền dùng Gemini.", true);
  }
  if (!res.ok) throw new GeminiError(`Google báo lỗi ${res.status}, thử lại sau.`);
  const data = (await res.json()) as { models?: { name: string; supportedGenerationMethods?: string[] }[] };
  const names = (data.models ?? [])
    .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
    .map((m) => m.name.replace(/^models\//, ""));
  const ranked = rankModels(names);
  if (!ranked.length) throw new GeminiError("Khóa này không có model Gemini flash nào dùng được.", true);
  return ranked;
}

/** Bỏ dòng trống thừa, giữ một dòng trống giữa các khối. */
export function cleanText(text: string): string {
  const out: string[] = [];
  for (const line of text.replace(/\r\n/g, "\n").split("\n").map((l) => l.trim())) {
    if (line || (out.length && out[out.length - 1])) out.push(line);
  }
  return out.join("\n").trim();
}

/**
 * Đọc một ảnh JPEG (base64). Model bận, hết lượt hoặc trả lời hỏng thì chuyển model kế tiếp;
 * model hết lượt trong ngày thì bỏ khỏi danh sách `models` (dùng chung cho các trang sau).
 */
export async function readImage(key: string, models: string[], jpegBase64: string): Promise<{ text: string; model: string }> {
  const payload = {
    contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: "image/jpeg", data: jpegBase64 } }] }],
    generationConfig: { temperature: 0, responseMimeType: "application/json", responseSchema: SCHEMA, maxOutputTokens: 32768 },
  };
  let reason = "không có model nào dùng được";
  for (let round = 0; round < 3; round++) {
    for (const model of [...models]) {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
      let res: Response;
      try {
        res = await call(`models/${model}:generateContent`, key, payload, ctl.signal);
      } catch (e) {
        reason = (e as Error).message;
        continue;
      } finally {
        clearTimeout(timer);
      }
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        const detail = await res.text();
        if (res.status !== 400 || /api key/i.test(detail)) {
          throw new GeminiError("Google báo khóa này không hợp lệ hoặc không có quyền dùng Gemini.", true);
        }
        throw new GeminiError("Google từ chối ảnh này.");
      }
      if (res.status === 404 || (res.status === 429 && /PerDay/i.test(await res.clone().text()))) {
        models.splice(models.indexOf(model), 1); // hết lượt trong ngày hoặc không còn: bỏ hẳn
        reason = res.status === 404 ? "model không còn dùng được" : "hết lượt dùng trong ngày";
        continue;
      }
      if (!res.ok) {
        reason = res.status === 429 ? "hết lượt dùng theo phút" : `máy chủ quá tải (${res.status})`;
        continue;
      }
      try {
        const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };
        const raw = (data.candidates?.[0]?.content?.parts ?? []).filter((p) => !p.thought).map((p) => p.text ?? "").join("");
        const obj = JSON.parse(raw) as { van_ban?: unknown };
        if (typeof obj.van_ban === "string") return { text: cleanText(obj.van_ban), model };
      } catch {
        /* trả lời bị cắt cụt hoặc không đúng JSON: thử model khác */
      }
      reason = "trả lời không đọc được";
    }
    if (!models.length) break;
    await new Promise((r) => setTimeout(r, 20_000)); // mọi model đều bận: nghỉ một lúc rồi thử lại
  }
  throw new GeminiError(`AI chưa đọc được: ${reason}. Hãy thử lại sau.`);
}
