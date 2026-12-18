/**
 * NGÂN HÀNG BÀI TẬP MỞ RỘNG (27 CÂU MỚI -> TỔNG 45 CÂU),
 * 6 NHÓM KỸ NĂNG CHẨN ĐOÁN & 16 THẺ FLASHCARD CHỦ ĐỘNG
 * --------------------------------------------------------------------
 * Hỗ trợ 4 dạng bài tập tương tác:
 * - "mcq": Trắc nghiệm 4 lựa chọn
 * - "input": Tự luận ngắn nhập đáp án (có bàn phím ký hiệu nhanh)
 * - "true-false": Phát hiện bẫy Đúng / Sai
 * - "step-sort": Sắp xếp các bước giải tự luận theo đúng trình tự logic
 */

(function () {
  "use strict";

  const extraExercises = [
    // =========================================================================
    // CẤP 1 — CƠ BẢN (+9 câu -> tổng 15 câu)
    // =========================================================================
    {
      id: "ex-cb-7",
      levelId: "co-ban",
      lessonId: "cb-1",
      type: "true-false",
      trapTag: "Bẫy quên kiểm tra Δ ≥ 0",
      question:
        "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Phương trình <code>x<sup>2</sup> − 4x + 5 = 0</code> có tổng hai nghiệm thực là <code>S = 4</code> và tích hai nghiệm thực là <code>P = 5</code>.”</em>",
      correctBool: false,
      hint: "Trước khi viết S = −b/a và P = c/a, bắt buộc phải kiểm tra phương trình có nghiệm thực hay không!",
      hint2: "Hãy tính Δ = (−4)² − 4·1·5 rồi so sánh với 0.",
      explanation: `
        <p><strong>Đáp án: SAI!</strong> Đây là bẫy kinh điển nhất của chuyên đề Vi-ét.</p>
        <ol>
          <li>Xác định <code>a = 1, b = −4, c = 5</code>.</li>
          <li>Tính biệt thức: <code>Δ = (−4)<sup>2</sup> − 4·1·5 = 16 − 20 = −4 &lt; 0</code>.</li>
          <li>Vì <code>Δ &lt; 0</code> nên phương trình <strong>vô nghiệm thực</strong> — không tồn tại hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> để áp dụng định lí Vi-ét!</li>
        </ol>
      `
    },
    {
      id: "ex-cb-8",
      levelId: "co-ban",
      lessonId: "cb-1",
      type: "input",
      placeholder: "Nhập giá trị của Δ, ví dụ: 49",
      question:
        "Tính biệt thức <code>Δ = b<sup>2</sup> − 4ac</code> của phương trình <code>2x<sup>2</sup> − 5x − 3 = 0</code>.",
      acceptedAnswers: ["49", "delta=49"],
      hint: "Xác định đúng dấu của các hệ số: a = 2, b = −5, c = −3.",
      hint2: "Lưu ý (−5)² = 25 và −4·2·(−3) = +24.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Hệ số: <code>a = 2 ≠ 0, b = −5, c = −3</code>.</li>
          <li><code>Δ = (−5)<sup>2</sup> − 4·2·(−3) = 25 + 24 = <strong>49</strong></code>.</li>
          <li>Vì <code>Δ = 49 &gt; 0</code> nên phương trình có hai nghiệm thực phân biệt.</li>
        </ol>
      `
    },
    {
      id: "ex-cb-9",
      levelId: "co-ban",
      lessonId: "cb-2",
      type: "mcq",
      question:
        "Cho phương trình <code>4x<sup>2</sup> + 12x + 9 = 0</code>. Tổng <code>S = x<sub>1</sub> + x<sub>2</sub></code> và tích <code>P = x<sub>1</sub>x<sub>2</sub></code> của hai nghiệm là:",
      options: [
        "S = 3 và P = 9/4",
        "S = −3 và P = 9/4",
        "S = −12 và P = 9",
        "Phương trình vô nghiệm nên không có S, P"
      ],
      correctIndex: 1,
      hint: "Tính Δ trước xem phương trình có nghiệm kép hay vô nghiệm, sau đó chia cho a = 4.",
      hint2: "Δ = 12² − 4·4·9 = 144 − 144 = 0 (nghiệm kép vẫn áp dụng Vi-ét!). S = −12/4, P = 9/4.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>a = 4, b = 12, c = 9</code>. Tính <code>Δ = 12<sup>2</sup> − 4·4·9 = 144 − 144 = 0</code>.</li>
          <li>Vì <code>Δ = 0</code> nên phương trình có nghiệm kép <code>x<sub>1</sub> = x<sub>2</sub> = −3/2</code> (vẫn có nghiệm thực và áp dụng được Vi-ét!).</li>
          <li>Theo định lí Vi-ét: <code>S = −12/4 = <strong>−3</strong></code> và <code>P = <strong>9/4</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-cb-10",
      levelId: "co-ban",
      lessonId: "cb-2",
      type: "true-false",
      trapTag: "Kiểm tra dấu S = −b/a và chia cho a",
      question:
        "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Phương trình <code>3x<sup>2</sup> − 6x + 2 = 0</code> có hai nghiệm thực phân biệt với tổng <code>S = 2</code> và tích <code>P = 2/3</code>.”</em>",
      correctBool: true,
      hint: "Kiểm tra đủ 3 ý: Δ > 0, S = −b/a, và P = c/a.",
      hint2: "Δ = (−6)² − 4·3·2 = 12 > 0; S = −(−6)/3 = 2; P = 2/3.",
      explanation: `
        <p><strong>Đáp án: ĐÚNG!</strong></p>
        <ol>
          <li><code>a = 3 ≠ 0, b = −6, c = 2</code>.</li>
          <li><code>Δ = (−6)<sup>2</sup> − 4·3·2 = 36 − 24 = 12 &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.</li>
          <li><code>S = −(−6)/3 = 2</code> và <code>P = 2/3</code> — cả ba ý đều hoàn toàn chính xác!</li>
        </ol>
      `
    },
    {
      id: "ex-cb-11",
      levelId: "co-ban",
      lessonId: "cb-3",
      type: "input",
      answerMode: "unordered-pair",
      placeholder: "Nhập 2 nghiệm cách nhau bởi dấu phẩy, ví dụ: 2, -7",
      question:
        "Dùng hệ thức Vi-ét để nhẩm hai nghiệm nguyên của phương trình <code>x<sup>2</sup> + 5x − 14 = 0</code>.",
      acceptedAnswers: ["2, -7"],
      hint: "Tìm S = −5 và P = −14. Vì tích âm nên hai nghiệm trái dấu.",
      hint2: "Tách 14 = 2 · 7. Vì tổng S = −5 âm nên số có giá trị tuyệt đối lớn hơn mang dấu âm: −7 và 2.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Hệ số <code>a = 1, b = 5, c = −14</code>. Vì <code>a·c = −14 &lt; 0</code> nên <code>Δ &gt; 0</code>.</li>
          <li>Theo Vi-ét: <code>S = −5</code> và <code>P = −14</code>.</li>
          <li>Ta thấy <code>2 + (−7) = −5</code> và <code>2 · (−7) = −14</code>. Vậy hai nghiệm là <strong><code>2</code> và <code>−7</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-cb-12",
      levelId: "co-ban",
      lessonId: "cb-3",
      type: "mcq",
      question:
        "Áp dụng quy tắc nhẩm nhanh cho phương trình <code>5x<sup>2</sup> − 12x + 7 = 0</code>, hai nghiệm của phương trình là:",
      options: [
        "x₁ = −1 và x₂ = −7/5",
        "x₁ = 1 và x₂ = 7/5",
        "x₁ = 1 và x₂ = −7/5",
        "x₁ = −1 và x₂ = 7/5"
      ],
      correctIndex: 1,
      hint: "Thử cộng ba hệ số a + b + c lại xem có bằng 0 không!",
      hint2: "a + b + c = 5 + (−12) + 7 = 0 ⇒ một nghiệm là 1, nghiệm kia là c/a.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Ta có <code>a = 5, b = −12, c = 7</code>.</li>
          <li>Nhận thấy <code>a + b + c = 5 − 12 + 7 = 0</code>.</li>
          <li>Do đó phương trình có hai nghiệm: <strong><code>x<sub>1</sub> = 1</code></strong> và <strong><code>x<sub>2</sub> = c/a = 7/5</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-cb-13",
      levelId: "co-ban",
      lessonId: "cb-3",
      type: "input",
      placeholder: "Nhập phân số tối giản, ví dụ: -5/4",
      question:
        "Phương trình <code>4x<sup>2</sup> + 9x + 5 = 0</code> có <code>a − b + c = 0</code> nên có một nghiệm <code>x<sub>1</sub> = −1</code>. Nghiệm còn lại <code>x<sub>2</sub></code> bằng bao nhiêu?",
      acceptedAnswers: ["-5/4", "-1.25", "-1,25"],
      hint: "Khi a − b + c = 0, hãy nhớ kỹ dấu của nghiệm thứ hai x₂ = −c/a!",
      hint2: "c = 5, a = 4 ⇒ x₂ = −c/a = −5/4.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>a = 4, b = 9, c = 5</code> có <code>a − b + c = 4 − 9 + 5 = 0</code>.</li>
          <li>Suy ra <code>x<sub>1</sub> = −1</code> và <code>x<sub>2</sub> = −<span class="frac"><span class="num">c</span><span class="den">a</span></span> = <strong>−<span class="frac"><span class="num">5</span><span class="den">4</span></span></strong></code>.</li>
          <li>Kiểm tra lại bằng tích: <code>(−1)·(−5/4) = 5/4 = c/a</code> (chính xác!).</li>
        </ol>
      `
    },
    {
      id: "ex-cb-14",
      levelId: "co-ban",
      lessonId: "cb-2",
      type: "step-sort",
      question:
        "Sắp xếp <strong>đúng thứ tự 4 bước</strong> để tính tổng <code>S</code> và tích <code>P</code> hai nghiệm của phương trình <code>2x<sup>2</sup> − 3x = 5</code>:",
      steps: [
        "Chuyển vế về dạng chuẩn 2x² − 3x − 5 = 0 để đọc đúng a = 2, b = −3, c = −5.",
        "Kiểm tra điều kiện có nghiệm thực: Δ = (−3)² − 4·2·(−5) = 49 > 0.",
        "Áp dụng công thức Vi-ét tính tổng S = −b/a = −(−3)/2 = 3/2.",
        "Áp dụng công thức Vi-ét tính tích P = c/a = −5/2."
      ],
      hint: "Luôn đưa vế phải về 0 trước tiên, sau đó kiểm tra Δ ≥ 0 rồi mới tính S và P.",
      explanation: `
        <p><strong>Trình tự chuẩn mực (tránh mất điểm trình bày):</strong></p>
        <ol>
          <li>Đưa về dạng chuẩn <code>ax<sup>2</sup> + bx + c = 0</code> trước khi đọc hệ số.</li>
          <li>Tính <code>Δ = 49 &gt; 0</code> để khẳng định phương trình có hai nghiệm thực phân biệt.</li>
          <li>Viết <code>S = −b/a = 3/2</code> và <code>P = c/a = −5/2</code>.</li>
        </ol>
      `
    },
    {
      id: "ex-cb-15",
      levelId: "co-ban",
      lessonId: "cb-1",
      type: "mcq",
      question:
        "Phương trình khuyết <code>x<sup>2</sup> − 9 = 0</code> có tổng <code>S</code> và tích <code>P</code> hai nghiệm lần lượt là:",
      options: [
        "S = 9 và P = 0",
        "S = 0 và P = −9",
        "S = 0 và P = 9",
        "S = −9 và P = 0"
      ],
      correctIndex: 1,
      hint: "Viết đầy đủ hạng tử bị khuyết: x² + 0·x − 9 = 0.",
      hint2: "a = 1, b = 0, c = −9 ⇒ S = −0/1 = 0, P = −9/1 = −9.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Viết đầy đủ: <code>1·x<sup>2</sup> + 0·x − 9 = 0</code> ⇒ <code>a = 1, b = 0, c = −9</code>.</li>
          <li><code>Δ = 0<sup>2</sup> − 4·1·(−9) = 36 &gt; 0</code>.</li>
          <li>Theo Vi-ét: <code>S = −0/1 = <strong>0</strong></code> và <code>P = −9/1 = <strong>−9</strong></code> (khớp với hai nghiệm <code>3</code> và <code>−3</code>!).</li>
        </ol>
      `
    },

    // =========================================================================
    // CẤP 2 — TRUNG CẤP (+9 câu -> tổng 15 câu)
    // =========================================================================
    {
      id: "ex-tc-7",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "input",
      placeholder: "Nhập giá trị của A, ví dụ: 32",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 6x + 2 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Không giải phương trình, hãy tính <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code>.",
      acceptedAnswers: ["32"],
      hint: "Dùng hằng đẳng thức x₁² + x₂² = S² − 2P.",
      hint2: "S = 6, P = 2 ⇒ A = 6² − 2·2 = 36 − 4.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Kiểm tra <code>Δ = (−6)<sup>2</sup> − 4·1·2 = 28 &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.</li>
          <li>Theo Vi-ét: <code>S = 6</code>, <code>P = 2</code>.</li>
          <li><code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = S<sup>2</sup> − 2P = 6<sup>2</sup> − 2·2 = 36 − 4 = <strong>32</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-8",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "input",
      placeholder: "Nhập giá trị của B, ví dụ: 28",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 4x − 3 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính giá trị biểu thức <code>B = (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup></code>.",
      acceptedAnswers: ["28"],
      hint: "Nhớ công thức (x₁ − x₂)² = S² − 4P (đừng nhầm với S² − 2P nhé!).",
      hint2: "S = 4, P = −3 ⇒ B = 4² − 4·(−3) = 16 + 12.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Vì <code>a·c = 1·(−3) = −3 &lt; 0</code> nên phương trình có hai nghiệm thực phân biệt.</li>
          <li>Theo Vi-ét: <code>S = 4</code>, <code>P = −3</code>.</li>
          <li><code>B = (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = S<sup>2</sup> − 4P = 4<sup>2</sup> − 4·(−3) = 16 + 12 = <strong>28</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-9",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "mcq",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 5x + 3 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Giá trị của <code>C = x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup></code> bằng:",
      options: ["80", "110", "125", "95"],
      correctIndex: 0,
      hint: "Biến đổi tổng hai lập phương: x₁³ + x₂³ = S³ − 3PS.",
      hint2: "S = 5, P = 3 ⇒ C = 5³ − 3·3·5 = 125 − 45.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = (−5)<sup>2</sup> − 4·1·3 = 13 &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.</li>
          <li>Theo Vi-ét: <code>S = 5, P = 3</code>.</li>
          <li><code>C = x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup> = S<sup>3</sup> − 3PS = 5<sup>3</sup> − 3·3·5 = 125 − 45 = <strong>80</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-10",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "input",
      placeholder: "Nhập giá trị của D, ví dụ: 8",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 5x + 2 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính <code>D = (x<sub>1</sub> + 1)(x<sub>2</sub> + 1)</code>.",
      acceptedAnswers: ["8"],
      hint: "Nhân phá ngoặc (x₁ + 1)(x₂ + 1) = x₁x₂ + (x₁ + x₂) + 1 = P + S + 1.",
      hint2: "S = 5, P = 2 ⇒ D = 2 + 5 + 1.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = 25 − 8 = 17 &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.</li>
          <li>Theo Vi-ét: <code>S = 5</code>, <code>P = 2</code>.</li>
          <li><code>D = x<sub>1</sub>x<sub>2</sub> + x<sub>1</sub> + x<sub>2</sub> + 1 = P + S + 1 = 2 + 5 + 1 = <strong>8</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-11",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "mcq",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 4x + 2 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Giá trị của <code>E = <span class='frac'><span class='num'>x<sub>1</sub></span><span class='den'>x<sub>2</sub></span></span> + <span class='frac'><span class='num'>x<sub>2</sub></span><span class='den'>x<sub>1</sub></span></span></code> là:",
      options: ["4", "6", "8", "12"],
      correctIndex: 1,
      hint: "Quy đồng mẫu chung x₁x₂ (nhớ kiểm tra P ≠ 0) để đưa tử về x₁² + x₂².",
      hint2: "E = (S² − 2P) / P với S = 4, P = 2.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = 16 − 8 = 8 &gt; 0</code>; <code>S = 4</code>, <code>P = 2 ≠ 0</code> (nên <code>x<sub>1</sub> ≠ 0, x<sub>2</sub> ≠ 0</code>).</li>
          <li><code>E = <span class="frac"><span class="num">x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></span><span class="den">x<sub>1</sub>x<sub>2</sub></span></span> = <span class="frac"><span class="num">S<sup>2</sup> − 2P</span><span class="den">P</span></span> = <span class="frac"><span class="num">16 − 4</span><span class="den">2</span></span> = <strong>6</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-12",
      levelId: "trung-cap",
      lessonId: "tc-2",
      type: "true-false",
      trapTag: "Bẫy điều kiện S² − 4P ≥ 0",
      question:
        "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Tồn tại hai số thực <code>u, v</code> có tổng bằng <code>5</code> và tích bằng <code>8</code>.”</em>",
      correctBool: false,
      hint: "Áp dụng điều kiện tồn tại hai số thực trong định lí Vi-ét đảo: S² − 4P ≥ 0.",
      hint2: "Tính S² − 4P = 5² − 4·8 = 25 − 32.",
      explanation: `
        <p><strong>Đáp án: SAI!</strong></p>
        <ol>
          <li>Hai số thực có tổng <code>S = 5</code> và tích <code>P = 8</code> tồn tại khi và chỉ khi <code>S<sup>2</sup> − 4P ≥ 0</code>.</li>
          <li>Ta có <code>5<sup>2</sup> − 4·8 = 25 − 32 = −7 &lt; 0</code> ⇒ phương trình <code>t<sup>2</sup> − 5t + 8 = 0</code> vô nghiệm thực!</li>
        </ol>
      `
    },
    {
      id: "ex-tc-13",
      levelId: "trung-cap",
      lessonId: "tc-3",
      type: "true-false",
      trapTag: "Bẫy xét dấu quên Δ ≥ 0",
      question:
        "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Nếu phương trình <code>ax<sup>2</sup> + bx + c = 0</code> (<code>a ≠ 0</code>) có <code>P = c/a &gt; 0</code> và <code>S = −b/a &gt; 0</code> thì chắc chắn có hai nghiệm dương.”</em>",
      correctBool: false,
      hint: "Thử lấy phản ví dụ x² − 2x + 5 = 0 xem P > 0, S > 0 nhưng phương trình có nghiệm không?",
      hint2: "Điều kiện đủ để có hai nghiệm dương phải gồm cả 3 điều kiện: Δ ≥ 0, P > 0 và S > 0!",
      explanation: `
        <p><strong>Đáp án: SAI!</strong> Thiếu điều kiện bắt buộc <code>Δ ≥ 0</code>.</p>
        <p><strong>Phản ví dụ:</strong> Phương trình <code>x<sup>2</sup> − 2x + 5 = 0</code> có <code>S = 2 &gt; 0</code> và <code>P = 5 &gt; 0</code>, nhưng <code>Δ = 4 − 20 = −16 &lt; 0</code> nên <strong>vô nghiệm thực</strong>!</p>
      `
    },
    {
      id: "ex-tc-14",
      levelId: "trung-cap",
      lessonId: "tc-2",
      type: "input",
      answerMode: "unordered-pair",
      placeholder: "Nhập chiều dài và chiều rộng, ví dụ: 7, 5",
      question:
        "<strong>(Bài toán thực tế)</strong> Một luống hoa hình chữ nhật có chu vi <code>24 m</code> và diện tích <code>35 m<sup>2</sup></code>. Tính chiều dài và chiều rộng của luống hoa (đơn vị: mét).",
      acceptedAnswers: ["7, 5"],
      hint: "Nửa chu vi chính là tổng S = dài + rộng = 24 / 2 = 12; diện tích là tích P = 35.",
      hint2: "Lập phương trình t² − 12t + 35 = 0 rồi phân tích thành (t − 5)(t − 7) = 0.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Nửa chu vi hình chữ nhật là tổng hai cạnh: <code>S = 24 : 2 = 12</code>; diện tích là tích hai cạnh: <code>P = 35</code>.</li>
          <li>Kiểm tra <code>S<sup>2</sup> − 4P = 144 − 140 = 4 &gt; 0</code>.</li>
          <li>Hai kích thước là nghiệm của <code>t<sup>2</sup> − 12t + 35 = 0 ⇔ (t − 5)(t − 7) = 0</code>.</li>
          <li>Vậy chiều dài là <strong><code>7 m</code></strong> và chiều rộng là <strong><code>5 m</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-15",
      levelId: "trung-cap",
      lessonId: "tc-4",
      type: "step-sort",
      question:
        "Sắp xếp <strong>đúng thứ tự 4 bước</strong> để tìm nghiệm còn lại <code>x<sub>2</sub></code> và tham số <code>k</code> của phương trình <code>2x<sup>2</sup> − kx − 6 = 0</code> biết một nghiệm là <code>x<sub>1</sub> = 3</code>:",
      steps: [
        "Xác định hệ số đã biết a = 2, c = −6 ⇒ tính ngay tích P = c/a = −3.",
        "Vì x₁ = 3 ≠ 0, suy ra nghiệm còn lại x₂ = P / x₁ = −3 / 3 = −1.",
        "Tính tổng hai nghiệm thực tế: x₁ + x₂ = 3 + (−1) = 2.",
        "Đối chiếu định lí Vi-ét S = k/2 = 2 ⇒ suy ra k = 4."
      ],
      hint: "Vì hệ số b chứa ẩn k nên ta phải dùng tích P = c/a trước để tìm x₂, rồi mới dùng tổng S để tìm k.",
      explanation: `
        <p><strong>Tư duy chọn công thức thông minh:</strong></p>
        <p>Khi hệ số <code>b</code> bị giấu còn <code>a, c</code> đã biết, luôn tính <code>P = c/a</code> trước để tìm ngay <code>x<sub>2</sub> = P / x<sub>1</sub></code> (khi <code>x<sub>1</sub> ≠ 0</code>), sau đó mới dùng <code>S = −b/a</code> suy ra tham số!</p>
      `
    },

    // =========================================================================
    // CẤP 3 — NÂNG CAO (+9 câu -> tổng 15 câu, chuẩn đề thi vào 10)
    // =========================================================================
    {
      id: "ex-nc-7",
      levelId: "nang-cao",
      lessonId: "nc-1",
      type: "mcq",
      question:
        "Tìm tất cả giá trị của tham số <code>m</code> để phương trình <code>x<sup>2</sup> − 4x + m − 1 = 0</code> có hai nghiệm phân biệt <strong>cùng dương</strong>.",
      options: [
        "m < 5",
        "1 < m < 5",
        "1 < m ≤ 5",
        "m > 1"
      ],
      correctIndex: 1,
      hint: "Hai nghiệm phân biệt cùng dương ⇔ Δ' > 0, S > 0 và P > 0.",
      hint2: "Δ' = 4 − (m − 1) = 5 − m > 0 ⇔ m < 5; S = 4 > 0; P = m − 1 > 0 ⇔ m > 1.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><strong>Phân biệt:</strong> <code>Δ' = (−2)<sup>2</sup> − 1·(m − 1) = 5 − m &gt; 0 ⇔ m &lt; 5</code>.</li>
          <li><strong>Cùng dương:</strong> <code>S = 4 &gt; 0</code> (luôn đúng) và <code>P = m − 1 &gt; 0 ⇔ m &gt; 1</code>.</li>
          <li>Giao điều kiện ta được: <strong><code>1 &lt; m &lt; 5</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-8",
      levelId: "nang-cao",
      lessonId: "nc-1",
      type: "true-false",
      trapTag: "Điều kiện hai nghiệm trái dấu khi a chứa m",
      question:
        "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Phương trình <code>(m − 2)x<sup>2</sup> − 2mx + m + 1 = 0</code> có hai nghiệm trái dấu khi và chỉ khi <code>(m − 2)(m + 1) &lt; 0</code>, tức <code>−1 &lt; m &lt; 2</code>.”</em>",
      correctBool: true,
      hint: "Kiểm tra xem khi a·c < 0 thì a có tự động khác 0 và Δ có tự động dương không?",
      hint2: "(m − 2)(m + 1) < 0 kéo theo m − 2 ≠ 0 (tức a ≠ 0) và −4ac > 0 ⇒ Δ > 0, P = c/a < 0.",
      explanation: `
        <p><strong>Đáp án: ĐÚNG!</strong></p>
        <p>Khi <code>a·c = (m − 2)(m + 1) &lt; 0</code> thì đồng thời đảm bảo cả ba điều kiện: <code>a ≠ 0</code>, <code>Δ = b<sup>2</sup> − 4ac &gt; 0</code> và <code>P = c/a &lt; 0</code>. Do đó phương trình có hai nghiệm trái dấu <code>⇔ −1 &lt; m &lt; 2</code>.</p>
      `
    },
    {
      id: "ex-nc-9",
      levelId: "nang-cao",
      lessonId: "nc-2",
      type: "input",
      placeholder: "Nhập giá trị dương của m, ví dụ: 2",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 2mx + m<sup>2</sup> − 1 = 0</code>. Tìm <strong>giá trị dương</strong> của <code>m</code> để phương trình có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code> thỏa mãn <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>.",
      acceptedAnswers: ["2", "m=2"],
      hint: "Tính Δ' trước, sau đó thay S = 2m và P = m² − 1 vào S² − 2P = 10.",
      hint2: "Δ' = m² − (m² − 1) = 1 > 0 ∀m. S² − 2P = 4m² − 2(m² − 1) = 2m² + 2 = 10 ⇒ m² = 4.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ' = (−m)<sup>2</sup> − (m<sup>2</sup> − 1) = 1 &gt; 0</code> với mọi <code>m</code> ⇒ luôn có hai nghiệm phân biệt.</li>
          <li>Theo Vi-ét: <code>S = 2m</code>, <code>P = m<sup>2</sup> − 1</code>.</li>
          <li><code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10 ⇔ S<sup>2</sup> − 2P = 10 ⇔ 4m<sup>2</sup> − 2(m<sup>2</sup> − 1) = 10 ⇔ 2m<sup>2</sup> = 8 ⇔ m = ±2</code>.</li>
          <li>Đề yêu cầu giá trị dương nên chọn <strong><code>m = 2</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-10",
      levelId: "nang-cao",
      lessonId: "nc-2",
      type: "input",
      placeholder: "Nhập giá trị của m, ví dụ: 1",
      question:
        "Cho phương trình <code>x<sup>2</sup> − (m + 3)x + 2m + 2 = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm khác <code>0</code> thỏa mãn <code><span class='frac'><span class='num'>1</span><span class='den'>x<sub>1</sub></span></span> + <span class='frac'><span class='num'>1</span><span class='den'>x<sub>2</sub></span></span> = 1</code>.",
      acceptedAnswers: ["1", "m=1"],
      hint: "Kiểm tra Δ ≥ 0 và đặt điều kiện mẫu khác 0: P = 2m + 2 ≠ 0 ⇔ m ≠ −1.",
      hint2: "Δ = (m − 1)² ≥ 0 ∀m. Từ S/P = 1 suy ra m + 3 = 2m + 2.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = (m + 3)<sup>2</sup> − 4(2m + 2) = m<sup>2</sup> − 2m + 1 = (m − 1)<sup>2</sup> ≥ 0</code> với mọi <code>m</code>.</li>
          <li>Điều kiện có nghiệm khác 0: <code>P = 2m + 2 ≠ 0 ⇔ m ≠ −1</code>.</li>
          <li><code><span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span> = 1 ⇔ <span class="frac"><span class="num">S</span><span class="den">P</span></span> = 1 ⇔ m + 3 = 2m + 2 ⇔ <strong>m = 1</strong></code> (thỏa mãn <code>m ≠ −1</code>).</li>
        </ol>
      `
    },
    {
      id: "ex-nc-11",
      levelId: "nang-cao",
      lessonId: "nc-3",
      type: "mcq",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 3x − 2 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Phương trình bậc hai ẩn <code>t</code> nhận <code>u = 2x<sub>1</sub></code> và <code>v = 2x<sub>2</sub></code> làm hai nghiệm là:",
      options: [
        "t² − 6t − 4 = 0",
        "t² − 6t − 8 = 0",
        "t² + 6t − 8 = 0",
        "t² − 3t − 8 = 0"
      ],
      correctIndex: 1,
      hint: "Tính S' = u + v = 2S và P' = u·v = 4P (đừng quên 2·2 = 4!).",
      hint2: "S = 3, P = −2 ⇒ S' = 6, P' = 4·(−2) = −8 ⇒ t² − S't + P' = 0.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Phương trình gốc có <code>a·c = −2 &lt; 0</code> ⇒ có hai nghiệm phân biệt với <code>S = 3, P = −2</code>.</li>
          <li><code>S' = 2x<sub>1</sub> + 2x<sub>2</sub> = 2S = 6</code>.</li>
          <li><code>P' = (2x<sub>1</sub>)(2x<sub>2</sub>) = 4P = −8</code>.</li>
          <li>Theo Vi-ét đảo, phương trình cần lập là: <strong><code>t<sup>2</sup> − 6t − 8 = 0</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-12",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "input",
      placeholder: "Nhập giá trị của M, ví dụ: 19",
      question:
        "<strong>(Hạ bậc biểu thức không đối xứng)</strong> Cho phương trình <code>x<sup>2</sup> − 5x + 3 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính giá trị <code>M = x<sub>1</sub><sup>2</sup> + 5x<sub>2</sub> − 3</code>.",
      acceptedAnswers: ["19"],
      hint: "Biểu thức M không đối xứng vì chỉ có x₁². Hãy dùng chính phương trình gốc để hạ bậc x₁²!",
      hint2: "Vì x₁ là nghiệm nên x₁² = 5x₁ − 3. Thay vào M rồi nhóm 5(x₁ + x₂)!",
      explanation: `
        <p><strong>Lời giải chuẩn đề vào 10 (kỹ thuật hạ bậc):</strong></p>
        <ol>
          <li><code>Δ = 25 − 12 = 13 &gt; 0</code> ⇒ có hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> với <code>S = x<sub>1</sub> + x<sub>2</sub> = 5</code>.</li>
          <li>Vì <code>x<sub>1</sub></code> là nghiệm của <code>x<sup>2</sup> − 5x + 3 = 0</code> nên <code>x<sub>1</sub><sup>2</sup> = 5x<sub>1</sub> − 3</code>.</li>
          <li>Thay vào <code>M</code>: <code>M = (5x<sub>1</sub> − 3) + 5x<sub>2</sub> − 3 = 5(x<sub>1</sub> + x<sub>2</sub>) − 6 = 5·5 − 6 = <strong>19</strong></code>!</li>
        </ol>
      `
    },
    {
      id: "ex-nc-13",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "input",
      placeholder: "Nhập giá trị của N, ví dụ: 16",
      question:
        "<strong>(Hạ bậc biểu thức không đối xứng)</strong> Cho phương trình <code>x<sup>2</sup> − 4x + 1 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính giá trị <code>N = x<sub>1</sub><sup>2</sup> + 4x<sub>2</sub> + x<sub>1</sub>x<sub>2</sub></code>.",
      acceptedAnswers: ["16"],
      hint: "Dùng phương trình gốc x₁² − 4x₁ + 1 = 0 để thay x₁² = 4x₁ − 1.",
      hint2: "N = (4x₁ − 1) + 4x₂ + x₁x₂ = 4S − 1 + P với S = 4, P = 1.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = 16 − 4 = 12 &gt; 0</code>; theo Vi-ét có <code>S = 4</code> và <code>P = 1</code>.</li>
          <li>Vì <code>x<sub>1</sub></code> là nghiệm nên <code>x<sub>1</sub><sup>2</sup> = 4x<sub>1</sub> − 1</code>.</li>
          <li>Thay vào <code>N</code>: <code>N = (4x<sub>1</sub> − 1) + 4x<sub>2</sub> + x<sub>1</sub>x<sub>2</sub> = 4(x<sub>1</sub> + x<sub>2</sub>) − 1 + P = 4·4 − 1 + 1 = <strong>16</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-14",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "mcq",
      question:
        "Cho phương trình <code>x<sup>2</sup> − 2mx + 2m − 1 = 0</code>. Giá trị nhỏ nhất (GTNN) của biểu thức <code>Q = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code> là:",
      options: [
        "GTNN là 1, đạt được khi m = 1/2",
        "GTNN là 2, đạt được khi m = 0",
        "GTNN là 0, đạt được khi m = 1",
        "GTNN là 1, đạt được khi m = 1"
      ],
      correctIndex: 0,
      hint: "Kiểm tra Δ' = (m − 1)² ≥ 0 ∀m, sau đó viết Q = S² − 2P = 4m² − 4m + 2 thành bình phương cộng hằng số.",
      hint2: "4m² − 4m + 2 = (2m − 1)² + 1 ≥ 1.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ' = m<sup>2</sup> − (2m − 1) = (m − 1)<sup>2</sup> ≥ 0</code> với mọi <code>m</code> ⇒ luôn có hai nghiệm thực.</li>
          <li>Theo Vi-ét: <code>S = 2m</code>, <code>P = 2m − 1</code>.</li>
          <li><code>Q = S<sup>2</sup> − 2P = 4m<sup>2</sup> − 2(2m − 1) = 4m<sup>2</sup> − 4m + 2 = (2m − 1)<sup>2</sup> + 1 ≥ 1</code>.</li>
          <li>Dấu "=" xảy ra <code>⇔ 2m − 1 = 0 ⇔ <strong>m = 1/2</strong></code> (khi đó phương trình là <code>x<sup>2</sup> − x = 0</code> có nghiệm <code>0; 1</code> và <code>0<sup>2</sup> + 1<sup>2</sup> = 1</code>).</li>
        </ol>
      `
    },
    {
      id: "ex-nc-15",
      levelId: "nang-cao",
      lessonId: "nc-1",
      type: "step-sort",
      question:
        "Sắp xếp <strong>đúng thứ tự 5 bước chuẩn</strong> khi giải bài toán tìm tham số <code>m</code> thỏa mãn hệ thức có mẫu chứa nghiệm (như <code>1/x<sub>1</sub> + 1/x<sub>2</sub> = k</code>):",
      steps: [
        "Đặt điều kiện hệ số bậc hai a(m) ≠ 0 (nếu hệ số a có chứa m).",
        "Tính Δ (hoặc Δ') và giải điều kiện có nghiệm thực Δ ≥ 0 (hoặc Δ > 0 nếu phân biệt).",
        "Viết S = −b/a, P = c/a theo m và đặt điều kiện mẫu khác 0 (P ≠ 0).",
        "Biến đổi hệ thức về S/P = k, thay theo m và giải phương trình tìm m.",
        "Đối chiếu toàn bộ điều kiện (a ≠ 0, Δ ≥ 0, P ≠ 0) để loại nghiệm ngoại lai và kết luận."
      ],
      hint: "Điều kiện tồn tại phương trình bậc hai và nghiệm thực luôn đi trước; đối chiếu loại nghiệm luôn ở bước cuối cùng.",
      explanation: `
        <p><strong>Quy trình 5 bước bất bại trong đề thi vào 10:</strong></p>
        <p>Làm đúng đủ 5 bước này giúp bạn không bao giờ bị trừ điểm vì quên điều kiện <code>a ≠ 0</code>, quên <code>Δ ≥ 0</code>, hay quên loại giá trị <code>m</code> làm mẫu bằng <code>0</code>!</p>
      `
    }
  ];

  // Nối thêm 27 câu mới vào ngân hàng bài tập chính (18 + 27 = 45 câu)
  window.VIET_EXERCISES = (window.VIET_EXERCISES || []).concat(extraExercises);

  /**
   * 6 NHÓM KỸ NĂNG CHẨN ĐOÁN NĂNG LỰC (SKILL MASTERY DIAGNOSTICS)
   */
  window.VIET_SKILL_GROUPS = [
    {
      id: "delta",
      name: "Nhận diện & Biệt thức Δ",
      icon: "🔍",
      levelId: "co-ban",
      lessonIds: ["cb-1"]
    },
    {
      id: "sp",
      name: "Tổng S, Tích P & Nhẩm nghiệm",
      icon: "🌱",
      levelId: "co-ban",
      lessonIds: ["cb-2", "cb-3"]
    },
    {
      id: "sym",
      name: "Biểu thức đối xứng",
      icon: "🔄",
      levelId: "trung-cap",
      lessonIds: ["tc-1"]
    },
    {
      id: "inv",
      name: "Vi-ét đảo & Xét dấu nghiệm",
      icon: "⚖️",
      levelId: "trung-cap",
      lessonIds: ["tc-2", "tc-3", "tc-4"]
    },
    {
      id: "param",
      name: "Tham số m & Điều kiện",
      icon: "🎯",
      levelId: "nang-cao",
      lessonIds: ["nc-1", "nc-2"]
    },
    {
      id: "asym",
      name: "Lập PT mới, Hạ bậc & Cực trị",
      icon: "👑",
      levelId: "nang-cao",
      lessonIds: ["nc-3", "nc-4"]
    }
  ];

  /**
   * 16 THẺ FLASHCARD LẬT CHỦ ĐỘNG (ACTIVE RECALL)
   */
  window.VIET_FLASHCARDS = [
    {
      id: "fc-1",
      tag: "Cơ bản",
      front: "Điều kiện bắt buộc để áp dụng định lí Vi-ét cho nghiệm thực của ax² + bx + c = 0?",
      back: "Hai điều kiện: <strong>a ≠ 0</strong> và <strong>Δ = b² − 4ac ≥ 0</strong> (nếu cần 2 nghiệm phân biệt thì <strong>Δ > 0</strong>)."
    },
    {
      id: "fc-2",
      tag: "Cơ bản",
      front: "Công thức tổng S = x₁ + x₂ và tích P = x₁x₂ theo a, b, c?",
      back: "<strong>S = −b/a</strong> (đổi dấu b rồi chia a) và <strong>P = c/a</strong> (giữ dấu c rồi chia a)."
    },
    {
      id: "fc-3",
      tag: "Cơ bản",
      front: "Nếu a + b + c = 0 thì hai nghiệm của ax² + bx + c = 0 là gì?",
      back: "<strong>x₁ = 1</strong> và <strong>x₂ = c/a</strong>."
    },
    {
      id: "fc-4",
      tag: "Cơ bản",
      front: "Nếu a − b + c = 0 thì hai nghiệm của ax² + bx + c = 0 là gì?",
      back: "<strong>x₁ = −1</strong> và <strong>x₂ = −c/a</strong> (nhớ dấu trừ trước c/a!)."
    },
    {
      id: "fc-5",
      tag: "Trung cấp",
      front: "Biến đổi x₁² + x₂² theo S và P?",
      back: "<strong>x₁² + x₂² = S² − 2P</strong>."
    },
    {
      id: "fc-6",
      tag: "Trung cấp",
      front: "Biến đổi (x₁ − x₂)² và |x₁ − x₂| theo S và P?",
      back: "<strong>(x₁ − x₂)² = S² − 4P</strong> ⇒ <strong>|x₁ − x₂| = √(S² − 4P)</strong> (khi Δ ≥ 0)."
    },
    {
      id: "fc-7",
      tag: "Trung cấp",
      front: "Biến đổi x₁³ + x₂³ theo S và P?",
      back: "<strong>x₁³ + x₂³ = S³ − 3PS</strong>."
    },
    {
      id: "fc-8",
      tag: "Trung cấp",
      front: "Biến đổi 1/x₁ + 1/x₂ theo S, P và điều kiện bắt buộc kèm theo?",
      back: "<strong>1/x₁ + 1/x₂ = S/P</strong> — Bắt buộc kiểm tra <strong>P ≠ 0</strong> (tức c ≠ 0)."
    },
    {
      id: "fc-9",
      tag: "Trung cấp",
      front: "Biến đổi x₁/x₂ + x₂/x₁ theo S và P?",
      back: "<strong>(S² − 2P) / P</strong> — Bắt buộc kiểm tra <strong>P ≠ 0</strong>."
    },
    {
      id: "fc-10",
      tag: "Trung cấp",
      front: "Muốn tìm hai số thực biết tổng S và tích P, ta lập phương trình gì và cần điều kiện nào?",
      back: "Giải <strong>t² − St + P = 0</strong> (dấu TRỪ trước St!). Điều kiện tồn tại: <strong>S² − 4P ≥ 0</strong>."
    },
    {
      id: "fc-11",
      tag: "Trung cấp",
      front: "Điều kiện để phương trình có hai nghiệm trái dấu? Có cần tính Δ không?",
      back: "Chỉ cần <strong>a·c < 0</strong> (hay <strong>P < 0</strong>). KHÔNG cần tính thêm Δ vì −4ac > 0 nên Δ tự động dương!"
    },
    {
      id: "fc-12",
      tag: "Trung cấp",
      front: "Điều kiện đầy đủ để phương trình có hai nghiệm phân biệt cùng dương?",
      back: "Đủ 4 ý: <strong>a ≠ 0</strong>, <strong>Δ > 0</strong>, <strong>P > 0</strong> và <strong>S > 0</strong>."
    },
    {
      id: "fc-13",
      tag: "Trung cấp",
      front: "Điều kiện đầy đủ để phương trình có hai nghiệm phân biệt cùng âm?",
      back: "Đủ 4 ý: <strong>a ≠ 0</strong>, <strong>Δ > 0</strong>, <strong>P > 0</strong> và <strong>S < 0</strong>."
    },
    {
      id: "fc-14",
      tag: "Nâng cao",
      front: "Lập phương trình bậc hai mới nhận u = x₁ + k và v = x₂ + k làm nghiệm?",
      back: "Tính <strong>S' = S + 2k</strong> và <strong>P' = P + kS + k²</strong> ⇒ phương trình <strong>t² − S't + P' = 0</strong>."
    },
    {
      id: "fc-15",
      tag: "Nâng cao",
      front: "Khi gặp biểu thức KHÔNG đối xứng như x₁² + bx₂, ta xử lý thế nào?",
      back: "<strong>Hạ bậc bằng phương trình gốc:</strong> Vì x₁ là nghiệm nên <code>x₁² = (−bx₁ − c)/a</code>, thay vào để đưa về biểu thức đối xứng theo S và P!"
    },
    {
      id: "fc-16",
      tag: "Nâng cao",
      front: "Tìm GTNN/GTLN của biểu thức A(m) trong bài toán tham số cần lưu ý bẫy gì?",
      back: "Phải tìm trên <strong>miền xác định Δ(m) ≥ 0</strong>! Nếu đỉnh parabol nằm ngoài miền Δ ≥ 0 thì cực trị đạt tại điểm biên Δ = 0."
    }
  ];
})();
