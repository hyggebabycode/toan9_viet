/**
 * DỮ LIỆU BÀI TẬP LUYỆN TẬP & GÓC THƯ GIÃN: HÀNH TRÌNH VI-ÉT (TOÁN 9)
 * --------------------------------------------------------------------
 * Cách thêm câu hỏi mới:
 * - Mỗi câu hỏi trong `VIET_EXERCISES` có:
 *   + id: mã duy nhất (vd: "ex-cb-1")
 *   + levelId: "co-ban" | "trung-cap" | "nang-cao"
 *   + lessonId: liên kết tới bài học trong lessons.js (vd: "cb-1")
 *   + type: "mcq" (trắc nghiệm) hoặc "input" (nhập đáp án)
 *   + question: nội dung câu hỏi (hỗ trợ HTML cho công thức)
 *   + options & correctIndex: dùng cho "mcq"
 *   + acceptedAnswers: dùng cho "input" (hỗ trợ nhiều cách viết tương đương)
 *   + answerMode: "unordered-pair" nếu đáp án là cặp 2 số không phân biệt thứ tự (vd: "3, 4" hoặc "4 và 3")
 *   + hint: gợi ý mở từng bước khi học sinh bấm "Xem gợi ý"
 *   + explanation: lời giải chi tiết từng bước, luôn kiểm tra Δ ≥ 0 và điều kiện mẫu ≠ 0
 */

window.VIET_EXERCISES = [
  // =========================================================================
  // CẤP 1 — CƠ BẢN (6 câu hỏi: trắc nghiệm + nhập đáp án)
  // =========================================================================
  {
    id: "ex-cb-1",
    levelId: "co-ban",
    lessonId: "cb-1",
    type: "mcq",
    question:
      "Cho phương trình <code>3x<sup>2</sup> − 8x = 5</code>. Khi đưa về dạng chuẩn <code>ax<sup>2</sup> + bx + c = 0</code> (với <code>a = 3</code>), các hệ số <code>b</code> và <code>c</code> lần lượt là:",
    options: [
      "b = −8 và c = −5",
      "b = 8 và c = 5",
      "b = −8 và c = 5",
      "b = 8 và c = −5"
    ],
    correctIndex: 0,
    hint: "Hãy chuyển số 5 từ vế phải sang vế trái (nhớ đổi dấu!) để vế phải bằng 0 trước khi đọc hệ số.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Chuyển hạng tử <code>5</code> sang vế trái và đổi dấu: <code>3x<sup>2</sup> − 8x − 5 = 0</code>.</li>
        <li>Đối chiếu với <code>ax<sup>2</sup> + bx + c = 0</code>: ta có <code>a = 3 ≠ 0</code>, <code>b = −8</code>, <code>c = −5</code>.</li>
        <li>Kiểm tra thêm biệt thức: <code>Δ = (−8)<sup>2</sup> − 4·3·(−5) = 64 + 60 = 124 &gt; 0</code> nên phương trình có hai nghiệm thực phân biệt.</li>
      </ol>
    `
  },
  {
    id: "ex-cb-2",
    levelId: "co-ban",
    lessonId: "cb-1",
    type: "mcq",
    question:
      "Trong các phương trình dưới đây, phương trình nào <strong>có nghiệm thực</strong> để áp dụng được định lí Vi-ét trong chương trình Toán 9?",
    options: [
      "x² + 2x + 5 = 0",
      "2x² − 3x + 4 = 0",
      "x² − 6x + 9 = 0",
      "x² + x + 1 = 0"
    ],
    correctIndex: 2,
    hint: "Tính biệt thức Δ = b² − 4ac cho từng phương trình. Phương trình có nghiệm thực khi và chỉ khi Δ ≥ 0.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ul>
        <li><code>x<sup>2</sup> + 2x + 5 = 0</code> có <code>Δ = 2<sup>2</sup> − 4·1·5 = −16 &lt; 0</code> (vô nghiệm thực).</li>
        <li><code>2x<sup>2</sup> − 3x + 4 = 0</code> có <code>Δ = (−3)<sup>2</sup> − 4·2·4 = −23 &lt; 0</code> (vô nghiệm thực).</li>
        <li><code>x<sup>2</sup> − 6x + 9 = 0</code> có <code>Δ = (−6)<sup>2</sup> − 4·1·9 = 36 − 36 = 0 ≥ 0</code> (có nghiệm kép <code>x<sub>1</sub> = x<sub>2</sub> = 3</code>) ⇒ <strong>Có nghiệm thực và áp dụng được định lí Vi-ét!</strong></li>
        <li><code>x<sup>2</sup> + x + 1 = 0</code> có <code>Δ = 1<sup>2</sup> − 4·1·1 = −3 &lt; 0</code> (vô nghiệm thực).</li>
      </ul>
    `
  },
  {
    id: "ex-cb-3",
    levelId: "co-ban",
    lessonId: "cb-2",
    type: "mcq",
    question:
      "Cho phương trình <code>2x<sup>2</sup> − 7x − 4 = 0</code>. Tổng <code>S = x<sub>1</sub> + x<sub>2</sub></code> và tích <code>P = x<sub>1</sub>x<sub>2</sub></code> của hai nghiệm là:",
    options: [
      "S = −7/2 và P = −2",
      "S = 7/2 và P = −2",
      "S = 7 và P = −4",
      "S = 7/2 và P = 2"
    ],
    correctIndex: 1,
    hint: "Kiểm tra Δ > 0 trước, sau đó dùng S = −b/a (nhớ đổi dấu b = −7 và chia cho a = 2) và P = c/a.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Xác định hệ số: <code>a = 2 ≠ 0, b = −7, c = −4</code>.</li>
        <li>Kiểm tra điều kiện có nghiệm thực: <code>Δ = (−7)<sup>2</sup> − 4·2·(−4) = 49 + 32 = 81 &gt; 0</code> ⇒ Phương trình có hai nghiệm thực phân biệt.</li>
        <li>Theo định lí Vi-ét:
          <ul>
            <li><code>S = x<sub>1</sub> + x<sub>2</sub> = −<span class="frac"><span class="num">b</span><span class="den">a</span></span> = −<span class="frac"><span class="num">−7</span><span class="den">2</span></span> = <span class="frac"><span class="num">7</span><span class="den">2</span></span></code>.</li>
            <li><code>P = x<sub>1</sub>x<sub>2</sub> = <span class="frac"><span class="num">c</span><span class="den">a</span></span> = <span class="frac"><span class="num">−4</span><span class="den">2</span></span> = −2</code>.</li>
          </ul>
        </li>
      </ol>
    `
  },
  {
    id: "ex-cb-4",
    levelId: "co-ban",
    lessonId: "cb-2",
    type: "mcq",
    question:
      "Khi khai triển dạng nhân tử <code>a(x − x<sub>1</sub>)(x − x<sub>2</sub>)</code> để giải thích vì sao công thức Vi-ét đúng, biểu thức thu được là:",
    options: [
      "ax² + a(x₁ + x₂)x + ax₁x₂",
      "ax² − a(x₁ + x₂)x − ax₁x₂",
      "ax² − a(x₁ + x₂)x + ax₁x₂",
      "ax² − (x₁ + x₂)x + x₁x₂"
    ],
    correctIndex: 2,
    hint: "Nhân hai ngoặc (x − x₁)(x − x₂) = x² − x₁x − x₂x + (−x₁)(−x₂), sau đó nhân cả biểu thức với hệ số a.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Ta có: <code>(x − x<sub>1</sub>)(x − x<sub>2</sub>) = x<sup>2</sup> − x<sub>2</sub>x − x<sub>1</sub>x + (−x<sub>1</sub>)(−x<sub>2</sub>) = x<sup>2</sup> − (x<sub>1</sub> + x<sub>2</sub>)x + x<sub>1</sub>x<sub>2</sub></code>.</li>
        <li>Nhân phân phối với <code>a</code>: <code>a(x − x<sub>1</sub>)(x − x<sub>2</sub>) = ax<sup>2</sup> − a(x<sub>1</sub> + x<sub>2</sub>)x + ax<sub>1</sub>x<sub>2</sub></code>.</li>
        <li>So sánh với <code>ax<sup>2</sup> + bx + c</code> ta thấy ngay <code>b = −a(x<sub>1</sub> + x<sub>2</sub>) ⇒ x<sub>1</sub> + x<sub>2</sub> = −b/a</code> và <code>c = ax<sub>1</sub>x<sub>2</sub> ⇒ x<sub>1</sub>x<sub>2</sub> = c/a</code>.</li>
      </ol>
    `
  },
  {
    id: "ex-cb-5",
    levelId: "co-ban",
    lessonId: "cb-3",
    type: "input",
    answerMode: "unordered-pair",
    pairTarget: ["3", "4"],
    placeholder: "Ví dụ: 3, 4 (không phân biệt thứ tự)",
    question:
      "Nhẩm hai nghiệm của phương trình <code>x<sup>2</sup> − 7x + 12 = 0</code> (nhập hai số cách nhau bởi dấu phẩy, chấm phẩy hoặc chữ 'và').",
    acceptedAnswers: ["3,4", "4,3"],
    hint: "Tổng hai nghiệm là S = 7, tích hai nghiệm là P = 12. Hai số nguyên dương nào cộng lại bằng 7 và nhân nhau bằng 12?",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Kiểm tra điều kiện: <code>Δ = (−7)<sup>2</sup> − 4·1·12 = 49 − 48 = 1 &gt; 0</code> ⇒ Phương trình có hai nghiệm thực phân biệt.</li>
        <li>Theo Vi-ét: tổng <code>S = 7</code> và tích <code>P = 12</code>.</li>
        <li>Ta thấy <code>3 + 4 = 7</code> và <code>3 · 4 = 12</code>.</li>
        <li>Vậy hai nghiệm của phương trình là <strong><code>3</code> và <code>4</code></strong> (không phân biệt thứ tự).</li>
      </ol>
    `
  },
  {
    id: "ex-cb-6",
    levelId: "co-ban",
    lessonId: "cb-3",
    type: "input",
    placeholder: "Nhập phân số hoặc số thập phân, ví dụ: 3/2 hoặc 1,5",
    question:
      "Cho phương trình <code>2x<sup>2</sup> − 5x + 3 = 0</code>. Nhận xét thấy <code>a + b + c = 0</code> nên một nghiệm là <code>x<sub>1</sub> = 1</code>. Nghiệm còn lại <code>x<sub>2</sub></code> bằng bao nhiêu?",
    acceptedAnswers: ["3/2", "1.5", "1,5"],
    hint: "Khi a + b + c = 0 thì một nghiệm là x₁ = 1, nghiệm còn lại là x₂ = c/a.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Xác định hệ số: <code>a = 2, b = −5, c = 3</code>.</li>
        <li>Ta có <code>a + b + c = 2 + (−5) + 3 = 0</code>.</li>
        <li>Do đó phương trình có hai nghiệm là <code>x<sub>1</sub> = 1</code> và <code>x<sub>2</sub> = <span class="frac"><span class="num">c</span><span class="den">a</span></span> = <span class="frac"><span class="num">3</span><span class="den">2</span></span></code> (hay <code>1,5</code>).</li>
        <li><em>Kiểm tra lại:</em> Tổng <code>1 + 3/2 = 5/2 = −b/a</code>; tích <code>1 · 3/2 = 3/2 = c/a</code> (chính xác!).</li>
      </ol>
    `
  },

  // =========================================================================
  // CẤP 2 — TRUNG CẤP (6 câu hỏi)
  // =========================================================================
  {
    id: "ex-tc-1",
    levelId: "trung-cap",
    lessonId: "tc-1",
    type: "input",
    placeholder: "Nhập kết quả số nguyên, ví dụ: 28",
    question:
      "Gọi <code>x<sub>1</sub>, x<sub>2</sub></code> là hai nghiệm của phương trình <code>x<sup>2</sup> − 6x + 4 = 0</code>. Không giải phương trình, hãy tính giá trị biểu thức <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code>.",
    acceptedAnswers: ["28"],
    hint: "Kiểm tra Δ > 0, tính S = 6, P = 4 rồi áp dụng hằng đẳng thức x₁² + x₂² = S² − 2P.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Kiểm tra điều kiện có nghiệm thực: <code>Δ = (−6)<sup>2</sup> − 4·1·4 = 36 − 16 = 20 &gt; 0</code> ⇒ Phương trình có hai nghiệm thực phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code>.</li>
        <li>Theo định lí Vi-ét: <code>S = x<sub>1</sub> + x<sub>2</sub> = 6</code> và <code>P = x<sub>1</sub>x<sub>2</sub> = 4</code>.</li>
        <li>Biến đổi biểu thức: <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = S<sup>2</sup> − 2P</code>.</li>
        <li>Thay số: <code>A = 6<sup>2</sup> − 2 · 4 = 36 − 8 = <strong>28</strong></code>.</li>
      </ol>
    `
  },
  {
    id: "ex-tc-2",
    levelId: "trung-cap",
    lessonId: "tc-1",
    type: "mcq",
    question:
      "Cho phương trình <code>2x<sup>2</sup> + 5x − 3 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Giá trị của biểu thức <code>B = <span class='frac'><span class='num'>1</span><span class='den'>x<sub>1</sub></span></span> + <span class='frac'><span class='num'>1</span><span class='den'>x<sub>2</sub></span></span></code> là:",
    options: [
      "B = −5/3",
      "B = 5/3",
      "B = −3/5",
      "B = 5/2"
    ],
    correctIndex: 1,
    hint: "Chú ý dấu của S và P! Tính S = −5/2 và P = −3/2 (khác 0), sau đó tính B = S / P.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Hệ số <code>a = 2, b = 5, c = −3</code>. Ta có <code>Δ = 5<sup>2</sup> − 4·2·(−3) = 25 + 24 = 49 &gt; 0</code> nên phương trình có hai nghiệm thực phân biệt.</li>
        <li>Theo định lí Vi-ét: <code>S = −<span class="frac"><span class="num">5</span><span class="den">2</span></span></code> và <code>P = −<span class="frac"><span class="num">3</span><span class="den">2</span></span></code>.</li>
        <li><strong>Kiểm tra điều kiện mẫu khác 0:</strong> Vì <code>P = −3/2 ≠ 0</code> nên <code>x<sub>1</sub> ≠ 0</code> và <code>x<sub>2</sub> ≠ 0</code>, biểu thức <code>B</code> xác định.</li>
        <li>Ta có: <code>B = <span class="frac"><span class="num">x<sub>1</sub> + x<sub>2</sub></span><span class="den">x<sub>1</sub>x<sub>2</sub></span></span> = <span class="frac"><span class="num">S</span><span class="den">P</span></span> = <span class="frac"><span class="num">−5/2</span><span class="den">−3/2</span></span> = <strong><span class="frac"><span class="num">5</span><span class="den">3</span></span></strong></code>.</li>
      </ol>
    `
  },
  {
    id: "ex-tc-3",
    levelId: "trung-cap",
    lessonId: "tc-1",
    type: "input",
    placeholder: "Nhập một số nguyên, ví dụ: 52",
    question:
      "Cho phương trình <code>x<sup>2</sup> − 4x + 1 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Hãy tính giá trị của biểu thức <code>C = x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup></code>.",
    acceptedAnswers: ["52"],
    hint: "Dùng công thức x₁³ + x₂³ = S³ − 3PS với S = 4 và P = 1.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Kiểm tra <code>Δ = (−4)<sup>2</sup> − 4·1·1 = 12 &gt; 0</code> ⇒ Phương trình có hai nghiệm thực phân biệt.</li>
        <li>Theo Vi-ét: <code>S = 4</code>, <code>P = 1</code>.</li>
        <li>Áp dụng hằng đẳng thức: <code>C = x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>3</sup> − 3x<sub>1</sub>x<sub>2</sub>(x<sub>1</sub> + x<sub>2</sub>) = S<sup>3</sup> − 3PS</code>.</li>
        <li>Thay số: <code>C = 4<sup>3</sup> − 3 · 1 · 4 = 64 − 12 = <strong>52</strong></code>.</li>
      </ol>
    `
  },
  {
    id: "ex-tc-4",
    levelId: "trung-cap",
    lessonId: "tc-2",
    type: "input",
    answerMode: "unordered-pair",
    pairTarget: ["4", "9"],
    placeholder: "Ví dụ: 4, 9 (không phân biệt thứ tự)",
    question:
      "Tìm hai số thực biết tổng của chúng bằng <code>13</code> và tích của chúng bằng <code>36</code>.",
    acceptedAnswers: ["4,9", "9,4"],
    hint: "Kiểm tra S² − 4P ≥ 0 rồi giải phương trình t² − 13t + 36 = 0.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Ta có <code>S = 13</code> và <code>P = 36</code>. Kiểm tra điều kiện tồn tại hai số thực: <code>S<sup>2</sup> − 4P = 13<sup>2</sup> − 4 · 36 = 169 − 144 = 25 ≥ 0</code> (thỏa mãn).</li>
        <li>Theo định lí Vi-ét đảo, hai số cần tìm là nghiệm của phương trình: <code>t<sup>2</sup> − 13t + 36 = 0</code>.</li>
        <li>Ta phân tích được: <code>(t − 4)(t − 9) = 0 ⇔ t = 4</code> hoặc <code>t = 9</code>.</li>
        <li>Vậy hai số cần tìm là <strong><code>4</code> và <code>9</code></strong> (không phân biệt thứ tự).</li>
      </ol>
    `
  },
  {
    id: "ex-tc-5",
    levelId: "trung-cap",
    lessonId: "tc-3",
    type: "mcq",
    question:
      "Không giải phương trình, hãy nhận xét đúng nhất về dấu các nghiệm của phương trình <code>x<sup>2</sup> + 5x + 3 = 0</code>:",
    options: [
      "Phương trình có hai nghiệm cùng dương vì P = 3 > 0.",
      "Phương trình có hai nghiệm thực phân biệt cùng âm.",
      "Phương trình có hai nghiệm trái dấu.",
      "Phương trình vô nghiệm thực."
    ],
    correctIndex: 1,
    hint: "Đừng chỉ nhìn P = 3 > 0! Hãy kiểm tra Δ trước, rồi xét thêm dấu của tổng S = −b/a.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Kiểm tra điều kiện có nghiệm thực: <code>Δ = 5<sup>2</sup> − 4·1·3 = 25 − 12 = 13 &gt; 0</code> ⇒ Phương trình có hai nghiệm thực phân biệt.</li>
        <li>Theo Vi-ét: <code>P = 3 &gt; 0</code> (hai nghiệm cùng dấu) và <code>S = −5 &lt; 0</code> (tổng hai nghiệm âm).</li>
        <li>Hai số cùng dấu mà có tổng âm thì chắc chắn <strong>cả hai nghiệm đều là số âm</strong>!</li>
      </ol>
    `
  },
  {
    id: "ex-tc-6",
    levelId: "trung-cap",
    lessonId: "tc-4",
    type: "input",
    placeholder: "Nhập số nguyên, ví dụ: -2",
    question:
      "Biết phương trình <code>x<sup>2</sup> − 3x + m = 0</code> có một nghiệm là <code>x<sub>1</sub> = 5</code>. Hỏi nghiệm còn lại <code>x<sub>2</sub></code> bằng bao nhiêu?",
    acceptedAnswers: ["-2"],
    hint: "Hệ số b = −3 đã biết nên tổng hai nghiệm S = 3 đã cố định! Hãy dùng x₂ = S − x₁.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Vì phương trình đã có nghiệm thực <code>x<sub>1</sub> = 5</code> nên áp dụng được định lí Vi-ét.</li>
        <li>Tổng hai nghiệm là <code>S = x<sub>1</sub> + x<sub>2</sub> = −<span class="frac"><span class="num">−3</span><span class="den">1</span></span> = 3</code>.</li>
        <li>Suy ra nghiệm còn lại: <code>x<sub>2</sub> = S − x<sub>1</sub> = 3 − 5 = <strong>−2</strong></code>.</li>
        <li><em>(Ngoài ra ta cũng tìm được ngay</em> <code>m = P = x<sub>1</sub> · x<sub>2</sub> = 5 · (−2) = −10</code><em>).</em></li>
      </ol>
    `
  },

  // =========================================================================
  // CẤP 3 — NÂNG CAO (6 câu hỏi)
  // =========================================================================
  {
    id: "ex-nc-1",
    levelId: "nang-cao",
    lessonId: "nc-1",
    type: "mcq",
    question:
      "Tìm tất cả các giá trị của tham số <code>m</code> để phương trình <code>(m − 1)x<sup>2</sup> + 2mx − (m + 3) = 0</code> là phương trình bậc hai có <strong>hai nghiệm trái dấu</strong>.",
    options: [
      "m < −3 hoặc m > 1",
      "−3 < m < 1",
      "m > 1",
      "m ≠ 1"
    ],
    correctIndex: 0,
    hint: "Bước 1: Cần a = m − 1 ≠ 0. Bước 2: Hai nghiệm trái dấu ⇔ P < 0 ⇔ a·c < 0, tức là (m − 1)·[−(m + 3)] < 0.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li><strong>Điều kiện hệ số bậc hai khác 0:</strong> <code>a = m − 1 ≠ 0 ⇔ m ≠ 1</code>.</li>
        <li><strong>Điều kiện có hai nghiệm trái dấu:</strong> Phương trình bậc hai có hai nghiệm trái dấu khi và chỉ khi <code>P = <span class="frac"><span class="num">c</span><span class="den">a</span></span> &lt; 0 ⇔ a · c &lt; 0</code> (khi <code>a·c &lt; 0</code> thì <code>Δ = b<sup>2</sup> − 4ac &gt; 0</code> tự động thỏa mãn).</li>
        <li>Ta có: <code>(m − 1) · [−(m + 3)] &lt; 0 ⇔ (m − 1)(m + 3) &gt; 0</code>.</li>
        <li>Tích <code>(m − 1)(m + 3) &gt; 0</code> khi hai nhân tử cùng dương (<code>m &gt; 1</code>) hoặc cùng âm (<code>m &lt; −3</code>).</li>
        <li>Đối chiếu <code>m ≠ 1</code> (thỏa mãn), kết luận: <strong><code>m &lt; −3</code> hoặc <code>m &gt; 1</code></strong>.</li>
      </ol>
    `
  },
  {
    id: "ex-nc-2",
    levelId: "nang-cao",
    lessonId: "nc-1",
    type: "mcq",
    question:
      "Tìm điều kiện của <code>m</code> để phương trình <code>x<sup>2</sup> − 4x + m − 1 = 0</code> có <strong>hai nghiệm dương phân biệt</strong>.",
    options: [
      "m < 5",
      "m > 1",
      "1 < m < 5",
      "1 ≤ m ≤ 5"
    ],
    correctIndex: 2,
    hint: "Kiểm tra đủ bộ 3 điều kiện cho hai nghiệm dương phân biệt: Δ > 0, S > 0 và P > 0.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Hệ số <code>a = 1 ≠ 0</code>. Tính <code>Δ = (−4)<sup>2</sup> − 4·1·(m − 1) = 16 − 4m + 4 = 20 − 4m</code>.</li>
        <li>Theo Vi-ét (khi có nghiệm): <code>S = 4</code> và <code>P = m − 1</code>.</li>
        <li>Để phương trình có <strong>hai nghiệm dương phân biệt</strong>, cần đồng thời 3 điều kiện:
          <ul>
            <li><code>Δ &gt; 0 ⇔ 20 − 4m &gt; 0 ⇔ m &lt; 5</code>.</li>
            <li><code>S = 4 &gt; 0</code> (luôn đúng).</li>
            <li><code>P &gt; 0 ⇔ m − 1 &gt; 0 ⇔ m &gt; 1</code>.</li>
          </ul>
        </li>
        <li>Kết hợp lại ta được: <strong><code>1 &lt; m &lt; 5</code></strong>.</li>
      </ol>
    `
  },
  {
    id: "ex-nc-3",
    levelId: "nang-cao",
    lessonId: "nc-2",
    type: "input",
    placeholder: "Nhập giá trị dương của m, ví dụ: 4",
    question:
      "Cho phương trình <code>x<sup>2</sup> − 2mx + m<sup>2</sup> − 2 = 0</code>. Tìm giá trị <strong>dương</strong> của tham số <code>m</code> (<code>m &gt; 0</code>) để phương trình có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code> khác 0 thỏa mãn <code><span class='frac'><span class='num'>1</span><span class='den'>x<sub>1</sub></span></span> + <span class='frac'><span class='num'>1</span><span class='den'>x<sub>2</sub></span></span> = <span class='frac'><span class='num'>4</span><span class='den'>7</span></span></code>.",
    acceptedAnswers: ["4", "m=4"],
    hint: "Kiểm tra Δ > 0, đặt điều kiện mẫu khác 0 (P = m² − 2 ≠ 0), rồi giải S/P = 2m / (m² − 2) = 4/7 và chọn m > 0.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li><strong>Kiểm tra điều kiện có nghiệm thực:</strong> <code>Δ = (−2m)<sup>2</sup> − 4·1·(m<sup>2</sup> − 2) = 4m<sup>2</sup> − 4m<sup>2</sup> + 8 = 8 &gt; 0</code> với mọi <code>m</code> ⇒ Phương trình luôn có hai nghiệm thực phân biệt.</li>
        <li><strong>Vi-ét & điều kiện mẫu khác 0:</strong> <code>S = 2m</code>, <code>P = m<sup>2</sup> − 2</code>. Để hai nghiệm khác 0 cần <code>P ≠ 0 ⇔ m<sup>2</sup> ≠ 2 ⇔ m ≠ ±√2</code>.</li>
        <li><strong>Biến đổi hệ thức:</strong> <code><span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span> = <span class="frac"><span class="num">4</span><span class="den">7</span></span> ⇔ <span class="frac"><span class="num">S</span><span class="den">P</span></span> = <span class="frac"><span class="num">4</span><span class="den">7</span></span> ⇔ <span class="frac"><span class="num">2m</span><span class="den">m<sup>2</sup> − 2</span></span> = <span class="frac"><span class="num">4</span><span class="den">7</span></span></code>.</li>
        <li>Quy đồng khử mẫu (với <code>m ≠ ±√2</code>): <code>14m = 4(m<sup>2</sup> − 2) ⇔ 4m<sup>2</sup> − 14m − 8 = 0 ⇔ 2m<sup>2</sup> − 7m − 4 = 0 ⇔ (m − 4)(2m + 1) = 0</code>.</li>
        <li>Giải ra <code>m = 4</code> hoặc <code>m = −1/2</code>. Kết hợp điều kiện <code>m ≠ ±√2</code> và yêu cầu đề bài <code>m &gt; 0</code>, ta được <strong><code>m = 4</code></strong>.</li>
      </ol>
    `
  },
  {
    id: "ex-nc-4",
    levelId: "nang-cao",
    lessonId: "nc-2",
    type: "mcq",
    question:
      "Cho phương trình <code>x<sup>2</sup> − 2mx + 2m − 1 = 0</code>. Tất cả giá trị của <code>m</code> để phương trình có hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> thỏa mãn <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code> là:",
    options: [
      "m = 2 hoặc m = −1",
      "Chỉ m = 2",
      "m = −2 hoặc m = 1",
      "m = 3 hoặc m = −1"
    ],
    correctIndex: 0,
    hint: "Bước 1: Tính Δ = 4(m − 1)² ≥ 0 (luôn đúng với mọi m). Bước 2: Thay S = 2m và P = 2m − 1 vào S² − 2P = 10.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li><strong>Kiểm tra điều kiện có nghiệm thực:</strong> <code>Δ = (−2m)<sup>2</sup> − 4·1·(2m − 1) = 4m<sup>2</sup> − 8m + 4 = 4(m − 1)<sup>2</sup> ≥ 0</code> với mọi <code>m</code>. Vậy phương trình luôn có hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> với mọi <code>m</code>.</li>
        <li><strong>Theo định lí Vi-ét:</strong> <code>S = 2m</code> và <code>P = 2m − 1</code>.</li>
        <li><strong>Biến đổi hệ thức:</strong> <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10 ⇔ S<sup>2</sup> − 2P = 10</code>.</li>
        <li>Thay <code>S, P</code> vào: <code>(2m)<sup>2</sup> − 2(2m − 1) = 10 ⇔ 4m<sup>2</sup> − 4m + 2 − 10 = 0 ⇔ 4m<sup>2</sup> − 4m − 8 = 0 ⇔ m<sup>2</sup> − m − 2 = 0</code>.</li>
        <li>Nhẩm nghiệm theo quy tắc <code>a − b + c = 1 − (−1) + (−2) = 0</code>: ta được <strong><code>m = −1</code> hoặc <code>m = 2</code></strong> (cả hai đều thỏa mãn <code>Δ ≥ 0</code>).</li>
      </ol>
    `
  },
  {
    id: "ex-nc-5",
    levelId: "nang-cao",
    lessonId: "nc-3",
    type: "mcq",
    question:
      "Cho phương trình <code>x<sup>2</sup> − 4x + 2 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Phương trình bậc hai ẩn <code>t</code> nhận <code>u = x<sub>1</sub> + 1</code> và <code>v = x<sub>2</sub> + 1</code> làm hai nghiệm là:",
    options: [
      "t² − 6t + 7 = 0",
      "t² + 6t + 7 = 0",
      "t² − 5t + 3 = 0",
      "t² − 6t + 3 = 0"
    ],
    correctIndex: 0,
    hint: "Tính S = 4, P = 2. Sau đó tính tổng mới S' = u + v = S + 2 và tích mới P' = (x₁ + 1)(x₂ + 1) = P + S + 1.",
    explanation: `
      <p><strong>Lời giải từng bước:</strong></p>
      <ol>
        <li>Phương trình gốc có <code>Δ = (−4)<sup>2</sup> − 4·1·2 = 8 &gt; 0</code> nên có hai nghiệm thực phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code>, với <code>S = 4</code> và <code>P = 2</code>.</li>
        <li>Tính tổng và tích của hai nghiệm mới <code>u = x<sub>1</sub> + 1</code>, <code>v = x<sub>2</sub> + 1</code>:
          <ul>
            <li><code>S' = u + v = (x<sub>1</sub> + x<sub>2</sub>) + 2 = S + 2 = 4 + 2 = 6</code>.</li>
            <li><code>P' = u · v = (x<sub>1</sub> + 1)(x<sub>2</sub> + 1) = x<sub>1</sub>x<sub>2</sub> + (x<sub>1</sub> + x<sub>2</sub>) + 1 = P + S + 1 = 2 + 4 + 1 = 7</code>.</li>
          </ul>
        </li>
        <li>Theo định lí Vi-ét đảo, <code>u</code> và <code>v</code> là nghiệm của phương trình: <strong><code>t<sup>2</sup> − 6t + 7 = 0</code></strong>.</li>
      </ol>
    `
  },
  {
    id: "ex-nc-6",
    levelId: "nang-cao",
    lessonId: "nc-4",
    type: "input",
    placeholder: "Nhập giá trị nguyên của m, ví dụ: 1",
    question:
      "Cho phương trình <code>x<sup>2</sup> − 2(m − 1)x + m<sup>2</sup> − 2m = 0</code>. Tìm giá trị của <code>m</code> để phương trình có hai nghiệm thực <code>x<sub>1</sub>, x<sub>2</sub></code> sao cho biểu thức <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> − x<sub>1</sub>x<sub>2</sub></code> đạt <strong>giá trị nhỏ nhất</strong>.",
    acceptedAnswers: ["1", "m=1"],
    hint: "Bước 1: Tính Δ = [−2(m − 1)]² − 4(m² − 2m) = 4 > 0 với mọi m. Bước 2: Biểu diễn A = S² − 3P theo m và đưa về dạng bình phương (m − 1)² + 3 để tìm giá trị nhỏ nhất.",
    explanation: `
      <p><strong>Lời giải tổng hợp từng bước:</strong></p>
      <ol>
        <li><strong>Bước 1 (Điều kiện có nghiệm thực):</strong> <code>a = 1 ≠ 0</code>. Tính <code>Δ = [−2(m − 1)]<sup>2</sup> − 4·1·(m<sup>2</sup> − 2m) = 4(m<sup>2</sup> − 2m + 1) − 4m<sup>2</sup> + 8m = 4 &gt; 0</code> với mọi <code>m</code>!<br>
        Vậy phương trình luôn có hai nghiệm thực phân biệt với mọi <code>m</code>.</li>
        <li><strong>Bước 2 (Hệ thức Vi-ét):</strong> Ta có <code>S = 2(m − 1)</code> và <code>P = m<sup>2</sup> − 2m</code>.</li>
        <li><strong>Bước 3 (Biến đổi biểu thức A):</strong><br>
        <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> − x<sub>1</sub>x<sub>2</sub> = (S<sup>2</sup> − 2P) − P = S<sup>2</sup> − 3P</code>.<br>
        Thay <code>S, P</code> theo <code>m</code>:<br>
        <code>A = 4(m − 1)<sup>2</sup> − 3(m<sup>2</sup> − 2m) = 4m<sup>2</sup> − 8m + 4 − 3m<sup>2</sup> + 6m = m<sup>2</sup> − 2m + 4 = (m − 1)<sup>2</sup> + 3</code>.</li>
        <li><strong>Bước 4 (Tìm GTNN và kiểm tra lại):</strong> Vì <code>(m − 1)<sup>2</sup> ≥ 0</code> với mọi <code>m</code> nên <code>A ≥ 3</code>. Dấu \"=\" xảy ra khi và chỉ khi <strong><code>m = 1</code></strong>.<br>
        <em>Thử lại với m = 1:</em> Phương trình là <code>x<sup>2</sup> − 1 = 0 ⇔ x<sub>1</sub> = 1, x<sub>2</sub> = −1</code>. Khi đó <code>A = 1<sup>2</sup> + (−1)<sup>2</sup> − 1·(−1) = 3</code> (hoàn toàn chính xác!).</li>
      </ol>
    `
  }
];

/**
 * DỮ LIỆU GÓC GHI NHỚ (CHEAT SHEET) & GÓC THƯ GIÃN
 */
window.VIET_MEMORY_CARDS = [
  {
    title: "1. Điều kiện & Công thức Vi-ét",
    tag: "Cơ bản",
    body: `
      <p>Cho <code>ax<sup>2</sup> + bx + c = 0</code> (<strong>a ≠ 0</strong>):</p>
      <ul>
        <li>Điều kiện có nghiệm thực: <strong><code>Δ = b<sup>2</sup> − 4ac ≥ 0</code></strong>.</li>
        <li>Tổng hai nghiệm: <strong><code>S = x<sub>1</sub> + x<sub>2</sub> = −<span class="frac"><span class="num">b</span><span class="den">a</span></span></code></strong> (đổi dấu <code>b</code>).</li>
        <li>Tích hai nghiệm: <strong><code>P = x<sub>1</sub>x<sub>2</sub> = <span class="frac"><span class="num">c</span><span class="den">a</span></span></code></strong> (giữ dấu <code>c</code>).</li>
        <li>Nhẩm nhanh: <code>a + b + c = 0 ⇒ x<sub>1</sub> = 1, x<sub>2</sub> = c/a</code>; &nbsp;<code>a − b + c = 0 ⇒ x<sub>1</sub> = −1, x<sub>2</sub> = −c/a</code>.</li>
      </ul>
    `
  },
  {
    title: "2. Biểu thức đối xứng thường gặp",
    tag: "Trung cấp",
    body: `
      <ul>
        <li><code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = <strong>S<sup>2</sup> − 2P</strong></code></li>
        <li><code>(x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = <strong>S<sup>2</sup> − 4P</strong></code> &nbsp;⇒&nbsp; <code>|x<sub>1</sub> − x<sub>2</sub>| = √(S<sup>2</sup> − 4P)</code></li>
        <li><code>x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup> = <strong>S<sup>3</sup> − 3PS</strong></code></li>
        <li><code><span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span> = <strong><span class="frac"><span class="num">S</span><span class="den">P</span></span></strong></code> &nbsp;(bắt buộc kiểm tra <strong><code>P ≠ 0</code></strong>)</li>
        <li><code><span class="frac"><span class="num">x<sub>1</sub></span><span class="den">x<sub>2</sub></span></span> + <span class="frac"><span class="num">x<sub>2</sub></span><span class="den">x<sub>1</sub></span></span> = <strong><span class="frac"><span class="num">S<sup>2</sup> − 2P</span><span class="den">P</span></span></strong></code> &nbsp;(bắt buộc <strong><code>P ≠ 0</code></strong>)</li>
      </ul>
    `
  },
  {
    title: "3. Vi-ét đảo & Xét dấu nghiệm",
    tag: "Trung cấp",
    body: `
      <ul>
        <li><strong>Tìm 2 số biết tổng S, tích P:</strong> Giải <code>t<sup>2</sup> − St + P = 0</code> (cần <code>S<sup>2</sup> − 4P ≥ 0</code>).</li>
        <li><strong>Hai nghiệm trái dấu:</strong> <code>P &lt; 0</code> (tức <code>a·c &lt; 0</code>).</li>
        <li><strong>Hai nghiệm cùng dương:</strong> <code>Δ ≥ 0</code>, <code>P &gt; 0</code> và <code>S &gt; 0</code>.</li>
        <li><strong>Hai nghiệm cùng âm:</strong> <code>Δ ≥ 0</code>, <code>P &gt; 0</code> và <code>S &lt; 0</code>.</li>
        <li><strong>Có nghiệm bằng 0:</strong> <code>P = 0</code> (tức <code>c = 0</code>), nghiệm kia là <code>S = −b/a</code>.</li>
      </ul>
    `
  },
  {
    title: "4. Tham số & Lập phương trình mới",
    tag: "Nâng cao",
    body: `
      <ul>
        <li><strong>Quy trình tham số m:</strong> (1) Xét <code>a ≠ 0</code> → (2) Giải <code>Δ ≥ 0</code> (hoặc <code>Δ &gt; 0</code>) → (3) Viết <code>S, P</code> và điều kiện mẫu <code>≠ 0</code> → (4) Giải hệ thức → (5) Giao điều kiện.</li>
        <li><strong>Phương trình mới có nghiệm u, v:</strong> Tính <code>S' = u + v</code>, <code>P' = u·v</code> ⇒ lập <code>t<sup>2</sup> − S't + P' = 0</code>.</li>
        <li>Với <code>u = x<sub>1</sub> + 1, v = x<sub>2</sub> + 1</code>: <code>t<sup>2</sup> − (S + 2)t + (P + S + 1) = 0</code>.</li>
      </ul>
    `
  }
];

window.VIET_RELAX_QUOTES = [
  "Mầm Đom Đóm nhắn bạn: 'Mỗi bài toán tham số cũng giống như chăm một mầm cây — cứ đi từng bước từ Δ ≥ 0, rồi hoa sẽ nở thôi!' 🌱",
  "Đừng ngại khi thấy biểu thức dài nhé! Hầu hết các biểu thức đối xứng đều chỉ là hai người bạn thân S và P đang hóa trang thôi. ✨",
  "Mẹo nhỏ giữ bình tĩnh trong phòng thi: Luôn khoanh tròn dấu đứng trước hệ số b trước khi viết S = −b/a. 🍃",
  "François Viète (1540–1603) là người đầu tiên dùng chữ cái để ký hiệu ẩn số và tham số — nhờ ông mà hôm nay chúng ta có thể giải hàng loạt phương trình chỉ bằng vài dòng gọn gàng! 📖",
  "Học Toán không phải là chạy đua tốc độ, mà là hiểu vì sao từng bước biến đổi lại hợp lý. Nghỉ mắt 30 giây nhìn ra xa một chút nhé! 🌤️"
];

window.VIET_FUN_RIDDLES = [
  {
    q: "Đố vui khu vườn: Hai chú đom đóm mang hai con số. Cộng hai số lại được 10, nhân hai số lại được 25. Hỏi hai chú đom đóm mang số mấy?",
    a: "Cả hai chú cùng mang số 5! Vì t² − 10t + 25 = (t − 5)² = 0 (nghiệm kép Δ = 0 vẫn tuân theo định lí Vi-ét nhé!)."
  },
  {
    q: "Đố nhanh phản xạ: Không đặt bút tính Δ, làm sao biết chắc chắn 100% phương trình 7x² + 2026x − 9 = 0 có hai nghiệm thực phân biệt?",
    a: "Vì hệ số a = 7 và c = −9 trái dấu (a·c = −63 < 0)! Khi đó −4ac = +252 > 0 nên Δ = b² − 4ac luôn dương với mọi b, phương trình luôn có 2 nghiệm trái dấu!"
  },
  {
    q: "Đố vui tìm bẫy: Bạn An nói 'Phương trình x² − 2x + 10 = 0 có tổng hai nghiệm bằng 2 và tích hai nghiệm bằng 10'. Bạn An đúng hay sai?",
    a: "Bạn An rơi vào bẫy rồi! Vì Δ = (−2)² − 4·1·10 = −36 < 0 nên phương trình KHÔNG có nghiệm thực nào cả — không được áp dụng Vi-ét cho nghiệm thực khi Δ < 0!"
  }
];
