/**
 * DỮ LIỆU BÀI HỌC: HÀNH TRÌNH VI-ÉT (TOÁN 9)
 * ---------------------------------------------------
 * Cách chỉnh sửa / thêm bài học mới:
 * 1. Mỗi cấp độ nằm trong mảng `LEVELS` (đúng 3 cấp bắt buộc: Cơ bản, Trung cấp, Nâng cao).
 * 2. Mỗi bài học nằm trong mảng `LESSONS`, liên kết với cấp độ qua trường `levelId`
 *    ("co-ban", "trung-cap", hoặc "nang-cao").
 * 3. Công thức toán được viết bằng HTML dễ đọc (dùng <sup> cho số mũ, <sub> cho chỉ số dưới,
 *    <span class="frac"><span class="num">tử</span><span class="den">mẫu</span></span> cho phân số).
 */

window.VIET_LEVELS = [
  {
    id: "co-ban",
    name: "Cơ bản",
    badge: "Khu Vườn Mầm Non",
    icon: "🌱",
    themeColor: "#5c946e",
    shortDesc:
      "Hiểu phương trình bậc hai, biệt thức Δ, phát biểu & lý giải công thức Vi-ét, nhẩm nghiệm đơn giản.",
    goal:
      "Nắm chắc điều kiện có nghiệm thực (Δ ≥ 0), thuộc đúng dấu tổng S = −b/a và tích P = c/a, biết vì sao công thức Vi-ét đúng và nhẩm nhanh nghiệm nguyên."
  },
  {
    id: "trung-cap",
    name: "Trung cấp",
    badge: "Đồi Gió Biến Đổi",
    icon: "🌿",
    themeColor: "#4a7c89",
    shortDesc:
      "Biến đổi biểu thức đối xứng theo S và P, tìm hai số biết tổng và tích, xét dấu nghiệm, tìm nghiệm còn lại.",
    goal:
      "Biết đưa x₁² + x₂², (x₁ − x₂)², x₁³ + x₂³, 1/x₁ + 1/x₂ về S và P kèm điều kiện mẫu khác 0; lập phương trình t² − St + P = 0 và xét dấu nghiệm chuẩn xác."
  },
  {
    id: "nang-cao",
    name: "Nâng cao",
    badge: "Ngọn Đồi Đom Đóm",
    icon: "✨",
    themeColor: "#9c6644",
    shortDesc:
      "Bài toán chứa tham số m, hệ thức giữa hai nghiệm, lập phương trình mới và giải bài toán tổng hợp nhiều bước.",
    goal:
      "Thành thạo quy trình 5 bước xử lý tham số m (kiểm tra a ≠ 0, Δ ≥ 0, điều kiện mẫu khác 0), lập phương trình bậc hai mới và trình bày bài toán tổng hợp chặt chẽ."
  }
];

window.VIET_LESSONS = [
  // =========================================================================
  // CẤP 1 — CƠ BẢN (3 bài)
  // =========================================================================
  {
    id: "cb-1",
    levelId: "co-ban",
    order: 1,
    title: "Bài 1: Nhận diện phương trình bậc hai & biệt thức Δ",
    duration: "8 phút",
    summary: "Xác định đúng hệ số a, b, c (kể cả khi khuyết hạng tử) và điều kiện có nghiệm thực Δ ≥ 0.",
    objectives: [
      "Nhận biết phương trình bậc hai một ẩn ax² + bx + c = 0 với điều kiện bắt buộc a ≠ 0.",
      "Xác định đúng dấu và giá trị của a, b, c ngay cả khi thiếu hạng tử bậc nhất hoặc hạng tử tự do.",
      "Tính biệt thức Δ = b² − 4ac để kết luận số nghiệm thực trước khi dùng hệ thức Vi-ét."
    ],
    theoryBlocks: [
      {
        heading: "1. Dạng tổng quát của phương trình bậc hai một ẩn",
        content: `
          <p>Phương trình bậc hai một ẩn <code>x</code> là phương trình có dạng:</p>
          <div class="formula-highlight">
            ax<sup>2</sup> + bx + c = 0 &nbsp;&nbsp;(với <strong>a ≠ 0</strong>)
          </div>
          <p>Trong đó <code>a</code>, <code>b</code>, <code>c</code> là các số cho trước gọi là các <strong>hệ số</strong>:</p>
          <ul>
            <li><code>a</code>: hệ số của <code>x<sup>2</sup></code> (bắt buộc khác 0; nếu <code>a = 0</code> thì không còn là phương trình bậc hai).</li>
            <li><code>b</code>: hệ số của <code>x</code> (luôn lấy kèm dấu đứng trước nó; nếu khuyết hạng tử <code>x</code> thì <code>b = 0</code>).</li>
            <li><code>c</code>: hạng tử tự do (nếu khuyết số hạng tự do thì <code>c = 0</code>).</li>
          </ul>
        `
      },
      {
        heading: "2. Biệt thức Δ (Delta) và điều kiện tồn tại nghiệm thực",
        content: `
          <p>Để biết phương trình có nghiệm thực hay không, ta tính biệt thức:</p>
          <div class="formula-highlight">
            Δ = b<sup>2</sup> − 4ac
          </div>
          <ul>
            <li><strong>Δ &gt; 0</strong>: Phương trình có <strong>hai nghiệm thực phân biệt</strong> <code>x<sub>1</sub> ≠ x<sub>2</sub></code>.</li>
            <li><strong>Δ = 0</strong>: Phương trình có <strong>nghiệm kép</strong> <code>x<sub>1</sub> = x<sub>2</sub> = −<span class="frac"><span class="num">b</span><span class="den">2a</span></span></code>.</li>
            <li><strong>Δ &lt; 0</strong>: Phương trình <strong>vô nghiệm thực</strong> (không có nghiệm trên tập số thực ℝ).</li>
          </ul>
          <p class="note-callout">💡 <strong>Quy tắc vàng trong Toán 9:</strong> Khi nói đến hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> và áp dụng hệ thức Vi-ét, ta luôn phải kiểm tra điều kiện phương trình có nghiệm thực là <strong>a ≠ 0</strong> và <strong>Δ ≥ 0</strong> (hoặc <strong>Δ &gt; 0</strong> nếu đề yêu cầu hai nghiệm phân biệt).</p>
        `
      }
    ],
    formulaBox: {
      title: "Khung ghi nhớ nhanh — Bài 1",
      items: [
        "Dạng chuẩn: ax² + bx + c = 0 (a ≠ 0) — nhớ chuyển hết các hạng tử sang vế trái trước khi đọc a, b, c.",
        "Biệt thức: Δ = b² − 4ac.",
        "Điều kiện có hai nghiệm thực (kể cả nghiệm kép): Δ ≥ 0."
      ]
    },
    workedExamples: [
      {
        problem: "Xác định hệ số a, b, c và xét sự tồn tại nghiệm thực của phương trình: 2x² − 7x = −3.",
        steps: [
          "<strong>Bước 1 (Đưa về dạng chuẩn):</strong> Chuyển −3 sang vế trái và đổi dấu: <code>2x<sup>2</sup> − 7x + 3 = 0</code>.",
          "<strong>Bước 2 (Đọc hệ số kèm dấu):</strong> <code>a = 2</code> (khác 0), <code>b = −7</code>, <code>c = 3</code>.",
          "<strong>Bước 3 (Tính biệt thức Δ):</strong> <code>Δ = (−7)<sup>2</sup> − 4 · 2 · 3 = 49 − 24 = 25</code>.",
          "<strong>Bước 4 (Kết luận):</strong> Vì <code>Δ = 25 &gt; 0</code> nên phương trình có hai nghiệm thực phân biệt."
        ]
      },
      {
        problem: "Xác định a, b, c của phương trình khuyết hạng tử: 3x² − 12 = 0.",
        steps: [
          "<strong>Bước 1:</strong> Viết đầy đủ các hạng tử: <code>3x<sup>2</sup> + 0·x − 12 = 0</code>.",
          "<strong>Bước 2:</strong> Suy ra <code>a = 3</code>, <code>b = 0</code>, <code>c = −12</code>.",
          "<strong>Bước 3:</strong> <code>Δ = 0<sup>2</sup> − 4 · 3 · (−12) = 144 &gt; 0</code> ⇒ Phương trình có hai nghiệm thực phân biệt."
        ]
      }
    ],
    commonMistakes: [
      "Quên dấu âm của hệ số: Với x² − 5x + 6 = 0, đọc nhầm b = 5 thay vì b = −5.",
      "Đọc hệ số khi vế phải chưa bằng 0: Với x² + 4x = 5, đọc nhầm c = 5 thay vì chuyển vế thành x² + 4x − 5 = 0 (c = −5).",
      "Viết −7² = −49 khi tính b²: Khi b = −7 phải đóng ngoặc (−7)² = 49."
    ]
  },

  {
    id: "cb-2",
    levelId: "co-ban",
    order: 2,
    title: "Bài 2: Định lí Vi-ét & Vì sao công thức đúng?",
    duration: "10 phút",
    summary: "Phát biểu công thức tổng S, tích P và tự tay chứng minh bằng cách khai triển nhân tử.",
    objectives: [
      "Phát biểu chính xác định lí Vi-ét với điều kiện tồn tại nghiệm thực Δ ≥ 0.",
      "Tính nhanh tổng S = x₁ + x₂ = −b/a và tích P = x₁x₂ = c/a không bị nhầm dấu.",
      "Hiểu rõ bản chất vì sao công thức đúng thông qua phân tích nhân tử a(x − x₁)(x − x₂)."
    ],
    theoryBlocks: [
      {
        heading: "1. Định lí Vi-ét",
        content: `
          <p>Nếu <code>x<sub>1</sub></code>, <code>x<sub>2</sub></code> là hai nghiệm thực của phương trình bậc hai <code>ax<sup>2</sup> + bx + c = 0</code> (với <code>a ≠ 0</code> và <code>Δ ≥ 0</code>), thì:</p>
          <div class="formula-highlight">
            S = x<sub>1</sub> + x<sub>2</sub> = −<span class="frac"><span class="num">b</span><span class="den">a</span></span>
            &nbsp;&nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp;&nbsp;
            P = x<sub>1</sub> · x<sub>2</sub> = <span class="frac"><span class="num">c</span><span class="den">a</span></span>
          </div>
          <p>🌱 <strong>Mẹo nhớ nhẹ nhàng:</strong></p>
          <ul>
            <li><strong>Tổng S</strong> (Sum): lấy hệ số <code>b</code> <strong>đổi dấu</strong> rồi chia cho <code>a</code>.</li>
            <li><strong>Tích P</strong> (Product): lấy hệ số tự do <code>c</code> <strong>giữ nguyên dấu</strong> rồi chia cho <code>a</code>.</li>
          </ul>
        `
      },
      {
        heading: "2. Vì sao công thức Vi-ét lại đúng? (Giải thích bằng nhân tử)",
        content: `
          <p>Thay vì học vẹt, ta có thể thấy ngay lý do công thức đúng chỉ sau 3 dòng biến đổi đại số quen thuộc:</p>
          <p>Khi phương trình <code>ax<sup>2</sup> + bx + c = 0</code> (<code>a ≠ 0</code>) có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>, đa thức bậc hai luôn phân tích được thành dạng nhân tử:</p>
          <div class="formula-highlight">
            ax<sup>2</sup> + bx + c = a(x − x<sub>1</sub>)(x − x<sub>2</sub>)
          </div>
          <p>Ta khai triển vế phải ra:</p>
          <div class="formula-highlight">
            a(x − x<sub>1</sub>)(x − x<sub>2</sub>) = a[x<sup>2</sup> − (x<sub>1</sub> + x<sub>2</sub>)x + x<sub>1</sub>x<sub>2</sub>] = ax<sup>2</sup> − a(x<sub>1</sub> + x<sub>2</sub>)x + ax<sub>1</sub>x<sub>2</sub>
          </div>
          <p>Đồng nhất (so sánh) từng hệ số với <code>ax<sup>2</sup> + bx + c</code>:</p>
          <ul>
            <li>Hệ số của <code>x</code>: <code>b = −a(x<sub>1</sub> + x<sub>2</sub>)</code> &nbsp;⇒&nbsp; chia hai vế cho <code>−a</code> (vì <code>a ≠ 0</code>) ta được <strong><code>x<sub>1</sub> + x<sub>2</sub> = −b/a</code></strong>.</li>
            <li>Số hạng tự do: <code>c = a · x<sub>1</sub>x<sub>2</sub></code> &nbsp;⇒&nbsp; chia hai vế cho <code>a</code> ta được <strong><code>x<sub>1</sub>x<sub>2</sub> = c/a</code></strong>.</li>
          </ul>
          <p class="note-callout">✨ <strong>Hiểu bằng lời:</strong> Khi nhân <code>(x − x<sub>1</sub>)(x − x<sub>2</sub>)</code>, dấu trừ trước mỗi nghiệm làm xuất hiện dấu âm ở hệ số của <code>x</code> là <code>−(x<sub>1</sub> + x<sub>2</sub>)</code>, còn hai dấu trừ nhân với nhau ở số hạng cuối <code>(−x<sub>1</sub>)(−x<sub>2</sub>)</code> tạo thành dấu dương <code>+x<sub>1</sub>x<sub>2</sub></code>!</p>
        `
      }
    ],
    formulaBox: {
      title: "Khung công thức cốt lõi — Định lí Vi-ét",
      items: [
        "Điều kiện áp dụng (trong Toán 9): a ≠ 0 và Δ = b² − 4ac ≥ 0.",
        "Tổng hai nghiệm: S = x₁ + x₂ = −b/a (nhớ ĐỔI DẤU hệ số b).",
        "Tích hai nghiệm: P = x₁ · x₂ = c/a (GIỮ NGUYÊN DẤU hệ số c)."
      ]
    },
    workedExamples: [
      {
        problem: "Không giải phương trình, hãy tính tổng và tích hai nghiệm (nếu có) của: 2x² − 9x + 4 = 0.",
        steps: [
          "<strong>Bước 1 (Kiểm tra điều kiện có nghiệm thực):</strong> <code>a = 2 ≠ 0</code>, <code>b = −9</code>, <code>c = 4</code>. Tính <code>Δ = (−9)<sup>2</sup> − 4 · 2 · 4 = 81 − 32 = 49 &gt; 0</code>.",
          "<strong>Bước 2:</strong> Vì <code>Δ &gt; 0</code> nên phương trình có hai nghiệm thực phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code>. Áp dụng định lí Vi-ét:",
          "<strong>Bước 3 (Tính tổng S):</strong> <code>S = x<sub>1</sub> + x<sub>2</sub> = −<span class='frac'><span class='num'>b</span><span class='den'>a</span></span> = −<span class='frac'><span class='num'>−9</span><span class='den'>2</span></span> = <span class='frac'><span class='num'>9</span><span class='den'>2</span></span></code>.",
          "<strong>Bước 4 (Tính tích P):</strong> <code>P = x<sub>1</sub>x<sub>2</sub> = <span class='frac'><span class='num'>c</span><span class='den'>a</span></span> = <span class='frac'><span class='num'>4</span><span class='den'>2</span></span> = 2</code>."
        ]
      }
    ],
    commonMistakes: [
      "Áp dụng ngay S = −b/a, P = c/a mà quên kiểm tra Δ ≥ 0: Ví dụ phương trình x² + 2x + 5 = 0 có Δ = 4 − 20 = −16 < 0 (vô nghiệm thực) nên KHÔNG có nghiệm thực để tính tổng và tích!",
      "Quên chia cho hệ số a khi a ≠ 1 (chẳng hạn viết S = −b thay vì −b/a).",
      "Quên đổi dấu khi b vốn đã mang dấu âm: b = −9 thì −b = 9."
    ]
  },

  {
    id: "cb-3",
    levelId: "co-ban",
    order: 3,
    title: "Bài 3: Nhẩm nghiệm đơn giản và hai quy tắc đặc biệt",
    duration: "9 phút",
    summary: "Nhẩm nghiệm nguyên từ tổng - tích và sử dụng hai trường hợp đặc biệt a + b + c = 0, a − b + c = 0.",
    objectives: [
      "Nhẩm hai nghiệm nguyên thuận lợi bằng cách tìm hai số biết tổng S và tích P.",
      "Áp dụng thành thạo trường hợp a + b + c = 0 và a − b + c = 0.",
      "Biết thử lại nghiệm và hiểu khi nào nên dùng công thức nghiệm Δ thay vì đoán mò."
    ],
    theoryBlocks: [
      {
        heading: "1. Nhẩm nghiệm nguyên từ tổng S và tích P",
        content: `
          <p>Với phương trình có hệ số nguyên gọn (đặc biệt khi <code>a = 1</code>), ta tính <code>S = −b/a</code> và <code>P = c/a</code>, rồi tách <code>P</code> thành tích hai số nguyên sao cho tổng đúng bằng <code>S</code>.</p>
          <p><em>Lưu ý:</em> Chỉ dùng cách nhẩm này khi hệ số thuận lợi. Khi nghiệm chứa căn hoặc phân số lẻ, ta dùng biệt thức <code>Δ</code> để giải chính xác, <strong>không đoán mò</strong>.</p>
        `
      },
      {
        heading: "2. Hai trường hợp đặc biệt của tổng hệ số",
        content: `
          <p>Xét phương trình <code>ax<sup>2</sup> + bx + c = 0</code> (<code>a ≠ 0</code>):</p>
          <div class="formula-highlight">
            • Nếu <strong>a + b + c = 0</strong> thì phương trình có một nghiệm <strong>x<sub>1</sub> = 1</strong>, nghiệm còn lại là <strong>x<sub>2</sub> = <span class="frac"><span class="num">c</span><span class="den">a</span></span></strong>.
          </div>
          <div class="formula-highlight">
            • Nếu <strong>a − b + c = 0</strong> thì phương trình có một nghiệm <strong>x<sub>1</sub> = −1</strong>, nghiệm còn lại là <strong>x<sub>2</sub> = −<span class="frac"><span class="num">c</span><span class="den">a</span></span></strong>.
          </div>
          <p><strong>Vì sao đúng?</strong> Thay <code>x = 1</code> vào phương trình ta được <code>a(1)<sup>2</sup> + b(1) + c = a + b + c = 0</code> (luôn đúng!), nên <code>x<sub>1</sub> = 1</code> là nghiệm. Khi đó theo Vi-ét, <code>x<sub>1</sub> · x<sub>2</sub> = c/a ⇒ 1 · x<sub>2</sub> = c/a ⇒ x<sub>2</sub> = c/a</code>. Tương tự với <code>x = −1</code>!</p>
        `
      }
    ],
    formulaBox: {
      title: "Ghi nhớ nhẩm nghiệm — Bài 3",
      items: [
        "Nếu a + b + c = 0  ⇒  x₁ = 1 ;  x₂ = c/a.",
        "Nếu a − b + c = 0  ⇒  x₁ = −1 ; x₂ = −c/a (chú ý dấu âm!).",
        "Luôn đối chiếu lại x₁ + x₂ = −b/a và x₁·x₂ = c/a để chắc chắn 100% không sai dấu."
      ]
    },
    workedExamples: [
      {
        problem: "Ví dụ mẫu 1: Nhẩm nghiệm phương trình x² − 5x + 6 = 0.",
        steps: [
          "<strong>Bước 1:</strong> Hệ số <code>a = 1, b = −5, c = 6</code>. Kiểm tra nhanh: <code>Δ = (−5)<sup>2</sup> − 4·1·6 = 1 &gt; 0</code>.",
          "<strong>Bước 2:</strong> Theo Vi-ét, tổng hai nghiệm là <code>S = 5</code> và tích hai nghiệm là <code>P = 6</code>.",
          "<strong>Bước 3:</strong> Hai số có tích bằng <code>6</code> và tổng bằng <code>5</code> là <code>2</code> và <code>3</code> (vì <code>2 + 3 = 5</code> và <code>2 · 3 = 6</code>).",
          "<strong>Bước 4:</strong> Vậy phương trình có hai nghiệm là <code>x<sub>1</sub> = 2</code> và <code>x<sub>2</sub> = 3</code>."
        ]
      },
      {
        problem: "Ví dụ mẫu 2: Nhẩm nghiệm phương trình 3x² + 7x + 4 = 0.",
        steps: [
          "<strong>Bước 1:</strong> Ta có <code>a = 3, b = 7, c = 4</code>.",
          "<strong>Bước 2:</strong> Nhận thấy <code>a − b + c = 3 − 7 + 4 = 0</code>.",
          "<strong>Bước 3:</strong> Vậy phương trình có một nghiệm <code>x<sub>1</sub> = −1</code> và nghiệm còn lại là <code>x<sub>2</sub> = −<span class='frac'><span class='num'>c</span><span class='den'>a</span></span> = −<span class='frac'><span class='num'>4</span><span class='den'>3</span></span></code>.",
          "<strong>Bước 4 (Đối chiếu lại):</strong> Tổng <code>−1 + (−4/3) = −7/3 = −b/a</code>; tích <code>(−1)·(−4/3) = 4/3 = c/a</code> (chính xác!)."
        ]
      }
    ],
    commonMistakes: [
      "Quên dấu trừ ở nghiệm thứ hai khi a − b + c = 0: Viết nhầm x₂ = c/a thay vì x₂ = −c/a.",
      "Nhẩm nhầm dấu khi tích âm: Ví dụ x² − x − 6 = 0 có S = 1, P = −6 ⇒ hai số là 3 và −2 (chứ không phải −3 và 2)."
    ]
  },

  // =========================================================================
  // CẤP 2 — TRUNG CẤP (4 bài)
  // =========================================================================
  {
    id: "tc-1",
    levelId: "trung-cap",
    order: 1,
    title: "Bài 1: Tính biểu thức đối xứng theo nghiệm",
    duration: "12 phút",
    summary: "Đưa các biểu thức x₁² + x₂², (x₁ − x₂)², x₁³ + x₂³, 1/x₁ + 1/x₂ về S và P mà không cần giải nghiệm lẻ.",
    objectives: [
      "Hiểu thế nào là biểu thức đối xứng giữa hai nghiệm x₁, x₂.",
      "Biến đổi thành thạo các biểu thức bậc hai, bậc ba và phân thức về S = x₁ + x₂ và P = x₁x₂.",
      "Luôn nêu điều kiện mẫu khác 0 (như P ≠ 0) khi biểu thức có phép chia cho nghiệm."
    ],
    theoryBlocks: [
      {
        heading: "1. Tư tưởng cốt lõi: Đưa về tổng S và tích P",
        content: `
          <p>Biểu thức đối xứng là biểu thức không thay đổi giá trị khi ta đổi chỗ <code>x<sub>1</sub></code> và <code>x<sub>2</sub></code>. Thay vì giải trực tiếp từng nghiệm (thường chứa căn thức rất cồng kềnh), ta dùng hằng đẳng thức để biến đổi về <code>S = x<sub>1</sub> + x<sub>2</sub></code> và <code>P = x<sub>1</sub>x<sub>2</sub></code>:</p>
          <div class="formula-highlight">
            • x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = <strong>S<sup>2</sup> − 2P</strong><br>
            • (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 4x<sub>1</sub>x<sub>2</sub> = <strong>S<sup>2</sup> − 4P</strong><br>
            • x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>3</sup> − 3x<sub>1</sub>x<sub>2</sub>(x<sub>1</sub> + x<sub>2</sub>) = <strong>S<sup>3</sup> − 3PS</strong><br>
            • <span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span> = <span class="frac"><span class="num">x<sub>1</sub> + x<sub>2</sub></span><span class="den">x<sub>1</sub>x<sub>2</sub></span></span> = <strong><span class="frac"><span class="num">S</span><span class="den">P</span></span></strong> &nbsp;&nbsp;(điều kiện: <strong>x<sub>1</sub> ≠ 0, x<sub>2</sub> ≠ 0 ⇔ P ≠ 0</strong>)
          </div>
        `
      },
      {
        heading: "2. Lưu ý đặc biệt về điều kiện phép chia và trị tuyệt đối",
        content: `
          <ul>
            <li>Khi tính <code><span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span></code> hoặc <code><span class="frac"><span class="num">x<sub>1</sub></span><span class="den">x<sub>2</sub></span></span> + <span class="frac"><span class="num">x<sub>2</sub></span><span class="den">x<sub>1</sub></span></span> = <span class="frac"><span class="num">S<sup>2</sup> − 2P</span><span class="den">P</span></span></code>, bắt buộc phải kiểm tra <strong><code>P = c/a ≠ 0</code> (tức là <code>c ≠ 0</code>)</strong> để mẫu số khác 0.</li>
            <li>Khi cần tính khoảng cách hai nghiệm <code>|x<sub>1</sub> − x<sub>2</sub>|</code>, ta tính <code>(x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = S<sup>2</sup> − 4P</code> (với <code>S<sup>2</sup> − 4P ≥ 0</code>) rồi lấy căn bậc hai: <code>|x<sub>1</sub> − x<sub>2</sub>| = √(S<sup>2</sup> − 4P)</code>.</li>
          </ul>
        `
      }
    ],
    formulaBox: {
      title: "Bộ 4 công thức biến đổi nằm lòng — Trung cấp",
      items: [
        "x₁² + x₂² = S² − 2P",
        "(x₁ − x₂)² = S² − 4P   ⇒   |x₁ − x₂| = √(S² − 4P) (khi Δ ≥ 0)",
        "x₁³ + x₂³ = S³ − 3PS",
        "1/x₁ + 1/x₂ = S/P  (bắt buộc nêu điều kiện P ≠ 0)"
      ]
    },
    workedExamples: [
      {
        problem: "Cho phương trình x² − 7x + 5 = 0. Không giải phương trình, hãy tính A = x₁² + x₂² và B = 1/x₁ + 1/x₂.",
        steps: [
          "<strong>Bước 1 (Kiểm tra Δ ≥ 0):</strong> <code>a = 1, b = −7, c = 5</code>. Ta có <code>Δ = (−7)<sup>2</sup> − 4·1·5 = 49 − 20 = 29 &gt; 0</code> ⇒ phương trình có hai nghiệm thực phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code>.",
          "<strong>Bước 2 (Tính S và P):</strong> Theo định lí Vi-ét: <code>S = x<sub>1</sub> + x<sub>2</sub> = 7</code> và <code>P = x<sub>1</sub>x<sub>2</sub> = 5</code>.",
          "<strong>Bước 3 (Tính A):</strong> <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = S<sup>2</sup> − 2P = 7<sup>2</sup> − 2 · 5 = 49 − 10 = 39</code>.",
          "<strong>Bước 4 (Tính B kèm điều kiện mẫu):</strong> Vì <code>P = 5 ≠ 0</code> nên <code>x<sub>1</sub> ≠ 0</code> và <code>x<sub>2</sub> ≠ 0</code>. Khi đó: <code>B = <span class='frac'><span class='num'>x<sub>1</sub> + x<sub>2</sub></span><span class='den'>x<sub>1</sub>x<sub>2</sub></span></span> = <span class='frac'><span class='num'>S</span><span class='den'>P</span></span> = <span class='frac'><span class='num'>7</span><span class='den'>5</span></span></code>."
        ]
      }
    ],
    commonMistakes: [
      "Viết nhầm x₁² + x₂² = (x₁ + x₂)² = S² (quên trừ đi 2P).",
      "Viết nhầm (x₁ − x₂)² = S² − 2P thay vì S² − 4P.",
      "Tính 1/x₁ + 1/x₂ mà không kiểm tra điều kiện P ≠ 0."
    ]
  },

  {
    id: "tc-2",
    levelId: "trung-cap",
    order: 2,
    title: "Bài 2: Tìm hai số khi biết tổng và tích (Vi-ét đảo)",
    duration: "9 phút",
    summary: "Lập phương trình bậc hai t² − St + P = 0 với điều kiện S² − 4P ≥ 0 để tìm hai số thực.",
    objectives: [
      "Nắm vững định lí Vi-ét đảo: hai số có tổng S, tích P là nghiệm của phương trình t² − St + P = 0.",
      "Kiểm tra điều kiện tồn tại hai số thực S² − 4P ≥ 0.",
      "Ứng dụng vào bài toán thực tế (như tìm chiều dài, chiều rộng hình chữ nhật khi biết chu vi và diện tích)."
    ],
    theoryBlocks: [
      {
        heading: "1. Định lí Vi-ét đảo",
        content: `
          <p>Nếu hai số thực <code>u</code> và <code>v</code> có tổng <code>u + v = S</code> và tích <code>u · v = P</code>, thì <code>u</code> và <code>v</code> là hai nghiệm của phương trình bậc hai:</p>
          <div class="formula-highlight">
            t<sup>2</sup> − St + P = 0
          </div>
          <p><strong>Điều kiện tồn tại hai số thực u, v:</strong> Phương trình trên phải có nghiệm thực, nghĩa là biệt thức:</p>
          <div class="formula-highlight">
            Δ = (−S)<sup>2</sup> − 4 · 1 · P = <strong>S<sup>2</sup> − 4P ≥ 0</strong>
          </div>
          <p class="note-callout">💡 Nếu <code>S<sup>2</sup> − 4P &lt; 0</code> thì ta kết luận ngay: <strong>Không tồn tại</strong> hai số thực nào thỏa mãn tổng <code>S</code> và tích <code>P</code> đã cho.</p>
        `
      }
    ],
    formulaBox: {
      title: "Khung công thức tìm hai số — Bài 2",
      items: [
        "Phương trình cần lập: t² − St + P = 0 (chú ý dấu TRỪ trước St và dấu CỘNG trước P).",
        "Điều kiện có hai số thực: S² − 4P ≥ 0.",
        "Hai số tìm được không phân biệt thứ tự (trừ khi đề bài quy định rõ như chiều dài ≥ chiều rộng)."
      ]
    },
    workedExamples: [
      {
        problem: "Tìm hai số thực biết tổng của chúng bằng 10 và tích của chúng bằng 21.",
        steps: [
          "<strong>Bước 1 (Kiểm tra điều kiện):</strong> Ta có <code>S = 10, P = 21</code>. Xét <code>S<sup>2</sup> − 4P = 10<sup>2</sup> − 4 · 21 = 100 − 84 = 16 ≥ 0</code> (thỏa mãn).",
          "<strong>Bước 2 (Lập phương trình):</strong> Hai số cần tìm là nghiệm của phương trình <code>t<sup>2</sup> − 10t + 21 = 0</code>.",
          "<strong>Bước 3 (Giải phương trình):</strong> Phân tích thành nhân tử <code>(t − 3)(t − 7) = 0</code> ⇔ <code>t = 3</code> hoặc <code>t = 7</code>.",
          "<strong>Bước 4 (Kết luận):</strong> Vậy hai số cần tìm là <code>3</code> và <code>7</code> (không phân biệt thứ tự)."
        ]
      }
    ],
    commonMistakes: [
      "Viết sai dấu phương trình thành t² + St + P = 0 (quên dấu trừ trước St).",
      "Khi S là số âm (ví dụ S = −6), quên đổi dấu −St thành −(−6)t = +6t."
    ]
  },

  {
    id: "tc-3",
    levelId: "trung-cap",
    order: 3,
    title: "Bài 3: Xét dấu các nghiệm của phương trình bậc hai",
    duration: "10 phút",
    summary: "Dùng Δ, tích P và tổng S để kết luận hai nghiệm trái dấu, cùng dương hay cùng âm.",
    objectives: [
      "Biết kết hợp Δ, P và S theo đúng thứ tự logic để xét dấu hai nghiệm thực.",
      "Hiểu vì sao hai nghiệm trái dấu chỉ cần a·c < 0 (tức P < 0) là tự động có Δ > 0.",
      "Tránh bẫy kinh điển: chỉ dựa vào P > 0 mà vội kết luận hai nghiệm dương."
    ],
    theoryBlocks: [
      {
        heading: "1. Bảng quy tắc xét dấu hai nghiệm thực (với a ≠ 0)",
        content: `
          <p>Giả sử phương trình đã có nghiệm thực (<strong><code>Δ ≥ 0</code></strong>):</p>
          <ul>
            <li><strong>Trường hợp 1 — Hai nghiệm trái dấu (x<sub>1</sub> &lt; 0 &lt; x<sub>2</sub>):</strong><br>
              Chỉ cần <strong><code>P = c/a &lt; 0</code></strong> (hay <code>a · c &lt; 0</code>).<br>
              <em>Vì sao không cần tính thêm Δ?</em> Vì khi <code>a · c &lt; 0</code> thì <code>−4ac &gt; 0</code>, suy ra <code>Δ = b<sup>2</sup> − 4ac &gt; 0</code> luôn đúng với mọi <code>b</code>!</li>
            <li><strong>Trường hợp 2 — Hai nghiệm cùng dấu (P &gt; 0 và Δ ≥ 0):</strong>
              <ul>
                <li>Cả hai nghiệm <strong>cùng dương</strong> (<code>x<sub>1</sub> &gt; 0, x<sub>2</sub> &gt; 0</code>): cần <strong><code>Δ ≥ 0</code>, <code>P &gt; 0</code> và <code>S &gt; 0</code></strong>.</li>
                <li>Cả hai nghiệm <strong>cùng âm</strong> (<code>x<sub>1</sub> &lt; 0, x<sub>2</sub> &lt; 0</code>): cần <strong><code>Δ ≥ 0</code>, <code>P &gt; 0</code> và <code>S &lt; 0</code></strong>.</li>
              </ul>
            </li>
            <li><strong>Trường hợp 3 — Tích bằng 0 (P = 0 ⇔ c = 0):</strong><br>
              Phương trình có <strong>ít nhất một nghiệm bằng 0</strong>; nghiệm còn lại bằng <code>S = −b/a</code>.</li>
          </ul>
          <p class="note-callout">⚠️ <strong>Cảnh báo quan trọng:</strong> Tuyệt đối không kết luận cả hai nghiệm dương chỉ từ <code>P &gt; 0</code>! Chẳng hạn <code>(−2) · (−3) = 6 &gt; 0</code> nhưng cả hai số đều âm. Bắt buộc phải xét thêm dấu của tổng <code>S</code> (và kiểm tra <code>Δ ≥ 0</code>)!</p>
        `
      }
    ],
    formulaBox: {
      title: "Tóm tắt điều kiện dấu nghiệm (a ≠ 0)",
      items: [
        "Hai nghiệm trái dấu  ⇔  P < 0  (tức a·c < 0; khi đó Δ > 0 tự động thỏa).",
        "Hai nghiệm dương phân biệt  ⇔  Δ > 0,  P > 0  và  S > 0.",
        "Hai nghiệm âm phân biệt     ⇔  Δ > 0,  P > 0  và  S < 0.",
        "Có nghiệm bằng 0            ⇔  P = 0  (tức c = 0)."
      ]
    },
    workedExamples: [
      {
        problem: "Không giải phương trình, hãy xét dấu các nghiệm của: (a) 2x² + 5x − 3 = 0; (b) x² + 6x + 7 = 0.",
        steps: [
          "<strong>Câu (a):</strong> <code>a = 2, b = 5, c = −3</code>. Ta thấy <code>P = <span class='frac'><span class='num'>−3</span><span class='den'>2</span></span> &lt; 0</code> ⇒ Phương trình chắc chắn có <strong>hai nghiệm thực trái dấu</strong>.",
          "<strong>Câu (b):</strong> <code>a = 1, b = 6, c = 7</code>. Kiểm tra <code>Δ = 6<sup>2</sup> − 4·1·7 = 36 − 28 = 8 &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.",
          "<strong>Tiếp câu (b):</strong> Vì <code>P = 7 &gt; 0</code> nên hai nghiệm cùng dấu; mặt khác <code>S = −6 &lt; 0</code> nên phương trình có <strong>hai nghiệm cùng âm</strong>."
        ]
      }
    ],
    commonMistakes: [
      "Thấy P > 0 liền kết luận hai nghiệm dương mà quên xét S.",
      "Thấy P > 0 và S > 0 liền kết luận hai nghiệm dương mà quên kiểm tra Δ ≥ 0 (ví dụ x² − 2x + 5 = 0 có S = 2 > 0, P = 5 > 0 nhưng Δ = −16 < 0 nên vô nghiệm!)."
    ]
  },

  {
    id: "tc-4",
    levelId: "trung-cap",
    order: 4,
    title: "Bài 4: Tìm nghiệm còn lại và hệ số chưa biết khi biết một nghiệm",
    duration: "8 phút",
    summary: "Sử dụng x₂ = S − x₁ hoặc x₂ = P / x₁ (khi x₁ ≠ 0) để tìm nhanh nghiệm còn lại.",
    objectives: [
      "Tìm nhanh nghiệm thứ hai x₂ từ tổng S hoặc tích P khi đã biết nghiệm x₁.",
      "Biết chọn công thức phù hợp khi phương trình còn khuyết tham số ở b hoặc c.",
      "Chú ý điều kiện x₁ ≠ 0 khi dùng phép chia x₂ = P / x₁."
    ],
    theoryBlocks: [
      {
        heading: "1. Hai con đường tìm nghiệm còn lại",
        content: `
          <p>Nếu đã biết phương trình <code>ax<sup>2</sup> + bx + c = 0</code> (<code>a ≠ 0</code>) có một nghiệm thực là <code>x<sub>1</sub></code>, thì phương trình chắc chắn có nghiệm thực (<code>Δ ≥ 0</code>) và nghiệm còn lại <code>x<sub>2</sub></code> được tính bằng một trong hai cách:</p>
          <div class="formula-highlight">
            • Dùng tổng: <strong>x<sub>2</sub> = S − x<sub>1</sub> = −<span class="frac"><span class="num">b</span><span class="den">a</span></span> − x<sub>1</sub></strong><br>
            • Dùng tích: <strong>x<sub>2</sub> = <span class="frac"><span class="num">P</span><span class="den">x<sub>1</sub></span></span> = <span class="frac"><span class="num">c</span><span class="den">a · x<sub>1</sub></span></span></strong> &nbsp;&nbsp;(chỉ dùng khi <strong>x<sub>1</sub> ≠ 0</strong>)
          </div>
          <p>🌱 <strong>Mẹo chọn nhanh:</strong></p>
          <ul>
            <li>Nếu đề bài giấu hệ số <code>c</code> (chứa tham số), hãy dùng <strong>tổng S</strong> để tìm ngay <code>x<sub>2</sub></code>, rồi suy ra <code>c</code> từ tích.</li>
            <li>Nếu đề bài giấu hệ số <code>b</code> và <code>x<sub>1</sub> ≠ 0</code>, hãy dùng <strong>tích P</strong> để tìm ngay <code>x<sub>2</sub></code>!</li>
            <li>Nếu <code>x<sub>1</sub> = 0</code> thì không được chia cho <code>x<sub>1</sub></code>; lúc này bắt buộc dùng <code>x<sub>2</sub> = S − 0 = −b/a</code>.</li>
          </ul>
        `
      }
    ],
    formulaBox: {
      title: "Ghi nhớ tìm nghiệm còn lại — Bài 4",
      items: [
        "Luôn dùng được: x₂ = S − x₁.",
        "Dùng khi x₁ ≠ 0: x₂ = P / x₁.",
        "Nếu x₁ = 0 thì c = 0 và nghiệm còn lại là x₂ = −b/a."
      ]
    },
    workedExamples: [
      {
        problem: "Biết phương trình 2x² − mx − 15 = 0 có một nghiệm x₁ = 3. Tìm nghiệm còn lại x₂ và giá trị của m.",
        steps: [
          "<strong>Bước 1 (Nhận xét hệ số đã biết):</strong> Hệ số <code>a = 2, c = −15</code> đã biết hoàn toàn, còn hệ số của <code>x</code> chứa tham số <code>m</code>. Ta có tích <code>P = <span class='frac'><span class='num'>c</span><span class='den'>a</span></span> = −<span class='frac'><span class='num'>15</span><span class='den'>2</span></span></code>.",
          "<strong>Bước 2 (Tìm x₂ bằng tích):</strong> Vì <code>x<sub>1</sub> = 3 ≠ 0</code> nên <code>x<sub>2</sub> = <span class='frac'><span class='num'>P</span><span class='den'>x<sub>1</sub></span></span> = <span class='frac'><span class='num'>−15/2</span><span class='den'>3</span></span> = −<span class='frac'><span class='num'>5</span><span class='den'>2</span></span></code>.",
          "<strong>Bước 3 (Tìm m bằng tổng):</strong> Theo Vi-ét, <code>x<sub>1</sub> + x<sub>2</sub> = −<span class='frac'><span class='num'>−m</span><span class='den'>2</span></span> = <span class='frac'><span class='num'>m</span><span class='den'>2</span></span></code>. Mà <code>x<sub>1</sub> + x<sub>2</sub> = 3 + (−<span class='frac'><span class='num'>5</span><span class='den'>2</span></span>) = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span></code>.",
          "<strong>Bước 4 (Kết luận):</strong> Suy ra <code><span class='frac'><span class='num'>m</span><span class='den'>2</span></span> = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> ⇔ m = 1</code>. Vậy <code>x<sub>2</sub> = −5/2</code> và <code>m = 1</code>."
        ]
      }
    ],
    commonMistakes: [
      "Chia P cho x₁ khi x₁ = 0 (phép chia cho 0 không xác định!).",
      "Nhầm dấu của S khi hệ số của x là −m: b = −m nên S = −b/a = m/a."
    ]
  },

  // =========================================================================
  // CẤP 3 — NÂNG CAO (4 bài)
  // =========================================================================
  {
    id: "nc-1",
    levelId: "nang-cao",
    order: 1,
    title: "Bài 1: Tìm tham số m để phương trình có nghiệm thỏa điều kiện",
    duration: "14 phút",
    summary: "Quy trình chuẩn 5 bước giải bài toán tham số: kiểm tra a ≠ 0, Δ ≥ 0, dịch yêu cầu sang S & P và đối chiếu.",
    objectives: [
      "Thực hiện đúng quy trình 5 bước không bỏ sót điều kiện khi giải bài toán chứa tham số m.",
      "Phân biệt rõ 'có hai nghiệm thực' (Δ ≥ 0) với 'có hai nghiệm thực phân biệt' (Δ > 0).",
      "Kiểm tra cẩn thận các trường hợp biên của tham số."
    ],
    theoryBlocks: [
      {
        heading: "Quy trình 5 bước chuẩn mực cho bài toán tham số",
        content: `
          <ol>
            <li><strong>Bước 1 — Điều kiện hệ số bậc hai:</strong> Nếu hệ số <code>a</code> có chứa tham số <code>m</code>, đặt điều kiện <strong><code>a ≠ 0</code></strong> để phương trình là bậc hai (nếu đề không bắt buộc hai nghiệm thì xét riêng trường hợp <code>a = 0</code>).</li>
            <li><strong>Bước 2 — Điều kiện tồn tại nghiệm thực:</strong> Tính <code>Δ</code> (hoặc <code>Δ'</code>) và giải <strong><code>Δ ≥ 0</code></strong> (nếu đề nói "có hai nghiệm") hoặc <strong><code>Δ &gt; 0</code></strong> (nếu đề nói "có hai nghiệm phân biệt").</li>
            <li><strong>Bước 3 — Viết hệ thức Vi-ét theo tham số:</strong> Tính <code>S = −b/a</code> và <code>P = c/a</code> theo <code>m</code>.</li>
            <li><strong>Bước 4 — Chuyển yêu cầu đề bài về S và P:</strong> Ví dụ: hai nghiệm dương phân biệt ⇔ <code>Δ &gt; 0, S &gt; 0, P &gt; 0</code>; hai nghiệm trái dấu ⇔ <code>a · c &lt; 0</code>.</li>
            <li><strong>Bước 5 — Giải và giao điều kiện:</strong> Kết hợp nghiệm tìm được với điều kiện ở Bước 1, Bước 2 và kiểm tra giá trị biên trước khi kết luận.</li>
          </ol>
        `
      }
    ],
    formulaBox: {
      title: "Bảng quy đổi yêu cầu tham số quen thuộc (với a ≠ 0)",
      items: [
        "Có hai nghiệm trái dấu: a·c < 0 (hay P < 0).",
        "Có hai nghiệm dương phân biệt: Δ > 0, S > 0, P > 0.",
        "Có hai nghiệm cùng dấu: Δ ≥ 0 (hoặc Δ > 0 nếu phân biệt) và P > 0.",
        "Hai nghiệm trái dấu và nghiệm dương có giá trị tuyệt đối lớn hơn: P < 0 và S > 0."
      ]
    },
    workedExamples: [
      {
        problem: "Tìm m để phương trình x² − 2(m − 1)x + m² − 3 = 0 có hai nghiệm dương phân biệt.",
        steps: [
          "<strong>Bước 1:</strong> Hệ số <code>a = 1 ≠ 0</code> (luôn là phương trình bậc hai với mọi <code>m</code>).",
          "<strong>Bước 2 (Điều kiện Δ &gt; 0):</strong> <code>Δ = [−2(m − 1)]<sup>2</sup> − 4·1·(m<sup>2</sup> − 3) = 4(m<sup>2</sup> − 2m + 1) − 4m<sup>2</sup> + 12 = −8m + 16</code>. Để có hai nghiệm phân biệt: <code>Δ &gt; 0 ⇔ −8m + 16 &gt; 0 ⇔ m &lt; 2</code>.",
          "<strong>Bước 3 (Tính S, P):</strong> Theo Vi-ét: <code>S = 2(m − 1)</code> và <code>P = m<sup>2</sup> − 3</code>.",
          "<strong>Bước 4 (Điều kiện hai nghiệm cùng dương):</strong> Cần thêm <code>S &gt; 0</code> và <code>P &gt; 0</code>:<br>• <code>S &gt; 0 ⇔ 2(m − 1) &gt; 0 ⇔ m &gt; 1</code>.<br>• <code>P &gt; 0 ⇔ m<sup>2</sup> − 3 &gt; 0 ⇔ m &lt; −√3</code> hoặc <code>m &gt; √3</code> (với <code>√3 ≈ 1,732</code>).",
          "<strong>Bước 5 (Giao tất cả điều kiện):</strong> Kết hợp <code>m &lt; 2</code>, <code>m &gt; 1</code> và <code>(m &lt; −√3</code> hoặc <code>m &gt; √3)</code>, ta được: <strong><code>√3 &lt; m &lt; 2</code></strong>."
        ]
      }
    ],
    commonMistakes: [
      "Quên giao với điều kiện Δ ≥ 0 (hoặc Δ > 0) ở bước cuối cùng — đây là lỗi mất điểm phổ biến nhất trong đề thi vào lớp 10!",
      "Dùng Δ ≥ 0 trong khi đề bài ghi rõ 'hai nghiệm phân biệt' (phải dùng dấu > nghiêm ngặt)."
    ]
  },

  {
    id: "nc-2",
    levelId: "nang-cao",
    order: 2,
    title: "Bài 2: Giải bài toán hệ thức giữa hai nghiệm",
    duration: "14 phút",
    summary: "Xử lý các hệ thức x₁² + x₂² = k, (x₁ − x₂)² = k, 1/x₁ + 1/x₂ = k chứa tham số m.",
    objectives: [
      "Biến đổi đẳng thức giữa x₁, x₂ về phương trình theo S và P rồi thay tham số m.",
      "Luôn đặt điều kiện mẫu khác 0 (P ≠ 0) khi hệ thức có chứa phân thức như 1/x₁ + 1/x₂.",
      "Đối chiếu tất cả giá trị m tìm được với điều kiện Δ ≥ 0 và điều kiện mẫu."
    ],
    theoryBlocks: [
      {
        heading: "Phương pháp giải hệ thức đối xứng chứa tham số",
        content: `
          <p>Khi đề bài cho một đẳng thức đối xứng giữa hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code> (chẳng hạn <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = k</code> hoặc <code><span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span> = k</code>):</p>
          <ul>
            <li><strong>Bước 1:</strong> Tìm điều kiện của tham số <code>m</code> để phương trình có nghiệm thực (<code>a ≠ 0</code> và <code>Δ ≥ 0</code>).</li>
            <li><strong>Bước 2:</strong> Nếu hệ thức có mẫu số chứa nghiệm (như <code>1/x<sub>1</sub> + 1/x<sub>2</sub></code>), đặt thêm điều kiện <strong>mẫu khác 0</strong> (<code>x<sub>1</sub> ≠ 0, x<sub>2</sub> ≠ 0 ⇔ P ≠ 0</code>).</li>
            <li><strong>Bước 3:</strong> Biến đổi hệ thức về <code>S</code> và <code>P</code>:
              <ul>
                <li><code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = k ⇔ S<sup>2</sup> − 2P = k</code></li>
                <li><code>|x<sub>1</sub> − x<sub>2</sub>| = k (k ≥ 0) ⇔ (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = k<sup>2</sup> ⇔ S<sup>2</sup> − 4P = k<sup>2</sup></code></li>
                <li><code><span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span> = k ⇔ <span class="frac"><span class="num">S</span><span class="den">P</span></span> = k</code> (với <code>P ≠ 0</code>)</li>
              </ul>
            </li>
            <li><strong>Bước 4:</strong> Thay <code>S, P</code> theo <code>m</code>, giải tìm <code>m</code> và <strong>đối chiếu với mọi điều kiện ở Bước 1 & Bước 2</strong>.</li>
          </ul>
        `
      }
    ],
    formulaBox: {
      title: "Danh sách kiểm tra an toàn — Bài 2 Nâng cao",
      items: [
        "Đã kiểm tra a ≠ 0 và Δ ≥ 0 chưa?",
        "Hệ thức có mẫu số không? Nếu có, đã ghi điều kiện mẫu ≠ 0 (ví dụ P ≠ 0) chưa?",
        "Giải ra m rồi có loại nghiệm vi phạm điều kiện Δ ≥ 0 hoặc P ≠ 0 chưa?"
      ]
    },
    workedExamples: [
      {
        problem: "Cho phương trình x² − 2mx + m² − m + 1 = 0. Tìm m để phương trình có hai nghiệm thực x₁, x₂ thỏa mãn x₁² + x₂² = 6.",
        steps: [
          "<strong>Bước 1 (Điều kiện có nghiệm thực):</strong> <code>a = 1 ≠ 0</code>. Tính <code>Δ = (−2m)<sup>2</sup> − 4·1·(m<sup>2</sup> − m + 1) = 4m<sup>2</sup> − 4m<sup>2</sup> + 4m − 4 = 4m − 4</code>. Điều kiện <code>Δ ≥ 0 ⇔ 4m − 4 ≥ 0 ⇔ m ≥ 1</code>.",
          "<strong>Bước 2 (Viết S, P):</strong> Với <code>m ≥ 1</code>, theo Vi-ét ta có <code>S = 2m</code> và <code>P = m<sup>2</sup> − m + 1</code>.",
          "<strong>Bước 3 (Biến đổi hệ thức):</strong> <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 6 ⇔ S<sup>2</sup> − 2P = 6</code>.<br>Thay <code>S = 2m</code> và <code>P = m<sup>2</sup> − m + 1</code> vào: <code>(2m)<sup>2</sup> − 2(m<sup>2</sup> − m + 1) = 6 ⇔ 4m<sup>2</sup> − 2m<sup>2</sup> + 2m − 2 − 6 = 0 ⇔ 2m<sup>2</sup> + 2m − 8 = 0 ⇔ m<sup>2</sup> + m − 4 = 0</code>.<br>Giải phương trình bậc hai ẩn <code>m</code> (<code>Δ<sub>m</sub> = 1<sup>2</sup> − 4·1·(−4) = 17 &gt; 0</code>), ta được hai nghiệm: <code>m = <span class='frac'><span class='num'>−1 + √17</span><span class='den'>2</span></span> ≈ 1,56</code> (thỏa mãn <code>m ≥ 1</code>) hoặc <code>m = <span class='frac'><span class='num'>−1 − √17</span><span class='den'>2</span></span> ≈ −2,56</code> (loại vì <code>&lt; 1</code>).",
          "<strong>Bước 4 (Kết luận):</strong> Đối chiếu điều kiện <code>m ≥ 1</code>, giá trị duy nhất thỏa mãn là <code>m = <span class='frac'><span class='num'>−1 + √17</span><span class='den'>2</span></span></code>."
        ]
      },
      {
        problem: "Ví dụ hệ thức có phân thức: Cho x² − (m + 2)x + m = 0. Tìm m để phương trình có hai nghiệm x₁, x₂ khác 0 thỏa mãn 1/x₁ + 1/x₂ = 2.",
        steps: [
          "<strong>Bước 1 (Kiểm tra Δ ≥ 0):</strong> <code>Δ = (m + 2)<sup>2</sup> − 4m = m<sup>2</sup> + 4m + 4 − 4m = m<sup>2</sup> + 4 &gt; 0</code> với mọi <code>m</code> ⇒ phương trình luôn có hai nghiệm thực phân biệt.",
          "<strong>Bước 2 (Điều kiện mẫu khác 0):</strong> Theo Vi-ét, <code>S = m + 2</code>, <code>P = m</code>. Để <code>1/x<sub>1</sub></code> và <code>1/x<sub>2</sub></code> xác định cần <code>x<sub>1</sub> ≠ 0, x<sub>2</sub> ≠ 0 ⇔ P ≠ 0 ⇔ m ≠ 0</code>.",
          "<strong>Bước 3 (Biến đổi):</strong> <code><span class='frac'><span class='num'>1</span><span class='den'>x<sub>1</sub></span></span> + <span class='frac'><span class='num'>1</span><span class='den'>x<sub>2</sub></span></span> = 2 ⇔ <span class='frac'><span class='num'>S</span><span class='den'>P</span></span> = 2 ⇔ <span class='frac'><span class='num'>m + 2</span><span class='den'>m</span></span> = 2 ⇔ m + 2 = 2m ⇔ m = 2</code>.",
          "<strong>Bước 4 (Đối chiếu):</strong> <code>m = 2</code> thỏa mãn điều kiện <code>m ≠ 0</code>. Vậy <code>m = 2</code>."
        ]
      }
    ],
    commonMistakes: [
      "Nhân chéo S/P = k thành S = kP mà quên ghi điều kiện P ≠ 0.",
      "Giải được hai giá trị m từ phương trình bậc hai theo m rồi nhận cả hai mà quên loại giá trị làm Δ < 0."
    ]
  },

  {
    id: "nc-3",
    levelId: "nang-cao",
    order: 3,
    title: "Bài 3: Lập phương trình bậc hai mới từ các nghiệm cũ",
    duration: "11 phút",
    summary: "Tính tổng S' = u + v và tích P' = u·v của hai nghiệm mới để lập phương trình t² − S't + P' = 0.",
    objectives: [
      "Biết tính tổng mới S' và tích mới P' của các nghiệm mới u, v thông qua S và P của phương trình ban đầu.",
      "Lập chính xác phương trình mới t² − S't + P' = 0 cho các dạng u = x₁ + k, u = kx₁, u = 1/x₁.",
      "Xử lý đầy đủ điều kiện của phương trình gốc (Δ ≥ 0) và điều kiện nghiệm mới tồn tại (như P ≠ 0 cho 1/x₁)."
    ],
    theoryBlocks: [
      {
        heading: "1. Quy trình 3 bước lập phương trình mới",
        content: `
          <p>Cho phương trình gốc <code>ax<sup>2</sup> + bx + c = 0</code> (<code>a ≠ 0</code>) có hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> (kiểm tra <code>Δ ≥ 0</code>), với <code>S = x<sub>1</sub> + x<sub>2</sub></code> và <code>P = x<sub>1</sub>x<sub>2</sub></code>. Để lập phương trình bậc hai ẩn <code>t</code> nhận <code>u</code> và <code>v</code> làm hai nghiệm:</p>
          <ol>
            <li><strong>Bước 1:</strong> Kiểm tra điều kiện phương trình cũ có nghiệm thực (<code>Δ ≥ 0</code>) và điều kiện để <code>u, v</code> xác định (ví dụ nếu <code>u = 1/x<sub>1</sub>, v = 1/x<sub>2</sub></code> thì cần <code>P ≠ 0</code>).</li>
            <li><strong>Bước 2:</strong> Tính tổng mới <code>S' = u + v</code> và tích mới <code>P' = u · v</code> theo <code>S</code> và <code>P</code>.</li>
            <li><strong>Bước 3:</strong> Theo định lí Vi-ét đảo, <code>u</code> và <code>v</code> là nghiệm của phương trình:
              <div class="formula-highlight">t<sup>2</sup> − S't + P' = 0</div>
            </li>
          </ol>
        `
      },
      {
        heading: "2. Các dạng nghiệm mới thường gặp",
        content: `
          <ul>
            <li><strong>Dạng tịnh tiến 1 đơn vị (u = x<sub>1</sub> + 1, v = x<sub>2</sub> + 1):</strong><br>
              <code>S' = u + v = (x<sub>1</sub> + x<sub>2</sub>) + 2 = S + 2</code><br>
              <code>P' = uv = (x<sub>1</sub> + 1)(x<sub>2</sub> + 1) = x<sub>1</sub>x<sub>2</sub> + (x<sub>1</sub> + x<sub>2</sub>) + 1 = P + S + 1</code><br>
              ⇒ Phương trình mới: <strong><code>t<sup>2</sup> − (S + 2)t + (P + S + 1) = 0</code></strong>.</li>
            <li><strong>Dạng tổng quát tịnh tiến k (u = x<sub>1</sub> + k, v = x<sub>2</sub> + k):</strong><br>
              <code>S' = S + 2k</code> ; &nbsp;<code>P' = P + kS + k<sup>2</sup></code>.</li>
            <li><strong>Dạng nhân hệ số k (u = kx<sub>1</sub>, v = kx<sub>2</sub>):</strong><br>
              <code>S' = kS</code> ; &nbsp;<code>P' = k<sup>2</sup>P</code>.</li>
            <li><strong>Dạng nghịch đảo (u = 1/x<sub>1</sub>, v = 1/x<sub>2</sub>, điều kiện P ≠ 0):</strong><br>
              <code>S' = S/P</code> ; &nbsp;<code>P' = 1/P</code> ⇒ <code>t<sup>2</sup> − (S/P)t + 1/P = 0</code> (nhân cả hai vế với <code>P ≠ 0</code> được <code>Pt<sup>2</sup> − St + 1 = 0</code>).</li>
          </ul>
        `
      }
    ],
    formulaBox: {
      title: "Công thức lập phương trình mới — Bài 3 Nâng cao",
      items: [
        "Phương trình ẩn t có nghiệm u, v:  t² − (u + v)t + u·v = 0.",
        "Với u = x₁ + 1, v = x₂ + 1:  t² − (S + 2)t + (P + S + 1) = 0.",
        "Với u = kx₁, v = kx₂:        t² − kSt + k²P = 0."
      ]
    },
    workedExamples: [
      {
        problem: "Cho phương trình x² − 5x + 2 = 0 có hai nghiệm x₁, x₂. Không giải phương trình, hãy lập phương trình bậc hai ẩn t có hai nghiệm là u = x₁ + 1 và v = x₂ + 1.",
        steps: [
          "<strong>Bước 1 (Kiểm tra nghiệm thực):</strong> Phương trình gốc có <code>Δ = (−5)<sup>2</sup> − 4·1·2 = 17 &gt; 0</code> nên có hai nghiệm thực phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code>. Theo Vi-ét: <code>S = 5</code>, <code>P = 2</code>.",
          "<strong>Bước 2 (Tính tổng mới và tích mới):</strong><br>• <code>S' = u + v = (x<sub>1</sub> + 1) + (x<sub>2</sub> + 1) = S + 2 = 5 + 2 = 7</code>.<br>• <code>P' = u · v = (x<sub>1</sub> + 1)(x<sub>2</sub> + 1) = P + S + 1 = 2 + 5 + 1 = 8</code>.",
          "<strong>Bước 3 (Lập phương trình):</strong> Theo định lí Vi-ét đảo, <code>u</code> và <code>v</code> là hai nghiệm của phương trình: <strong><code>t<sup>2</sup> − 7t + 8 = 0</code></strong>.",
          "<strong>Bước 4 (Kiểm tra lại Δ'):</strong> <code>Δ' = (−7)<sup>2</sup> − 4·1·8 = 49 − 32 = 17 &gt; 0</code> (khớp hoàn toàn!)."
        ]
      }
    ],
    commonMistakes: [
      "Khai triển sai (x₁ + 1)(x₂ + 1) thành x₁x₂ + 1 (bỏ quên hạng tử x₁ + x₂ ở giữa!).",
      "Dùng trùng tên ẩn x cho cả phương trình cũ và phương trình mới gây nhầm lẫn (nên đặt ẩn mới là t hoặc y)."
    ]
  },

  {
    id: "nc-4",
    levelId: "nang-cao",
    order: 4,
    title: "Bài 4: Bài toán tổng hợp nhiều bước (Chinh phục đề thi vào 10)",
    duration: "16 phút",
    summary: "Kết hợp điều kiện có nghiệm, hệ thức không đối xứng dùng phương trình gốc và tìm giá trị nhỏ nhất / lớn nhất.",
    objectives: [
      "Biết kết hợp phương trình gốc ax₁² + bx₁ + c = 0 với hệ thức Vi-ét để hạ bậc biểu thức không đối xứng.",
      "Biết tìm giá trị nhỏ nhất / lớn nhất của biểu thức nghiệm theo tham số m trên miền Δ ≥ 0.",
      "Trình bày lời giải mạch lạc từng bước, giải thích rõ lý do biến đổi và kiểm tra kết quả."
    ],
    theoryBlocks: [
      {
        heading: "1. Kỹ thuật hạ bậc bằng chính phương trình ban đầu",
        content: `
          <p>Trong nhiều bài toán tổng hợp, biểu thức đề cho thoạt nhìn có vẻ phức tạp hoặc không đối xứng (ví dụ xuất hiện riêng <code>x<sub>1</sub><sup>2</sup></code> mà không đi kèm <code>x<sub>2</sub><sup>2</sup></code>). Bí quyết nằm ở định nghĩa nghiệm:</p>
          <p>Vì <code>x<sub>1</sub></code> là nghiệm của <code>x<sup>2</sup> + bx + c = 0</code> nên <code>x<sub>1</sub><sup>2</sup> + bx<sub>1</sub> + c = 0</code>, từ đó ta <strong>hạ bậc hai xuống bậc nhất</strong>:</p>
          <div class="formula-highlight">
            x<sub>1</sub><sup>2</sup> = −bx<sub>1</sub> − c
          </div>
          <p>Sau khi thế vào biểu thức đề bài, biểu thức sẽ trở về dạng bậc nhất quen thuộc chứa <code>x<sub>1</sub> + x<sub>2</sub> = S</code> và <code>x<sub>1</sub>x<sub>2</sub> = P</code>!</p>
        `
      },
      {
        heading: "2. Bài toán tìm cực trị (GTNN / GTLN) của biểu thức nghiệm trên miền Δ ≥ 0",
        content: `
          <p>Khi tìm tham số <code>m</code> để biểu thức <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code> đạt giá trị nhỏ nhất, ta đưa <code>A</code> về dạng bình phương cộng hằng số theo <code>m</code>, nhưng <strong>phải chú ý miền xác định <code>Δ ≥ 0</code></strong>. Đôi khi đỉnh của parabol không nằm trong miền <code>Δ ≥ 0</code>, lúc đó giá trị nhỏ nhất lại đạt ngay tại điểm biên <code>Δ = 0</code>!</p>
        `
      }
    ],
    formulaBox: {
      title: "Chiến lược giải bài toán tổng hợp — Bài 4 Nâng cao",
      items: [
        "Bước 1: Xét điều kiện tồn tại nghiệm thực (a ≠ 0, Δ ≥ 0 hoặc Δ > 0).",
        "Bước 2: Ghi sẵn S = −b/a và P = c/a theo tham số m.",
        "Bước 3: Nếu biểu thức lệch bậc, dùng ax₁² + bx₁ + c = 0 để hạ bậc x₁².",
        "Bước 4: Giải phương trình / bất phương trình theo m và kiểm tra nghiêm ngặt điều kiện ở Bước 1."
      ]
    },
    workedExamples: [
      {
        problem: "Cho phương trình x² − 2(m + 1)x + 2m = 0 (1). Chứng minh (1) luôn có hai nghiệm phân biệt với mọi m, và tìm m để biểu thức M = x₁² + 2(m + 1)x₂ − 3x₁x₂ đạt giá trị nhỏ nhất.",
        steps: [
          "<strong>Bước 1 (Chứng minh luôn có hai nghiệm phân biệt):</strong> Hệ số <code>a = 1 ≠ 0</code>. Tính <code>Δ = [−2(m + 1)]<sup>2</sup> − 4·1·(2m) = 4(m<sup>2</sup> + 2m + 1) − 8m = 4m<sup>2</sup> + 4</code>.<br>Vì <code>m<sup>2</sup> ≥ 0</code> với mọi <code>m</code> nên <code>Δ = 4m<sup>2</sup> + 4 ≥ 4 &gt; 0</code> với mọi <code>m</code>. Vậy (1) luôn có hai nghiệm thực phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code>.",
          "<strong>Bước 2 (Viết hệ thức Vi-ét):</strong> <code>S = x<sub>1</sub> + x<sub>2</sub> = 2(m + 1)</code> và <code>P = x<sub>1</sub>x<sub>2</sub> = 2m</code>.",
          "<strong>Bước 3 (Khử tính không đối xứng):</strong> Trong biểu thức <code>M</code> có hạng tử <code>2(m + 1)x<sub>2</sub></code>. Nhận thấy <code>2(m + 1) = x<sub>1</sub> + x<sub>2</sub></code>! Thay vào ta được:<br><code>M = x<sub>1</sub><sup>2</sup> + (x<sub>1</sub> + x<sub>2</sub>)x<sub>2</sub> − 3x<sub>1</sub>x<sub>2</sub> = x<sub>1</sub><sup>2</sup> + x<sub>1</sub>x<sub>2</sub> + x<sub>2</sub><sup>2</sup> − 3x<sub>1</sub>x<sub>2</sub> = (x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup>) − 2x<sub>1</sub>x<sub>2</sub></code>.",
          "<strong>Bước 4 (Đưa về S, P và tìm GTNN):</strong> Ta có <code>M = (S<sup>2</sup> − 2P) − 2P = S<sup>2</sup> − 4P</code>.<br>Thay <code>S = 2(m + 1), P = 2m</code> vào: <code>M = 4(m + 1)<sup>2</sup> − 4(2m) = 4m<sup>2</sup> + 8m + 4 − 8m = 4m<sup>2</sup> + 4</code>.<br>Vì <code>4m<sup>2</sup> ≥ 0</code> với mọi <code>m</code> nên <code>M = 4m<sup>2</sup> + 4 ≥ 4</code>. Dấu \"=\" xảy ra khi và chỉ khi <code>m = 0</code>.",
          "<strong>Bước 5 (Kiểm tra lại với m = 0):</strong> Khi <code>m = 0</code>, phương trình trở thành <code>x<sup>2</sup> − 2x = 0 ⇔ x = 0</code> hoặc <code>x = 2</code>. Thử vào <code>M</code> (dù chọn <code>x<sub>1</sub>=0, x<sub>2</sub>=2</code> hay ngược lại): <code>M = 0<sup>2</sup> + 2(1)(2) − 0 = 4</code> hoặc <code>2<sup>2</sup> + 2(1)(0) − 0 = 4</code>. Kết luận: <code>GTNN của M là 4</code> khi <code>m = 0</code>!"
        ]
      }
    ],
    commonMistakes: [
      "Khi biểu thức có x₁² + 2(m+1)x₂ mà vội giải nghiệm theo căn Δ sẽ làm bài toán cực kỳ phức tạp — hãy quan sát hệ số 2(m+1) chính là tổng S = x₁ + x₂!",
      "Quên thử lại giá trị m cuối cùng vào đề bài để kiểm chứng tính chính xác."
    ]
  }
];
