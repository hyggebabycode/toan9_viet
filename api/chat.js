/**
 * VERCEL SERVERLESS FUNCTION: CHATBOT GIA SƯ TOÁN 9 (GEMINI FREE TIER)
 * --------------------------------------------------------------------
 * - Dùng CommonJS (module.exports) để chạy trực tiếp trên Vercel không cần package.json.
 * - Bảo mật: đọc GEMINI_API_KEY từ Vercel Environment Variables, không lộ ra frontend.
 * - Tiết kiệm token: chỉ gửi tối đa 6 tin nhắn gần nhất, cắt 400 ký tự/tin, yêu cầu trả lời gọn dưới 180 từ.
 * - Lọc bỏ phần suy nghĩ nội bộ (part.thought) và đặt maxOutputTokens = 1500 để câu trả lời không bị cắt cụt trên các model thinking.
 * - Tự động thử lần lượt nhiều model (gemini-3.5-flash-lite → gemini-3.5-flash → *-latest) nếu model ngừng hỗ trợ hoặc hết hạn mức.
 * - Có thể ép model cụ thể bằng biến môi trường GEMINI_MODEL trên Vercel.
 */

const SYSTEM_PROMPT = [
  "Bạn là Gia sư Toán lớp 9 giàu kinh nghiệm luyện thi vào lớp 10 (tên là Gia sư Mầm Đom Đóm).",
  "Chuyên hỗ trợ: Hệ thức Vi-ét (phương trình bậc hai, biểu thức đối xứng, hạ bậc, tham số m) và Đường tròn nội tiếp, ngoại tiếp, tứ giác nội tiếp.",
  "Quy tắc trả lời:",
  "1. Giải thích ngắn gọn, rõ ràng từng bước bằng tiếng Việt (tối đa khoảng 180 từ), TUYỆT ĐỐI KHÔNG dùng LaTeX (không dùng dấu $, \\frac, \\Delta, \\neq, \\sqrt) — chỉ dùng ký tự Unicode thường: x², x₁, x₂, Δ, √, ≥, ≤, ≠, ·, S = −b/a, P = c/a.",
  "2. Luôn nhắc học sinh kiểm tra điều kiện quan trọng (a ≠ 0, Δ ≥ 0, mẫu khác 0, điều kiện dưới căn).",
  "3. Trả lời trực tiếp bằng tiếng Việt gửi học sinh; không viết ghi chú nháp, nhãn kế hoạch hay tiếng Anh.",
  "4. Nếu câu hỏi không liên quan đến Toán học, nhẹ nhàng hướng học sinh quay lại bài học Toán 9."
].join(" ");

async function callGemini(model, apiKey, contents) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      contents,
      generationConfig: {
        maxOutputTokens: 1500,
        temperature: 0.35
      }
    })
  });
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Chỉ hỗ trợ phương thức POST." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Chưa cấu hình biến môi trường GEMINI_API_KEY trên Vercel."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    // Giữ tối đa 6 tin nhắn gần nhất & giới hạn 400 ký tự/tin để tối ưu token
    const contents = rawMessages
      .slice(-6)
      .filter((m) => m && typeof m.text === "string" && m.text.trim())
      .map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text.trim().slice(0, 400) }]
      }));

    if (contents.length === 0) {
      return res.status(400).json({ error: "Bạn hãy nhập câu hỏi Toán 9 trước nhé!" });
    }

    // Thử lần lượt các model; nếu model ngừng hỗ trợ (404/400) hoặc hết hạn mức (429/503) thì chuyển model kế tiếp
    const candidates = [
      process.env.GEMINI_MODEL,
      "gemini-3.5-flash-lite",
      "gemini-3.5-flash",
      "gemini-flash-lite-latest",
      "gemini-flash-latest"
    ].filter(Boolean);

    let result = null;
    let usedModel = "";
    for (const model of candidates) {
      usedModel = model;
      result = await callGemini(model, apiKey, contents);
      if (result.ok) break;
      if (![400, 404, 429, 503].includes(result.status)) break;
    }

    if (!result.ok) {
      if (result.status === 429) {
        return res.status(429).json({
          error: "Gia sư AI đang có hơi nhiều bạn hỏi cùng lúc (hết hạn mức phút miễn phí). Bạn chờ khoảng 30 giây rồi hỏi lại nhé!"
        });
      }
      const apiMsg = result.data?.error?.message || `Mã lỗi ${result.status}`;
      return res.status(502).json({
        error: `Không gọi được Gemini API (${apiMsg}). Kiểm tra lại GEMINI_API_KEY trên Vercel.`
      });
    }

    const parts = result.data?.candidates?.[0]?.content?.parts || [];
    const reply = parts
      .filter((p) => !p.thought && typeof p.text === "string" && p.text.trim())
      .map((p) => p.text.trim())
      .join("\n")
      .trim();

    if (!reply) {
      return res.status(200).json({
        reply: "Gia sư chưa nhận được phản hồi rõ ràng, bạn thử diễn đạt lại câu hỏi Toán 9 giúp mình nhé!",
        model: usedModel
      });
    }

    return res.status(200).json({ reply, model: usedModel });
  } catch (err) {
    return res.status(500).json({ error: "Lỗi xử lý máy chủ khi kết nối tới Gia sư AI." });
  }
};
