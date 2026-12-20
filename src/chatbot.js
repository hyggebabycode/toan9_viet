/**
 * CHATBOT GIA SƯ AI TOÁN 9 — FRONTEND (TIẾT KIỆM TOKEN)
 * -----------------------------------------------------
 * 1. Trả lời 0-token cho câu hỏi quen thuộc (FAQ khớp từ khóa).
 * 2. Chỉ gửi 6 tin nhắn gần nhất lên /api/chat.
 * 3. Cooldown 4 giây giữa 2 lần gửi + giới hạn 30 lượt AI/ngày/trình duyệt.
 * 4. Lưu lịch sử chat vào localStorage (tối đa 30 tin).
 */
(function () {
  "use strict";

  const HISTORY_KEY = "viet_chat_history_v1";
  const QUOTA_KEY = "viet_chat_quota_v1";
  const DAILY_LIMIT = 30;
  const COOLDOWN_MS = 4000;

  const FAQ = [
    {
      keys: ["công thức vi-ét", "cong thuc vi-et", "công thức viet", "định lí vi-ét", "dinh li viet", "hệ thức vi-ét"],
      answer:
        "**Hệ thức Vi-ét:** Cho phương trình ax² + bx + c = 0 (a ≠ 0) có hai nghiệm x₁, x₂ (tức Δ = b² − 4ac ≥ 0), khi đó:\n• S = x₁ + x₂ = −b/a\n• P = x₁·x₂ = c/a\n⚠️ Luôn kiểm tra a ≠ 0 và Δ ≥ 0 TRƯỚC khi viết S, P nhé!"
    },
    {
      keys: ["phân biệt tâm", "tâm o và tâm i", "tâm o & i", "nội tiếp và ngoại tiếp", "ngoại tiếp và nội tiếp"],
      answer:
        "**Phân biệt nhanh:**\n• Tâm **ngoại tiếp O**: giao 3 đường **trung trực**, cách đều 3 **đỉnh** (R = OA = OB = OC). Tam giác nhọn → O ở trong; vuông → O là trung điểm cạnh huyền; tù → O ở ngoài.\n• Tâm **nội tiếp I**: giao 3 đường **phân giác**, cách đều 3 **cạnh** (r). I luôn nằm bên trong tam giác.\nMẹo nhớ: **Ngoại – Trung trực, Nội – Phân giác**."
    },
    {
      keys: ["tâm nội tiếp", "đường tròn nội tiếp là gì", "duong tron noi tiep"],
      answer:
        "**Đường tròn nội tiếp tam giác** tiếp xúc với cả 3 cạnh. Tâm I là giao 3 đường phân giác trong, luôn nằm trong tam giác.\nCông thức: r = S/p (p là nửa chu vi). Tam giác vuông: r = (a + b − c)/2. Tam giác đều cạnh a: r = a√3/6."
    },
    {
      keys: ["tâm ngoại tiếp", "đường tròn ngoại tiếp là gì", "duong tron ngoai tiep"],
      answer:
        "**Đường tròn ngoại tiếp tam giác** đi qua cả 3 đỉnh. Tâm O là giao 3 đường trung trực.\nCông thức: R = abc/(4S). Tam giác vuông: R = cạnh huyền / 2. Tam giác đều cạnh a: R = a√3/3."
    },
    {
      keys: ["tứ giác nội tiếp", "tu giac noi tiep"],
      answer:
        "**Tứ giác nội tiếp** khi 4 đỉnh cùng thuộc một đường tròn. Dấu hiệu hay dùng:\n1. Tổng hai góc đối = 180°.\n2. Hai đỉnh kề cùng nhìn một cạnh dưới hai góc bằng nhau.\n3. Góc ngoài tại một đỉnh = góc trong đỉnh đối.\n4. Bốn đỉnh cách đều một điểm."
    },
    {
      keys: ["x1^2 + x2^2", "x₁² + x₂²", "x1² + x2²", "tổng bình phương"],
      exact: false,
      answer: null // để AI giải cụ thể khi có số liệu
    }
  ];

  const state = {
    history: loadHistory(),
    busy: false,
    lastSentAt: 0
  };

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.slice(-30) : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history.slice(-30)));
    } catch (e) {}
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function getQuota() {
    try {
      const q = JSON.parse(localStorage.getItem(QUOTA_KEY) || "{}");
      if (q.day !== todayKey()) return { day: todayKey(), used: 0 };
      return { day: q.day, used: Number(q.used) || 0 };
    } catch (e) {
      return { day: todayKey(), used: 0 };
    }
  }

  function useQuota() {
    const q = getQuota();
    q.used += 1;
    try {
      localStorage.setItem(QUOTA_KEY, JSON.stringify(q));
    } catch (e) {}
    updateQuotaNote();
  }

  function updateQuotaNote() {
    const el = document.getElementById("chatQuotaNote");
    if (!el) return;
    const left = Math.max(0, DAILY_LIMIT - getQuota().used);
    el.textContent = `Tiết kiệm token • Còn ${left} lượt AI hôm nay`;
  }

  // Hiển thị an toàn: escape HTML, chuyển LaTeX đơn giản sang ký tự dễ đọc, rồi hỗ trợ **đậm** và xuống dòng
  function cleanLatex(text) {
    return String(text)
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\neq/g, "≠")
      .replace(/\\geq|\\ge/g, "≥")
      .replace(/\\leq|\\le/g, "≤")
      .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
      .replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×")
      .replace(/\\pm/g, "±")
      .replace(/\\Rightarrow/g, "⇒")
      .replace(/\\Leftrightarrow/g, "⇔")
      .replace(/x_1/g, "x₁")
      .replace(/x_2/g, "x₂")
      .replace(/\^2/g, "²")
      .replace(/\^3/g, "³")
      .replace(/\$/g, "");
  }

  function formatText(text) {
    const escaped = cleanLatex(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/^\s*[*-]\s+/gm, "• ")
      .replace(/\n/g, "<br>");
  }

  function scrollToBottom() {
    const box = document.getElementById("chatMessages");
    if (box) box.scrollTop = box.scrollHeight;
  }

  function appendBubble(role, text, opts = {}) {
    const box = document.getElementById("chatMessages");
    if (!box) return null;
    const div = document.createElement("div");
    div.className = `chat-bubble ${role === "user" ? "user" : "bot"}${opts.typing ? " typing" : ""}`;
    div.innerHTML = (opts.free ? `<span class="chat-badge-free">⚡ Trả lời nhanh • 0 token</span><br>` : "") + formatText(text);
    box.appendChild(div);
    scrollToBottom();
    return div;
  }

  function renderAll() {
    const box = document.getElementById("chatMessages");
    if (!box) return;
    box.innerHTML = "";
    if (state.history.length === 0) {
      appendBubble(
        "bot",
        "Chào bạn! Mình là **Gia sư AI Toán 9** 🌱\nBạn có thể hỏi về Hệ thức Vi-ét, tham số m, biểu thức đối xứng hoặc Đường tròn nội tiếp / ngoại tiếp. Hãy gõ đề bài cụ thể để mình hướng dẫn từng bước nhé!"
      );
      return;
    }
    state.history.forEach((m) => appendBubble(m.role, m.text, { free: m.free }));
  }

  function normalize(s) {
    return String(s).toLowerCase().replace(/\s+/g, " ").trim();
  }

  function findFaq(question) {
    const q = normalize(question);
    // Câu hỏi có chứa số liệu cụ thể (đề bài) → để AI giải
    const hasEquation = /\d/.test(q) && /x/.test(q);
    if (hasEquation) return null;
    for (const item of FAQ) {
      if (!item.answer) continue;
      if (item.keys.some((k) => q.includes(k))) return item.answer;
    }
    return null;
  }

  function setBusy(busy) {
    state.busy = busy;
    const btn = document.getElementById("chatSendBtn");
    const input = document.getElementById("chatInput");
    if (btn) {
      btn.disabled = busy;
      btn.textContent = busy ? "..." : "Gửi";
    }
    if (input) input.disabled = busy;
  }

  async function sendQuestion(rawText) {
    const text = String(rawText || "").trim().slice(0, 400);
    if (!text || state.busy) return;

    const now = Date.now();
    if (now - state.lastSentAt < COOLDOWN_MS) {
      const wait = Math.ceil((COOLDOWN_MS - (now - state.lastSentAt)) / 1000);
      appendBubble("bot", `⏳ Bạn chờ ${wait} giây rồi gửi tiếp nhé (để tiết kiệm lượt hỏi miễn phí).`);
      return;
    }
    state.lastSentAt = now;

    const input = document.getElementById("chatInput");
    if (input) input.value = "";

    state.history.push({ role: "user", text });
    appendBubble("user", text);

    // 1) Trả lời 0-token từ FAQ
    const faqAnswer = findFaq(text);
    if (faqAnswer) {
      state.history.push({ role: "bot", text: faqAnswer, free: true });
      appendBubble("bot", faqAnswer, { free: true });
      saveHistory();
      return;
    }

    // 2) Kiểm tra hạn mức ngày
    if (getQuota().used >= DAILY_LIMIT) {
      const msg = `Hôm nay bạn đã dùng hết ${DAILY_LIMIT} lượt hỏi AI miễn phí rồi 🌙. Hãy ôn lại phần Luyện tập, Góc Gia sư hoặc quay lại vào ngày mai nhé!`;
      state.history.push({ role: "bot", text: msg });
      appendBubble("bot", msg);
      saveHistory();
      return;
    }

    // 3) Gọi API (chỉ gửi 6 tin gần nhất, bỏ các tin FAQ để giảm token)
    setBusy(true);
    const typing = appendBubble("bot", "Gia sư đang suy nghĩ...", { typing: true });

    try {
      const payload = state.history
        .filter((m) => !m.free)
        .slice(-6)
        .map((m) => ({ role: m.role === "user" ? "user" : "model", text: m.text }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload })
      });

      let data = {};
      try {
        data = await res.json();
      } catch (e) {
        data = {};
      }

      if (typing) typing.remove();

      if (!res.ok) {
        const errMsg =
          res.status === 404
            ? "⚠️ Chưa tìm thấy máy chủ /api/chat. Nếu bạn đang chạy bằng python http.server ở máy, hãy mở bản online trên Vercel để dùng chatbot nhé!"
            : `⚠️ ${data.error || "Gia sư AI đang bận, bạn thử lại sau ít phút nhé!"}`;
        appendBubble("bot", errMsg);
        return;
      }

      useQuota();
      const reply = data.reply || "Gia sư chưa có câu trả lời, bạn thử hỏi lại nhé!";
      state.history.push({ role: "bot", text: reply });
      appendBubble("bot", reply);
      saveHistory();
    } catch (err) {
      if (typing) typing.remove();
      appendBubble("bot", "⚠️ Mất kết nối mạng tới Gia sư AI. Bạn kiểm tra Internet rồi thử lại nhé!");
    } finally {
      setBusy(false);
      const inp = document.getElementById("chatInput");
      if (inp) inp.focus();
    }
  }

  function openChat(open) {
    const widget = document.getElementById("chatWidget");
    const toggle = document.getElementById("chatToggleBtn");
    if (!widget || !toggle) return;
    widget.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      renderAll();
      updateQuotaNote();
      const inp = document.getElementById("chatInput");
      if (inp) inp.focus();
    }
  }

  function init() {
    const toggle = document.getElementById("chatToggleBtn");
    const closeBtn = document.getElementById("chatCloseBtn");
    const clearBtn = document.getElementById("chatClearBtn");
    const form = document.getElementById("chatForm");

    if (toggle) {
      toggle.addEventListener("click", () => {
        const widget = document.getElementById("chatWidget");
        openChat(widget ? widget.hidden : true);
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", () => openChat(false));
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.history = [];
        saveHistory();
        renderAll();
      });
    }
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("chatInput");
        sendQuestion(inp ? inp.value : "");
      });
    }
    document.querySelectorAll("[data-chat-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => sendQuestion(chip.getAttribute("data-chat-prompt")));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const widget = document.getElementById("chatWidget");
        if (widget && !widget.hidden) openChat(false);
      }
    });
    updateQuotaNote();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
