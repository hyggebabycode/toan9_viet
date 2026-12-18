/**
 * ĐIỀU KHIỂN TƯƠNG TÁC CHÍNH: HÀNH TRÌNH VI-ÉT (TOÁN 9)
 * -------------------------------------------------------
 * Chức năng chính:
 * 1. Điều hướng giữa 5 khu vực: Trang chủ, Bài học, Luyện tập, Góc ghi nhớ, Góc thư giãn.
 * 2. Hiển thị đúng 3 cấp độ bắt buộc: Cơ bản, Trung cấp, Nâng cao.
 * 3. Máy tính nhỏ kiểm tra Δ = b² − 4ac, tổng S = −b/a và tích P = c/a.
 * 4. Chấm bài tập trắc nghiệm & nhập đáp án (hỗ trợ phân số, số thập phân dấu phẩy/chấm, cặp nghiệm không phân biệt thứ tự).
 * 5. Lưu tiến độ bài học, bài tập đã giải, chuỗi đúng (streak) và tùy chọn chuyển động vào `localStorage`.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "viet_adventure_progress_v1";

  const levels = window.VIET_LEVELS || [];
  const lessons = window.VIET_LESSONS || [];
  const exercises = window.VIET_EXERCISES || [];
  const memoryCards = window.VIET_MEMORY_CARDS || [];
  const relaxQuotes = window.VIET_RELAX_QUOTES || [];
  const funRiddles = window.VIET_FUN_RIDDLES || [];

  // Trạng thái hiện tại của giao diện & dữ liệu người học
  const state = {
    currentView: "home",
    activeLearnLevel: "co-ban",
    activeLessonId: "cb-1",
    activePracticeLevel: "co-ban",
    selectedMcqOption: {}, // { [exerciseId]: index }
    quoteIndex: 0,
    progress: loadProgress()
  };

  function getDefaultProgress() {
    return {
      completedLessons: [], // mảng lessonId
      solvedExercises: [],  // mảng exerciseId
      streak: 0,
      bestStreak: 0,
      reducedMotion: false
    };
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultProgress();
      const parsed = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        solvedExercises: Array.isArray(parsed.solvedExercises) ? parsed.solvedExercises : [],
        streak: Number(parsed.streak) || 0,
        bestStreak: Number(parsed.bestStreak) || 0,
        reducedMotion: Boolean(parsed.reducedMotion)
      };
    } catch (err) {
      return getDefaultProgress();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (err) {
      // Trình duyệt chặn localStorage ở chế độ riêng tư vẫn dùng web bình thường
    }
  }

  // =========================================================================
  // 1. ĐIỀU HƯỚNG GIỮA CÁC MÀN HÌNH
  // =========================================================================
  function switchView(viewName, options = {}) {
    state.currentView = viewName;

    if (options.levelId) {
      if (viewName === "learn") {
        state.activeLearnLevel = options.levelId;
        const firstOfLevel = lessons.find((l) => l.levelId === options.levelId);
        if (options.lessonId) {
          state.activeLessonId = options.lessonId;
        } else if (firstOfLevel) {
          state.activeLessonId = firstOfLevel.id;
        }
      } else if (viewName === "practice") {
        state.activePracticeLevel = options.levelId;
      }
    } else if (options.lessonId) {
      const targetLesson = lessons.find((l) => l.id === options.lessonId);
      if (targetLesson) {
        state.activeLearnLevel = targetLesson.levelId;
        state.activeLessonId = targetLesson.id;
      }
    }

    document.querySelectorAll(".view-section").forEach((sec) => {
      const isTarget = sec.id === `view-${viewName}`;
      sec.hidden = !isTarget;
      sec.classList.toggle("active", isTarget);
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "home") renderHome();
    if (viewName === "learn") renderLearnView();
    if (viewName === "practice") renderPracticeView();
    if (viewName === "memory") renderMemoryView();
    if (viewName === "relax") renderRelaxView();

    window.scrollTo({ top: 0, behavior: state.progress.reducedMotion ? "auto" : "smooth" });
  }

  // =========================================================================
  // 2. TRANG CHỦ: TIẾN ĐỘ, BẢN ĐỒ 3 CẤP ĐỘ & MÁY TÍNH THỬ NGHIỆM Δ - S - P
  // =========================================================================
  function updateHeaderAndOverallStats() {
    const streakEl = document.getElementById("streakCount");
    if (streakEl) streakEl.textContent = String(state.progress.streak);

    const totalLessons = lessons.length;
    const totalExercises = exercises.length;
    const doneLessons = state.progress.completedLessons.length;
    const doneExercises = state.progress.solvedExercises.length;

    const totalItems = totalLessons + totalExercises;
    const percent = totalItems > 0 ? Math.round(((doneLessons + doneExercises) / totalItems) * 100) : 0;

    const pctEl = document.getElementById("overallPercentText");
    const lCountEl = document.getElementById("completedLessonsCount");
    const lTotalEl = document.getElementById("totalLessonsCount");
    const eCountEl = document.getElementById("solvedExercisesCount");
    const eTotalEl = document.getElementById("totalExercisesCount");
    const fillEl = document.getElementById("overallProgressFill");
    const barEl = document.getElementById("overallProgressBar");
    const badgeTextEl = document.getElementById("badgeStatusText");

    if (pctEl) pctEl.textContent = `${percent}%`;
    if (lCountEl) lCountEl.textContent = String(doneLessons);
    if (lTotalEl) lTotalEl.textContent = String(totalLessons);
    if (eCountEl) eCountEl.textContent = String(doneExercises);
    if (eTotalEl) eTotalEl.textContent = String(totalExercises);
    if (fillEl) fillEl.style.width = `${percent}%`;
    if (barEl) barEl.setAttribute("aria-valuenow", String(percent));

    if (badgeTextEl) {
      let title = "🌱 Người lữ hành mới bắt đầu";
      if (percent >= 100) title = "👑 Bậc thầy Khu vườn Vi-ét";
      else if (percent >= 65) title = "✨ Thủ lĩnh Đồi Đom Đóm";
      else if (percent >= 30) title = "🌿 Người chăm vườn chăm chỉ";
      else if (doneLessons + doneExercises > 0) title = "🌼 Mầm non đang vươn lá";
      badgeTextEl.textContent = `Huy hiệu hiện tại: ${title}`;
    }
  }

  function renderHome() {
    updateHeaderAndOverallStats();

    const grid = document.getElementById("levelMapGrid");
    if (!grid) return;

    grid.innerHTML = levels
      .map((lvl, idx) => {
        const lvlLessons = lessons.filter((l) => l.levelId === lvl.id);
        const lvlExercises = exercises.filter((e) => e.levelId === lvl.id);
        const doneL = lvlLessons.filter((l) => state.progress.completedLessons.includes(l.id)).length;
        const doneE = lvlExercises.filter((e) => state.progress.solvedExercises.includes(e.id)).length;

        const lessonButtonsHtml = lvlLessons
          .map((les) => {
            const isDone = state.progress.completedLessons.includes(les.id);
            return `
              <li>
                <button type="button" data-open-lesson="${les.id}">
                  <span>${les.title}</span>
                  <span aria-label="${isDone ? "Đã hoàn thành" : "Chưa hoàn thành"}">${isDone ? "✅" : "→"}</span>
                </button>
              </li>
            `;
          })
          .join("");

        return `
          <div class="level-card">
            <div class="level-card-top">
              <div class="level-pill-row">
                <span class="level-tag">Cấp ${idx + 1} • ${lvl.badge}</span>
                <span class="level-progress-mini">${doneL}/${lvlLessons.length} bài • ${doneE}/${lvlExercises.length} câu</span>
              </div>
              <h3><span>${lvl.icon}</span> <span>${lvl.name}</span></h3>
              <p>${lvl.shortDesc}</p>
              <ul class="level-lesson-preview">
                ${lessonButtonsHtml}
              </ul>
            </div>
            <div class="level-card-actions">
              <button type="button" class="btn btn-primary" data-goto-learn="${lvl.id}">Học cấp ${lvl.name}</button>
              <button type="button" class="btn btn-secondary" data-goto-practice="${lvl.id}">Luyện tập</button>
            </div>
          </div>
        `;
      })
      .join("");

    // Gắn sự kiện click cho các nút trong bản đồ
    grid.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("learn", { lessonId: btn.getAttribute("data-open-lesson") });
      });
    });

    grid.querySelectorAll("[data-goto-learn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("learn", { levelId: btn.getAttribute("data-goto-learn") });
      });
    });

    grid.querySelectorAll("[data-goto-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("practice", { levelId: btn.getAttribute("data-goto-practice") });
      });
    });
  }

  // Định dạng phân số tối giản đẹp mắt cho Máy tính nhỏ Vi-ét
  function gcd(x, y) {
    let a = Math.abs(x);
    let b = Math.abs(y);
    while (b > 1e-9) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  }

  function formatRatio(num, den) {
    if (Number.isInteger(num) && Number.isInteger(den)) {
      if (num === 0) return "0";
      const sign = (num < 0) !== (den < 0) ? "−" : "";
      const absN = Math.abs(num);
      const absD = Math.abs(den);
      const g = gcd(absN, absD);
      const rN = absN / g;
      const rD = absD / g;
      if (rD === 1) return `${sign}${rN}`;
      return `${sign}<span class="frac"><span class="num">${rN}</span><span class="den">${rD}</span></span>`;
    }
    const val = num / den;
    return Number(val.toFixed(4)).toString().replace("-", "−");
  }

  function formatNumberClean(n) {
    if (Number.isInteger(n)) return n < 0 ? `−${Math.abs(n)}` : String(n);
    const rounded = Number(n.toFixed(4));
    return rounded < 0 ? `−${Math.abs(rounded)}` : String(rounded);
  }

  function runVietSandbox() {
    const aInput = document.getElementById("calcA");
    const bInput = document.getElementById("calcB");
    const cInput = document.getElementById("calcC");
    const out = document.getElementById("calcResultBox");
    if (!aInput || !bInput || !cInput || !out) return;

    const a = parseFloat(aInput.value);
    const b = parseFloat(bInput.value);
    const c = parseFloat(cInput.value);

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
      out.innerHTML = `<p style="margin:0;color:var(--error-text);font-weight:700;">⚠️ Vui lòng nhập đầy đủ ba hệ số thực a, b, c nhé!</p>`;
      return;
    }

    if (Math.abs(a) < 1e-12) {
      out.innerHTML = `
        <p style="margin:0;color:var(--error-text);font-weight:700;">
          ⚠️ Hệ số <code>a = 0</code> nên đây <strong>không phải phương trình bậc hai</strong>! Định lí Vi-ét cho phương trình bậc hai bắt buộc <code>a ≠ 0</code>.
        </p>
      `;
      return;
    }

    let delta = b * b - 4 * a * c;
    if (Math.abs(delta) < 1e-11) delta = 0; // Tránh sai số dấu phẩy động khi nghiệm kép
    const bTermInDelta = b < 0 ? `(${formatNumberClean(b)})<sup>2</sup>` : `${formatNumberClean(b)}<sup>2</sup>`;
    const aTermInDelta = a < 0 ? `(${formatNumberClean(a)})` : formatNumberClean(a);
    const cTermInDelta = c < 0 ? `(${formatNumberClean(c)})` : formatNumberClean(c);
    const eqParts = [];
    eqParts.push(`${a === 1 ? "" : a === -1 ? "−" : formatNumberClean(a)}x<sup>2</sup>`);
    if (Math.abs(b) > 1e-12) {
      const signB = b > 0 ? "+" : "−";
      const absB = Math.abs(b) === 1 ? "" : formatNumberClean(Math.abs(b));
      eqParts.push(`${signB} ${absB}x`);
    }
    if (Math.abs(c) > 1e-12) {
      const signC = c > 0 ? "+" : "−";
      eqParts.push(`${signC} ${formatNumberClean(Math.abs(c))}`);
    }
    const eqStr = `${eqParts.join(" ")} = 0`;

    if (delta < -1e-12) {
      out.innerHTML = `
        <p style="margin:0 0 6px;"><strong>Phương trình:</strong> <code>${eqStr}</code></p>
        <p style="margin:0 0 6px;">• Biệt thức: <code>Δ = b<sup>2</sup> − 4ac = ${formatNumberClean(delta)} &lt; 0</code>.</p>
        <p style="margin:0;color:var(--error-text);font-weight:700;">
          🚫 Vì <code>Δ &lt; 0</code> nên phương trình <strong>không có nghiệm thực</strong>. Trong Toán 9, ta dừng lại và <strong>không áp dụng hệ thức Vi-ét</strong> cho nghiệm thực!
        </p>
      `;
      return;
    }

    const sHtml = formatRatio(-b, a);
    const pHtml = formatRatio(c, a);
    const sVal = -b / a;
    const pVal = c / a;

    let signComment = "";
    if (Math.abs(pVal) < 1e-12) {
      signComment = "Tích <code>P = 0</code> ⇒ Phương trình có ít nhất một nghiệm bằng <code>0</code>.";
    } else if (pVal < 0) {
      signComment = "Tích <code>P &lt; 0</code> ⇒ Hai nghiệm thực <strong>trái dấu</strong>.";
    } else if (sVal > 0) {
      signComment = "<code>P &gt; 0</code> và <code>S &gt; 0</code> ⇒ Hai nghiệm thực <strong>cùng dương</strong>.";
    } else {
      signComment = "<code>P &gt; 0</code> và <code>S &lt; 0</code> ⇒ Hai nghiệm thực <strong>cùng âm</strong>.";
    }

    const rootCountText =
      Math.abs(delta) <= 1e-12
        ? "có <strong>nghiệm kép</strong> (hai nghiệm thực bằng nhau)"
        : "có <strong>hai nghiệm thực phân biệt</strong>";

    const x1 = (-b - Math.sqrt(Math.max(0, delta))) / (2 * a);
    const x2 = (-b + Math.sqrt(Math.max(0, delta))) / (2 * a);

    out.innerHTML = `
      <p style="margin:0 0 8px;"><strong>Phương trình:</strong> <code>${eqStr}</code></p>
      <ul style="margin:0;padding-left:20px;">
        <li><strong>Bước 1 (Kiểm tra Δ ≥ 0):</strong> <code>Δ = ${bTermInDelta} − 4·${aTermInDelta}·${cTermInDelta} = ${formatNumberClean(delta)} ≥ 0</code> ⇒ Phương trình ${rootCountText}.</li>
        <li><strong>Bước 2 (Áp dụng Vi-ét):</strong> Tổng hai nghiệm <code>S = x<sub>1</sub> + x<sub>2</sub> = −b/a = <strong>${sHtml}</strong></code> &nbsp;|&nbsp; Tích hai nghiệm <code>P = x<sub>1</sub>x<sub>2</sub> = c/a = <strong>${pHtml}</strong></code>.</li>
        <li><strong>Bước 3 (Nhận xét dấu nghiệm):</strong> ${signComment}</li>
        <li><strong>Đối chiếu hai nghiệm thực:</strong> <code>x<sub>1</sub> ≈ ${formatNumberClean(x1)}</code>, <code>x<sub>2</sub> ≈ ${formatNumberClean(x2)}</code>.</li>
      </ul>
    `;
  }

  // =========================================================================
  // 3. TRANG BÀI HỌC CHI TIẾT
  // =========================================================================
  function renderLevelTabs(containerId, activeLevelId, onSelectLevel) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = levels
      .map((lvl) => {
        const isActive = lvl.id === activeLevelId;
        return `
          <button
            type="button"
            aria-pressed="${isActive}"
            class="level-tab-btn ${isActive ? "active" : ""}"
            data-level-tab="${lvl.id}"
          >
            <span>${lvl.icon}</span>
            <span>${lvl.name}</span>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("[data-level-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        onSelectLevel(btn.getAttribute("data-level-tab"));
      });
    });
  }

  function renderLearnView() {
    renderLevelTabs("learnLevelTabs", state.activeLearnLevel, (newLevelId) => {
      state.activeLearnLevel = newLevelId;
      const firstLesson = lessons.find((l) => l.levelId === newLevelId);
      if (firstLesson) state.activeLessonId = firstLesson.id;
      renderLearnView();
    });

    const currentLevel = levels.find((l) => l.id === state.activeLearnLevel) || levels[0];
    const levelLessons = lessons.filter((l) => l.levelId === currentLevel.id);

    // Đảm bảo bài đang mở thuộc cấp hiện tại
    let currentLesson = levelLessons.find((l) => l.id === state.activeLessonId);
    if (!currentLesson) {
      currentLesson = levelLessons[0];
      if (currentLesson) state.activeLessonId = currentLesson.id;
    }

    // Sidebar header & danh sách bài
    const sidebarHeader = document.getElementById("sidebarLevelHeader");
    if (sidebarHeader && currentLevel) {
      sidebarHeader.innerHTML = `
        <h3>${currentLevel.icon} Cấp ${currentLevel.name}</h3>
        <p>${currentLevel.goal}</p>
      `;
    }

    const navList = document.getElementById("lessonNavList");
    if (navList) {
      navList.innerHTML = levelLessons
        .map((les) => {
          const isActive = currentLesson && les.id === currentLesson.id;
          const isDone = state.progress.completedLessons.includes(les.id);
          return `
            <li>
              <button type="button" class="lesson-item-btn ${isActive ? "active" : ""}" data-select-lesson="${les.id}">
                <span>${les.title}</span>
                <span>${isDone ? "✅" : "📖"}</span>
              </button>
            </li>
          `;
        })
        .join("");

      navList.querySelectorAll("[data-select-lesson]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeLessonId = btn.getAttribute("data-select-lesson");
          renderLearnView();
        });
      });
    }

    // Cập nhật lời nhắc của bạn đồng hành theo từng cấp độ
    const tipEl = document.getElementById("learnCompanionTip");
    if (tipEl) {
      if (currentLevel.id === "co-ban") {
        tipEl.textContent = "Mẹo nhỏ cấp Cơ bản: Tổng S nhớ ĐỔI DẤU hệ số b (−b/a), còn tích P GIỮ NGUYÊN DẤU hệ số c (c/a)!";
      } else if (currentLevel.id === "trung-cap") {
        tipEl.textContent = "Mẹo nhỏ cấp Trung cấp: Hễ thấy 1/x₁ + 1/x₂ là phải viết ngay điều kiện mẫu khác 0 (P ≠ 0) nhé!";
      } else {
        tipEl.textContent = "Mẹo nhỏ cấp Nâng cao: Giải ra tham số m xong đừng vội kết luận — nhớ đối chiếu lại với a ≠ 0 và Δ ≥ 0!";
      }
    }

    // Render nội dung bài học
    const article = document.getElementById("lessonArticleCard");
    if (!article || !currentLesson) return;

    const isCompleted = state.progress.completedLessons.includes(currentLesson.id);
    const allIndex = lessons.findIndex((l) => l.id === currentLesson.id);
    const prevLesson = allIndex > 0 ? lessons[allIndex - 1] : null;
    const nextLesson = allIndex < lessons.length - 1 ? lessons[allIndex + 1] : null;

    const objectivesHtml = currentLesson.objectives.map((o) => `<li>${o}</li>`).join("");
    const theoryHtml = currentLesson.theoryBlocks
      .map(
        (b) => `
        <section class="theory-block">
          <h3>${b.heading}</h3>
          <div>${b.content}</div>
        </section>
      `
      )
      .join("");

    const formulaItemsHtml = currentLesson.formulaBox.items.map((item) => `<li>${item}</li>`).join("");

    const examplesHtml = currentLesson.workedExamples
      .map(
        (ex) => `
        <div class="example-card">
          <p class="example-problem">📘 ${ex.problem}</p>
          <ul class="example-steps">
            ${ex.steps.map((st) => `<li>${st}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");

    const mistakesHtml = currentLesson.commonMistakes.map((m) => `<li>${m}</li>`).join("");

    article.innerHTML = `
      <div class="lesson-meta-top">
        <span class="eyebrow-badge">${currentLevel.icon} Cấp ${currentLevel.name} • ⏱️ ${currentLesson.duration}</span>
        ${isCompleted ? `<span class="ex-solved-pill">✅ Đã hoàn thành bài này</span>` : ""}
      </div>

      <h2 id="lessonTitleHeading">${currentLesson.title}</h2>
      <p style="color:var(--text-muted);margin-top:0;">${currentLesson.summary}</p>

      <div class="objectives-box">
        <h3>🎯 Mục tiêu bài học</h3>
        <ul>${objectivesHtml}</ul>
      </div>

      ${theoryHtml}

      <div class="formula-summary-box">
        <h3>📌 ${currentLesson.formulaBox.title}</h3>
        <ul>${formulaItemsHtml}</ul>
      </div>

      <section class="examples-section">
        <h3>✍️ Ví dụ giải mẫu từng bước</h3>
        ${examplesHtml}
      </section>

      <div class="mistakes-box">
        <h3>⚠️ Các lỗi học sinh lớp 9 hay mắc phải</h3>
        <ul>${mistakesHtml}</ul>
      </div>

      <div class="lesson-footer-actions">
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn ${isCompleted ? "btn-secondary" : "btn-primary"}" id="toggleCompleteLessonBtn">
            ${isCompleted ? "✅ Đã đánh dấu hoàn thành (Bấm để bỏ)" : "🌱 Đánh dấu đã hiểu bài này"}
          </button>
          <button type="button" class="btn btn-warm" id="practiceThisLevelBtn">
            ✍️ Luyện tập cấp ${currentLevel.name}
          </button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            prevLesson
              ? `<button type="button" class="btn btn-secondary" id="prevLessonBtn">← Bài trước</button>`
              : ""
          }
          ${
            nextLesson
              ? `<button type="button" class="btn btn-primary" id="nextLessonBtn">Bài tiếp theo →</button>`
              : ""
          }
        </div>
      </div>
    `;

    const completeBtn = document.getElementById("toggleCompleteLessonBtn");
    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        const idx = state.progress.completedLessons.indexOf(currentLesson.id);
        if (idx === -1) {
          state.progress.completedLessons.push(currentLesson.id);
        } else {
          state.progress.completedLessons.splice(idx, 1);
        }
        saveProgress();
        updateHeaderAndOverallStats();
        renderLearnView();
      });
    }

    const practiceBtn = document.getElementById("practiceThisLevelBtn");
    if (practiceBtn) {
      practiceBtn.addEventListener("click", () => {
        switchView("practice", { levelId: currentLevel.id });
      });
    }

    const prevBtn = document.getElementById("prevLessonBtn");
    if (prevBtn && prevLesson) {
      prevBtn.addEventListener("click", () => {
        state.activeLearnLevel = prevLesson.levelId;
        state.activeLessonId = prevLesson.id;
        renderLearnView();
        window.scrollTo({ top: 0, behavior: state.progress.reducedMotion ? "auto" : "smooth" });
      });
    }

    const nextBtn = document.getElementById("nextLessonBtn");
    if (nextBtn && nextLesson) {
      nextBtn.addEventListener("click", () => {
        if (!state.progress.completedLessons.includes(currentLesson.id)) {
          state.progress.completedLessons.push(currentLesson.id);
          saveProgress();
          updateHeaderAndOverallStats();
        }
        state.activeLearnLevel = nextLesson.levelId;
        state.activeLessonId = nextLesson.id;
        renderLearnView();
        window.scrollTo({ top: 0, behavior: state.progress.reducedMotion ? "auto" : "smooth" });
      });
    }
  }

  // =========================================================================
  // 4. KHU LUYỆN TẬP: CHẤM ĐÁP ÁN TƯƠNG ĐƯƠNG, GỢI Ý & LỜI GIẢI CHI TIẾT
  // =========================================================================
  function normalizeToken(str) {
    return String(str)
      .trim()
      .toLowerCase()
      .replace(/−/g, "-")
      .replace(/\s+/g, "");
  }

  // Chuyển chuỗi số / phân số đơn giản (như "3/2", "1,5", "-2", "x₂ = -2") thành giá trị số để so sánh tương đương
  function parseMathNumber(token) {
    const clean = normalizeToken(token).replace(/^[a-z0-9₁₂₃_]+=/, "").replace(",", ".");
    if (/^[+-]?\d+(\.\d+)?$/.test(clean)) {
      return parseFloat(clean);
    }
    const fracMatch = clean.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    if (fracMatch) {
      const num = parseFloat(fracMatch[1]);
      const den = parseFloat(fracMatch[2]);
      if (den !== 0) return num / den;
    }
    return NaN;
  }

  function checkInputAnswer(exercise, rawUserText) {
    const trimmed = String(rawUserText || "").trim();
    if (!trimmed) return false;

    // 1. Nếu là cặp 2 số không phân biệt thứ tự (ví dụ: "3, 4", "4 và 3", "x1=3; x2=4", "3 4")
    if (exercise.answerMode === "unordered-pair" && Array.isArray(exercise.pairTarget)) {
      let parts = trimmed
        .toLowerCase()
        .replace(/(?:và|hoặc|hay|;)/g, ",")
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);

      // Hỗ trợ trường hợp học sinh gõ 2 nghiệm cách nhau bằng khoảng trắng: "3 4"
      if (parts.length === 1 && /\s+/.test(parts[0])) {
        parts = parts[0].split(/\s+/).filter(Boolean);
      }

      if (parts.length === 2) {
        const uNums = parts.map(parseMathNumber);
        const tNums = exercise.pairTarget.map(parseMathNumber);
        if (uNums.every((n) => !Number.isNaN(n)) && tNums.every((n) => !Number.isNaN(n))) {
          const direct = Math.abs(uNums[0] - tNums[0]) < 1e-9 && Math.abs(uNums[1] - tNums[1]) < 1e-9;
          const swapped = Math.abs(uNums[0] - tNums[1]) < 1e-9 && Math.abs(uNums[1] - tNums[0]) < 1e-9;
          if (direct || swapped) return true;
        }
      }
    }

    // 2. So khớp trực tiếp hoặc so khớp giá trị số tương đương (vd: 3/2 == 1.5 == 1,5)
    const normUser = normalizeToken(trimmed);
    const userVal = parseMathNumber(trimmed);

    for (const acc of exercise.acceptedAnswers || []) {
      if (normUser === normalizeToken(acc)) return true;
      const accVal = parseMathNumber(acc);
      if (!Number.isNaN(userVal) && !Number.isNaN(accVal) && Math.abs(userVal - accVal) < 1e-9) {
        return true;
      }
    }
    return false;
  }

  function renderPracticeView() {
    renderLevelTabs("practiceLevelTabs", state.activePracticeLevel, (newLevelId) => {
      state.activePracticeLevel = newLevelId;
      renderPracticeView();
    });

    const levelExercises = exercises.filter((e) => e.levelId === state.activePracticeLevel);
    const solvedInLevel = levelExercises.filter((e) => state.progress.solvedExercises.includes(e.id)).length;

    const scoreEl = document.getElementById("levelPracticeScore");
    if (scoreEl) {
      scoreEl.textContent = `${solvedInLevel} / ${levelExercises.length}`;
    }

    const listEl = document.getElementById("exerciseListContainer");
    if (!listEl) return;

    listEl.innerHTML = levelExercises
      .map((ex, index) => {
        const isSolved = state.progress.solvedExercises.includes(ex.id);
        const relatedLesson = lessons.find((l) => l.id === ex.lessonId);
        const lessonLabel = relatedLesson ? relatedLesson.title.split(":")[0] : "Bài học";

        let interactionHtml = "";
        if (ex.type === "mcq") {
          const letters = ["A", "B", "C", "D"];
          interactionHtml = `
            <div class="mcq-options-grid" role="radiogroup" aria-label="Các lựa chọn câu ${index + 1}">
              ${ex.options
                .map(
                  (opt, optIdx) => `
                  <button
                    type="button"
                    class="option-btn ${state.selectedMcqOption[ex.id] === optIdx ? "selected" : ""}"
                    data-ex-id="${ex.id}"
                    data-opt-idx="${optIdx}"
                  >
                    <strong>${letters[optIdx]}.</strong> ${opt}
                  </button>
                `
                )
                .join("")}
            </div>
          `;
        } else {
          interactionHtml = `
            <div class="input-answer-row">
              <input
                type="text"
                class="answer-input"
                id="input-${ex.id}"
                placeholder="${ex.placeholder || "Nhập đáp án của bạn..."}"
                aria-label="Nhập đáp án cho câu ${index + 1}"
              />
            </div>
          `;
        }

        return `
          <div class="exercise-card ${isSolved ? "solved" : ""}" id="card-${ex.id}">
            <div class="exercise-card-header">
              <span class="ex-badge">Câu ${index + 1} • ${ex.type === "mcq" ? "Trắc nghiệm" : "Nhập đáp án"} • ${lessonLabel}</span>
              ${isSolved ? `<span class="ex-solved-pill">✅ Đã giải đúng</span>` : ""}
            </div>

            <div class="exercise-question">${ex.question}</div>

            ${interactionHtml}

            <div class="exercise-actions-row">
              <button type="button" class="btn btn-primary" data-check-ex="${ex.id}">✔️ Kiểm tra đáp án</button>
              <button type="button" class="btn btn-warm" data-hint-ex="${ex.id}">💡 Xem gợi ý</button>
              <button type="button" class="btn btn-secondary" data-solution-ex="${ex.id}">📖 Xem lời giải</button>
            </div>

            <div class="hint-box" id="hint-${ex.id}" hidden>
              <strong>💡 Gợi ý từ Mầm Đom Đóm:</strong> ${ex.hint}
            </div>

            <div class="feedback-box" id="feedback-${ex.id}" hidden></div>
          </div>
        `;
      })
      .join("");

    // Gắn sự kiện chọn phương án trắc nghiệm
    listEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-ex-id");
        const optIdx = Number(btn.getAttribute("data-opt-idx"));
        state.selectedMcqOption[exId] = optIdx;

        const card = document.getElementById(`card-${exId}`);
        if (card) {
          card.querySelectorAll(".option-btn").forEach((b, idx) => {
            b.classList.remove("selected", "correct-choice", "wrong-choice");
            if (idx === optIdx) b.classList.add("selected");
          });
        }
      });
    });

    // Nhấn Enter trong ô input sẽ chấm điểm ngay
    listEl.querySelectorAll(".answer-input").forEach((inp) => {
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const exId = inp.id.replace("input-", "");
          gradeExercise(exId);
        }
      });
    });

    // Gắn sự kiện Kiểm tra / Gợi ý / Xem lời giải
    listEl.querySelectorAll("[data-check-ex]").forEach((btn) => {
      btn.addEventListener("click", () => gradeExercise(btn.getAttribute("data-check-ex")));
    });

    listEl.querySelectorAll("[data-hint-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-hint-ex");
        const hintBox = document.getElementById(`hint-${exId}`);
        if (hintBox) hintBox.hidden = !hintBox.hidden;
      });
    });

    listEl.querySelectorAll("[data-solution-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-solution-ex");
        const ex = exercises.find((item) => item.id === exId);
        const fb = document.getElementById(`feedback-${exId}`);
        if (!ex || !fb) return;
        fb.hidden = false;
        fb.className = "feedback-box correct";
        fb.innerHTML = `
          <p class="feedback-title">📖 Lời giải mẫu chi tiết từng bước</p>
          <div class="explanation-content">${ex.explanation}</div>
        `;
      });
    });
  }

  function gradeExercise(exId) {
    const ex = exercises.find((item) => item.id === exId);
    const fb = document.getElementById(`feedback-${exId}`);
    const card = document.getElementById(`card-${exId}`);
    if (!ex || !fb || !card) return;

    let isCorrect = false;

    if (ex.type === "mcq") {
      const chosen = state.selectedMcqOption[exId];
      if (typeof chosen !== "number") {
        fb.hidden = false;
        fb.className = "feedback-box incorrect";
        fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Bạn hãy chọn một đáp án A, B, C hoặc D trước khi bấm Kiểm tra nhé!</p>`;
        return;
      }
      isCorrect = chosen === ex.correctIndex;
      card.querySelectorAll(".option-btn").forEach((b, idx) => {
        b.classList.remove("correct-choice", "wrong-choice");
        if (idx === ex.correctIndex && isCorrect) b.classList.add("correct-choice");
        if (idx === chosen && !isCorrect) b.classList.add("wrong-choice");
      });
    } else {
      const inputEl = document.getElementById(`input-${exId}`);
      const rawVal = inputEl ? inputEl.value : "";
      if (!rawVal.trim()) {
        fb.hidden = false;
        fb.className = "feedback-box incorrect";
        fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Bạn hãy nhập đáp án vào ô trống trước khi bấm Kiểm tra nhé!</p>`;
        return;
      }
      isCorrect = checkInputAnswer(ex, rawVal);
    }

    fb.hidden = false;
    if (isCorrect) {
      state.progress.streak += 1;
      if (state.progress.streak > state.progress.bestStreak) {
        state.progress.bestStreak = state.progress.streak;
      }
      if (!state.progress.solvedExercises.includes(ex.id)) {
        state.progress.solvedExercises.push(ex.id);
      }
      saveProgress();
      updateHeaderAndOverallStats();

      card.classList.add("solved");
      const levelExercises = exercises.filter((e) => e.levelId === state.activePracticeLevel);
      const solvedInLevel = levelExercises.filter((e) => state.progress.solvedExercises.includes(e.id)).length;
      const scoreEl = document.getElementById("levelPracticeScore");
      if (scoreEl) scoreEl.textContent = `${solvedInLevel} / ${levelExercises.length}`;

      fb.className = "feedback-box correct";
      fb.innerHTML = `
        <p class="feedback-title">🎉 Chính xác! Tuyệt vời lắm!</p>
        <div class="explanation-content">${ex.explanation}</div>
      `;
    } else {
      state.progress.streak = 0;
      saveProgress();
      updateHeaderAndOverallStats();

      fb.className = "feedback-box incorrect";
      fb.innerHTML = `
        <p class="feedback-title">🌱 Chưa khớp rồi — đừng lo, cùng kiểm tra lại từng bước nhé!</p>
        <p style="margin:0 0 8px;font-size:0.93rem;"><strong>Gợi ý kiểm tra nhanh:</strong> ${ex.hint}</p>
        <details>
          <summary style="cursor:pointer;font-weight:700;">Bấm vào đây để xem lời giải chi tiết</summary>
          <div class="explanation-content" style="margin-top:8px;">${ex.explanation}</div>
        </details>
      `;
    }
  }

  // =========================================================================
  // 5. GÓC GHI NHỚ & GÓC THƯ GIÃN
  // =========================================================================
  function renderMemoryView() {
    const container = document.getElementById("memoryGridContainer");
    if (!container) return;

    container.innerHTML = memoryCards
      .map(
        (card) => `
        <article class="memory-card">
          <div class="memory-card-top">
            <h3>${card.title}</h3>
            <span class="level-tag">${card.tag}</span>
          </div>
          <div>${card.body}</div>
        </article>
      `
      )
      .join("");
  }

  function renderRelaxView() {
    const quoteBox = document.getElementById("relaxQuoteBox");
    if (quoteBox && relaxQuotes.length > 0) {
      quoteBox.textContent = relaxQuotes[state.quoteIndex % relaxQuotes.length];
    }

    // Huy hiệu động theo tiến độ thật
    const doneL = state.progress.completedLessons;
    const doneE = state.progress.solvedExercises;

    const cbDone = lessons.filter((l) => l.levelId === "co-ban").every((l) => doneL.includes(l.id));
    const tcDone = lessons.filter((l) => l.levelId === "trung-cap").every((l) => doneL.includes(l.id));
    const ncDone = lessons.filter((l) => l.levelId === "nang-cao").every((l) => doneL.includes(l.id));

    const badges = [
      {
        icon: "🌱",
        name: "Bước Chân Đầu Tiên",
        desc: "Hoàn thành ít nhất 1 bài học hoặc 1 câu luyện tập.",
        unlocked: doneL.length + doneE.length >= 1
      },
      {
        icon: "🏡",
        name: "Chủ Nhân Vườn Cơ Bản",
        desc: "Hoàn thành trọn vẹn 3 bài học cấp Cơ bản.",
        unlocked: cbDone
      },
      {
        icon: "🌿",
        name: "Nhà Biến Đổi Trung Cấp",
        desc: "Hoàn thành trọn vẹn 4 bài học cấp Trung cấp.",
        unlocked: tcDone
      },
      {
        icon: "✨",
        name: "Thủ Lĩnh Đồi Đom Đóm",
        desc: "Hoàn thành trọn vẹn 4 bài học cấp Nâng cao.",
        unlocked: ncDone
      },
      {
        icon: "🔥",
        name: "Chuỗi 5 Đom Đóm Sáng",
        desc: "Trả lời đúng liên tiếp 5 câu hỏi luyện tập.",
        unlocked: state.progress.bestStreak >= 5
      },
      {
        icon: "👑",
        name: "Chinh Phục Vi-ét Toán 9",
        desc: "Giải đúng ít nhất 15/18 câu hỏi trong khu luyện tập.",
        unlocked: doneE.length >= 15
      }
    ];

    const badgesGrid = document.getElementById("badgesGrid");
    if (badgesGrid) {
      badgesGrid.innerHTML = badges
        .map(
          (b) => `
          <div class="badge-tile ${b.unlocked ? "unlocked" : ""}">
            <span class="badge-icon">${b.icon}</span>
            <strong>${b.name} ${b.unlocked ? "✅" : "🔒"}</strong>
            <span>${b.desc}</span>
          </div>
        `
        )
        .join("");
    }

    const riddlesList = document.getElementById("riddlesList");
    if (riddlesList) {
      riddlesList.innerHTML = funRiddles
        .map(
          (r) => `
          <div class="riddle-item">
            <div>${r.q}</div>
            <details>
              <summary>Xem lời giải đố vui</summary>
              <p class="riddle-answer">${r.a}</p>
            </details>
          </div>
        `
        )
        .join("");
    }
  }

  // =========================================================================
  // 6. KHỞI TẠO SỰ KIỆN KHI TRANG TẢI XONG
  // =========================================================================
  function applyMotionSetting() {
    document.body.classList.toggle("reduced-motion", state.progress.reducedMotion);
    const btn = document.getElementById("motionToggleBtn");
    if (btn) {
      btn.setAttribute("aria-pressed", String(state.progress.reducedMotion));
      btn.textContent = state.progress.reducedMotion ? "🍃 Chuyển động: Tắt" : "🍃 Chuyển động: Bật";
    }
  }

  function init() {
    // Tôn trọng prefers-reduced-motion của hệ điều hành ở lần đầu truy cập
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !window.localStorage.getItem(STORAGE_KEY)
    ) {
      state.progress.reducedMotion = true;
    }
    applyMotionSetting();

    // Nút điều hướng trên thanh Header
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    const brandLink = document.getElementById("brandLink");
    if (brandLink) {
      brandLink.addEventListener("click", (e) => {
        e.preventDefault();
        switchView("home");
      });
    }

    // Các nút hành động trên Trang chủ
    const startBtn = document.getElementById("startLearningBtn");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        const nextUnfinished = lessons.find((l) => !state.progress.completedLessons.includes(l.id));
        const target = nextUnfinished || lessons[0];
        switchView("learn", { lessonId: target.id });
      });
    }

    const quickPracticeBtn = document.getElementById("quickPracticeBtn");
    if (quickPracticeBtn) {
      quickPracticeBtn.addEventListener("click", () => switchView("practice"));
    }

    // Nút bật/tắt chuyển động
    const motionBtn = document.getElementById("motionToggleBtn");
    if (motionBtn) {
      motionBtn.addEventListener("click", () => {
        state.progress.reducedMotion = !state.progress.reducedMotion;
        applyMotionSetting();
        saveProgress();
      });
    }

    // Nút đặt lại tiến độ
    const resetBtn = document.getElementById("resetProgressBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const ok = window.confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ bài học và huy hiệu về ban đầu không?");
        if (!ok) return;
        const keepMotion = state.progress.reducedMotion;
        state.progress = getDefaultProgress();
        state.progress.reducedMotion = keepMotion;
        state.selectedMcqOption = {};
        saveProgress();
        renderHome();
      });
    }

    // Máy tính thử nghiệm Δ, S, P
    const runCalcBtn = document.getElementById("runCalcBtn");
    if (runCalcBtn) {
      runCalcBtn.addEventListener("click", runVietSandbox);
    }
    ["calcA", "calcB", "calcC"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter") runVietSandbox();
        });
      }
    });

    // Nút đổi lời nhắn động viên ở Góc thư giãn
    const newQuoteBtn = document.getElementById("newQuoteBtn");
    if (newQuoteBtn) {
      newQuoteBtn.addEventListener("click", () => {
        state.quoteIndex = (state.quoteIndex + 1) % Math.max(1, relaxQuotes.length);
        const quoteBox = document.getElementById("relaxQuoteBox");
        if (quoteBox) quoteBox.textContent = relaxQuotes[state.quoteIndex];
      });
    }

    // Render mặc định lần đầu
    renderHome();
    runVietSandbox();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
