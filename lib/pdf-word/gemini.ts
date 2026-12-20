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
  const { value, model } = await askImage<string>(key, models, jpegBase64, PROMPT, SCHEMA, (o) =>
    typeof o.van_ban === "string" ? cleanText(o.van_ban) : undefined,
  );
  return { text: value, model };
}

/** Gửi ảnh kèm lệnh và khuôn JSON; `pick` rút kết quả từ JSON trả về (undefined = trả lời hỏng, thử model khác). */
export async function askImage<T>(
  key: string,
  models: string[],
  jpegBase64: string,
  prompt: string,
  schema: unknown,
  pick: (obj: Record<string, unknown>) => T | undefined,
): Promise<{ value: T; model: string }> {
  const payload = {
    contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: jpegBase64 } }] }],
    generationConfig: { temperature: 0, responseMimeType: "application/json", responseSchema: schema, maxOutputTokens: 32768 },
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
        const value = pick(JSON.parse(raw) as Record<string, unknown>);
        if (value !== undefined) return { value, model };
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

// ---------------------------------------------------------------- soát lại chỗ tô vàng (giống core/ai.py: soat_jpeg)

const SOAT_PROMPT = `Đây là ảnh scan một trang hồ sơ vụ án hình sự ở Việt Nam, kèm bản chữ đã đọc. Những chữ nghi sai được đánh số dạng [[số: chữ]].

Với MỖI chỗ đánh số, hãy nhìn đúng chỗ đó trên ảnh và cho biết chữ ĐÚNG như viết trên giấy (kèm dấu câu liền chữ nếu có, giống bản đã đọc). Quy tắc:
1. Chỉ trả lời các chỗ đã đánh số, không đụng phần còn lại của bản chữ.
2. Chữ trên ảnh vốn đã giống bản đã đọc thì trả lại đúng chữ đó.
3. Không đoán tên người, địa danh, số, ngày tháng từ ngữ cảnh: chỉ chép đúng nét chữ ở chỗ đó. Không đọc được thì trả lại nguyên chữ đã đọc.
4. Mỗi chỗ trả đúng một mục, đúng số thứ tự.

Bản chữ đã đọc:
`;

const SOAT_SCHEMA = {
  type: "object",
  properties: {
    cho: {
      type: "array",
      items: { type: "object", properties: { so: { type: "integer" }, dung: { type: "string" } }, required: ["so", "dung"] },
    },
  },
  required: ["cho"],
};

/** AI nhìn lại ảnh, chỉ chọn chữ đúng cho các chỗ đang tô vàng; phần ngoài [[ ]] không bao giờ bị đụng tới. */
export async function recheckMarks(
  key: string,
  models: string[],
  jpegBase64: string,
  text: string,
): Promise<{ text: string; changed: number }> {
  const flag = /\[\[(.*?)\]\]/g;
  if (!text.match(flag)) return { text, changed: 0 };
  let n = 0;
  const prompt = SOAT_PROMPT + text.replace(flag, (_m, w: string) => `[[${++n}: ${w}]]`);
  const { value } = await askImage<Map<number, string>>(key, models, jpegBase64, prompt, SOAT_SCHEMA, (o) => {
    if (!Array.isArray(o.cho)) return undefined;
    const m = new Map<number, string>();
    for (const it of o.cho as { so?: unknown; dung?: unknown }[]) {
      if (typeof it?.so === "number" && typeof it?.dung === "string") m.set(it.so, it.dung.replace(/\[\[|\]\]/g, "").trim());
    }
    return m;
  });
  let seq = 0;
  let changed = 0;
  const out = text.replace(flag, (m0, w: string) => {
    const nw = value.get(++seq);
    if (nw && nw !== w && !nw.includes("\n") && nw.length <= 3 * w.length + 10) {
      changed++;
      return `[[${nw}]]`;
    }
    return m0;
  });
  return { text: out, changed };
}
