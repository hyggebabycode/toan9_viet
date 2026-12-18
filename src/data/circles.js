/**
 * CHUYÊN ĐỀ HÌNH HỌC TOÁN 9: ĐƯỜNG TRÒN NỘI TIẾP & ĐƯỜNG TRÒN NGOẠI TIẾP
 * ----------------------------------------------------------------------
 * Gồm:
 * - 4 bài học trọng tâm chuẩn SGK Toán 9 & ôn thi vào lớp 10
 * - 12 bài tập tương tác đa dạng (Trắc nghiệm, Điền đáp án, Bẫy Đúng/Sai)
 */

(function () {
  "use strict";

  window.GEO_CIRCLE_LESSONS = [
    {
      id: "geo-l1",
      title: "1. Đường tròn ngoại tiếp tam giác (Tâm O, bán kính R)",
      tag: "Trọng tâm",
      summary: "Đường tròn đi qua cả 3 đỉnh của tam giác. Tâm O là giao điểm 3 đường trung trực.",
      points: [
        "<strong>Định nghĩa:</strong> Đường tròn đi qua ba đỉnh <code>A, B, C</code> của tam giác gọi là <strong>đường tròn ngoại tiếp</strong> tam giác <code>ABC</code>.",
        "<strong>Xác định tâm <code>O</code>:</strong> Là giao điểm <strong>3 đường trung trực</strong> của tam giác (chỉ cần vẽ 2 đường trung trực cắt nhau). Bán kính <code>R = OA = OB = OC</code>.",
        "<strong>Vị trí tâm <code>O</code> (rất hay hỏi trắc nghiệm!):</strong><br>• Tam giác <strong>nhọn</strong>: <code>O</code> nằm <em>bên trong</em> tam giác.<br>• Tam giác <strong>vuông</strong>: <code>O</code> là <em>trung điểm cạnh huyền</em>, <code>R = c / 2</code>.<br>• Tam giác <strong>tù</strong>: <code>O</code> nằm <em>bên ngoài</em> tam giác.",
        "<strong>Công thức đặc biệt:</strong> Tam giác đều cạnh <code>a</code> có <code>R = <span class='frac'><span class='num'>a√3</span><span class='den'>3</span></span></code>. Tam giác bất kỳ: <code>R = <span class='frac'><span class='num'>abc</span><span class='den'>4S</span></span></code>."
      ],
      tutorTip: "Mẹo nhớ không bao giờ nhầm của gia sư: <strong>Ngoại — Trung trực</strong> (đi qua 3 đỉnh bên ngoài nên cách đều 3 đỉnh → thuộc đường trung trực!)."
    },
    {
      id: "geo-l2",
      title: "2. Đường tròn nội tiếp tam giác (Tâm I, bán kính r)",
      tag: "Trọng tâm",
      summary: "Đường tròn tiếp xúc với cả 3 cạnh của tam giác. Tâm I là giao điểm 3 đường phân giác trong.",
      points: [
        "<strong>Định nghĩa:</strong> Đường tròn <strong>tiếp xúc với cả 3 cạnh</strong> của tam giác gọi là <strong>đường tròn nội tiếp</strong> tam giác.",
        "<strong>Xác định tâm <code>I</code>:</strong> Là giao điểm <strong>3 đường phân giác trong</strong> của tam giác. Bán kính <code>r</code> là khoảng cách vuông góc từ <code>I</code> đến mỗi cạnh.",
        "<strong>Vị trí tâm <code>I</code>:</strong> Luôn nằm <strong>bên trong</strong> mọi tam giác (dù nhọn, vuông hay tù!).",
        "<strong>Công thức tính nhanh <code>r</code>:</strong><br>• Mọi tam giác: <code>S = p·r ⇒ r = <span class='frac'><span class='num'>S</span><span class='den'>p</span></span></code> (với <code>p = (a+b+c)/2</code> là nửa chu vi).<br>• Tam giác vuông (cạnh góc vuông <code>a, b</code>, huyền <code>c</code>): <code>r = <span class='frac'><span class='num'>a + b − c</span><span class='den'>2</span></span></code>.<br>• Tam giác đều cạnh <code>a</code>: <code>r = <span class='frac'><span class='num'>a√3</span><span class='den'>6</span></span> = <span class='frac'><span class='num'>R</span><span class='den'>2</span></span></code>."
      ],
      tutorTip: "Mẹo nhớ: <strong>Nội — Phân giác</strong> (cách đều 3 cạnh bên trong → thuộc tia phân giác!). Riêng tam giác đều thì tâm <code>O ≡ I</code> và luôn có <code>R = 2r</code>!"
    },
    {
      id: "geo-l3",
      title: "3. Tứ giác nội tiếp đường tròn (Xương sống đề Hình vào 10)",
      tag: "Ôn thi vào 10",
      summary: "4 đỉnh cùng thuộc một đường tròn. 90% câu a bài Hình thi vào lớp 10 kiểm tra kiến thức này!",
      points: [
        "<strong>Định lí cốt lõi:</strong> Trong một tứ giác nội tiếp, <strong>tổng số đo hai góc đối diện bằng 180°</strong>: <code>∠A + ∠C = 180°</code> và <code>∠B + ∠D = 180°</code>.",
        "<strong>4 dấu hiệu nhận biết hay dùng nhất trong đề vào 10:</strong><br>1. Tổng hai góc đối bằng <code>180°</code> (đặc biệt: hai góc đối cùng bằng <code>90°</code>!).<br>2. Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới một góc bằng nhau (vd: <code>∠BAC = ∠BDC</code>).<br>3. Góc ngoài tại một đỉnh bằng góc trong tại đỉnh đối diện.<br>4. Bốn đỉnh cùng cách đều một điểm cố định <code>O</code>.",
        "<strong>Các tứ giác đặc biệt:</strong><br>• <strong>Luôn nội tiếp:</strong> Hình chữ nhật, hình vuông, hình thang cân.<br>• <strong>KHÔNG chắc chắn nội tiếp:</strong> Hình bình hành, hình thoi (chỉ nội tiếp khi là hình chữ nhật / hình vuông)."
      ],
      tutorTip: "Kinh nghiệm gia sư chấm bài vào 10: Khi chứng minh tứ giác nội tiếp có 2 góc 90°, hãy nhìn ngay xem 2 góc vuông đó <strong>đối nhau</strong> (dùng tổng 180°) hay <strong>kề nhau cùng nhìn 1 cạnh</strong> (dùng quỹ tích cung chứa góc 90° / trung điểm cạnh huyền)!"
    },
    {
      id: "geo-l4",
      title: "4. Đa giác đều với Đường tròn nội tiếp & ngoại tiếp",
      tag: "Mở rộng",
      summary: "Mọi đa giác đều đều có duy nhất một đường tròn ngoại tiếp và một đường tròn nội tiếp đồng tâm.",
      points: [
        "<strong>Tam giác đều cạnh <code>a</code>:</strong> <code>R = <span class='frac'><span class='num'>a√3</span><span class='den'>3</span></span></code>, &nbsp;<code>r = <span class='frac'><span class='num'>a√3</span><span class='den'>6</span></span></code>.",
        "<strong>Hình vuông cạnh <code>a</code>:</strong> Đường chéo <code>d = a√2</code> ⇒ <code>R = <span class='frac'><span class='num'>a√2</span><span class='den'>2</span></span></code>, &nbsp;<code>r = <span class='frac'><span class='num'>a</span><span class='den'>2</span></span></code>.",
        "<strong>Lục giác đều cạnh <code>a</code>:</strong> Gồm 6 tam giác đều ghép lại ⇒ <code>R = a</code>, &nbsp;<code>r = <span class='frac'><span class='num'>a√3</span><span class='den'>2</span></span></code>."
      ],
      tutorTip: "Nhìn hình vuông rất dễ nhớ: cạnh bằng đường kính đường tròn nội tiếp (<code>2r = a</code>), còn đường chéo bằng đường kính đường tròn ngoại tiếp (<code>2R = a√2</code>)!"
    }
  ];

  window.GEO_CIRCLE_EXERCISES = [
    {
      id: "geo-1",
      type: "mcq",
      tag: "Ngoại tiếp",
      question: "Tâm đường tròn <strong>ngoại tiếp</strong> một tam giác là giao điểm của ba đường nào?",
      options: [
        "Ba đường phân giác trong",
        "Ba đường trung trực",
        "Ba đường trung tuyến",
        "Ba đường cao"
      ],
      correctIndex: 1,
      hint: "Tâm ngoại tiếp cách đều 3 đỉnh A, B, C — điểm cách đều hai đầu mút đoạn thẳng nằm trên đường nào?",
      explanation: "Mọi điểm nằm trên đường trung trực của đoạn thẳng đều cách đều hai đầu mút. Do đó giao điểm <strong>ba đường trung trực</strong> cách đều 3 đỉnh và là tâm đường tròn ngoại tiếp."
    },
    {
      id: "geo-2",
      type: "mcq",
      tag: "Nội tiếp",
      question: "Tâm đường tròn <strong>nội tiếp</strong> một tam giác là giao điểm của ba đường nào?",
      options: [
        "Ba đường phân giác trong",
        "Ba đường trung trực",
        "Ba đường trung tuyến",
        "Ba đường cao"
      ],
      correctIndex: 0,
      hint: "Tâm nội tiếp cách đều 3 cạnh của tam giác — tập hợp các điểm cách đều hai cạnh của một góc là đường nào?",
      explanation: "Điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc đó. Vì vậy giao điểm <strong>ba đường phân giác trong</strong> là tâm đường tròn nội tiếp."
    },
    {
      id: "geo-3",
      type: "input",
      tag: "Tam giác vuông",
      placeholder: "Nhập bán kính R (cm), ví dụ: 5",
      question: "Cho tam giác vuông có hai cạnh góc vuông dài <code>6 cm</code> và <code>8 cm</code>. Tính bán kính đường tròn <strong>ngoại tiếp</strong> <code>R</code> (cm).",
      acceptedAnswers: ["5", "5cm", "R=5"],
      hint: "Dùng định lí Pytago tính cạnh huyền c trước, sau đó dùng R = c / 2.",
      explanation: "Cạnh huyền <code>c = √(6<sup>2</sup> + 8<sup>2</sup>) = √100 = 10 cm</code>. Tâm ngoại tiếp tam giác vuông là trung điểm cạnh huyền nên <code>R = 10 / 2 = <strong>5 cm</strong></code>."
    },
    {
      id: "geo-4",
      type: "input",
      tag: "Tam giác vuông",
      placeholder: "Nhập bán kính r (cm), ví dụ: 2",
      question: "Cho tam giác vuông có ba cạnh dài <code>6 cm, 8 cm, 10 cm</code>. Tính bán kính đường tròn <strong>nội tiếp</strong> <code>r</code> (cm).",
      acceptedAnswers: ["2", "2cm", "r=2"],
      hint: "Dùng công thức r = S / p (hoặc công thức nhanh cho tam giác vuông: r = (a + b − c) / 2).",
      explanation: "Ta có diện tích <code>S = (6·8)/2 = 24 cm<sup>2</sup></code>, nửa chu vi <code>p = (6 + 8 + 10)/2 = 12 cm</code> ⇒ <code>r = S/p = 24/12 = <strong>2 cm</strong></code> (hoặc <code>r = (6 + 8 − 10)/2 = 2 cm</code>)."
    },
    {
      id: "geo-5",
      type: "true-false",
      tag: "Bẫy vị trí tâm",
      question: "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Tâm đường tròn ngoại tiếp của một tam giác tù luôn nằm ở <strong>bên ngoài</strong> tam giác đó.”</em>",
      correctBool: true,
      hint: "Hãy thử bấm nút 'Tam giác tù' trong Phòng thí nghiệm SVG ở trên để nhìn trực tiếp vị trí tâm O!",
      explanation: "<strong>ĐÚNG!</strong> Với tam giác tù, góc tù chắn cung lớn hơn 180°, nên tâm đường tròn ngoại tiếp <code>O</code> luôn nằm ở bên ngoài tam giác (phía đối diện góc tù)."
    },
    {
      id: "geo-6",
      type: "true-false",
      tag: "Bẫy vị trí tâm",
      question: "Nhận định sau <strong>Đúng</strong> hay <strong>Sai</strong>?<br><em>“Tâm đường tròn nội tiếp của một tam giác tù nằm ở <strong>bên ngoài</strong> tam giác đó.”</em>",
      correctBool: false,
      hint: "Đường tròn nội tiếp nằm gọn bên trong tam giác và tiếp xúc 3 cạnh — vậy tâm của nó có thể ra ngoài được không?",
      explanation: "<strong>SAI!</strong> Đường tròn nội tiếp luôn nằm trọn bên trong tam giác nên tâm <code>I</code> (giao 3 phân giác trong) <strong>luôn nằm bên trong</strong> mọi tam giác (nhọn, vuông hay tù)."
    },
    {
      id: "geo-7",
      type: "mcq",
      tag: "Tam giác đều",
      question: "Cho tam giác đều cạnh <code>a = 6 cm</code>. Bán kính đường tròn ngoại tiếp <code>R</code> và nội tiếp <code>r</code> lần lượt là:",
      options: [
        "R = 2√3 cm và r = √3 cm",
        "R = 3√3 cm và r = √3 cm",
        "R = √3 cm và r = 2√3 cm",
        "R = 3 cm và r = 1,5 cm"
      ],
      correctIndex: 0,
      hint: "Tam giác đều cạnh a có R = a√3 / 3 và r = a√3 / 6 = R / 2.",
      explanation: "Với <code>a = 6</code>: <code>R = 6√3 / 3 = <strong>2√3 cm</strong></code> và <code>r = R / 2 = <strong>√3 cm</strong></code>."
    },
    {
      id: "geo-8",
      type: "mcq",
      tag: "Hình vuông",
      question: "Cho hình vuông cạnh <code>a = 4 cm</code>. Bán kính đường tròn nội tiếp <code>r</code> và ngoại tiếp <code>R</code> lần lượt là:",
      options: [
        "r = 4 cm và R = 4√2 cm",
        "r = 2 cm và R = 2√2 cm",
        "r = 2√2 cm và R = 2 cm",
        "r = 2 cm và R = 4 cm"
      ],
      correctIndex: 1,
      hint: "Đường kính nội tiếp bằng cạnh hình vuông (2r = a); đường kính ngoại tiếp bằng đường chéo (2R = a√2).",
      explanation: "Ta có <code>r = a/2 = 4/2 = <strong>2 cm</strong></code> và <code>R = (a√2)/2 = <strong>2√2 cm</strong></code>."
    },
    {
      id: "geo-9",
      type: "mcq",
      tag: "Tứ giác nội tiếp",
      question: "Trong các tứ giác dưới đây, hình nào <strong>KHÔNG</strong> nội tiếp được đường tròn?",
      options: [
        "Hình chữ nhật",
        "Hình thang cân",
        "Hình thoi có một góc bằng 60°",
        "Hình vuông"
      ],
      correctIndex: 2,
      hint: "Kiểm tra xem tổng hai góc đối diện của từng hình có bằng 180° hay không!",
      explanation: "Hình thoi có một góc 60° thì hai góc đối diện cùng bằng 60° ⇒ tổng <code>60° + 60° = 120° ≠ 180°</code> nên <strong>không nội tiếp được đường tròn</strong>."
    },
    {
      id: "geo-10",
      type: "input",
      tag: "Tứ giác nội tiếp",
      placeholder: "Nhập số đo góc C (độ), ví dụ: 105",
      question: "Cho tứ giác <code>ABCD</code> nội tiếp đường tròn <code>(O)</code>, biết <code>∠A = 75°</code>. Tính số đo góc <code>∠C</code> (độ).",
      acceptedAnswers: ["105", "105°"],
      hint: "Trong tứ giác nội tiếp, tổng hai góc đối diện bằng 180°.",
      explanation: "Vì tứ giác <code>ABCD</code> nội tiếp nên <code>∠A + ∠C = 180° ⇒ ∠C = 180° − 75° = <strong>105°</strong></code>."
    },
    {
      id: "geo-11",
      type: "input",
      tag: "Công thức S = p·r",
      placeholder: "Nhập diện tích (cm²), ví dụ: 36",
      question: "Một tam giác có chu vi bằng <code>24 cm</code> và bán kính đường tròn nội tiếp <code>r = 3 cm</code>. Tính diện tích tam giác đó (<code>cm<sup>2</sup></code>).",
      acceptedAnswers: ["36", "36cm2"],
      hint: "Cẩn thận bẫy chu vi 2p = 24 ⇒ nửa chu vi p = 12! Sau đó tính S = p · r.",
      explanation: "Nửa chu vi tam giác là <code>p = 24 / 2 = 12 cm</code>. Diện tích tam giác là <code>S = p · r = 12 · 3 = <strong>36 cm<sup>2</sup></strong></code>."
    },
    {
      id: "geo-12",
      type: "mcq",
      tag: "Dấu hiệu vào 10",
      question: "Cho tứ giác <code>ABCD</code> có <code>∠BAC = ∠BDC = 42°</code> (hai đỉnh <code>A, D</code> cùng nằm về một phía đối với đường thẳng <code>BC</code>). Kết luận nào đúng?",
      options: [
        "Tứ giác ABCD là hình thang cân",
        "Tứ giác ABCD nội tiếp được một đường tròn",
        "Tứ giác ABCD là hình bình hành",
        "Chưa đủ dữ kiện để kết luận ABCD nội tiếp"
      ],
      correctIndex: 1,
      hint: "Đây là dấu hiệu nhận biết tứ giác nội tiếp cực kỳ hay gặp trong đề thi vào lớp 10!",
      explanation: "Hai đỉnh kề nhau <code>A</code> và <code>D</code> cùng nhìn cạnh <code>BC</code> dưới một góc bằng nhau (<code>42°</code>) ⇒ <strong>Tứ giác <code>ABCD</code> nội tiếp đường tròn</strong>."
    }
  ];
})();
