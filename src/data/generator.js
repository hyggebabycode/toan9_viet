/**
 * MÁY SINH BÀI TẬP VI-ÉT VÔ HẠN (PROCEDURAL DRILL GENERATOR)
 * --------------------------------------------------------------------
 * Sinh ngẫu nhiên bài toán Vi-ét chuẩn Toán 9 theo đúng 3 cấp độ:
 * - Cơ bản: Tính S/P, Nhẩm 2 nghiệm nguyên, Nhẩm a±b+c=0, Bẫy Δ < 0
 * - Trung cấp: x₁²+x₂², (x₁−x₂)², 1/x₁+1/x₂, Tìm nghiệm còn lại, Xét dấu nghiệm
 * - Nâng cao: Tìm m theo x₁²+x₂²=k, Hạ bậc không đối xứng, Lập PT mới
 * Mọi câu hỏi đều có số đẹp, tự động kiểm tra Δ ≥ 0 và sinh lời giải từng bước!
 */

(function () {
  "use strict";

  let genCounter = 0;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function formatFracText(num, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return "0";
    const g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return String(num);
    return `${num}/${den}`;
  }

  function formatFracHtml(num, den) {
    const txt = formatFracText(num, den);
    if (!txt.includes("/")) return txt.replace("-", "−");
    const isNeg = txt.startsWith("-");
    const parts = txt.replace("-", "").split("/");
    return `${isNeg ? "−" : ""}<span class="frac"><span class="num">${parts[0]}</span><span class="den">${parts[1]}</span></span>`;
  }

  function formatSigned(n) {
    return n < 0 ? `−${Math.abs(n)}` : String(n);
  }

  // Tạo chuỗi HTML đẹp cho ax² + bx + c = 0
  function formatQuadHtml(a, b, c, varName = "x") {
    let s = "";
    if (a === 1) s += `${varName}<sup>2</sup>`;
    else if (a === -1) s += `−${varName}<sup>2</sup>`;
    else s += `${formatSigned(a)}${varName}<sup>2</sup>`;

    if (b !== 0) {
      const sign = b > 0 ? " + " : " − ";
      const absB = Math.abs(b);
      s += `${sign}${absB === 1 ? "" : absB}${varName}`;
    }

    if (c !== 0) {
      const sign = c > 0 ? " + " : " − ";
      s += `${sign}${Math.abs(c)}`;
    }
    return `${s} = 0`;
  }

  function nextId(levelId) {
    genCounter += 1;
    return `gen-${levelId}-${Date.now()}-${genCounter}`;
  }

  // ---------------- CƠ BẢN ----------------
  function genCoBanSumOrProd() {
    const a = pick([1, 2, 3, 4]);
    let b = pick([-9, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 9]);
    let c = pick([-6, -5, -4, -3, -2, -1, 1, 2]);
    // Đảm bảo Δ > 0
    if (b * b - 4 * a * c <= 0) c = -Math.abs(c);
    const delta = b * b - 4 * a * c;
    const askSum = Math.random() < 0.5;
    const eq = formatQuadHtml(a, b, c);

    if (askSum) {
      const ans = formatFracText(-b, a);
      const ansHtml = formatFracHtml(-b, a);
      return {
        id: nextId("co-ban"),
        levelId: "co-ban",
        lessonId: "cb-2",
        isGenerated: true,
        type: "input",
        placeholder: "Nhập tổng S (số nguyên hoặc phân số a/b)",
        question: `<strong>[Đề sinh tự động]</strong> Cho phương trình <code>${eq}</code>. Tính tổng hai nghiệm <code>S = x<sub>1</sub> + x<sub>2</sub></code>.`,
        acceptedAnswers: [ans, `S=${ans}`],
        hint: `Xác định a = ${a}, b = ${formatSigned(b)}, c = ${formatSigned(c)} và kiểm tra Δ ≥ 0 trước.`,
        hint2: `Dùng công thức S = −b/a = −(${formatSigned(b)}) / ${a}.`,
        explanation: `
          <p><strong>Lời giải từng bước:</strong></p>
          <ol>
            <li>Hệ số: <code>a = ${a}, b = ${formatSigned(b)}, c = ${formatSigned(c)}</code>.</li>
            <li>Kiểm tra <code>Δ = (${formatSigned(b)})<sup>2</sup> − 4·${a}·(${formatSigned(c)}) = ${delta} &gt; 0</code> ⇒ phương trình có hai nghiệm thực phân biệt.</li>
            <li>Theo định lí Vi-ét: <code>S = −b/a = <strong>${ansHtml}</strong></code>.</li>
          </ol>
        `
      };
    } else {
      const ans = formatFracText(c, a);
      const ansHtml = formatFracHtml(c, a);
      return {
        id: nextId("co-ban"),
        levelId: "co-ban",
        lessonId: "cb-2",
        isGenerated: true,
        type: "input",
        placeholder: "Nhập tích P (số nguyên hoặc phân số a/b)",
        question: `<strong>[Đề sinh tự động]</strong> Cho phương trình <code>${eq}</code>. Tính tích hai nghiệm <code>P = x<sub>1</sub>x<sub>2</sub></code>.`,
        acceptedAnswers: [ans, `P=${ans}`],
        hint: `Xác định a = ${a}, b = ${formatSigned(b)}, c = ${formatSigned(c)} và kiểm tra Δ ≥ 0 trước.`,
        hint2: `Dùng công thức P = c/a = ${formatSigned(c)} / ${a} (giữ nguyên dấu c).`,
        explanation: `
          <p><strong>Lời giải từng bước:</strong></p>
          <ol>
            <li>Hệ số: <code>a = ${a}, b = ${formatSigned(b)}, c = ${formatSigned(c)}</code>.</li>
            <li>Kiểm tra <code>Δ = ${delta} &gt; 0</code> ⇒ phương trình có hai nghiệm thực phân biệt.</li>
            <li>Theo định lí Vi-ét: <code>P = c/a = <strong>${ansHtml}</strong></code>.</li>
          </ol>
        `
      };
    }
  }

  function genCoBanMentalRoots() {
    let r1 = randInt(-7, 8);
    let r2 = randInt(-7, 8);
    if (r1 === 0) r1 = 2;
    if (r2 === 0 || r2 === r1) r2 = r1 === 3 ? -2 : 3;
    const S = r1 + r2;
    const P = r1 * r2;
    const eq = formatQuadHtml(1, -S, P);
    return {
      id: nextId("co-ban"),
      levelId: "co-ban",
      lessonId: "cb-3",
      isGenerated: true,
      type: "input",
      answerMode: "unordered-pair",
      placeholder: "Nhập 2 nghiệm cách nhau bởi dấu phẩy, ví dụ: 2, -5",
      question: `<strong>[Đề sinh tự động]</strong> Dùng hệ thức Vi-ét để nhẩm hai nghiệm nguyên của phương trình <code>${eq}</code>.`,
      acceptedAnswers: [`${r1}, ${r2}`],
      hint: `Tìm tổng S = ${formatSigned(S)} và tích P = ${formatSigned(P)}.`,
      hint2: `Hãy tìm hai số nguyên cộng lại bằng ${formatSigned(S)} và nhân lại bằng ${formatSigned(P)}.`,
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Theo Vi-ét: <code>S = ${formatSigned(S)}</code> và <code>P = ${formatSigned(P)}</code>.</li>
          <li>Ta thấy <code>${formatSigned(r1)} + (${formatSigned(r2)}) = ${formatSigned(S)}</code> và <code>${formatSigned(r1)} · (${formatSigned(r2)}) = ${formatSigned(P)}</code>.</li>
          <li>Vậy hai nghiệm của phương trình là <strong><code>${formatSigned(r1)}</code> và <code>${formatSigned(r2)}</code></strong>.</li>
        </ol>
      `
    };
  }

  function genCoBanTrapDelta() {
    const b = pick([-4, -2, 2, 4, 6]);
    const minC = Math.floor((b * b) / 4) + randInt(1, 5);
    const eq = formatQuadHtml(1, b, minC);
    const delta = b * b - 4 * minC;
    return {
      id: nextId("co-ban"),
      levelId: "co-ban",
      lessonId: "cb-1",
      isGenerated: true,
      type: "true-false",
      trapTag: "Bẫy Δ < 0 (sinh tự động)",
      question: `<strong>[Đề sinh tự động]</strong> Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Phương trình <code>${eq}</code> có tổng hai nghiệm thực là <code>S = ${formatSigned(-b)}</code> và tích là <code>P = ${minC}</code>.”</em>`,
      correctBool: false,
      hint: "Đừng vội đọc −b/a và c/a! Hãy kiểm tra Δ = b² − 4ac trước.",
      hint2: `Tính Δ = (${formatSigned(b)})² − 4·1·${minC} = ${delta}.`,
      explanation: `
        <p><strong>Đáp án: SAI!</strong></p>
        <p>Vì <code>Δ = (${formatSigned(b)})<sup>2</sup> − 4·1·${minC} = ${delta} &lt; 0</code> nên phương trình <strong>vô nghiệm thực</strong>, không thể áp dụng Vi-ét cho nghiệm thực!</p>
      `
    };
  }

  // ---------------- TRUNG CẤP ----------------
  function genTrungCapSymSquare() {
    const S = pick([-7, -6, -5, -4, -3, 3, 4, 5, 6, 7]);
    const maxP = Math.floor((S * S - 1) / 4);
    const P = randInt(-5, Math.min(5, maxP));
    const finalP = P === 0 ? -2 : P;
    const eq = formatQuadHtml(1, -S, finalP);
    const delta = S * S - 4 * finalP;
    const askDiff = Math.random() < 0.45;

    if (!askDiff) {
      const val = S * S - 2 * finalP;
      return {
        id: nextId("trung-cap"),
        levelId: "trung-cap",
        lessonId: "tc-1",
        isGenerated: true,
        type: "input",
        placeholder: "Nhập giá trị số nguyên",
        question: `<strong>[Đề sinh tự động]</strong> Cho phương trình <code>${eq}</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Không giải phương trình, tính <code>A = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup></code>.`,
        acceptedAnswers: [String(val)],
        hint: "Biến đổi x₁² + x₂² = S² − 2P.",
        hint2: `S = ${formatSigned(S)}, P = ${formatSigned(finalP)} ⇒ A = (${formatSigned(S)})² − 2·(${formatSigned(finalP)}).`,
        explanation: `
          <p><strong>Lời giải từng bước:</strong></p>
          <ol>
            <li><code>Δ = ${delta} &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.</li>
            <li>Theo Vi-ét: <code>S = ${formatSigned(S)}</code>, <code>P = ${formatSigned(finalP)}</code>.</li>
            <li><code>A = S<sup>2</sup> − 2P = ${S * S} − 2·(${formatSigned(finalP)}) = <strong>${val}</strong></code>.</li>
          </ol>
        `
      };
    } else {
      const val = S * S - 4 * finalP;
      return {
        id: nextId("trung-cap"),
        levelId: "trung-cap",
        lessonId: "tc-1",
        isGenerated: true,
        type: "input",
        placeholder: "Nhập giá trị số nguyên",
        question: `<strong>[Đề sinh tự động]</strong> Cho phương trình <code>${eq}</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính <code>B = (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup></code>.`,
        acceptedAnswers: [String(val)],
        hint: "Dùng công thức (x₁ − x₂)² = S² − 4P.",
        hint2: `S = ${formatSigned(S)}, P = ${formatSigned(finalP)} ⇒ B = (${formatSigned(S)})² − 4·(${formatSigned(finalP)}).`,
        explanation: `
          <p><strong>Lời giải từng bước:</strong></p>
          <ol>
            <li><code>Δ = ${delta} &gt; 0</code> ⇒ có hai nghiệm thực phân biệt.</li>
            <li>Theo Vi-ét: <code>S = ${formatSigned(S)}</code>, <code>P = ${formatSigned(finalP)}</code>.</li>
            <li><code>B = (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> = S<sup>2</sup> − 4P = ${S * S} − 4·(${formatSigned(finalP)}) = <strong>${val}</strong></code>.</li>
          </ol>
        `
      };
    }
  }

  function genTrungCapReciprocal() {
    const S = pick([-9, -7, -5, -4, 4, 5, 7, 9]);
    const P = pick([-4, -3, -2, 2, 3]);
    const eq = formatQuadHtml(1, -S, P);
    const delta = S * S - 4 * P;
    const ans = formatFracText(S, P);
    const ansHtml = formatFracHtml(S, P);
    return {
      id: nextId("trung-cap"),
      levelId: "trung-cap",
      lessonId: "tc-1",
      isGenerated: true,
      type: "input",
      placeholder: "Nhập kết quả (phân số tối giản a/b hoặc số nguyên)",
      question: `<strong>[Đề sinh tự động]</strong> Cho phương trình <code>${eq}</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính <code>C = <span class="frac"><span class="num">1</span><span class="den">x<sub>1</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den">x<sub>2</sub></span></span></code>.`,
      acceptedAnswers: [ans],
      hint: "Quy đồng mẫu số để đưa về S/P (nhớ kiểm tra P ≠ 0).",
      hint2: `S = ${formatSigned(S)}, P = ${formatSigned(P)} ≠ 0 ⇒ C = S/P.`,
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ = ${delta} &gt; 0</code>; <code>S = ${formatSigned(S)}</code>, <code>P = ${formatSigned(P)} ≠ 0</code> (nên <code>x<sub>1</sub>, x<sub>2</sub> ≠ 0</code>).</li>
          <li><code>C = <span class="frac"><span class="num">x<sub>1</sub> + x<sub>2</sub></span><span class="den">x<sub>1</sub>x<sub>2</sub></span></span> = <span class="frac"><span class="num">S</span><span class="den">P</span></span> = <strong>${ansHtml}</strong></code>.</li>
        </ol>
      `
    };
  }

  function genTrungCapOtherRoot() {
    const r1 = pick([-4, -3, -2, 2, 3, 4, 5]);
    let r2 = pick([-6, -5, -1, 1, 2, 4, 6]);
    if (r2 === r1) r2 = -r1;
    const S = r1 + r2;
    const P = r1 * r2;
    const eq = formatQuadHtml(1, -S, P);
    return {
      id: nextId("trung-cap"),
      levelId: "trung-cap",
      lessonId: "tc-4",
      isGenerated: true,
      type: "input",
      placeholder: "Nhập nghiệm còn lại x₂",
      question: `<strong>[Đề sinh tự động]</strong> Biết phương trình <code>${eq}</code> có một nghiệm là <code>x<sub>1</sub> = ${formatSigned(r1)}</code>. Dùng hệ thức Vi-ét tìm nghiệm còn lại <code>x<sub>2</sub></code>.`,
      acceptedAnswers: [String(r2), `x2=${r2}`],
      hint: `Dùng công thức x₂ = S − x₁ (hoặc x₂ = P / x₁ vì x₁ ≠ 0).`,
      hint2: `S = ${formatSigned(S)} ⇒ x₂ = ${formatSigned(S)} − (${formatSigned(r1)}).`,
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Theo Vi-ét: <code>S = x<sub>1</sub> + x<sub>2</sub> = ${formatSigned(S)}</code>.</li>
          <li>Suy ra <code>x<sub>2</sub> = S − x<sub>1</sub> = ${formatSigned(S)} − (${formatSigned(r1)}) = <strong>${formatSigned(r2)}</strong></code>.</li>
          <li>Kiểm tra lại bằng tích: <code>${formatSigned(r1)} · (${formatSigned(r2)}) = ${formatSigned(P)} = P</code> (chính xác!).</li>
        </ol>
      `
    };
  }

  // ---------------- NÂNG CAO ----------------
  function genNangCaoAsymReduce() {
    // x² - Sx + P = 0 => tính M = x₁² + S·x₂ + k
    // Vì x₁² = S·x₁ - P nên M = S(x₁ + x₂) - P + k = S² - P + k
    const S = pick([3, 4, 5, 6, 7]);
    const P = pick([-3, -2, -1, 1, 2]);
    const k = pick([-4, -2, 1, 3, 5]);
    const eq = formatQuadHtml(1, -S, P);
    const delta = S * S - 4 * P;
    const val = S * S - P + k;
    const kStr = k > 0 ? ` + ${k}` : ` − ${Math.abs(k)}`;
    return {
      id: nextId("nang-cao"),
      levelId: "nang-cao",
      lessonId: "nc-4",
      isGenerated: true,
      type: "input",
      placeholder: "Nhập giá trị của M",
      question: `<strong>[Đề sinh tự động — Hạ bậc không đối xứng]</strong> Cho phương trình <code>${eq}</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Tính <code>M = x<sub>1</sub><sup>2</sup> + ${S}x<sub>2</sub>${kStr}</code>.`,
      acceptedAnswers: [String(val)],
      hint: `Vì x₁ là nghiệm của phương trình gốc, hãy rút x₁² theo x₁ rồi thay vào M!`,
      hint2: `x₁² = ${S}x₁ − (${formatSigned(P)}). Thay vào M sẽ nhóm được ${S}(x₁ + x₂) = ${S}·S!`,
      explanation: `
        <p><strong>Lời giải bằng kỹ thuật hạ bậc:</strong></p>
        <ol>
          <li><code>Δ = ${delta} &gt; 0</code> ⇒ có hai nghiệm phân biệt với <code>S = x<sub>1</sub> + x<sub>2</sub> = ${S}</code>.</li>
          <li>Vì <code>x<sub>1</sub></code> là nghiệm nên <code>x<sub>1</sub><sup>2</sup> = ${S}x<sub>1</sub> − (${formatSigned(P)})</code>.</li>
          <li>Thay vào <code>M</code>: <code>M = ${S}(x<sub>1</sub> + x<sub>2</sub>) − (${formatSigned(P)})${kStr} = ${S}·${S} − (${formatSigned(P)})${kStr} = <strong>${val}</strong></code>.</li>
        </ol>
      `
    };
  }

  function genNangCaoParamSumSq() {
    // x² - 2mx + m² - d² = 0 => Δ' = d² > 0 ∀m!
    // S = 2m, P = m² - d² => x₁² + x₂² = S² - 2P = 2m² + 2d²
    const d = pick([1, 2, 3]);
    const mAns = pick([1, 2, 3, 4]);
    const target = 2 * mAns * mAns + 2 * d * d;
    return {
      id: nextId("nang-cao"),
      levelId: "nang-cao",
      lessonId: "nc-2",
      isGenerated: true,
      type: "input",
      placeholder: "Nhập giá trị dương của m",
      question: `<strong>[Đề sinh tự động — Tham số m]</strong> Cho phương trình <code>x<sup>2</sup> − 2mx + m<sup>2</sup> − ${d * d} = 0</code>. Tìm <strong>giá trị dương</strong> của <code>m</code> để <code>x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = ${target}</code>.`,
      acceptedAnswers: [String(mAns), `m=${mAns}`],
      hint: `Tính Δ' trước (rút gọn rất đẹp!), sau đó thay S = 2m, P = m² − ${d * d} vào S² − 2P = ${target}.`,
      hint2: `Δ' = ${d * d} > 0 ∀m. S² − 2P = 2m² + ${2 * d * d} = ${target} ⇒ m² = ${mAns * mAns}.`,
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li><code>Δ' = m<sup>2</sup> − (m<sup>2</sup> − ${d * d}) = ${d * d} &gt; 0</code> với mọi <code>m</code> ⇒ luôn có hai nghiệm phân biệt.</li>
          <li>Theo Vi-ét: <code>S = 2m</code>, <code>P = m<sup>2</sup> − ${d * d}</code>.</li>
          <li><code>S<sup>2</sup> − 2P = ${target} ⇔ 4m<sup>2</sup> − 2(m<sup>2</sup> − ${d * d}) = ${target} ⇔ 2m<sup>2</sup> = ${2 * mAns * mAns} ⇔ m = ±${mAns}</code>.</li>
          <li>Chọn giá trị dương: <strong><code>m = ${mAns}</code></strong>.</li>
        </ol>
      `
    };
  }

  function genNangCaoNewEq() {
    const S = pick([3, 4, 5, 6]);
    const P = pick([-3, -2, 1, 2]);
    const k = pick([1, 2]);
    const eq = formatQuadHtml(1, -S, P);
    const S2 = S + 2 * k;
    const P2 = P + k * S + k * k;
    const ansEq = formatQuadHtml(1, -S2, P2, "t");
    const wrong1 = formatQuadHtml(1, S2, P2, "t");
    const wrong2 = formatQuadHtml(1, -(S + k), P + k, "t");
    const wrong3 = formatQuadHtml(1, -S2, P + k * k, "t");
    const rawOpts = [ansEq, wrong1, wrong2, wrong3].map((x) => x.replace(/<sup>2<\/sup>/g, "²"));
    // Xáo trộn vị trí đáp án đúng
    const indices = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const options = indices.map((i) => rawOpts[i]);
    const correctIndex = indices.indexOf(0);

    return {
      id: nextId("nang-cao"),
      levelId: "nang-cao",
      lessonId: "nc-3",
      isGenerated: true,
      type: "mcq",
      question: `<strong>[Đề sinh tự động — Lập PT mới]</strong> Cho <code>${eq}</code> có hai nghiệm <code>x<sub>1</sub>, x<sub>2</sub></code>. Phương trình bậc hai ẩn <code>t</code> nhận <code>u = x<sub>1</sub> + ${k}</code> và <code>v = x<sub>2</sub> + ${k}</code> làm nghiệm là:`,
      options,
      correctIndex,
      hint: `Tính S' = S + ${2 * k} và P' = (x₁ + ${k})(x₂ + ${k}) = P + ${k}S + ${k * k}.`,
      hint2: `S = ${S}, P = ${formatSigned(P)} ⇒ S' = ${S2}, P' = ${formatSigned(P2)} ⇒ t² − S't + P' = 0.`,
      explanation: `
        <p><strong>Lời giải từng bước:</strong></p>
        <ol>
          <li>Phương trình gốc có <code>Δ = ${S * S - 4 * P} &gt; 0</code>, <code>S = ${S}</code>, <code>P = ${formatSigned(P)}</code>.</li>
          <li><code>S' = u + v = S + ${2 * k} = ${S2}</code>.</li>
          <li><code>P' = u·v = P + ${k}S + ${k * k} = ${formatSigned(P)} + ${k * S} + ${k * k} = ${formatSigned(P2)}</code>.</li>
          <li>Vậy phương trình cần lập là: <strong><code>${ansEq}</code></strong>.</li>
        </ol>
      `
    };
  }

  window.VIET_GENERATOR = {
    generateOne(levelId) {
      if (levelId === "co-ban") {
        return pick([genCoBanSumOrProd, genCoBanMentalRoots, genCoBanTrapDelta])();
      }
      if (levelId === "trung-cap") {
        return pick([genTrungCapSymSquare, genTrungCapReciprocal, genTrungCapOtherRoot])();
      }
      return pick([genNangCaoAsymReduce, genNangCaoParamSumSq, genNangCaoNewEq])();
    },
    generateBatch(levelId, count = 3) {
      const result = [];
      for (let i = 0; i < count; i++) {
        result.push(this.generateOne(levelId));
      }
      return result;
    }
  };
})();
