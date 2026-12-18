# 🌱 Hành trình Vi-ét — Website học Toán 9 chạy Local

Website học chuyên đề **Hệ thức Vi-ét (Toán lớp 9)** từ nền tảng đến bài toán tham số thi vào lớp 10, thiết kế theo phong cách khu vườn vẽ tay nhẹ nhàng, chạy **100% offline / local** không cần tài khoản, không cần backend hay kết nối mạng.

---

## 1. Cấu trúc thư mục dự án

```text
d:\toan9_viet\
  index.html                  # Trang giao diện chính (5 khu vực học tập & thư giãn)
  README.md                   # Hướng dẫn chạy local và tự chỉnh sửa trong VS Code
  assets/
    garden-scene.svg          # Minh họa khu vườn, căn nhà nhỏ trên đồi, mây & đom đóm (SVG tự vẽ)
    companion-sprout.svg      # Nhân vật đồng hành Mầm Đom Đóm (SVG thiết kế gốc, không bản quyền)
  src/
    styles.css                # Bảng màu thiên nhiên dịu, trình bày công thức phân số & responsive
    app.js                    # Điều hướng, máy tính kiểm tra Δ/S/P, chấm đáp án & lưu localStorage
    data/
      lessons.js              # Nội dung 11 bài học chia đúng 3 cấp: Cơ bản, Trung cấp, Nâng cao
      exercises.js            # 18 bài tập luyện tập có gợi ý + lời giải chi tiết, sổ tay & đố vui
```

---

## 2. Hướng dẫn mở và chạy Local trong VS Code (từng bước)

Vì dự án viết bằng **HTML, CSS, JavaScript thuần** và nạp dữ liệu qua thẻ `<script>` chuẩn (không dùng `import` bị chặn bởi CORS `file://`), bạn có **2 cách chạy cực kỳ đơn giản**:

### Cách 1: Mở trực tiếp không cần cài bất kỳ công cụ nào (Nhanh nhất)
1. Mở **VS Code**.
2. Chọn **File → Open Folder...** và chọn thư mục `d:\toan9_viet`.
3. Nhấp chuột phải vào file `index.html` → chọn **Reveal in File Explorer** (hoặc mở thư mục `d:\toan9_viet` ngoài màn hình), sau đó **nhấp đúp vào `index.html`** để mở ngay bằng trình duyệt (Chrome, Edge, Firefox...).

### Cách 2: Chạy bằng tiện ích Live Server trong VS Code (Tự tải lại trang khi sửa code)
1. Trong VS Code, mở tab **Extensions** (`Ctrl + Shift + X`), tìm và cài tiện ích **Live Server** (của *Ritwick Dey*).
2. Mở file `index.html`, nhấp chuột phải vào vùng soạn thảo → chọn **Open with Live Server** (hoặc bấm nút **Go Live** ở góc dưới bên phải VS Code).
3. Trình duyệt sẽ tự động mở địa chỉ dạng `http://127.0.0.1:5500/index.html`. Mỗi khi bạn sửa bài học hay màu sắc và bấm `Ctrl + S`, trình duyệt tự cập nhật ngay lập tức!

---

## 3. Hướng dẫn chỉnh sửa & mở rộng dự án trong VS Code

### 3.1 Đổi tiêu đề hoặc lời chào trang chủ
- Mở `index.html`:
  - Sửa thẻ `<title>` (dòng 6) hoặc tên thương hiệu trong `.brand-title` (dòng 24).
  - Sửa tiêu đề lớn trong `<h1 id="heroHeading">` (dòng 51) và đoạn giới thiệu `.hero-lead`.

### 3.2 Đổi bảng màu chủ đạo
- Mở `src/styles.css`, tìm khối `:root` ở ngay đầu file (dòng 9–36):
  - `--bg-cream`, `--bg-paper`: màu nền kem giấy vẽ.
  - `--green-primary`: màu xanh lá chủ đạo cho nút bấm và tiêu đề.
  - `--bg-warm-amber`, `--amber-accent`: màu vàng nắng ấm cho khung lưu ý và gợi ý.

### 3.3 Sửa hoặc thêm bài học mới
- Mở `src/data/lessons.js`, tìm mảng `window.VIET_LESSONS`.
- Sao chép một đối tượng bài học có sẵn và đặt `levelId` thuộc đúng một trong ba cấp bắt buộc:
  - `"co-ban"` (**Cơ bản**)
  - `"trung-cap"` (**Trung cấp**)
  - `"nang-cao"` (**Nâng cao**)
- Cách viết công thức Toán đẹp không cần thư viện ngoài:
  - Số mũ: `x<sup>2</sup>` → hiển thị $x^2$.
  - Chỉ số dưới: `x<sub>1</sub>` → hiển thị $x_1$.
  - Phân số có gạch ngang chuẩn: `<span class="frac"><span class="num">−b</span><span class="den">a</span></span>`.

### 3.4 Sửa hoặc thêm câu hỏi luyện tập
- Mở `src/data/exercises.js`, tìm mảng `window.VIET_EXERCISES`:
  - **Câu trắc nghiệm (`type: "mcq"`):** Khai báo mảng `options` gồm 4 đáp án và `correctIndex` từ `0` đến `3`.
  - **Câu tự nhập đáp án (`type: "input"`):** Khai báo mảng `acceptedAnswers` (hệ thống tự động hiểu phân số và số thập phân tương đương như `"3/2"`, `"1.5"`, `"1,5"`). Nếu đáp án là cặp 2 số không phân biệt thứ tự, thêm `answerMode: "unordered-pair"` và `pairTarget: ["3", "4"]`.

### 3.5 Thay đổi hình minh họa
- Hai hình SVG gốc nằm trong thư mục `assets/` (`garden-scene.svg` và `companion-sprout.svg`). Bạn có thể mở trực tiếp để chỉnh màu SVG hoặc thay bằng file `.svg` / `.png` tự vẽ khác rồi cập nhật đường dẫn `src="assets/..."` trong `index.html`.

---

## 4. Nội dung hiện có & gợi ý mở rộng tiếp theo

- **Đã hoàn chỉnh sẵn chạy ngay:**
  - Đúng **3 cấp độ** bắt buộc (**Cơ bản**, **Trung cấp**, **Nâng cao**) với **11 bài học** đầy đủ lý thuyết, chứng minh nhân tử $a(x - x_1)(x - x_2)$, điều kiện $\Delta \ge 0$, điều kiện phép chia mẫu khác 0, ví dụ giải từng bước và lỗi thường gặp.
  - **18 bài tập tương tác** (6 câu mỗi cấp) kết hợp cả trắc nghiệm và nhập đáp số, có gợi ý và lời giải chi tiết từng bước.
  - **Máy tính nhỏ trực quan** ngay ở trang chủ để thử hệ số $a, b, c$ bất kỳ và kiểm tra $\Delta$, $S$, $P$, dấu hai nghiệm.
  - **Góc ghi nhớ**, **Góc thư giãn** (nhân vật Mầm Đom Đóm, 6 huy hiệu mở khóa tự động, 3 câu đố vui phản xạ) và lưu tiến độ vào `localStorage`.
- **Phần có thể bổ sung thêm trong tương lai (tùy nhu cầu giáo viên / học sinh):**
  - Mở rộng ngân hàng câu hỏi luyện tập lên 30–50 câu hoặc thêm chế độ "Đề kiểm tra thử 15 phút" lấy ngẫu nhiên câu hỏi từ `src/data/exercises.js`.
  - Bổ sung thêm mục bài tập chuyên sâu về hệ thức không đối xứng nâng cao (dành riêng cho học sinh ôn thi chuyên Toán).
