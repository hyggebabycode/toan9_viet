/**
 * BỘ CÔNG CỤ KINH NGHIỆM GIA SƯ TOÁN 9 LUYỆN THI VÀO LỚP 10 (TUTOR KIT)
 * --------------------------------------------------------------------
 * 1. Thêm 10 câu "Đặc sản đề thi vào lớp 10" (nâng tổng ngân hàng tĩnh lên 55 câu):
 *    - Căn thức √x₁ + √x₂ (kèm bẫy √(m²) = |m|)
 *    - Trị tuyệt đối |x₁| + |x₂|
 *    - Hệ kết hợp không đối xứng (x₁ + 2x₂ = k, 2x₁ − x₂ = k)
 *    - Tìm m nguyên để biểu thức nguyên
 *    - Hai nghiệm cùng lớn hơn 1
 *    - Phân thức dịch chuyển 1/(x₁+1) + 1/(x₂+1)
 * 2. 8 Mẫu phản xạ "Nhìn thấy dấu hiệu X → Bật ngay hướng giải Y"
 * 3. 6 Bài "Bút đỏ bắt lỗi bài làm của bạn" (Spot the Bug)
 * 4. 4 Đề "Tự chấm trình bày tự luận chuẩn thang 0.25 điểm"
 */

(function () {
  "use strict";

  const entranceExamExercises = [
    {
      id: "ex-tc-16",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "input",
      placeholder: "Nhập giá trị của K, ví dụ: 4",
      question:
        "<strong>(Đặc sản vào 10 — Căn thức)</strong> Cho phương trình <code>x<sup>2</sup> − 12x + 4 = 0</code> có hai nghiệm dương <code>x<sub>1</sub>, x<sub>2</sub></code>. Không giải phương trình, hãy tính <code>K = √x<sub>1</sub> + √x<sub>2</sub></code>.",
      acceptedAnswers: ["4"],
      hint: "Vì K = √x₁ + √x₂ > 0, hãy bình phương K² = x₁ + x₂ + 2√(x₁x₂) = S + 2√P rồi khai căn!",
      hint2: "S = 12, P = 4 ⇒ K² = 12 + 2·√4 = 16. Nhớ K > 0 nên lấy căn dương.",
      explanation: `
        <p><strong>Lời giải chuẩn gia sư:</strong></p>
        <ol>
          <li>Kiểm tra điều kiện 2 nghiệm dương: <code>Δ' = 36 − 4 = 32 &gt; 0</code>, <code>S = 12 &gt; 0</code>, <code>P = 4 &gt; 0</code> ⇒ <code>x<sub>1</sub> &gt; 0, x<sub>2</sub> &gt; 0</code> nên <code>√x<sub>1</sub>, √x<sub>2</sub></code> đều xác định và <code>K &gt; 0</code>.</li>
          <li>Bình phương hai vế: <code>K<sup>2</sup> = x<sub>1</sub> + x<sub>2</sub> + 2√(x<sub>1</sub>x<sub>2</sub>) = S + 2√P = 12 + 2·√4 = 16</code>.</li>
          <li>Vì <code>K &gt; 0</code> nên suy ra <strong><code>K = 4</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-tc-17",
      levelId: "trung-cap",
      lessonId: "tc-1",
      type: "input",
      placeholder: "Nhập giá trị của T, ví dụ: 8",
      question:
        "<strong>(Đặc sản vào 10 — Trị tuyệt đối)</strong> Cho phương trình <code>x<sup>2</sup> − 2x − 15 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Không giải phương trình, tính <code>T = |x<sub>1</sub>| + |x<sub>2</sub>|</code>.",
      acceptedAnswers: ["8"],
      hint: "Đặt T ≥ 0 rồi bình phương: T² = x₁² + x₂² + 2|x₁x₂| = S² − 2P + 2|P|.",
      hint2: "S = 2, P = −15 ⇒ |P| = 15. Khi đó T² = 4 − 2(−15) + 2(15) = 64.",
      explanation: `
        <p><strong>Lời giải chuẩn gia sư:</strong></p>
        <ol>
          <li>Vì <code>a·c = −15 &lt; 0</code> nên phương trình có hai nghiệm trái dấu với <code>S = 2, P = −15</code>.</li>
          <li>Ta có <code>T ≥ 0</code> và <code>T<sup>2</sup> = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + 2|x<sub>1</sub>x<sub>2</sub>| = (S<sup>2</sup> − 2P) + 2|P|</code>.</li>
          <li>Thay số: <code>T<sup>2</sup> = 4 − 2(−15) + 2·15 = 64</code>. Vì <code>T ≥ 0</code> nên <strong><code>T = 8</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-16",
      levelId: "nang-cao",
      lessonId: "nc-2",
      type: "input",
      placeholder: "Nhập giá trị của m (phân số hoặc thập phân), ví dụ: 7/2",
      question:
        "<strong>(Đề thi vào 10 — Căn thức & Bẫy |m|)</strong> Cho phương trình <code>x<sup>2</sup> − 2(m + 1)x + m<sup>2</sup> = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm dương phân biệt thỏa mãn <code>√x<sub>1</sub> + √x<sub>2</sub> = 4</code>.",
      acceptedAnswers: ["7/2", "3.5", "3,5", "m=7/2"],
      hint: "Điều kiện 2 nghiệm dương phân biệt: Δ' > 0, S > 0, P > 0. Khi bình phương chú ý √(m²) = |m| (KHÔNG tự ý bỏ dấu trị tuyệt đối!).",
      hint2: "Δ' = 2m + 1 > 0 ⇔ m > −1/2; P = m² > 0 ⇔ m ≠ 0. Bình phương: 2(m + 1) + 2|m| = 16. Xét 2 trường hợp m > 0 và −1/2 < m < 0.",
      explanation: `
        <p><strong>Lời giải chi tiết (chống bẫy √m² = |m|):</strong></p>
        <ol>
          <li><strong>Điều kiện 2 nghiệm dương phân biệt:</strong> <code>Δ' = (m + 1)<sup>2</sup> − m<sup>2</sup> = 2m + 1 &gt; 0 ⇔ m &gt; −1/2</code>; <code>S = 2(m + 1) &gt; 0 ⇔ m &gt; −1</code>; <code>P = m<sup>2</sup> &gt; 0 ⇔ m ≠ 0</code>. Giao lại: <code>m &gt; −1/2</code> và <code>m ≠ 0</code>.</li>
          <li><strong>Bình phương hai vế dương:</strong> <code>x<sub>1</sub> + x<sub>2</sub> + 2√(x<sub>1</sub>x<sub>2</sub>) = 16 ⇔ 2m + 2 + 2|m| = 16</code>.</li>
          <li><strong>Xét 2 trường hợp:</strong>
            <ul>
              <li>Với <code>m &gt; 0</code>: <code>2m + 2 + 2m = 16 ⇔ 4m = 14 ⇔ <strong>m = 7/2</strong></code> (thỏa mãn).</li>
              <li>Với <code>−1/2 &lt; m &lt; 0</code>: <code>2m + 2 − 2m = 16 ⇔ 2 = 16</code> (vô lý).</li>
            </ul>
          </li>
          <li>Kết luận: <strong><code>m = 7/2</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-17",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "input",
      placeholder: "Nhập giá trị của m, ví dụ: 6",
      question:
        "<strong>(Hệ kết hợp không đối xứng)</strong> Cho phương trình <code>x<sup>2</sup> − 5x + m = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm thỏa mãn <code>x<sub>1</sub> + 2x<sub>2</sub> = 8</code>.",
      acceptedAnswers: ["6", "m=6"],
      hint: "Kết hợp phương trình tổng x₁ + x₂ = 5 với x₁ + 2x₂ = 8 thành hệ bậc nhất 2 ẩn để giải trực tiếp x₁, x₂!",
      hint2: "Trừ hai phương trình tìm được x₂ = 3 ⇒ x₁ = 2 ⇒ m = x₁x₂ = 6. Nhớ đối chiếu lại Δ ≥ 0!",
      explanation: `
        <p><strong>Lời giải chuẩn đề vào 10:</strong></p>
        <ol>
          <li>Điều kiện có nghiệm thực: <code>Δ = 25 − 4m ≥ 0 ⇔ m ≤ 25/4</code>.</li>
          <li>Kết hợp hệ thức Vi-ét <code>x<sub>1</sub> + x<sub>2</sub> = 5</code> với đề bài <code>x<sub>1</sub> + 2x<sub>2</sub> = 8</code>:<br>
          Trừ vế theo vế ta được <code>x<sub>2</sub> = 3</code> ⇒ <code>x<sub>1</sub> = 5 − 3 = 2</code>.</li>
          <li>Thay vào tích Vi-ét: <code>m = x<sub>1</sub>x<sub>2</sub> = 2·3 = <strong>6</strong></code> (thỏa mãn <code>6 ≤ 25/4 = 6,25</code>).</li>
        </ol>
      `
    },
    {
      id: "ex-nc-18",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "input",
      placeholder: "Nhập giá trị của m, ví dụ: 0",
      question:
        "<strong>(Hệ kết hợp không đối xứng)</strong> Cho phương trình <code>x<sup>2</sup> − 2x + m − 3 = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm thỏa mãn <code>2x<sub>1</sub> − x<sub>2</sub> = 7</code>.",
      acceptedAnswers: ["0", "m=0"],
      hint: "Cộng vế theo vế giữa x₁ + x₂ = 2 và 2x₁ − x₂ = 7 để khử ngay x₂!",
      hint2: "3x₁ = 9 ⇒ x₁ = 3, x₂ = −1 ⇒ P = m − 3 = −3 ⇒ m = 0.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Điều kiện có nghiệm thực: <code>Δ' = 1 − (m − 3) = 4 − m ≥ 0 ⇔ m ≤ 4</code>.</li>
          <li>Hệ <code>x<sub>1</sub> + x<sub>2</sub> = 2</code> và <code>2x<sub>1</sub> − x<sub>2</sub> = 7</code> ⇒ cộng vế theo vế: <code>3x<sub>1</sub> = 9 ⇒ x<sub>1</sub> = 3</code>, <code>x<sub>2</sub> = −1</code>.</li>
          <li>Thay vào tích: <code>m − 3 = x<sub>1</sub>x<sub>2</sub> = −3 ⇒ <strong>m = 0</strong></code> (thỏa mãn <code>m ≤ 4</code>).</li>
        </ol>
      `
    },
    {
      id: "ex-nc-19",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "mcq",
      question:
        "<strong>(Tìm m nguyên để biểu thức nguyên)</strong> Cho <code>x<sup>2</sup> − (m + 1)x + m = 0</code> (<code>m ≠ 0</code>). Tất cả các giá trị <strong>nguyên</strong> của <code>m</code> để <code>T = <span class='frac'><span class='num'>x<sub>1</sub> + x<sub>2</sub></span><span class='den'>x<sub>1</sub>x<sub>2</sub></span></span></code> nhận giá trị nguyên là:",
      options: [
        "m ∈ {1}",
        "m ∈ {−1; 1}",
        "m ∈ {−2; −1; 1; 2}",
        "m ∈ {0; 1}"
      ],
      correctIndex: 1,
      hint: "Thay S = m + 1 và P = m vào T rồi tách phần nguyên: (m + 1)/m = 1 + 1/m.",
      hint2: "Để 1 + 1/m nguyên (với m nguyên, m ≠ 0) thì m phải là ước nguyên của 1: m ∈ {−1; 1}.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = (m + 1)<sup>2</sup> − 4m = (m − 1)<sup>2</sup> ≥ 0</code> với mọi <code>m</code>. Với <code>m ≠ 0</code> thì <code>P = m ≠ 0</code>.</li>
          <li><code>T = <span class="frac"><span class="num">m + 1</span><span class="den">m</span></span> = 1 + <span class="frac"><span class="num">1</span><span class="den">m</span></span></code>.</li>
          <li>Để <code>T ∈ ℤ</code> với <code>m ∈ ℤ</code> thì <code>1 ⋮ m ⇔ <strong>m ∈ {−1; 1}</strong></code> (cả hai đều khác 0).</li>
        </ol>
      `
    },
    {
      id: "ex-nc-20",
      levelId: "nang-cao",
      lessonId: "nc-2",
      type: "input",
      placeholder: "Nhập giá trị của F, ví dụ: 1",
      question:
        "<strong>(Phân thức dịch chuyển)</strong> Cho phương trình <code>x<sup>2</sup> − 4x + 1 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính <code>F = <span class='frac'><span class='num'>1</span><span class='den'>x<sub>1</sub> + 1</span></span> + <span class='frac'><span class='num'>1</span><span class='den'>x<sub>2</sub> + 1</span></span></code>.",
      acceptedAnswers: ["1"],
      hint: "Quy đồng mẫu chung (x₁ + 1)(x₂ + 1) = P + S + 1, tử số là (x₁ + x₂) + 2 = S + 2.",
      hint2: "S = 4, P = 1 ⇒ Tử = 4 + 2 = 6; Mẫu = 1 + 4 + 1 = 6.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = 16 − 4 = 12 &gt; 0</code>; <code>S = 4, P = 1</code>.</li>
          <li>Mẫu số <code>(x<sub>1</sub> + 1)(x<sub>2</sub> + 1) = P + S + 1 = 1 + 4 + 1 = 6 ≠ 0</code>.</li>
          <li>Tử số <code>(x<sub>1</sub> + 1) + (x<sub>2</sub> + 1) = S + 2 = 6</code> ⇒ <code>F = 6/6 = <strong>1</strong></code>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-21",
      levelId: "nang-cao",
      lessonId: "nc-2",
      type: "true-false",
      trapTag: "Bẫy bình phương 2 vế mất điều kiện dấu",
      question:
        "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Khi giải điều kiện <code>x<sub>1</sub> − x<sub>2</sub> = −3</code>, việc bình phương hai vế thành <code>(x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = 9</code> luôn là phép biến đổi tương đương, không bao giờ sinh nghiệm ngoại lai.”</em>",
      correctBool: false,
      hint: "Thử nghĩ: cả (x₁ − x₂) = −3 và (x₁ − x₂) = +3 khi bình phương lên đều bằng 9!",
      hint2: "Bình phương hai vế chỉ là phép suy ra (⇒), nên nếu đề quy định thứ tự x₁, x₂ thì bắt buộc phải kiểm tra lại dấu!",
      explanation: `
        <p><strong>Đáp án: SAI!</strong></p>
        <p>Bình phương hai vế của một đẳng thức chưa cùng dấu chỉ là phép biến đổi hệ quả: <code>(x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = 9 ⇔ x<sub>1</sub> − x<sub>2</sub> = 3</code> hoặc <code>x<sub>1</sub> − x<sub>2</sub> = −3</code>. Nếu bài toán không đối xứng (quy định rõ vai trò <code>x<sub>1</sub>, x<sub>2</sub></code>) thì cần kiểm tra lại điều kiện dấu!</p>
      `
    },
    {
      id: "ex-nc-22",
      levelId: "nang-cao",
      lessonId: "nc-1",
      type: "mcq",
      question:
        "<strong>(Hai nghiệm cùng lớn hơn 1)</strong> Tìm <code>m</code> để phương trình <code>x<sup>2</sup> − 2mx + m<sup>2</sup> − 1 = 0</code> có hai nghiệm phân biệt <strong>đều lớn hơn 1</strong>.",
      options: [
        "m > 1",
        "m > 2",
        "m ≥ 2",
        "m < 0 hoặc m > 2"
      ],
      correctIndex: 1,
      hint: "Hai nghiệm đều lớn hơn 1 ⇔ (x₁ − 1) > 0 và (x₂ − 1) > 0 ⇔ Tổng (x₁ − 1) + (x₂ − 1) > 0 và Tích (x₁ − 1)(x₂ − 1) > 0.",
      hint2: "S − 2 > 0 ⇔ m > 1; P − S + 1 > 0 ⇔ m(m − 2) > 0 ⇔ m < 0 hoặc m > 2. Giao lại được m > 2!",
      explanation: `
        <p><strong>Lời giải chuẩn đề vào 10:</strong></p>
        <ol>
          <li><code>Δ' = m<sup>2</sup> − (m<sup>2</sup> − 1) = 1 &gt; 0</code> với mọi <code>m</code> ⇒ luôn có 2 nghiệm phân biệt.</li>
          <li>Để <code>x<sub>1</sub> &gt; 1</code> và <code>x<sub>2</sub> &gt; 1</code> ⇔ <code>(x<sub>1</sub> − 1) + (x<sub>2</sub> − 1) &gt; 0</code> và <code>(x<sub>1</sub> − 1)(x<sub>2</sub> − 1) &gt; 0</code>:
            <ul>
              <li><code>S − 2 &gt; 0 ⇔ 2m − 2 &gt; 0 ⇔ m &gt; 1</code>.</li>
              <li><code>P − S + 1 &gt; 0 ⇔ m<sup>2</sup> − 1 − 2m + 1 &gt; 0 ⇔ m(m − 2) &gt; 0 ⇔ m &lt; 0</code> hoặc <code>m &gt; 2</code>.</li>
            </ul>
          </li>
          <li>Giao điều kiện ta được: <strong><code>m &gt; 2</code></strong>.</li>
        </ol>
      `
    },
    {
      id: "ex-nc-23",
      levelId: "nang-cao",
      lessonId: "nc-4",
      type: "input",
      placeholder: "Nhập giá trị của H, ví dụ: 7",
      question:
        "<strong>(Hạ bậc nâng cao)</strong> Cho phương trình <code>x<sup>2</sup> − 3x + 1 = 0</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính <code>H = x<sub>1</sub><sup>2</sup> + 3x<sub>2</sub> − x<sub>1</sub>x<sub>2</sub></code>.",
      acceptedAnswers: ["7"],
      hint: "Dùng phương trình gốc để hạ bậc x₁² = 3x₁ − 1 rồi thay vào H!",
      hint2: "H = (3x₁ − 1) + 3x₂ − x₁x₂ = 3S − 1 − P với S = 3, P = 1.",
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = 9 − 4 = 5 &gt; 0</code>; <code>S = 3, P = 1</code>.</li>
          <li>Vì <code>x<sub>1</sub></code> là nghiệm của phương trình nên <code>x<sub>1</sub><sup>2</sup> = 3x<sub>1</sub> − 1</code>.</li>
          <li>Thay vào <code>H</code>: <code>H = (3x<sub>1</sub> − 1) + 3x<sub>2</sub> − x<sub>1</sub>x<sub>2</sub> = 3(x<sub>1</sub> + x<sub>2</sub>) − 1 − P = 3·3 − 1 − 1 = <strong>7</strong></code>.</li>
        </ol>
      `
    }
  ];

  // Nối thêm 10 câu đặc sản vào lớp 10 (45 + 10 = 55 câu)
  window.VIET_EXERCISES = (window.VIET_EXERCISES || []).concat(entranceExamExercises);

  /**
   * 8 MẪU PHẢN XẠ NHANH CỦA GIA SƯ ("NHÌN THẤY X → BẬT NGAY HƯỚNG Y")
   */
  window.VIET_TUTOR_PATTERNS = [
    {
      pattern: "Thấy √x₁ + √x₂ = k (hoặc √x₁ − √x₂)",
      trigger: "Bắt buộc kiểm tra 2 nghiệm không âm (Δ ≥ 0, S ≥ 0, P ≥ 0) trước! Sau đó bình phương hai vế ⇒ S ± 2√P = k².",
      trap: "Cẩn thận bẫy √(m²) = |m| — tuyệt đối KHÔNG tự ý viết bằng m khi chưa biết dấu của m!"
    },
    {
      pattern: "Thấy |x₁| + |x₂| = k hoặc |x₁ − x₂| = k",
      trigger: "Hai vế đều không âm ⇒ bình phương trực tiếp: (|x₁| + |x₂|)² = S² − 2P + 2|P|; còn (x₁ − x₂)² = S² − 4P.",
      trap: "Nếu P chứa m, phải xét dấu của P để phá trị tuyệt đối |P|."
    },
    {
      pattern: "Thấy x₁² + b·x₂ (không đối xứng, lệch bậc)",
      trigger: "Dùng chính phương trình gốc ax₁² + bx₁ + c = 0 để HẠ BẬC x₁² xuống bậc nhất, rồi nhóm chung hệ số để xuất hiện (x₁ + x₂) = S!",
      trap: "Đừng cố gắng tính căn Δ rồi thay trực tiếp — tính cực kỳ dài và rất dễ nhầm dấu."
    },
    {
      pattern: "Thấy hệ thức bậc nhất không đối xứng: 2x₁ + 3x₂ = k",
      trigger: "Ghép với tổng Vi-ét x₁ + x₂ = S thành hệ phương trình bậc nhất 2 ẩn ⇒ giải ra thẳng x₁, x₂ theo m, rồi thay vào tích x₁x₂ = P!",
      trap: "Sau khi tìm được m, bắt buộc kiểm tra lại điều kiện Δ ≥ 0 (hoặc Δ > 0)."
    },
    {
      pattern: "Thấy phân thức 1/(x₁ + a) + 1/(x₂ + a)",
      trigger: "Đặt điều kiện mẫu khác 0 (x₁ ≠ −a, x₂ ≠ −a) rồi quy đồng: Tử = S + 2a, Mẫu = P + aS + a².",
      trap: "Nhớ thay x = −a vào phương trình gốc khác 0 (hoặc kiểm tra P + aS + a² ≠ 0)."
    },
    {
      pattern: "Thấy yêu cầu 'hai nghiệm đều lớn hơn số α'",
      trigger: "Chuyển về 2 số dương (x₁ − α) > 0 và (x₂ − α) > 0 ⇔ Δ > 0, (x₁ − α) + (x₂ − α) > 0 và (x₁ − α)(x₂ − α) > 0.",
      trap: "Rất nhiều bạn chỉ viết S > 2α mà quên tích (x₁ − α)(x₂ − α) > 0!"
    },
    {
      pattern: "Thấy 'tìm m nguyên để biểu thức A(m) nhận giá trị nguyên'",
      trigger: "Chia tử cho mẫu để tách phần nguyên + hằng số / đa thức(m). Khi đó mẫu phải là Ước nguyên của tử hằng số!",
      trap: "Đừng quên loại các giá trị m vi phạm điều kiện Δ ≥ 0 hoặc mẫu P = 0."
    },
    {
      pattern: "Thấy 'tìm GTNN / GTLN của A(m)'",
      trigger: "Đưa A(m) về dạng k(m − m₀)² + c. Kiểm tra ngay xem m₀ có nằm trong miền Δ(m) ≥ 0 không!",
      trap: "Nếu m₀ nằm ngoài miền Δ ≥ 0 thì cực trị đạt tại điểm biên Δ = 0, KHÔNG phải tại m₀!"
    }
  ];

  /**
   * 6 BÀI "BÚT ĐỎ BẮT LỖI BÀI LÀM CỦA BẠN" (SPOT THE BUG)
   */
  window.VIET_BUG_SPOTTERS = [
    {
      id: "bug-1",
      title: "Bài làm của bạn Nam — Tìm m để x₁² + x₂² = 10",
      problem: "Cho phương trình <code>x<sup>2</sup> − 2mx + m<sup>2</sup> − m + 2 = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm thực thỏa mãn <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>.",
      lines: [
        "Dòng 1: Theo định lí Vi-ét, ta có S = x₁ + x₂ = 2m và P = x₁x₂ = m² − m + 2.",
        "Dòng 2: Ta có x₁² + x₂² = S² − 2P = 4m² − 2(m² − m + 2) = 2m² + 2m − 4.",
        "Dòng 3: Theo đề bài: 2m² + 2m − 4 = 10 ⇔ m² + m − 7 = 0? Không, thử 2m² + 2m − 14 = 0.",
        "Dòng 4: Bạn Nam kết luận nhận cả hai nghiệm của phương trình theo m mà KHÔNG tính Δ' = m − 2 ≥ 0."
      ],
      wrongLineIndex: 3,
      tutorNote: "Đây là lỗi mất 0.5 điểm kinh điển nhất! Với phương trình này, Δ' = m² − (m² − m + 2) = m − 2 ≥ 0 ⇔ m ≥ 2. Mọi giá trị m < 2 đều làm phương trình vô nghiệm thực nên BẮT BUỘC phải loại!"
    },
    {
      id: "bug-2",
      title: "Bài làm của bạn Lan — Tính tổng và tích hai nghiệm",
      problem: "Không giải phương trình, tính tổng <code>S</code> và tích <code>P</code> của <code>2x<sup>2</sup> − 5x = 3</code>.",
      lines: [
        "Dòng 1: Xác định các hệ số của phương trình: a = 2, b = −5, c = 3.",
        "Dòng 2: Tính biệt thức Δ = (−5)² − 4·2·3 = 25 − 24 = 1 > 0.",
        "Dòng 3: Phương trình có hai nghiệm phân biệt x₁, x₂.",
        "Dòng 4: Áp dụng Vi-ét: S = −b/a = 5/2 và P = c/a = 3/2."
      ],
      wrongLineIndex: 0,
      tutorNote: "Sai ngay từ Dòng 1 (kéo theo sai toàn bộ bài)! Vế phải đang là 3 chứ chưa bằng 0. Phải chuyển vế thành 2x² − 5x − 3 = 0 ⇒ c = −3, khi đó Δ = 49 > 0 và P = −3/2."
    },
    {
      id: "bug-3",
      title: "Bài làm của bạn Huy — Tìm m để có 2 nghiệm dương",
      problem: "Tìm <code>m</code> để <code>x<sup>2</sup> − 6x + m = 0</code> có hai nghiệm phân biệt cùng dương.",
      lines: [
        "Dòng 1: Phương trình có a = 1 ≠ 0, S = 6 và P = m.",
        "Dòng 2: Để phương trình có hai nghiệm cùng dương, cần S > 0 và P > 0.",
        "Dòng 3: Vì S = 6 > 0 luôn đúng, nên chỉ cần P = m > 0.",
        "Dòng 4: Kết luận: m > 0."
      ],
      wrongLineIndex: 1,
      tutorNote: "Thiếu điều kiện Δ' > 0 ở Dòng 2! Nếu m = 10 > 0 thì Δ' = 9 − 10 = −1 < 0 (vô nghiệm!). Đáp án đúng phải thêm Δ' = 9 − m > 0 ⇔ m < 9 ⇒ kết luận đúng là 0 < m < 9."
    },
    {
      id: "bug-4",
      title: "Bài làm của bạn Minh — Tính biểu thức √x₁ + √x₂",
      problem: "Cho <code>x<sup>2</sup> − 2(m + 1)x + m<sup>2</sup> = 0</code> có 2 nghiệm dương. Biến đổi <code>(√x<sub>1</sub> + √x<sub>2</sub>)<sup>2</sup></code>.",
      lines: [
        "Dòng 1: Với m > −1/2 và m ≠ 0, phương trình có hai nghiệm dương phân biệt.",
        "Dòng 2: Theo Vi-ét: x₁ + x₂ = 2(m + 1) và x₁x₂ = m².",
        "Dòng 3: Ta có (√x₁ + √x₂)² = x₁ + x₂ + 2√(x₁x₂) = 2m + 2 + 2√(m²).",
        "Dòng 4: Rút gọn ngay √(m²) = m, thu được 4m + 2."
      ],
      wrongLineIndex: 3,
      tutorNote: "Bẫy cực độc trong đề vào 10! Ở Dòng 1 ta mới có m > −1/2 và m ≠ 0, tức m vẫn có thể âm (ví dụ m = −1/4). Khi đó √(m²) = |m| = −m chứ KHÔNG phải m!"
    },
    {
      id: "bug-5",
      title: "Bài làm của bạn Chi — Chia hai vế cho nghiệm x₁",
      problem: "Cho <code>x<sup>2</sup> − 3x + m = 0</code> có hai nghiệm thỏa mãn <code>1/x<sub>1</sub> + 1/x<sub>2</sub> = 3</code>.",
      lines: [
        "Dòng 1: Điều kiện có nghiệm thực: Δ = 9 − 4m ≥ 0 ⇔ m ≤ 9/4.",
        "Dòng 2: Theo định lí Vi-ét: S = 3 và P = m.",
        "Dòng 3: Quy đồng 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = 3/m = 3 (quên đặt điều kiện m ≠ 0).",
        "Dòng 4: Giải ra m = 1 và đối chiếu thấy thỏa mãn m ≤ 9/4."
      ],
      wrongLineIndex: 2,
      tutorNote: "Dù kết quả m = 1 trùng khớp, nhưng trong phòng thi vào lớp 10, quên đặt điều kiện mẫu khác 0 (x₁ ≠ 0, x₂ ≠ 0 ⇔ P = m ≠ 0) ở Dòng 3 sẽ bị giám khảo trừ thẳng 0.25 điểm!"
    },
    {
      id: "bug-6",
      title: "Bài làm của bạn Khoa — Lập phương trình mới",
      problem: "Cho <code>x<sup>2</sup> − 5x + 2 = 0</code> có 2 nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Lập phương trình nhận <code>u = x<sub>1</sub> + 1, v = x<sub>2</sub> + 1</code> làm nghiệm.",
      lines: [
        "Dòng 1: Phương trình gốc có Δ = 17 > 0, S = 5 và P = 2.",
        "Dòng 2: Tính tổng mới S' = u + v = (x₁ + 1) + (x₂ + 1) = S + 2 = 7.",
        "Dòng 3: Tính tích mới P' = u·v = (x₁ + 1)(x₂ + 1) = x₁x₂ + 1 = 3.",
        "Dòng 4: Phương trình cần lập là t² − 7t + 3 = 0."
      ],
      wrongLineIndex: 2,
      tutorNote: "Khai triển thiếu hạng tử ở Dòng 3! (x₁ + 1)(x₂ + 1) = x₁x₂ + x₁ + x₂ + 1 = P + S + 1 = 2 + 5 + 1 = 8 (bạn Khoa bỏ quên S ở giữa). Phương trình đúng phải là t² − 7t + 8 = 0."
    }
  ];

  /**
   * 4 ĐỀ TỰ CHẤM TRÌNH BÀY TỰ LUẬN CHUẨN THANG 1.0 ĐIỂM (MỖI MỐC 0.25Đ)
   */
  window.VIET_RUBRIC_EXAMS = [
    {
      id: "rubric-1",
      source: "Mẫu đề tuyển sinh vào 10 — Hà Nội",
      problem: "Cho phương trình <code>x<sup>2</sup> − 2mx + m<sup>2</sup> − 1 = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm phân biệt <code>x<sub>1</sub>, x<sub>2</sub></code> thỏa mãn <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 10</code>.",
      rubricSteps: [
        { pts: "0.25đ", text: "Chứng minh phương trình luôn có 2 nghiệm phân biệt: Δ' = m² − (m² − 1) = 1 > 0 ∀m." },
        { pts: "0.25đ", text: "Viết đúng hệ thức Vi-ét: S = x₁ + x₂ = 2m và P = x₁x₂ = m² − 1." },
        { pts: "0.25đ", text: "Biến đổi đúng x₁² + x₂² = S² − 2P = 4m² − 2(m² − 1) = 2m² + 2 = 10." },
        { pts: "0.25đ", text: "Giải chính xác m² = 4 ⇔ m = ±2, đối chiếu điều kiện và kết luận đầy đủ cả 2 giá trị." }
      ]
    },
    {
      id: "rubric-2",
      source: "Mẫu đề tuyển sinh vào 10 — TP.HCM",
      problem: "Cho phương trình <code>x<sup>2</sup> − 5x + 3 = 0</code>. Không giải phương trình, hãy tính giá trị biểu thức <code>M = x<sub>1</sub><sup>2</sup> + 5x<sub>2</sub> − 3</code>.",
      rubricSteps: [
        { pts: "0.25đ", text: "Kiểm tra Δ = (−5)² − 4·1·3 = 13 > 0 ⇒ phương trình có 2 nghiệm phân biệt x₁, x₂." },
        { pts: "0.25đ", text: "Áp dụng định lí Vi-ét viết đúng S = x₁ + x₂ = 5 (và P = 3)." },
        { pts: "0.25đ", text: "Lập luận vì x₁ là nghiệm nên x₁² − 5x₁ + 3 = 0 ⇒ hạ bậc x₁² = 5x₁ − 3." },
        { pts: "0.25đ", text: "Thay vào M = 5(x₁ + x₂) − 6 = 5·5 − 6 = 19 và kết luận rõ ràng." }
      ]
    },
    {
      id: "rubric-3",
      source: "Mẫu đề tuyển sinh vào 10 — Dạng Căn thức",
      problem: "Cho phương trình <code>x<sup>2</sup> − 6x + m = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm dương phân biệt thỏa mãn <code>√x<sub>1</sub> + √x<sub>2</sub> = 2√2</code>.",
      rubricSteps: [
        { pts: "0.25đ", text: "Đặt đủ 3 điều kiện 2 nghiệm dương phân biệt: Δ' = 9 − m > 0, S = 6 > 0, P = m > 0 ⇔ 0 < m < 9." },
        { pts: "0.25đ", text: "Viết đúng S = 6, P = m và nhận xét cả hai vế của √x₁ + √x₂ = 2√2 đều dương." },
        { pts: "0.25đ", text: "Bình phương 2 vế: S + 2√P = 8 ⇔ 6 + 2√m = 8 ⇔ √m = 1." },
        { pts: "0.25đ", text: "Giải ra m = 1, đối chiếu thỏa mãn 0 < m < 9 và kết luận m = 1." }
      ]
    },
    {
      id: "rubric-4",
      source: "Mẫu đề tuyển sinh vào 10 — Dạng Hệ kết hợp",
      problem: "Cho phương trình <code>x<sup>2</sup> − 2x + m − 3 = 0</code>. Tìm <code>m</code> để phương trình có hai nghiệm thỏa mãn <code>2x<sub>1</sub> − x<sub>2</sub> = 7</code>.",
      rubricSteps: [
        { pts: "0.25đ", text: "Tìm đúng điều kiện có nghiệm thực: Δ' = 1 − (m − 3) = 4 − m ≥ 0 ⇔ m ≤ 4." },
        { pts: "0.25đ", text: "Lập hệ phương trình từ Vi-ét x₁ + x₂ = 2 và đề bài 2x₁ − x₂ = 7." },
        { pts: "0.25đ", text: "Giải hệ đúng ra x₁ = 3 và x₂ = −1." },
        { pts: "0.25đ", text: "Thay vào tích P = m − 3 = −3 ⇒ m = 0, đối chiếu thỏa mãn m ≤ 4 và kết luận." }
      ]
    }
  ];
})();
