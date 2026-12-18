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
  const skillGroups = window.VIET_SKILL_GROUPS || [];
  const flashcards = window.VIET_FLASHCARDS || [];
  const tutorPatterns = window.VIET_TUTOR_PATTERNS || [];
  const bugSpotters = window.VIET_BUG_SPOTTERS || [];
  const rubricExams = window.VIET_RUBRIC_EXAMS || [];
  const geoLessons = window.GEO_CIRCLE_LESSONS || [];
  const geoExercises = window.GEO_CIRCLE_EXERCISES || [];
  const memoryCards = window.VIET_MEMORY_CARDS || [];
  const relaxQuotes = window.VIET_RELAX_QUOTES || [];
  const funRiddles = window.VIET_FUN_RIDDLES || [];

  // Trạng thái hiện tại của giao diện & dữ liệu người học
  const state = {
    currentView: "home",
    activeLearnLevel: "co-ban",
    activeLessonId: "cb-1",
    activePracticeLevel: "co-ban",
    practiceStatusFilter: "all",
    practiceTypeFilter: "all",
    focusMode: false,
    focusIndex: 0,
    generatedByLevel: {
      "co-ban": [],
      "trung-cap": [],
      "nang-cao": []
    },
    selectedMcqOption: {}, // { [exerciseId]: index }
    selectedTfOption: {},  // { [exerciseId]: true | false }
    stepSortOrders: {},    // { [exerciseId]: [idx0, idx1, ...] }
    hintTier: {},          // { [exerciseId]: 0 | 1 | 2 }
    memoryMode: "flashcard",
    tutorTab: "patterns",
    circleTab: "lab",
    geoSelectedMcq: {},
    geoSelectedTf: {},
    rubricChecks: {},
    flashcardIndex: 0,
    flashcardFlipped: false,
    exam: {
      active: false,
      mode: "mixed",
      questions: [],
      answers: {},
      secondsLeft: 0,
      timerId: null,
      submitted: false
    },
    quoteIndex: 0,
    progress: loadProgress()
  };

  function getDefaultProgress() {
    return {
      completedLessons: [],  // mảng lessonId
      solvedExercises: [],   // mảng exerciseId (bài tĩnh)
      mistakeExercises: [],  // mảng exerciseId từng làm sai (chưa sửa đúng)
      masteredFlashcards: [],// mảng flashcardId đã thuộc
      solvedBugs: [],        // mảng bugId đã bắt lỗi đúng
      solvedGeo: [],         // mảng geoId đã giải đúng
      generatedSolvedCount: 0,
      bestExamScore: 0,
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
        mistakeExercises: Array.isArray(parsed.mistakeExercises) ? parsed.mistakeExercises : [],
        masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : [],
        solvedBugs: Array.isArray(parsed.solvedBugs) ? parsed.solvedBugs : [],
        solvedGeo: Array.isArray(parsed.solvedGeo) ? parsed.solvedGeo : [],
        generatedSolvedCount: Number(parsed.generatedSolvedCount) || 0,
        bestExamScore: Number(parsed.bestExamScore) || 0,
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
    if (viewName === "exam") renderExamView();
    if (viewName === "tutor") renderTutorView();
    if (viewName === "circles") renderCirclesView();
    if (viewName === "memory") renderMemoryView();
    if (viewName === "relax") renderRelaxView();

    window.scrollTo({ top: 0, behavior: state.progress.reducedMotion ? "auto" : "smooth" });
  }

  // =========================================================================
  // 4C. GÓC GIA SƯ LUYỆN THI VÀO LỚP 10 (PHẢN XẠ + BÚT ĐỎ + TỰ CHẤM 0.25Đ)
  // =========================================================================
  function renderTutorView() {
    document.querySelectorAll("[data-tutor-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tutor-tab") === state.tutorTab);
    });

    const tabPatterns = document.getElementById("tutorTabPatterns");
    const tabBugs = document.getElementById("tutorTabBugs");
    const tabRubrics = document.getElementById("tutorTabRubrics");
    const bugScoreEl = document.getElementById("bugSpotScoreText");

    if (bugScoreEl) {
      bugScoreEl.textContent = `${state.progress.solvedBugs.length} / ${bugSpotters.length}`;
    }

    if (tabPatterns) tabPatterns.hidden = state.tutorTab !== "patterns";
    if (tabBugs) tabBugs.hidden = state.tutorTab !== "bugs";
    if (tabRubrics) tabRubrics.hidden = state.tutorTab !== "rubrics";

    if (tabPatterns && state.tutorTab === "patterns") {
      tabPatterns.innerHTML = tutorPatterns
        .map(
          (p, i) => `
          <article class="pattern-card">
            <span class="level-tag" style="align-self:flex-start;">Mẫu phản xạ #${i + 1}</span>
            <h3>👀 ${p.pattern}</h3>
            <div class="pattern-trigger"><strong>⚡ Hướng xử lý chuẩn:</strong> ${p.trigger}</div>
            <div class="pattern-trap"><strong>⚠️ Bẫy hay mất điểm:</strong> ${p.trap}</div>
          </article>
        `
        )
        .join("");
    }

    if (tabBugs && state.tutorTab === "bugs") {
      tabBugs.innerHTML = bugSpotters
        .map((b, idx) => {
          const isSolved = state.progress.solvedBugs.includes(b.id);
          return `
            <article class="exercise-card ${isSolved ? "solved" : ""}" id="bug-card-${b.id}">
              <div class="exercise-card-header">
                <span class="ex-badge">🖊️ Bút đỏ #${idx + 1} • ${b.title}</span>
                ${isSolved ? `<span class="ex-solved-pill">✅ Đã bắt đúng lỗi</span>` : ""}
              </div>
              <div class="exercise-question">${b.problem}</div>
              <p style="margin:0 0 8px;font-size:0.9rem;color:var(--text-muted);"><strong>Nhiệm vụ:</strong> Bấm chọn đúng <strong>dòng bị sai hoặc thiếu điều kiện</strong> trong bài làm dưới đây:</p>
              <div class="bug-lines-list">
                ${b.lines
                  .map(
                    (line, lIdx) => `
                    <button type="button" class="bug-line-btn" data-bug-id="${b.id}" data-line-idx="${lIdx}">${line}</button>
                  `
                  )
                  .join("")}
              </div>
              <div class="feedback-box" id="bug-fb-${b.id}" hidden></div>
            </article>
          `;
        })
        .join("");

      tabBugs.querySelectorAll(".bug-line-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bugId = btn.getAttribute("data-bug-id");
          const lIdx = Number(btn.getAttribute("data-line-idx"));
          const bug = bugSpotters.find((item) => item.id === bugId);
          const fb = document.getElementById(`bug-fb-${bugId}`);
          const card = document.getElementById(`bug-card-${bugId}`);
          if (!bug || !fb || !card) return;

          card.querySelectorAll(".bug-line-btn").forEach((bEl) => bEl.classList.remove("bug-hit", "bug-miss"));
          fb.hidden = false;

          if (lIdx === bug.wrongLineIndex) {
            btn.classList.add("bug-hit");
            if (!state.progress.solvedBugs.includes(bug.id)) {
              state.progress.solvedBugs.push(bug.id);
              saveProgress();
            }
            if (bugScoreEl) bugScoreEl.textContent = `${state.progress.solvedBugs.length} / ${bugSpotters.length}`;
            card.classList.add("solved");
            fb.className = "feedback-box correct";
            fb.innerHTML = `<p class="feedback-title">🎯 Quá chuẩn! Bạn đã bắt đúng chỗ mất điểm!</p><p style="margin:0;"><strong>Lời bình gia sư:</strong> ${bug.tutorNote}</p>`;
          } else {
            btn.classList.add("bug-miss");
            fb.className = "feedback-box incorrect";
            fb.innerHTML = `<p class="feedback-title" style="margin:0;">🔍 Dòng này chưa phải chỗ lỗi chính đâu — hãy soi kỹ điều kiện <code>Δ</code>, dấu hoặc khai triển ở các dòng khác nhé!</p>`;
          }
        });
      });
    }

    if (tabRubrics && state.tutorTab === "rubrics") {
      tabRubrics.innerHTML = rubricExams
        .map((rb, idx) => {
          const checkedSet = state.rubricChecks[rb.id] || [];
          const totalPts = (checkedSet.length * 0.25).toFixed(2);
          return `
            <article class="exercise-card">
              <div class="exercise-card-header">
                <span class="ex-badge">📝 Tự luận #${idx + 1} • ${rb.source}</span>
              </div>
              <div class="exercise-question">${rb.problem}</div>
              <p style="margin:0 0 8px;font-size:0.9rem;color:var(--text-muted);">Hãy giải ra giấy nháp trước, sau đó tự tick các ý bạn đã trình bày đầy đủ để chấm điểm như giám khảo:</p>
              <div class="rubric-checklist">
                ${rb.rubricSteps
                  .map(
                    (st, sIdx) => `
                    <label class="rubric-row">
                      <input type="checkbox" data-rubric-id="${rb.id}" data-step-idx="${sIdx}" ${checkedSet.includes(sIdx) ? "checked" : ""} />
                      <span class="rubric-pts-badge">${st.pts}</span>
                      <span>${st.text}</span>
                    </label>
                  `
                  )
                  .join("")}
              </div>
              <div class="rubric-score-bar">
                <span>Điểm trình bày tự chấm:</span>
                <span id="rubric-total-${rb.id}">${totalPts} / 1.00 điểm</span>
              </div>
            </article>
          `;
        })
        .join("");

      tabRubrics.querySelectorAll("[data-rubric-id]").forEach((chk) => {
        chk.addEventListener("change", () => {
          const rId = chk.getAttribute("data-rubric-id");
          const sIdx = Number(chk.getAttribute("data-step-idx"));
          if (!state.rubricChecks[rId]) state.rubricChecks[rId] = [];
          const arr = state.rubricChecks[rId];
          if (chk.checked && !arr.includes(sIdx)) arr.push(sIdx);
          if (!chk.checked) {
            const p = arr.indexOf(sIdx);
            if (p !== -1) arr.splice(p, 1);
          }
          const scoreLabel = document.getElementById(`rubric-total-${rId}`);
          if (scoreLabel) scoreLabel.textContent = `${(arr.length * 0.25).toFixed(2)} / 1.00 điểm`;
        });
      });
    }
  }

  // =========================================================================
  // 4D. CHUYÊN ĐỀ HÌNH HỌC: ĐƯỜNG TRÒN NỘI TIẾP & ĐƯỜNG TRÒN NGOẠI TIẾP
  // =========================================================================
  function renderCircleLab() {
    const aEl = document.getElementById("triA");
    const bEl = document.getElementById("triB");
    const cEl = document.getElementById("triC");
    const svgBox = document.getElementById("circleLabSvgBox");
    const metricsBox = document.getElementById("circleLabMetrics");
    if (!aEl || !bEl || !cEl || !svgBox || !metricsBox) return;

    const a = parseFloat(aEl.value);
    const b = parseFloat(bEl.value);
    const c = parseFloat(cEl.value);
    const showCircum = document.getElementById("toggleCircum")?.checked !== false;
    const showIncircle = document.getElementById("toggleIncircle")?.checked !== false;
    const showGuides = document.getElementById("toggleGuides")?.checked !== false;

    if (
      Number.isNaN(a) ||
      Number.isNaN(b) ||
      Number.isNaN(c) ||
      a <= 0 ||
      b <= 0 ||
      c <= 0 ||
      a + b <= c + 1e-6 ||
      a + c <= b + 1e-6 ||
      b + c <= a + 1e-6
    ) {
      svgBox.innerHTML = `<p style="color:var(--error-text);font-weight:700;text-align:center;">⚠️ Ba số đo này chưa lập thành một tam giác!<br>Nhớ bất đẳng thức tam giác: tổng hai cạnh bất kỳ phải lớn hơn cạnh còn lại.</p>`;
      metricsBox.innerHTML = `<p style="margin:0;color:var(--text-muted);">Hãy thử nhập lại bộ 3 cạnh hợp lệ như <strong>6, 8, 10</strong> hoặc bấm các nút mẫu ở trên.</p>`;
      return;
    }

    // Đặt A(0, 0), B(c, 0), tính tọa độ C theo định lí côsin
    const Ax = 0, Ay = 0;
    const Bx = c, By = 0;
    const cosA = (b * b + c * c - a * a) / (2 * b * c);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const Cx = b * cosA;
    const Cy = b * sinA;

    const p = (a + b + c) / 2;
    const area = Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - c)));
    const r = area / p;
    const R = (a * b * c) / (4 * area);

    // Tâm nội tiếp I (tọa độ trọng tâm theo độ dài cạnh đối)
    const Ix = (a * Ax + b * Bx + c * Cx) / (a + b + c);
    const Iy = (a * Ay + b * By + c * Cy) / (a + b + c);

    // Tâm ngoại tiếp O
    const D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
    const Ox = ((Ax * Ax + Ay * Ay) * (By - Cy) + (Bx * Bx + By * By) * (Cy - Ay) + (Cx * Cx + Cy * Cy) * (Ay - By)) / D;
    const Oy = ((Ax * Ax + Ay * Ay) * (Cx - Bx) + (Bx * Bx + By * By) * (Ax - Cx) + (Cx * Cx + Cy * Cy) * (Bx - Ax)) / D;

    // Xác định loại tam giác (nhọn / vuông / tù)
    const sides = [a, b, c].sort((x, y) => x - y);
    const diffSq = sides[0] * sides[0] + sides[1] * sides[1] - sides[2] * sides[2];
    let triType = "Tam giác nhọn";
    let oPosNote = "Tâm ngoại tiếp <strong>O nằm bên trong</strong> tam giác.";
    if (Math.abs(diffSq) < 1e-5) {
      triType = "Tam giác vuông";
      oPosNote = "Tâm ngoại tiếp <strong>O nằm đúng tại trung điểm cạnh huyền</strong> (<code>R = c/2</code>)!";
    } else if (diffSq < 0) {
      triType = "Tam giác tù";
      oPosNote = "Tâm ngoại tiếp <strong>O nằm hẳn bên ngoài</strong> tam giác (phía đối diện góc tù)!";
    }
    if (Math.abs(a - b) < 1e-5 && Math.abs(b - c) < 1e-5) {
      triType = "Tam giác đều";
      oPosNote = "Tâm ngoại tiếp <strong>O trùng khít tâm nội tiếp I</strong> và luôn có <code>R = 2r</code>!";
    }

    // Tự động co giãn khung hình SVG chuẩn tỷ lệ 1:1
    const W = 380;
    const H = 310;
    const pad = 26;
    const minX = Math.min(Ax, Bx, Cx, showCircum ? Ox - R : Ax);
    const maxX = Math.max(Ax, Bx, Cx, showCircum ? Ox + R : Bx);
    const minY = Math.min(Ay, By, Cy, showCircum ? Oy - R : Ay);
    const maxY = Math.max(Ay, By, Cy, showCircum ? Oy + R : Cy);

    const spanX = Math.max(1e-3, maxX - minX);
    const spanY = Math.max(1e-3, maxY - minY);
    const scale = Math.min((W - 2 * pad) / spanX, (H - 2 * pad) / spanY);
    const offsetX = (W - spanX * scale) / 2 - minX * scale;
    const offsetY = (H - spanY * scale) / 2 + maxY * scale;

    const mx = (x) => (x * scale + offsetX).toFixed(1);
    const my = (y) => (offsetY - y * scale).toFixed(1);

    const M_AB = [(Ax + Bx) / 2, (Ay + By) / 2];
    const M_BC = [(Bx + Cx) / 2, (By + Cy) / 2];
    const M_CA = [(Cx + Ax) / 2, (Cy + Ay) / 2];

    svgBox.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minh họa đường tròn nội tiếp và ngoại tiếp tam giác ABC">
        <rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="#f7fbf5" />
        ${
          showCircum
            ? `<circle cx="${mx(Ox)}" cy="${my(Oy)}" r="${(R * scale).toFixed(1)}" fill="rgba(59, 130, 184, 0.08)" stroke="#2e74a8" stroke-width="2" />`
            : ""
        }
        ${
          showIncircle
            ? `<circle cx="${mx(Ix)}" cy="${my(Iy)}" r="${(r * scale).toFixed(1)}" fill="rgba(217, 107, 67, 0.12)" stroke="#d96b43" stroke-width="2" />`
            : ""
        }
        ${
          showGuides && showCircum
            ? `
            <line x1="${mx(Ox)}" y1="${my(Oy)}" x2="${mx(M_AB[0])}" y2="${my(M_AB[1])}" stroke="#2e74a8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
            <line x1="${mx(Ox)}" y1="${my(Oy)}" x2="${mx(M_BC[0])}" y2="${my(M_BC[1])}" stroke="#2e74a8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
            <line x1="${mx(Ox)}" y1="${my(Oy)}" x2="${mx(M_CA[0])}" y2="${my(M_CA[1])}" stroke="#2e74a8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
          `
            : ""
        }
        ${
          showGuides && showIncircle
            ? `
            <line x1="${mx(Ix)}" y1="${my(Iy)}" x2="${mx(Ax)}" y2="${my(Ay)}" stroke="#d96b43" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75" />
            <line x1="${mx(Ix)}" y1="${my(Iy)}" x2="${mx(Bx)}" y2="${my(By)}" stroke="#d96b43" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75" />
            <line x1="${mx(Ix)}" y1="${my(Iy)}" x2="${mx(Cx)}" y2="${my(Cy)}" stroke="#d96b43" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75" />
          `
            : ""
        }
        <polygon points="${mx(Ax)},${my(Ay)} ${mx(Bx)},${my(By)} ${mx(Cx)},${my(Cy)}" fill="rgba(92,148,110,0.08)" stroke="#2f5d40" stroke-width="2.4" stroke-linejoin="round" />
        <text x="${(Number(mx(Ax)) - 12).toFixed(1)}" y="${(Number(my(Ay)) + 14).toFixed(1)}" font-size="13" font-weight="800" fill="#23422e">A</text>
        <text x="${(Number(mx(Bx)) + 6).toFixed(1)}" y="${(Number(my(By)) + 14).toFixed(1)}" font-size="13" font-weight="800" fill="#23422e">B</text>
        <text x="${mx(Cx)}" y="${(Number(my(Cy)) - 8).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#23422e">C</text>
        ${
          showCircum
            ? `<circle cx="${mx(Ox)}" cy="${my(Oy)}" r="4.5" fill="#2e74a8" stroke="#fff" stroke-width="1.5" />
               <text x="${(Number(mx(Ox)) + 7).toFixed(1)}" y="${(Number(my(Oy)) - 5).toFixed(1)}" font-size="12" font-weight="800" fill="#1e5a87">O</text>`
            : ""
        }
        ${
          showIncircle
            ? `<circle cx="${mx(Ix)}" cy="${my(Iy)}" r="4.5" fill="#d96b43" stroke="#fff" stroke-width="1.5" />
               <text x="${(Number(mx(Ix)) - 12).toFixed(1)}" y="${(Number(my(Iy)) + 4).toFixed(1)}" font-size="12" font-weight="800" fill="#a84321">I</text>`
            : ""
        }
      </svg>
    `;

    metricsBox.innerHTML = `
      <div><span class="level-tag">${triType}</span></div>
      <div class="circle-metric-grid">
        <div class="circle-metric-tile">
          <span>🔵 Bán kính ngoại tiếp R</span>
          <strong style="color:#2e74a8;">${R.toFixed(2)}</strong>
        </div>
        <div class="circle-metric-tile">
          <span>🟠 Bán kính nội tiếp r</span>
          <strong style="color:#d96b43;">${r.toFixed(2)}</strong>
        </div>
        <div class="circle-metric-tile">
          <span>📐 Diện tích S (Heron)</span>
          <strong>${area.toFixed(2)}</strong>
        </div>
        <div class="circle-metric-tile">
          <span>📏 Nửa chu vi p</span>
          <strong>${p.toFixed(2)}</strong>
        </div>
      </div>
      <p style="margin:4px 0 0;">• <strong>Vị trí tâm O:</strong> ${oPosNote}</p>
      <p style="margin:0;">• <strong>Vị trí tâm I:</strong> Tâm nội tiếp <strong>I luôn nằm bên trong</strong> tam giác và tiếp xúc cả 3 cạnh.</p>
      <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">Kiểm chứng công thức: <code>R = abc/(4S)</code> • <code>r = S/p</code> • Bất đẳng thức Euler: <code>R ≥ 2r</code> (tỉ số hiện tại: <code>R/r = ${(R / r).toFixed(2)}</code>).</p>
    `;
  }

  function renderCirclesView() {
    document.querySelectorAll("[data-circle-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-circle-tab") === state.circleTab);
    });

    const labEl = document.getElementById("circleTabLab");
    const theoryEl = document.getElementById("circleTabTheory");
    const pracEl = document.getElementById("circleTabPractice");
    const geoScoreEl = document.getElementById("geoScoreText");

    if (geoScoreEl) geoScoreEl.textContent = `${state.progress.solvedGeo.length} / ${geoExercises.length}`;
    if (labEl) labEl.hidden = state.circleTab !== "lab";
    if (theoryEl) theoryEl.hidden = state.circleTab !== "theory";
    if (pracEl) pracEl.hidden = state.circleTab !== "practice";

    if (state.circleTab === "lab") {
      renderCircleLab();
    }

    if (theoryEl && state.circleTab === "theory") {
      theoryEl.innerHTML = geoLessons
        .map(
          (gl) => `
          <article class="geo-lesson-card">
            <span class="level-tag" style="align-self:flex-start;">${gl.tag}</span>
            <h3>${gl.title}</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${gl.summary}</p>
            <ul class="geo-points-list">
              ${gl.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            <div class="pattern-trigger" style="margin-top:auto;"><strong>🧑‍🏫 Mẹo gia sư:</strong> ${gl.tutorTip}</div>
          </article>
        `
        )
        .join("");
    }

    if (pracEl && state.circleTab === "practice") {
      pracEl.innerHTML = geoExercises
        .map((gx, idx) => {
          const isSolved = state.progress.solvedGeo.includes(gx.id);
          let bodyHtml = "";
          if (gx.type === "mcq") {
            const letters = ["A", "B", "C", "D"];
            bodyHtml = `
              <div class="mcq-options-grid">
                ${gx.options
                  .map(
                    (opt, oIdx) => `
                    <button type="button" class="option-btn ${state.geoSelectedMcq[gx.id] === oIdx ? "selected" : ""}" data-geo-mcq="${gx.id}" data-geo-opt="${oIdx}">
                      <strong>${letters[oIdx]}.</strong> ${opt}
                    </button>
                  `
                  )
                  .join("")}
              </div>
            `;
          } else if (gx.type === "true-false") {
            bodyHtml = `
              <div class="tf-options-grid">
                <button type="button" class="tf-btn ${state.geoSelectedTf[gx.id] === true ? "selected" : ""}" data-geo-tf="${gx.id}" data-geo-tf-val="true">✅ Nhận định ĐÚNG</button>
                <button type="button" class="tf-btn ${state.geoSelectedTf[gx.id] === false ? "selected" : ""}" data-geo-tf="${gx.id}" data-geo-tf-val="false">❌ Nhận định SAI</button>
              </div>
            `;
          } else {
            bodyHtml = `
              <div class="input-answer-row">
                <input type="text" class="answer-input" id="geo-input-${gx.id}" placeholder="${gx.placeholder || "Nhập đáp án..."}" />
              </div>
            `;
          }

          return `
            <article class="exercise-card ${isSolved ? "solved" : ""}" id="geo-card-${gx.id}">
              <div class="exercise-card-header">
                <span class="ex-badge">Hình học #${idx + 1} • ${gx.tag}</span>
                ${isSolved ? `<span class="ex-solved-pill">✅ Đã giải đúng</span>` : ""}
              </div>
              <div class="exercise-question">${gx.question}</div>
              ${bodyHtml}
              <div class="exercise-actions-row">
                <button type="button" class="btn btn-primary" data-geo-check="${gx.id}">✔️ Kiểm tra</button>
                <button type="button" class="btn btn-warm" data-geo-hint="${gx.id}">💡 Gợi ý</button>
              </div>
              <div class="hint-box" id="geo-hint-${gx.id}" hidden><strong>💡 Gợi ý:</strong> ${gx.hint}</div>
              <div class="feedback-box" id="geo-fb-${gx.id}" hidden></div>
            </article>
          `;
        })
        .join("");

      pracEl.querySelectorAll("[data-geo-mcq]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-geo-mcq");
          const optIdx = Number(btn.getAttribute("data-geo-opt"));
          state.geoSelectedMcq[id] = optIdx;
          const card = document.getElementById(`geo-card-${id}`);
          if (card) card.querySelectorAll(".option-btn").forEach((b, i) => b.classList.toggle("selected", i === optIdx));
        });
      });

      pracEl.querySelectorAll("[data-geo-tf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-geo-tf");
          const val = btn.getAttribute("data-geo-tf-val") === "true";
          state.geoSelectedTf[id] = val;
          const card = document.getElementById(`geo-card-${id}`);
          if (card) card.querySelectorAll(".tf-btn").forEach((b) => b.classList.toggle("selected", b.getAttribute("data-geo-tf-val") === String(val)));
        });
      });

      pracEl.querySelectorAll("[data-geo-hint]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const box = document.getElementById(`geo-hint-${btn.getAttribute("data-geo-hint")}`);
          if (box) box.hidden = !box.hidden;
        });
      });

      pracEl.querySelectorAll("[data-geo-check]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-geo-check");
          const gx = geoExercises.find((item) => item.id === id);
          const fb = document.getElementById(`geo-fb-${id}`);
          const card = document.getElementById(`geo-card-${id}`);
          if (!gx || !fb || !card) return;

          let ok = false;
          if (gx.type === "mcq") {
            if (typeof state.geoSelectedMcq[id] !== "number") {
              fb.hidden = false;
              fb.className = "feedback-box incorrect";
              fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Hãy chọn một đáp án trước nhé!</p>`;
              return;
            }
            ok = state.geoSelectedMcq[id] === gx.correctIndex;
          } else if (gx.type === "true-false") {
            if (typeof state.geoSelectedTf[id] !== "boolean") {
              fb.hidden = false;
              fb.className = "feedback-box incorrect";
              fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Hãy chọn Đúng hoặc Sai trước nhé!</p>`;
              return;
            }
            ok = state.geoSelectedTf[id] === gx.correctBool;
          } else {
            const inp = document.getElementById(`geo-input-${id}`);
            const raw = inp ? inp.value : "";
            if (!raw.trim()) {
              fb.hidden = false;
              fb.className = "feedback-box incorrect";
              fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Hãy nhập đáp án trước nhé!</p>`;
              return;
            }
            ok = checkInputAnswer(gx, raw);
          }

          fb.hidden = false;
          if (ok) {
            if (!state.progress.solvedGeo.includes(id)) {
              state.progress.solvedGeo.push(id);
              saveProgress();
            }
            if (geoScoreEl) geoScoreEl.textContent = `${state.progress.solvedGeo.length} / ${geoExercises.length}`;
            card.classList.add("solved");
            fb.className = "feedback-box correct";
            fb.innerHTML = `<p class="feedback-title">🎉 Chính xác!</p><p style="margin:0;">${gx.explanation}</p>`;
          } else {
            fb.className = "feedback-box incorrect";
            fb.innerHTML = `<p class="feedback-title">🌱 Chưa khớp rồi — xem gợi ý nhé!</p><p style="margin:0;">${gx.hint}</p>`;
          }
        });
      });
    }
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

    renderSkillDiagnostics();
  }

  function renderSkillDiagnostics() {
    const gridEl = document.getElementById("skillBarsGrid");
    const adviceEl = document.getElementById("diagnosticsAdvice");
    const mistakesBtn = document.getElementById("openMistakesBtn");
    const mistakesBadge = document.getElementById("mistakesCountBadge");
    if (!gridEl) return;

    const mistakeCount = state.progress.mistakeExercises.length;
    if (mistakesBtn && mistakesBadge) {
      mistakesBadge.textContent = String(mistakeCount);
      mistakesBtn.hidden = mistakeCount === 0;
    }

    let weakest = null;
    const cardsHtml = skillGroups
      .map((sg) => {
        const groupEx = exercises.filter((ex) => sg.lessonIds.includes(ex.lessonId));
        const solvedCount = groupEx.filter((ex) => state.progress.solvedExercises.includes(ex.id)).length;
        const pct = groupEx.length > 0 ? Math.round((solvedCount / groupEx.length) * 100) : 0;
        const fillClass = pct < 40 ? "low" : pct < 80 ? "mid" : "";

        if (!weakest || pct < weakest.pct) {
          weakest = { sg, pct, solvedCount, total: groupEx.length };
        }

        return `
          <div class="skill-bar-card">
            <div class="skill-bar-top">
              <span>${sg.icon} ${sg.name}</span>
              <span class="skill-bar-pct">${pct}%</span>
            </div>
            <div class="skill-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
              <div class="skill-fill ${fillClass}" style="width:${pct}%"></div>
            </div>
            <div class="skill-bar-foot">
              <span>Đã đúng ${solvedCount}/${groupEx.length} câu</span>
              <button type="button" class="skill-drill-link" data-skill-level="${sg.levelId}">Luyện ngay →</button>
            </div>
          </div>
        `;
      })
      .join("");

    gridEl.innerHTML = cardsHtml;
    gridEl.querySelectorAll("[data-skill-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceStatusFilter = "unsolved";
        state.practiceTypeFilter = "all";
        switchView("practice", { levelId: btn.getAttribute("data-skill-level") });
      });
    });

    if (adviceEl && weakest) {
      if (state.progress.solvedExercises.length === 0) {
        adviceEl.innerHTML = `Hãy thử giải vài câu hoặc làm <strong>Thi thử 15 phút</strong> để Mầm Nhỏ chẩn đoán chính xác điểm mạnh và lỗ hổng của bạn!`;
      } else if (weakest.pct === 100) {
        adviceEl.innerHTML = `🎉 Xuất sắc! Bạn đã hoàn thành 100% cả 6 nhóm kỹ năng — thử ngay <strong>Máy sinh đề vô hạn</strong> hoặc <strong>Thi thử vào 10</strong> nhé!`;
      } else {
        adviceEl.innerHTML = `💡 Mầm Nhỏ gợi ý: Kỹ năng cần ưu tiên nhất hiện tại là <strong>${weakest.sg.icon} ${weakest.sg.name}</strong> (đang đạt ${weakest.pct}%).`;
      }
    }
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
      renderParabolaSvg(a, b, c, delta);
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
    renderParabolaSvg(a, b, c, delta);
  }

  // Vẽ đồ thị Parabol y = ax² + bx + c trực quan bằng SVG động
  function renderParabolaSvg(a, b, c, delta) {
    const canvas = document.getElementById("parabolaCanvas");
    const caption = document.getElementById("parabolaCaption");
    if (!canvas) return;

    const W = 320;
    const H = 195;
    const vx = -b / (2 * a);
    const vy = a * vx * vx + b * vx + c;

    let halfSpanX = 4.5;
    let roots = [];
    if (delta > 1e-12) {
      const r1 = (-b - Math.sqrt(delta)) / (2 * a);
      const r2 = (-b + Math.sqrt(delta)) / (2 * a);
      roots = [r1, r2];
      halfSpanX = Math.max(4, Math.abs(r2 - r1) * 0.95);
    } else if (Math.abs(delta) <= 1e-12) {
      roots = [vx];
      halfSpanX = 4;
    }

    const xMin = vx - halfSpanX;
    const xMax = vx + halfSpanX;
    const sampleY = [];
    for (let i = 0; i <= 40; i++) {
      const x = xMin + (i / 40) * (xMax - xMin);
      sampleY.push(a * x * x + b * x + c);
    }
    let yMin = Math.min(0, vy, ...sampleY);
    let yMax = Math.max(0, vy, ...sampleY);
    const yPad = Math.max(1.5, (yMax - yMin) * 0.18);
    yMin -= yPad;
    yMax += yPad;

    const mapX = (x) => 22 + ((x - xMin) / (xMax - xMin)) * (W - 44);
    const mapY = (y) => H - 18 - ((y - yMin) / (yMax - yMin)) * (H - 36);

    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = xMin + (i / 60) * (xMax - xMin);
      const y = a * x * x + b * x + c;
      pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
    }

    const xAxisY = mapY(0);
    const yAxisX = mapX(0);
    const showYAxis = 0 >= xMin && 0 <= xMax;

    const rootsSvg = roots
      .map((r, i) => {
        const cx = mapX(r).toFixed(1);
        const cy = xAxisY.toFixed(1);
        const label = roots.length === 1 ? `x₁=x₂=${formatNumberClean(r)}` : `x${i + 1}=${formatNumberClean(r)}`;
        return `
          <circle cx="${cx}" cy="${cy}" r="5" fill="#d96b43" stroke="#fff" stroke-width="2" />
          <text x="${cx}" y="${Math.max(14, xAxisY - 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8f3322">${label}</text>
        `;
      })
      .join("");

    canvas.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Đồ thị parabol y = ax² + bx + c">
        <rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#f7fbf5" />
        <line x1="16" y1="${xAxisY.toFixed(1)}" x2="${W - 16}" y2="${xAxisY.toFixed(1)}" stroke="#7e947c" stroke-width="1.5" />
        <text x="${W - 14}" y="${(xAxisY - 5).toFixed(1)}" font-size="10" fill="#5e725c" text-anchor="end">Ox</text>
        ${showYAxis ? `<line x1="${yAxisX.toFixed(1)}" y1="12" x2="${yAxisX.toFixed(1)}" y2="${H - 12}" stroke="#b8cab5" stroke-width="1.2" stroke-dasharray="4 3" />` : ""}
        <polyline fill="none" stroke="#3c7a57" stroke-width="2.6" stroke-linecap="round" points="${pts.join(" ")}" />
        <circle cx="${mapX(vx).toFixed(1)}" cy="${mapY(vy).toFixed(1)}" r="3.5" fill="#3c7a57" />
        ${rootsSvg}
      </svg>
    `;

    if (caption) {
      if (delta > 1e-12) {
        caption.innerHTML = `Parabol <strong>cắt trục Ox tại 2 điểm</strong> ⇒ 2 nghiệm thực phân biệt (đỉnh tại <code>x = ${formatNumberClean(vx)}</code>).`;
      } else if (Math.abs(delta) <= 1e-12) {
        caption.innerHTML = `Parabol <strong>tiếp xúc trục Ox tại đúng 1 điểm</strong> ⇒ nghiệm kép <code>x₁ = x₂ = ${formatNumberClean(vx)}</code>.`;
      } else {
        caption.innerHTML = `Parabol <strong>không cắt trục Ox</strong> (nằm hẳn ${a > 0 ? "phía trên" : "phía dưới"} trục hoành) ⇒ <strong>vô nghiệm thực</strong>!`;
      }
    }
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
    const pairTarget =
      Array.isArray(exercise.pairTarget)
        ? exercise.pairTarget
        : exercise.answerMode === "unordered-pair" && exercise.acceptedAnswers && exercise.acceptedAnswers[0]
          ? String(exercise.acceptedAnswers[0]).split(",").map((s) => s.trim())
          : null;

    if (exercise.answerMode === "unordered-pair" && Array.isArray(pairTarget) && pairTarget.length === 2) {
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
        const tNums = pairTarget.map(parseMathNumber);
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

  function getAllExercisesForLevel(levelId) {
    const base = exercises.filter((e) => e.levelId === levelId);
    const gen = state.generatedByLevel[levelId] || [];
    return gen.concat(base);
  }

  function findAnyExerciseById(exId) {
    const fromBase = exercises.find((e) => e.id === exId);
    if (fromBase) return fromBase;
    for (const lvl of Object.keys(state.generatedByLevel)) {
      const found = state.generatedByLevel[lvl].find((e) => e.id === exId);
      if (found) return found;
    }
    return null;
  }

  function getExerciseTypeLabel(type) {
    if (type === "mcq") return "Trắc nghiệm";
    if (type === "true-false") return "Bẫy Đúng / Sai";
    if (type === "step-sort") return "Sắp xếp bước giải";
    return "Nhập đáp án";
  }

  function ensureStepSortOrder(ex) {
    if (ex.type !== "step-sort") return [];
    if (!state.stepSortOrders[ex.id]) {
      const n = ex.steps.length;
      const arr = Array.from({ length: n }, (_, i) => i);
      // Xáo trộn sao cho khác thứ tự chuẩn [0, 1, 2, ...]
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
      if (arr.every((v, i) => v === i) && arr.length > 1) {
        const tmp = arr[0];
        arr[0] = arr[1];
        arr[1] = tmp;
      }
      state.stepSortOrders[ex.id] = arr;
    }
    return state.stepSortOrders[ex.id];
  }

  function renderPracticeView() {
    renderLevelTabs("practiceLevelTabs", state.activePracticeLevel, (newLevelId) => {
      state.activePracticeLevel = newLevelId;
      state.focusIndex = 0;
      renderPracticeView();
    });

    // Đồng bộ dropdown bộ lọc
    const statusSel = document.getElementById("practiceStatusFilter");
    const typeSel = document.getElementById("practiceTypeFilter");
    const focusBtn = document.getElementById("toggleFocusModeBtn");
    if (statusSel) statusSel.value = state.practiceStatusFilter;
    if (typeSel) typeSel.value = state.practiceTypeFilter;
    if (focusBtn) {
      focusBtn.setAttribute("aria-pressed", String(state.focusMode));
      focusBtn.textContent = state.focusMode ? "🎯 Chế độ từng câu: Bật" : "🎯 Chế độ từng câu: Tắt";
    }

    const baseLevelExercises = exercises.filter((e) => e.levelId === state.activePracticeLevel);
    const solvedInLevel = baseLevelExercises.filter((e) => state.progress.solvedExercises.includes(e.id)).length;
    const scoreEl = document.getElementById("levelPracticeScore");
    if (scoreEl) {
      scoreEl.textContent = `${solvedInLevel} / ${baseLevelExercises.length}`;
    }

    // Lọc danh sách hiển thị
    const allInLevel = getAllExercisesForLevel(state.activePracticeLevel);
    const filtered = allInLevel.filter((ex) => {
      const isSolved = state.progress.solvedExercises.includes(ex.id);
      const isMistake = state.progress.mistakeExercises.includes(ex.id);
      if (state.practiceStatusFilter === "unsolved" && isSolved) return false;
      if (state.practiceStatusFilter === "solved" && !isSolved) return false;
      if (state.practiceStatusFilter === "mistakes" && !isMistake) return false;
      if (state.practiceTypeFilter !== "all" && ex.type !== state.practiceTypeFilter) return false;
      return true;
    });

    const listEl = document.getElementById("exerciseListContainer");
    const focusNavBar = document.getElementById("focusNavBar");
    const focusCounterText = document.getElementById("focusCounterText");
    if (!listEl) return;

    if (filtered.length === 0) {
      if (focusNavBar) focusNavBar.hidden = true;
      listEl.innerHTML = `
        <div class="empty-filter-state">
          <p style="font-size:1.05rem;font-weight:700;margin:0 0 8px;">🌿 Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
          <p style="margin:0 0 14px;">Bạn có thể đổi bộ lọc về <strong>Tất cả bài tập</strong> hoặc bấm <strong>🎲 Sinh thêm 3 bài mới</strong> để luyện tiếp!</p>
          <button type="button" class="btn btn-secondary btn-sm" id="resetPracticeFiltersBtn">Hiển thị tất cả câu hỏi</button>
        </div>
      `;
      const resetFilterBtn = document.getElementById("resetPracticeFiltersBtn");
      if (resetFilterBtn) {
        resetFilterBtn.addEventListener("click", () => {
          state.practiceStatusFilter = "all";
          state.practiceTypeFilter = "all";
          renderPracticeView();
        });
      }
      return;
    }

    let visibleList = filtered;
    if (state.focusMode) {
      if (state.focusIndex >= filtered.length) state.focusIndex = 0;
      if (state.focusIndex < 0) state.focusIndex = filtered.length - 1;
      visibleList = [filtered[state.focusIndex]];
      if (focusNavBar) focusNavBar.hidden = false;
      if (focusCounterText) {
        focusCounterText.textContent = `Câu ${state.focusIndex + 1} / ${filtered.length}`;
      }
    } else if (focusNavBar) {
      focusNavBar.hidden = true;
    }

    listEl.innerHTML = visibleList
      .map((ex, idxInVisible) => {
        const displayNum = state.focusMode ? state.focusIndex + 1 : idxInVisible + 1;
        const isSolved = state.progress.solvedExercises.includes(ex.id);
        const isMistake = state.progress.mistakeExercises.includes(ex.id);
        const relatedLesson = lessons.find((l) => l.id === ex.lessonId);
        const lessonLabel = relatedLesson ? relatedLesson.title.split(":")[0] : "Bài học";

        let interactionHtml = "";
        if (ex.type === "mcq") {
          const letters = ["A", "B", "C", "D"];
          interactionHtml = `
            <div class="mcq-options-grid" role="radiogroup" aria-label="Các lựa chọn câu ${displayNum}">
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
        } else if (ex.type === "true-false") {
          const chosen = state.selectedTfOption[ex.id];
          interactionHtml = `
            <div class="tf-options-grid" role="radiogroup" aria-label="Chọn Đúng hoặc Sai cho câu ${displayNum}">
              <button type="button" class="tf-btn ${chosen === true ? "selected" : ""}" data-tf-ex="${ex.id}" data-tf-val="true">✅ Nhận định ĐÚNG</button>
              <button type="button" class="tf-btn ${chosen === false ? "selected" : ""}" data-tf-ex="${ex.id}" data-tf-val="false">❌ Nhận định SAI (Có bẫy!)</button>
            </div>
          `;
        } else if (ex.type === "step-sort") {
          const order = ensureStepSortOrder(ex);
          interactionHtml = `
            <ol class="step-sort-list" id="sortlist-${ex.id}">
              ${order
                .map(
                  (stepIdx, pos) => `
                  <li class="step-sort-item">
                    <span class="step-order-num">${pos + 1}</span>
                    <span class="step-sort-text">${ex.steps[stepIdx]}</span>
                    <span class="step-move-controls">
                      <button type="button" class="step-move-btn" data-move-ex="${ex.id}" data-move-pos="${pos}" data-move-dir="-1" ${pos === 0 ? "disabled" : ""} aria-label="Đưa bước này lên">↑</button>
                      <button type="button" class="step-move-btn" data-move-ex="${ex.id}" data-move-pos="${pos}" data-move-dir="1" ${pos === order.length - 1 ? "disabled" : ""} aria-label="Đưa bước này xuống">↓</button>
                    </span>
                  </li>
                `
                )
                .join("")}
            </ol>
          `;
        } else {
          interactionHtml = `
            <div class="input-answer-row">
              <input
                type="text"
                class="answer-input"
                id="input-${ex.id}"
                placeholder="${ex.placeholder || "Nhập đáp án của bạn..."}"
                aria-label="Nhập đáp án cho câu ${displayNum}"
              />
            </div>
            <div class="math-keypad" aria-label="Bàn phím ký hiệu toán học nhanh">
              <span class="math-keypad-label">Chèn nhanh:</span>
              <button type="button" class="math-key-btn" data-insert-target="input-${ex.id}" data-insert-char="-">−</button>
              <button type="button" class="math-key-btn" data-insert-target="input-${ex.id}" data-insert-char="/">/</button>
              <button type="button" class="math-key-btn" data-insert-target="input-${ex.id}" data-insert-char=", ">,</button>
              <button type="button" class="math-key-btn" data-insert-target="input-${ex.id}" data-insert-char="√">√</button>
              <button type="button" class="math-key-btn" data-insert-target="input-${ex.id}" data-insert-char="±">±</button>
            </div>
          `;
        }

        const currentHintTier = state.hintTier[ex.id] || 0;
        const hintBtnLabel =
          ex.hint2 && currentHintTier === 1
            ? "💡 Gợi ý tầng 2 (Công thức)"
            : currentHintTier > 0
              ? "💡 Ẩn gợi ý"
              : "💡 Xem gợi ý";

        return `
          <div class="exercise-card ${isSolved ? "solved" : ""}" id="card-${ex.id}">
            <div class="exercise-card-header">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <span class="ex-badge">Câu ${displayNum} • ${getExerciseTypeLabel(ex.type)} • ${lessonLabel}</span>
                ${ex.isGenerated ? `<span class="ex-gen-pill">🎲 Đề sinh mới</span>` : ""}
                ${ex.trapTag ? `<span class="ex-badge">⚠️ ${ex.trapTag}</span>` : ""}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                ${isMistake ? `<span class="ex-mistake-pill">🔁 Cần ôn lại</span>` : ""}
                ${isSolved ? `<span class="ex-solved-pill">✅ Đã giải đúng</span>` : ""}
              </div>
            </div>

            <div class="exercise-question">${ex.question}</div>

            ${interactionHtml}

            <div class="exercise-actions-row">
              <button type="button" class="btn btn-primary" data-check-ex="${ex.id}">✔️ Kiểm tra đáp án</button>
              <button type="button" class="btn btn-warm" data-hint-ex="${ex.id}">${hintBtnLabel}</button>
              <button type="button" class="btn btn-secondary" data-solution-ex="${ex.id}">📖 Xem lời giải</button>
            </div>

            <div class="hint-box" id="hint-${ex.id}" ${currentHintTier === 0 ? "hidden" : ""}>
              <div><strong>💡 Gợi ý bước 1 (Hướng đi):</strong> ${ex.hint}</div>
              ${ex.hint2 && currentHintTier >= 2 ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #d5c18b;"><strong>🔑 Gợi ý bước 2 (Công thức):</strong> ${ex.hint2}</div>` : ""}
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

    // Gắn sự kiện chọn Đúng / Sai
    listEl.querySelectorAll(".tf-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-tf-ex");
        const val = btn.getAttribute("data-tf-val") === "true";
        state.selectedTfOption[exId] = val;
        const card = document.getElementById(`card-${exId}`);
        if (card) {
          card.querySelectorAll(".tf-btn").forEach((b) => {
            b.classList.toggle("selected", b.getAttribute("data-tf-val") === String(val));
          });
        }
      });
    });

    // Gắn sự kiện di chuyển bước trong Step-Sort
    listEl.querySelectorAll(".step-move-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-move-ex");
        const pos = Number(btn.getAttribute("data-move-pos"));
        const dir = Number(btn.getAttribute("data-move-dir"));
        const order = state.stepSortOrders[exId];
        if (!order) return;
        const target = pos + dir;
        if (target < 0 || target >= order.length) return;
        const tmp = order[pos];
        order[pos] = order[target];
        order[target] = tmp;
        renderPracticeView();
      });
    });

    // Gắn sự kiện bàn phím toán học nhanh
    listEl.querySelectorAll(".math-key-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-insert-target");
        const ch = btn.getAttribute("data-insert-char");
        const inp = document.getElementById(targetId);
        if (!inp) return;
        const start = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
        inp.focus();
        inp.setSelectionRange(start + ch.length, start + ch.length);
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

    // Gắn sự kiện Kiểm tra / Gợi ý 2 tầng / Xem lời giải
    listEl.querySelectorAll("[data-check-ex]").forEach((btn) => {
      btn.addEventListener("click", () => gradeExercise(btn.getAttribute("data-check-ex")));
    });

    listEl.querySelectorAll("[data-hint-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-hint-ex");
        const ex = findAnyExerciseById(exId);
        const cur = state.hintTier[exId] || 0;
        if (ex && ex.hint2) {
          state.hintTier[exId] = cur === 0 ? 1 : cur === 1 ? 2 : 0;
        } else {
          state.hintTier[exId] = cur === 0 ? 1 : 0;
        }
        const hintBox = document.getElementById(`hint-${exId}`);
        const tier = state.hintTier[exId];
        if (hintBox && ex) {
          hintBox.hidden = tier === 0;
          hintBox.innerHTML = `
            <div><strong>💡 Gợi ý bước 1 (Hướng đi):</strong> ${ex.hint}</div>
            ${ex.hint2 && tier >= 2 ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #d5c18b;"><strong>🔑 Gợi ý bước 2 (Công thức):</strong> ${ex.hint2}</div>` : ""}
          `;
        }
        btn.textContent =
          ex && ex.hint2 && tier === 1
            ? "💡 Gợi ý tầng 2 (Công thức)"
            : tier > 0
              ? "💡 Ẩn gợi ý"
              : "💡 Xem gợi ý";
      });
    });

    listEl.querySelectorAll("[data-solution-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.getAttribute("data-solution-ex");
        const ex = findAnyExerciseById(exId);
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
    const ex = findAnyExerciseById(exId);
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
    } else if (ex.type === "true-false") {
      const chosen = state.selectedTfOption[exId];
      if (typeof chosen !== "boolean") {
        fb.hidden = false;
        fb.className = "feedback-box incorrect";
        fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Bạn hãy chọn Nhận định ĐÚNG hoặc SAI trước khi bấm Kiểm tra nhé!</p>`;
        return;
      }
      isCorrect = chosen === ex.correctBool;
    } else if (ex.type === "step-sort") {
      const order = ensureStepSortOrder(ex);
      isCorrect = order.every((stepIdx, pos) => stepIdx === pos);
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
      if (ex.isGenerated) {
        state.progress.generatedSolvedCount += 1;
      } else {
        if (!state.progress.solvedExercises.includes(ex.id)) {
          state.progress.solvedExercises.push(ex.id);
        }
        // Xóa khỏi Sổ tay lỗi sai khi đã làm đúng
        const mIdx = state.progress.mistakeExercises.indexOf(ex.id);
        if (mIdx !== -1) state.progress.mistakeExercises.splice(mIdx, 1);
      }
      saveProgress();
      updateHeaderAndOverallStats();

      card.classList.add("solved");
      const baseLevelExercises = exercises.filter((e) => e.levelId === state.activePracticeLevel);
      const solvedInLevel = baseLevelExercises.filter((e) => state.progress.solvedExercises.includes(e.id)).length;
      const scoreEl = document.getElementById("levelPracticeScore");
      if (scoreEl) scoreEl.textContent = `${solvedInLevel} / ${baseLevelExercises.length}`;

      fb.className = "feedback-box correct";
      fb.innerHTML = `
        <p class="feedback-title">🎉 Chính xác! Tuyệt vời lắm!</p>
        <div class="explanation-content">${ex.explanation}</div>
      `;
    } else {
      state.progress.streak = 0;
      if (!ex.isGenerated && !state.progress.mistakeExercises.includes(ex.id)) {
        state.progress.mistakeExercises.push(ex.id);
      }
      saveProgress();
      updateHeaderAndOverallStats();

      // Chẩn đoán lỗi ngược dấu kiểu gia sư (khi nhập số đối với đáp án)
      let tutorDiagnosis = "";
      if (ex.type === "input") {
        const inputEl = document.getElementById(`input-${exId}`);
        const uVal = parseMathNumber(inputEl ? inputEl.value : "");
        if (!Number.isNaN(uVal) && Math.abs(uVal) > 1e-9) {
          const isOpposite = (ex.acceptedAnswers || []).some((acc) => {
            const aVal = parseMathNumber(acc);
            return !Number.isNaN(aVal) && Math.abs(uVal + aVal) < 1e-9;
          });
          if (isOpposite) {
            tutorDiagnosis = `<p style="margin:0 0 8px;padding:8px 10px;background:#fff4ec;border-left:3px solid #d46b4b;border-radius:6px;font-size:0.9rem;"><strong>🧑‍🏫 Gia sư phát hiện lỗi:</strong> Kết quả của bạn đang bị <strong>NGƯỢC DẤU</strong> so với đáp án! Hãy kiểm tra lại dấu trừ trong công thức <code>S = −b/a</code> hoặc dấu khi chuyển vế nhé!</p>`;
          }
        }
      }

      fb.className = "feedback-box incorrect";
      fb.innerHTML = `
        <p class="feedback-title">🌱 Chưa khớp rồi — câu này đã được lưu vào Sổ tay lỗi sai để bạn ôn lại nhé!</p>
        ${tutorDiagnosis}
        <p style="margin:0 0 8px;font-size:0.93rem;"><strong>Gợi ý kiểm tra nhanh:</strong> ${ex.hint}</p>
        <details>
          <summary style="cursor:pointer;font-weight:700;">Bấm vào đây để xem lời giải chi tiết</summary>
          <div class="explanation-content" style="margin-top:8px;">${ex.explanation}</div>
        </details>
      `;
    }
  }

  // =========================================================================
  // 4B. PHÒNG THI THỬ TÍNH GIỜ (CHẤM ĐIỂM THANG 10.0)
  // =========================================================================
  function stopExamTimer() {
    if (state.exam.timerId) {
      window.clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function startExam(mode) {
    stopExamTimer();
    const eligible = exercises.filter((e) => e.type !== "step-sort");
    let chosen = [];
    let durationSec = 15 * 60;

    if (mode === "foundation") {
      const cb = shuffleArray(eligible.filter((e) => e.levelId === "co-ban")).slice(0, 4);
      const tc = shuffleArray(eligible.filter((e) => e.levelId === "trung-cap")).slice(0, 4);
      chosen = shuffleArray(cb.concat(tc));
      durationSec = 10 * 60;
    } else if (mode === "advanced") {
      chosen = shuffleArray(eligible.filter((e) => e.levelId === "nang-cao")).slice(0, 8);
      durationSec = 15 * 60;
    } else {
      const cb = shuffleArray(eligible.filter((e) => e.levelId === "co-ban")).slice(0, 3);
      const tc = shuffleArray(eligible.filter((e) => e.levelId === "trung-cap")).slice(0, 4);
      const nc = shuffleArray(eligible.filter((e) => e.levelId === "nang-cao")).slice(0, 3);
      chosen = shuffleArray(cb.concat(tc, nc));
      durationSec = 15 * 60;
    }

    state.exam = {
      active: true,
      mode,
      questions: chosen,
      answers: {},
      secondsLeft: durationSec,
      timerId: null,
      submitted: false
    };

    renderExamView();

    state.exam.timerId = window.setInterval(() => {
      state.exam.secondsLeft -= 1;
      const timerEl = document.getElementById("examTimerText");
      if (timerEl) {
        timerEl.textContent = formatTimer(Math.max(0, state.exam.secondsLeft));
        timerEl.classList.toggle("timer-urgent", state.exam.secondsLeft <= 60);
      }
      if (state.exam.secondsLeft <= 0) {
        submitExam();
      }
    }, 1000);
  }

  function updateExamPills() {
    const pillsRow = document.getElementById("examQuestionPills");
    if (!pillsRow) return;
    pillsRow.innerHTML = state.exam.questions
      .map((q, idx) => {
        const ans = state.exam.answers[q.id];
        const hasAns = ans !== undefined && ans !== "" && ans !== null;
        return `<button type="button" class="exam-q-pill ${hasAns ? "answered" : ""}" data-scroll-exam-q="${q.id}">${idx + 1}</button>`;
      })
      .join("");

    pillsRow.querySelectorAll("[data-scroll-exam-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(`exam-card-${btn.getAttribute("data-scroll-exam-q")}`);
        if (el) el.scrollIntoView({ behavior: state.progress.reducedMotion ? "auto" : "smooth", block: "center" });
      });
    });
  }

  function renderExamView() {
    const setupView = document.getElementById("examSetupView");
    const activeView = document.getElementById("examActiveView");
    const resultView = document.getElementById("examResultView");
    const timerBox = document.getElementById("examTimerBox");
    const timerText = document.getElementById("examTimerText");
    if (!setupView || !activeView || !resultView) return;

    if (!state.exam.active && !state.exam.submitted) {
      setupView.hidden = false;
      activeView.hidden = true;
      resultView.hidden = true;
      if (timerBox) timerBox.hidden = true;
      return;
    }

    if (state.exam.active && !state.exam.submitted) {
      setupView.hidden = true;
      activeView.hidden = false;
      resultView.hidden = true;
      if (timerBox) timerBox.hidden = false;
      if (timerText) {
        timerText.textContent = formatTimer(state.exam.secondsLeft);
        timerText.classList.toggle("timer-urgent", state.exam.secondsLeft <= 60);
      }

      updateExamPills();

      const qContainer = document.getElementById("examQuestionsContainer");
      if (!qContainer) return;

      qContainer.innerHTML = state.exam.questions
        .map((q, idx) => {
          let bodyHtml = "";
          if (q.type === "mcq") {
            const letters = ["A", "B", "C", "D"];
            bodyHtml = `
              <div class="mcq-options-grid">
                ${q.options
                  .map(
                    (opt, oIdx) => `
                    <button type="button" class="option-btn ${state.exam.answers[q.id] === oIdx ? "selected" : ""}" data-exam-mcq="${q.id}" data-exam-opt="${oIdx}">
                      <strong>${letters[oIdx]}.</strong> ${opt}
                    </button>
                  `
                  )
                  .join("")}
              </div>
            `;
          } else if (q.type === "true-false") {
            bodyHtml = `
              <div class="tf-options-grid">
                <button type="button" class="tf-btn ${state.exam.answers[q.id] === true ? "selected" : ""}" data-exam-tf="${q.id}" data-exam-tf-val="true">✅ ĐÚNG</button>
                <button type="button" class="tf-btn ${state.exam.answers[q.id] === false ? "selected" : ""}" data-exam-tf="${q.id}" data-exam-tf-val="false">❌ SAI</button>
              </div>
            `;
          } else {
            bodyHtml = `
              <div class="input-answer-row">
                <input type="text" class="answer-input" id="exam-input-${q.id}" value="${state.exam.answers[q.id] || ""}" placeholder="${q.placeholder || "Nhập đáp án..."}" />
              </div>
            `;
          }

          return `
            <div class="exercise-card" id="exam-card-${q.id}">
              <div class="exercise-card-header">
                <span class="ex-badge">Câu ${idx + 1} / ${state.exam.questions.length} • ${getExerciseTypeLabel(q.type)}</span>
              </div>
              <div class="exercise-question">${q.question}</div>
              ${bodyHtml}
            </div>
          `;
        })
        .join("");

      qContainer.querySelectorAll("[data-exam-mcq]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qId = btn.getAttribute("data-exam-mcq");
          const optIdx = Number(btn.getAttribute("data-exam-opt"));
          state.exam.answers[qId] = optIdx;
          const card = document.getElementById(`exam-card-${qId}`);
          if (card) {
            card.querySelectorAll(".option-btn").forEach((b, i) => b.classList.toggle("selected", i === optIdx));
          }
          updateExamPills();
        });
      });

      qContainer.querySelectorAll("[data-exam-tf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qId = btn.getAttribute("data-exam-tf");
          const val = btn.getAttribute("data-exam-tf-val") === "true";
          state.exam.answers[qId] = val;
          const card = document.getElementById(`exam-card-${qId}`);
          if (card) {
            card.querySelectorAll(".tf-btn").forEach((b) => b.classList.toggle("selected", b.getAttribute("data-exam-tf-val") === String(val)));
          }
          updateExamPills();
        });
      });

      qContainer.querySelectorAll(".answer-input").forEach((inp) => {
        inp.addEventListener("input", () => {
          const qId = inp.id.replace("exam-input-", "");
          state.exam.answers[qId] = inp.value;
          updateExamPills();
        });
      });
    }
  }

  function submitExam() {
    stopExamTimer();
    state.exam.active = false;
    state.exam.submitted = true;

    let correctCount = 0;
    const reviewRows = state.exam.questions.map((q, idx) => {
      const userAns = state.exam.answers[q.id];
      let ok = false;
      if (q.type === "mcq") {
        ok = userAns === q.correctIndex;
      } else if (q.type === "true-false") {
        ok = userAns === q.correctBool;
      } else {
        ok = checkInputAnswer(q, userAns || "");
      }

      if (ok) {
        correctCount += 1;
        if (!state.progress.solvedExercises.includes(q.id)) {
          state.progress.solvedExercises.push(q.id);
        }
        const mIdx = state.progress.mistakeExercises.indexOf(q.id);
        if (mIdx !== -1) state.progress.mistakeExercises.splice(mIdx, 1);
      } else if (!state.progress.mistakeExercises.includes(q.id)) {
        state.progress.mistakeExercises.push(q.id);
      }

      return { q, idx, ok };
    });

    const total = state.exam.questions.length || 1;
    const score10 = Number(((correctCount / total) * 10).toFixed(1));
    if (score10 > state.progress.bestExamScore) {
      state.progress.bestExamScore = score10;
    }
    saveProgress();
    updateHeaderAndOverallStats();

    const setupView = document.getElementById("examSetupView");
    const activeView = document.getElementById("examActiveView");
    const resultView = document.getElementById("examResultView");
    const timerBox = document.getElementById("examTimerBox");
    if (setupView) setupView.hidden = true;
    if (activeView) activeView.hidden = true;
    if (timerBox) timerBox.hidden = true;
    if (!resultView) return;

    resultView.hidden = false;
    const comment =
      score10 >= 9
        ? "👑 Xuất sắc! Phong độ sẵn sàng thi vào lớp 10!"
        : score10 >= 7
          ? "🌿 Rất tốt! Chỉ cần ôn lại vài câu sai là đạt điểm tối đa."
          : "🌱 Cố lên nhé! Các câu sai đã được tự động lưu vào Sổ tay lỗi sai để bạn luyện lại.";

    resultView.innerHTML = `
      <div class="exam-score-hero">
        <div>
          <span class="eyebrow-badge">📊 Kết quả bài thi thử</span>
          <h3 style="margin:6px 0 4px;">Bạn trả lời đúng ${correctCount} / ${total} câu</h3>
          <p style="margin:0;color:var(--text-muted);">${comment}</p>
        </div>
        <div style="text-align:right;">
          <div class="exam-big-score">${score10} / 10</div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">Kỷ lục cao nhất: ${state.progress.bestExamScore} / 10</div>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
        <button type="button" class="btn btn-primary" id="retakeExamBtn">🔄 Thi đề mới khác</button>
        <button type="button" class="btn btn-secondary" id="reviewExamMistakesBtn">🔁 Vào Sổ tay lỗi sai</button>
      </div>
      <div>
        ${reviewRows
          .map(
            (r) => `
          <div class="exam-review-item ${r.ok ? "is-correct" : "is-wrong"}">
            <div style="font-weight:800;margin-bottom:6px;">
              ${r.ok ? "✅" : "❌"} Câu ${r.idx + 1}: ${r.ok ? "Chính xác" : "Chưa đúng (Đã lưu vào Sổ tay lỗi sai)"}
            </div>
            <div style="margin-bottom:8px;">${r.q.question}</div>
            <details ${r.ok ? "" : "open"}>
              <summary style="cursor:pointer;font-weight:700;">Xem lời giải chi tiết</summary>
              <div class="explanation-content" style="margin-top:8px;">${r.q.explanation}</div>
            </details>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    const retakeBtn = document.getElementById("retakeExamBtn");
    if (retakeBtn) {
      retakeBtn.addEventListener("click", () => {
        state.exam.submitted = false;
        renderExamView();
      });
    }
    const mistBtn = document.getElementById("reviewExamMistakesBtn");
    if (mistBtn) {
      mistBtn.addEventListener("click", () => {
        state.practiceStatusFilter = "mistakes";
        state.practiceTypeFilter = "all";
        switchView("practice");
      });
    }
    window.scrollTo({ top: 0, behavior: state.progress.reducedMotion ? "auto" : "smooth" });
  }

  // =========================================================================
  // 4C. GÓC GIA SƯ LUYỆN THI VÀO LỚP 10 (PHẢN XẠ + BÚT ĐỎ + TỰ CHẤM 0.25Đ)
  // =========================================================================
  function renderTutorView() {
    document.querySelectorAll("[data-tutor-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tutor-tab") === state.tutorTab);
    });

    const tabPatterns = document.getElementById("tutorTabPatterns");
    const tabBugs = document.getElementById("tutorTabBugs");
    const tabRubrics = document.getElementById("tutorTabRubrics");
    const bugScoreEl = document.getElementById("bugSpotScoreText");

    if (bugScoreEl) {
      bugScoreEl.textContent = `${state.progress.solvedBugs.length} / ${bugSpotters.length}`;
    }

    if (tabPatterns) tabPatterns.hidden = state.tutorTab !== "patterns";
    if (tabBugs) tabBugs.hidden = state.tutorTab !== "bugs";
    if (tabRubrics) tabRubrics.hidden = state.tutorTab !== "rubrics";

    if (tabPatterns && state.tutorTab === "patterns") {
      tabPatterns.innerHTML = tutorPatterns
        .map(
          (p, i) => `
          <article class="pattern-card">
            <span class="level-tag" style="align-self:flex-start;">Mẫu phản xạ #${i + 1}</span>
            <h3>👀 ${p.pattern}</h3>
            <div class="pattern-trigger"><strong>⚡ Hướng xử lý chuẩn:</strong> ${p.trigger}</div>
            <div class="pattern-trap"><strong>⚠️ Bẫy hay mất điểm:</strong> ${p.trap}</div>
          </article>
        `
        )
        .join("");
    }

    if (tabBugs && state.tutorTab === "bugs") {
      tabBugs.innerHTML = bugSpotters
        .map((b, idx) => {
          const isSolved = state.progress.solvedBugs.includes(b.id);
          return `
            <article class="exercise-card ${isSolved ? "solved" : ""}" id="bug-card-${b.id}">
              <div class="exercise-card-header">
                <span class="ex-badge">🖊️ Bút đỏ #${idx + 1} • ${b.title}</span>
                ${isSolved ? `<span class="ex-solved-pill">✅ Đã bắt đúng lỗi</span>` : ""}
              </div>
              <div class="exercise-question">${b.problem}</div>
              <p style="margin:0 0 8px;font-size:0.9rem;color:var(--text-muted);"><strong>Nhiệm vụ:</strong> Bấm chọn đúng <strong>dòng bị sai hoặc thiếu điều kiện</strong> trong bài làm dưới đây:</p>
              <div class="bug-lines-list">
                ${b.lines
                  .map(
                    (line, lIdx) => `
                    <button type="button" class="bug-line-btn" data-bug-id="${b.id}" data-line-idx="${lIdx}">${line}</button>
                  `
                  )
                  .join("")}
              </div>
              <div class="feedback-box" id="bug-fb-${b.id}" hidden></div>
            </article>
          `;
        })
        .join("");

      tabBugs.querySelectorAll(".bug-line-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bugId = btn.getAttribute("data-bug-id");
          const lIdx = Number(btn.getAttribute("data-line-idx"));
          const bug = bugSpotters.find((item) => item.id === bugId);
          const fb = document.getElementById(`bug-fb-${bugId}`);
          const card = document.getElementById(`bug-card-${bugId}`);
          if (!bug || !fb || !card) return;

          card.querySelectorAll(".bug-line-btn").forEach((bEl) => bEl.classList.remove("bug-hit", "bug-miss"));
          fb.hidden = false;

          if (lIdx === bug.wrongLineIndex) {
            btn.classList.add("bug-hit");
            if (!state.progress.solvedBugs.includes(bug.id)) {
              state.progress.solvedBugs.push(bug.id);
              saveProgress();
            }
            if (bugScoreEl) bugScoreEl.textContent = `${state.progress.solvedBugs.length} / ${bugSpotters.length}`;
            card.classList.add("solved");
            fb.className = "feedback-box correct";
            fb.innerHTML = `<p class="feedback-title">🎯 Quá chuẩn! Bạn đã bắt đúng chỗ mất điểm!</p><p style="margin:0;"><strong>Lời bình gia sư:</strong> ${bug.tutorNote}</p>`;
          } else {
            btn.classList.add("bug-miss");
            fb.className = "feedback-box incorrect";
            fb.innerHTML = `<p class="feedback-title" style="margin:0;">🔍 Dòng này chưa phải chỗ lỗi chính đâu — hãy soi kỹ điều kiện <code>Δ</code>, dấu hoặc khai triển ở các dòng khác nhé!</p>`;
          }
        });
      });
    }

    if (tabRubrics && state.tutorTab === "rubrics") {
      tabRubrics.innerHTML = rubricExams
        .map((rb, idx) => {
          const checkedSet = state.rubricChecks[rb.id] || [];
          const totalPts = (checkedSet.length * 0.25).toFixed(2);
          return `
            <article class="exercise-card">
              <div class="exercise-card-header">
                <span class="ex-badge">📝 Tự luận #${idx + 1} • ${rb.source}</span>
              </div>
              <div class="exercise-question">${rb.problem}</div>
              <p style="margin:0 0 8px;font-size:0.9rem;color:var(--text-muted);">Hãy giải ra giấy nháp trước, sau đó tự tick các ý bạn đã trình bày đầy đủ để chấm điểm như giám khảo:</p>
              <div class="rubric-checklist">
                ${rb.rubricSteps
                  .map(
                    (st, sIdx) => `
                    <label class="rubric-row">
                      <input type="checkbox" data-rubric-id="${rb.id}" data-step-idx="${sIdx}" ${checkedSet.includes(sIdx) ? "checked" : ""} />
                      <span class="rubric-pts-badge">${st.pts}</span>
                      <span>${st.text}</span>
                    </label>
                  `
                  )
                  .join("")}
              </div>
              <div class="rubric-score-bar">
                <span>Điểm trình bày tự chấm:</span>
                <span id="rubric-total-${rb.id}">${totalPts} / 1.00 điểm</span>
              </div>
            </article>
          `;
        })
        .join("");

      tabRubrics.querySelectorAll("[data-rubric-id]").forEach((chk) => {
        chk.addEventListener("change", () => {
          const rId = chk.getAttribute("data-rubric-id");
          const sIdx = Number(chk.getAttribute("data-step-idx"));
          if (!state.rubricChecks[rId]) state.rubricChecks[rId] = [];
          const arr = state.rubricChecks[rId];
          if (chk.checked && !arr.includes(sIdx)) arr.push(sIdx);
          if (!chk.checked) {
            const p = arr.indexOf(sIdx);
            if (p !== -1) arr.splice(p, 1);
          }
          const scoreLabel = document.getElementById(`rubric-total-${rId}`);
          if (scoreLabel) scoreLabel.textContent = `${(arr.length * 0.25).toFixed(2)} / 1.00 điểm`;
        });
      });
    }
  }

  // =========================================================================
  // 4D. CHUYÊN ĐỀ HÌNH HỌC: ĐƯỜNG TRÒN NỘI TIẾP & ĐƯỜNG TRÒN NGOẠI TIẾP
  // =========================================================================
  function renderCircleLab() {
    const aEl = document.getElementById("triA");
    const bEl = document.getElementById("triB");
    const cEl = document.getElementById("triC");
    const svgBox = document.getElementById("circleLabSvgBox");
    const metricsBox = document.getElementById("circleLabMetrics");
    if (!aEl || !bEl || !cEl || !svgBox || !metricsBox) return;

    const a = parseFloat(aEl.value);
    const b = parseFloat(bEl.value);
    const c = parseFloat(cEl.value);
    const showCircum = document.getElementById("toggleCircum")?.checked !== false;
    const showIncircle = document.getElementById("toggleIncircle")?.checked !== false;
    const showGuides = document.getElementById("toggleGuides")?.checked !== false;

    if (
      Number.isNaN(a) ||
      Number.isNaN(b) ||
      Number.isNaN(c) ||
      a <= 0 ||
      b <= 0 ||
      c <= 0 ||
      a + b <= c + 1e-6 ||
      a + c <= b + 1e-6 ||
      b + c <= a + 1e-6
    ) {
      svgBox.innerHTML = `<p style="color:var(--error-text);font-weight:700;text-align:center;">⚠️ Ba số đo này chưa lập thành một tam giác!<br>Nhớ bất đẳng thức tam giác: tổng hai cạnh bất kỳ phải lớn hơn cạnh còn lại.</p>`;
      metricsBox.innerHTML = `<p style="margin:0;color:var(--text-muted);">Hãy thử nhập lại bộ 3 cạnh hợp lệ như <strong>6, 8, 10</strong> hoặc bấm các nút mẫu ở trên.</p>`;
      return;
    }

    // Đặt A(0, 0), B(c, 0), tính tọa độ C theo định lí côsin
    const Ax = 0, Ay = 0;
    const Bx = c, By = 0;
    const cosA = (b * b + c * c - a * a) / (2 * b * c);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const Cx = b * cosA;
    const Cy = b * sinA;

    const p = (a + b + c) / 2;
    const area = Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - c)));
    const r = area / p;
    const R = (a * b * c) / (4 * area);

    // Tâm nội tiếp I (tọa độ trọng tâm theo độ dài cạnh đối)
    const Ix = (a * Ax + b * Bx + c * Cx) / (a + b + c);
    const Iy = (a * Ay + b * By + c * Cy) / (a + b + c);

    // Tâm ngoại tiếp O
    const D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
    const Ox = ((Ax * Ax + Ay * Ay) * (By - Cy) + (Bx * Bx + By * By) * (Cy - Ay) + (Cx * Cx + Cy * Cy) * (Ay - By)) / D;
    const Oy = ((Ax * Ax + Ay * Ay) * (Cx - Bx) + (Bx * Bx + By * By) * (Ax - Cx) + (Cx * Cx + Cy * Cy) * (Bx - Ax)) / D;

    // Xác định loại tam giác (nhọn / vuông / tù)
    const sides = [a, b, c].sort((x, y) => x - y);
    const diffSq = sides[0] * sides[0] + sides[1] * sides[1] - sides[2] * sides[2];
    let triType = "Tam giác nhọn";
    let oPosNote = "Tâm ngoại tiếp <strong>O nằm bên trong</strong> tam giác.";
    if (Math.abs(diffSq) < 1e-5) {
      triType = "Tam giác vuông";
      oPosNote = "Tâm ngoại tiếp <strong>O nằm đúng tại trung điểm cạnh huyền</strong> (<code>R = c/2</code>)!";
    } else if (diffSq < 0) {
      triType = "Tam giác tù";
      oPosNote = "Tâm ngoại tiếp <strong>O nằm hẳn bên ngoài</strong> tam giác (phía đối diện góc tù)!";
    }
    if (Math.abs(a - b) < 1e-5 && Math.abs(b - c) < 1e-5) {
      triType = "Tam giác đều";
      oPosNote = "Tâm ngoại tiếp <strong>O trùng khít tâm nội tiếp I</strong> và luôn có <code>R = 2r</code>!";
    }

    // Tự động co giãn khung hình SVG chuẩn tỷ lệ 1:1
    const W = 380;
    const H = 310;
    const pad = 26;
    const minX = Math.min(Ax, Bx, Cx, showCircum ? Ox - R : Ax);
    const maxX = Math.max(Ax, Bx, Cx, showCircum ? Ox + R : Bx);
    const minY = Math.min(Ay, By, Cy, showCircum ? Oy - R : Ay);
    const maxY = Math.max(Ay, By, Cy, showCircum ? Oy + R : Cy);

    const spanX = Math.max(1e-3, maxX - minX);
    const spanY = Math.max(1e-3, maxY - minY);
    const scale = Math.min((W - 2 * pad) / spanX, (H - 2 * pad) / spanY);
    const offsetX = (W - spanX * scale) / 2 - minX * scale;
    const offsetY = (H - spanY * scale) / 2 + maxY * scale;

    const mx = (x) => (x * scale + offsetX).toFixed(1);
    const my = (y) => (offsetY - y * scale).toFixed(1);

    const M_AB = [(Ax + Bx) / 2, (Ay + By) / 2];
    const M_BC = [(Bx + Cx) / 2, (By + Cy) / 2];
    const M_CA = [(Cx + Ax) / 2, (Cy + Ay) / 2];

    svgBox.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minh họa đường tròn nội tiếp và ngoại tiếp tam giác ABC">
        <rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="#f7fbf5" />
        ${
          showCircum
            ? `<circle cx="${mx(Ox)}" cy="${my(Oy)}" r="${(R * scale).toFixed(1)}" fill="rgba(59, 130, 184, 0.08)" stroke="#2e74a8" stroke-width="2" />`
            : ""
        }
        ${
          showIncircle
            ? `<circle cx="${mx(Ix)}" cy="${my(Iy)}" r="${(r * scale).toFixed(1)}" fill="rgba(217, 107, 67, 0.12)" stroke="#d96b43" stroke-width="2" />`
            : ""
        }
        ${
          showGuides && showCircum
            ? `
            <line x1="${mx(Ox)}" y1="${my(Oy)}" x2="${mx(M_AB[0])}" y2="${my(M_AB[1])}" stroke="#2e74a8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
            <line x1="${mx(Ox)}" y1="${my(Oy)}" x2="${mx(M_BC[0])}" y2="${my(M_BC[1])}" stroke="#2e74a8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
            <line x1="${mx(Ox)}" y1="${my(Oy)}" x2="${mx(M_CA[0])}" y2="${my(M_CA[1])}" stroke="#2e74a8" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7" />
          `
            : ""
        }
        ${
          showGuides && showIncircle
            ? `
            <line x1="${mx(Ix)}" y1="${my(Iy)}" x2="${mx(Ax)}" y2="${my(Ay)}" stroke="#d96b43" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75" />
            <line x1="${mx(Ix)}" y1="${my(Iy)}" x2="${mx(Bx)}" y2="${my(By)}" stroke="#d96b43" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75" />
            <line x1="${mx(Ix)}" y1="${my(Iy)}" x2="${mx(Cx)}" y2="${my(Cy)}" stroke="#d96b43" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75" />
          `
            : ""
        }
        <polygon points="${mx(Ax)},${my(Ay)} ${mx(Bx)},${my(By)} ${mx(Cx)},${my(Cy)}" fill="rgba(92,148,110,0.08)" stroke="#2f5d40" stroke-width="2.4" stroke-linejoin="round" />
        <text x="${(Number(mx(Ax)) - 12).toFixed(1)}" y="${(Number(my(Ay)) + 14).toFixed(1)}" font-size="13" font-weight="800" fill="#23422e">A</text>
        <text x="${(Number(mx(Bx)) + 6).toFixed(1)}" y="${(Number(my(By)) + 14).toFixed(1)}" font-size="13" font-weight="800" fill="#23422e">B</text>
        <text x="${mx(Cx)}" y="${(Number(my(Cy)) - 8).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#23422e">C</text>
        ${
          showCircum
            ? `<circle cx="${mx(Ox)}" cy="${my(Oy)}" r="4.5" fill="#2e74a8" stroke="#fff" stroke-width="1.5" />
               <text x="${(Number(mx(Ox)) + 7).toFixed(1)}" y="${(Number(my(Oy)) - 5).toFixed(1)}" font-size="12" font-weight="800" fill="#1e5a87">O</text>`
            : ""
        }
        ${
          showIncircle
            ? `<circle cx="${mx(Ix)}" cy="${my(Iy)}" r="4.5" fill="#d96b43" stroke="#fff" stroke-width="1.5" />
               <text x="${(Number(mx(Ix)) - 12).toFixed(1)}" y="${(Number(my(Iy)) + 4).toFixed(1)}" font-size="12" font-weight="800" fill="#a84321">I</text>`
            : ""
        }
      </svg>
    `;

    metricsBox.innerHTML = `
      <div><span class="level-tag">${triType}</span></div>
      <div class="circle-metric-grid">
        <div class="circle-metric-tile">
          <span>🔵 Bán kính ngoại tiếp R</span>
          <strong style="color:#2e74a8;">${R.toFixed(2)}</strong>
        </div>
        <div class="circle-metric-tile">
          <span>🟠 Bán kính nội tiếp r</span>
          <strong style="color:#d96b43;">${r.toFixed(2)}</strong>
        </div>
        <div class="circle-metric-tile">
          <span>📐 Diện tích S (Heron)</span>
          <strong>${area.toFixed(2)}</strong>
        </div>
        <div class="circle-metric-tile">
          <span>📏 Nửa chu vi p</span>
          <strong>${p.toFixed(2)}</strong>
        </div>
      </div>
      <p style="margin:4px 0 0;">• <strong>Vị trí tâm O:</strong> ${oPosNote}</p>
      <p style="margin:0;">• <strong>Vị trí tâm I:</strong> Tâm nội tiếp <strong>I luôn nằm bên trong</strong> tam giác và tiếp xúc cả 3 cạnh.</p>
      <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">Kiểm chứng công thức: <code>R = abc/(4S)</code> • <code>r = S/p</code> • Bất đẳng thức Euler: <code>R ≥ 2r</code> (tỉ số hiện tại: <code>R/r = ${(R / r).toFixed(2)}</code>).</p>
    `;
  }

  function renderCirclesView() {
    document.querySelectorAll("[data-circle-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-circle-tab") === state.circleTab);
    });

    const labEl = document.getElementById("circleTabLab");
    const theoryEl = document.getElementById("circleTabTheory");
    const pracEl = document.getElementById("circleTabPractice");
    const geoScoreEl = document.getElementById("geoScoreText");

    if (geoScoreEl) geoScoreEl.textContent = `${state.progress.solvedGeo.length} / ${geoExercises.length}`;
    if (labEl) labEl.hidden = state.circleTab !== "lab";
    if (theoryEl) theoryEl.hidden = state.circleTab !== "theory";
    if (pracEl) pracEl.hidden = state.circleTab !== "practice";

    if (state.circleTab === "lab") {
      renderCircleLab();
    }

    if (theoryEl && state.circleTab === "theory") {
      theoryEl.innerHTML = geoLessons
        .map(
          (gl) => `
          <article class="geo-lesson-card">
            <span class="level-tag" style="align-self:flex-start;">${gl.tag}</span>
            <h3>${gl.title}</h3>
            <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${gl.summary}</p>
            <ul class="geo-points-list">
              ${gl.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            <div class="pattern-trigger" style="margin-top:auto;"><strong>🧑‍🏫 Mẹo gia sư:</strong> ${gl.tutorTip}</div>
          </article>
        `
        )
        .join("");
    }

    if (pracEl && state.circleTab === "practice") {
      pracEl.innerHTML = geoExercises
        .map((gx, idx) => {
          const isSolved = state.progress.solvedGeo.includes(gx.id);
          let bodyHtml = "";
          if (gx.type === "mcq") {
            const letters = ["A", "B", "C", "D"];
            bodyHtml = `
              <div class="mcq-options-grid">
                ${gx.options
                  .map(
                    (opt, oIdx) => `
                    <button type="button" class="option-btn ${state.geoSelectedMcq[gx.id] === oIdx ? "selected" : ""}" data-geo-mcq="${gx.id}" data-geo-opt="${oIdx}">
                      <strong>${letters[oIdx]}.</strong> ${opt}
                    </button>
                  `
                  )
                  .join("")}
              </div>
            `;
          } else if (gx.type === "true-false") {
            bodyHtml = `
              <div class="tf-options-grid">
                <button type="button" class="tf-btn ${state.geoSelectedTf[gx.id] === true ? "selected" : ""}" data-geo-tf="${gx.id}" data-geo-tf-val="true">✅ Nhận định ĐÚNG</button>
                <button type="button" class="tf-btn ${state.geoSelectedTf[gx.id] === false ? "selected" : ""}" data-geo-tf="${gx.id}" data-geo-tf-val="false">❌ Nhận định SAI</button>
              </div>
            `;
          } else {
            bodyHtml = `
              <div class="input-answer-row">
                <input type="text" class="answer-input" id="geo-input-${gx.id}" placeholder="${gx.placeholder || "Nhập đáp án..."}" />
              </div>
            `;
          }

          return `
            <article class="exercise-card ${isSolved ? "solved" : ""}" id="geo-card-${gx.id}">
              <div class="exercise-card-header">
                <span class="ex-badge">Hình học #${idx + 1} • ${gx.tag}</span>
                ${isSolved ? `<span class="ex-solved-pill">✅ Đã giải đúng</span>` : ""}
              </div>
              <div class="exercise-question">${gx.question}</div>
              ${bodyHtml}
              <div class="exercise-actions-row">
                <button type="button" class="btn btn-primary" data-geo-check="${gx.id}">✔️ Kiểm tra</button>
                <button type="button" class="btn btn-warm" data-geo-hint="${gx.id}">💡 Gợi ý</button>
              </div>
              <div class="hint-box" id="geo-hint-${gx.id}" hidden><strong>💡 Gợi ý:</strong> ${gx.hint}</div>
              <div class="feedback-box" id="geo-fb-${gx.id}" hidden></div>
            </article>
          `;
        })
        .join("");

      pracEl.querySelectorAll("[data-geo-mcq]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-geo-mcq");
          const optIdx = Number(btn.getAttribute("data-geo-opt"));
          state.geoSelectedMcq[id] = optIdx;
          const card = document.getElementById(`geo-card-${id}`);
          if (card) card.querySelectorAll(".option-btn").forEach((b, i) => b.classList.toggle("selected", i === optIdx));
        });
      });

      pracEl.querySelectorAll("[data-geo-tf]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-geo-tf");
          const val = btn.getAttribute("data-geo-tf-val") === "true";
          state.geoSelectedTf[id] = val;
          const card = document.getElementById(`geo-card-${id}`);
          if (card) card.querySelectorAll(".tf-btn").forEach((b) => b.classList.toggle("selected", b.getAttribute("data-geo-tf-val") === String(val)));
        });
      });

      pracEl.querySelectorAll("[data-geo-hint]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const box = document.getElementById(`geo-hint-${btn.getAttribute("data-geo-hint")}`);
          if (box) box.hidden = !box.hidden;
        });
      });

      pracEl.querySelectorAll("[data-geo-check]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-geo-check");
          const gx = geoExercises.find((item) => item.id === id);
          const fb = document.getElementById(`geo-fb-${id}`);
          const card = document.getElementById(`geo-card-${id}`);
          if (!gx || !fb || !card) return;

          let ok = false;
          if (gx.type === "mcq") {
            if (typeof state.geoSelectedMcq[id] !== "number") {
              fb.hidden = false;
              fb.className = "feedback-box incorrect";
              fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Hãy chọn một đáp án trước nhé!</p>`;
              return;
            }
            ok = state.geoSelectedMcq[id] === gx.correctIndex;
          } else if (gx.type === "true-false") {
            if (typeof state.geoSelectedTf[id] !== "boolean") {
              fb.hidden = false;
              fb.className = "feedback-box incorrect";
              fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Hãy chọn Đúng hoặc Sai trước nhé!</p>`;
              return;
            }
            ok = state.geoSelectedTf[id] === gx.correctBool;
          } else {
            const inp = document.getElementById(`geo-input-${id}`);
            const raw = inp ? inp.value : "";
            if (!raw.trim()) {
              fb.hidden = false;
              fb.className = "feedback-box incorrect";
              fb.innerHTML = `<p class="feedback-title" style="margin:0;">🌼 Hãy nhập đáp án trước nhé!</p>`;
              return;
            }
            ok = checkInputAnswer(gx, raw);
          }

          fb.hidden = false;
          if (ok) {
            if (!state.progress.solvedGeo.includes(id)) {
              state.progress.solvedGeo.push(id);
              saveProgress();
            }
            if (geoScoreEl) geoScoreEl.textContent = `${state.progress.solvedGeo.length} / ${geoExercises.length}`;
            card.classList.add("solved");
            fb.className = "feedback-box correct";
            fb.innerHTML = `<p class="feedback-title">🎉 Chính xác!</p><p style="margin:0;">${gx.explanation}</p>`;
          } else {
            fb.className = "feedback-box incorrect";
            fb.innerHTML = `<p class="feedback-title">🌱 Chưa khớp rồi — xem gợi ý nhé!</p><p style="margin:0;">${gx.hint}</p>`;
          }
        });
      });
    }
  }

  // =========================================================================
  // 5. GÓC GHI NHỚ (FLASHCARD ACTIVE RECALL + BẢNG CÔNG THỨC) & GÓC THƯ GIÃN
  // =========================================================================
  function renderFlashcardStage() {
    const stage = document.getElementById("flashcardStage");
    const countEl = document.getElementById("flashcardMasteredCount");
    if (countEl) countEl.textContent = String(state.progress.masteredFlashcards.length);
    if (!stage || flashcards.length === 0) return;

    const idx = ((state.flashcardIndex % flashcards.length) + flashcards.length) % flashcards.length;
    state.flashcardIndex = idx;
    const fc = flashcards[idx];
    const isMastered = state.progress.masteredFlashcards.includes(fc.id);

    stage.innerHTML = `
      <div class="flashcard-meta-row">
        <span>Thẻ <strong>${idx + 1} / ${flashcards.length}</strong> • <span class="level-tag">${fc.tag}</span></span>
        <span>${isMastered ? "✅ Đã thuộc thẻ này" : "📝 Đang ôn luyện"}</span>
      </div>
      <div class="flashcard-card ${state.flashcardFlipped ? "is-flipped" : ""}" id="activeFlashcardBox" role="button" tabindex="0" aria-label="Bấm để lật thẻ flashcard">
        <span class="flashcard-side-label">${state.flashcardFlipped ? "✨ Đáp án / Công thức" : "❓ Tự nhớ lại trước khi lật"}</span>
        <div class="flashcard-content">${state.flashcardFlipped ? fc.back : fc.front}</div>
        <span class="flashcard-tap-hint">${state.flashcardFlipped ? "Bấm lại để úp thẻ" : "👆 Bấm vào thẻ để lật xem đáp án"}</span>
      </div>
      <div class="flashcard-controls">
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="fcPrevBtn">← Thẻ trước</button>
          <button type="button" class="btn btn-outline btn-sm" id="fcNextBtn">Thẻ sau →</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn ${isMastered ? "btn-secondary" : "btn-primary"} btn-sm" id="fcMasterBtn">
            ${isMastered ? "↩️ Đánh dấu cần ôn lại" : "✅ Mình đã thuộc!"}
          </button>
          <button type="button" class="btn btn-warm btn-sm" id="fcRandomBtn">🎲 Thẻ ngẫu nhiên</button>
        </div>
      </div>
    `;

    const cardBox = document.getElementById("activeFlashcardBox");
    if (cardBox) {
      const flip = () => {
        state.flashcardFlipped = !state.flashcardFlipped;
        renderFlashcardStage();
      };
      cardBox.addEventListener("click", flip);
      cardBox.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      });
    }

    const prevBtn = document.getElementById("fcPrevBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.flashcardIndex -= 1;
        state.flashcardFlipped = false;
        renderFlashcardStage();
      });
    }

    const nextBtn = document.getElementById("fcNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.flashcardIndex += 1;
        state.flashcardFlipped = false;
        renderFlashcardStage();
      });
    }

    const randBtn = document.getElementById("fcRandomBtn");
    if (randBtn) {
      randBtn.addEventListener("click", () => {
        state.flashcardIndex = Math.floor(Math.random() * flashcards.length);
        state.flashcardFlipped = false;
        renderFlashcardStage();
      });
    }

    const masterBtn = document.getElementById("fcMasterBtn");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        const mIdx = state.progress.masteredFlashcards.indexOf(fc.id);
        if (mIdx === -1) {
          state.progress.masteredFlashcards.push(fc.id);
          state.flashcardIndex += 1;
          state.flashcardFlipped = false;
        } else {
          state.progress.masteredFlashcards.splice(mIdx, 1);
        }
        saveProgress();
        renderFlashcardStage();
      });
    }
  }

  function renderMemoryView() {
    const stage = document.getElementById("flashcardStage");
    const container = document.getElementById("memoryGridContainer");
    const tabFc = document.getElementById("memoryTabFlashcard");
    const tabSheet = document.getElementById("memoryTabSheet");

    if (tabFc) tabFc.classList.toggle("active", state.memoryMode === "flashcard");
    if (tabSheet) tabSheet.classList.toggle("active", state.memoryMode === "sheet");

    if (stage) stage.hidden = state.memoryMode !== "flashcard";
    if (container) container.hidden = state.memoryMode !== "sheet";

    renderFlashcardStage();

    if (container) {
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
        desc: "Giải đúng ít nhất 30/45 câu hỏi trong ngân hàng luyện tập.",
        unlocked: doneE.length >= 30
      },
      {
        icon: "⏱️",
        name: "Bản Lĩnh Phòng Thi",
        desc: "Đạt từ 8.0/10 điểm trở lên trong một bài Thi thử tính giờ.",
        unlocked: state.progress.bestExamScore >= 8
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

    // Nút Presets cho Máy tính Vi-ét & Parabol
    document.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const aEl = document.getElementById("calcA");
        const bEl = document.getElementById("calcB");
        const cEl = document.getElementById("calcC");
        if (aEl) aEl.value = chip.getAttribute("data-a");
        if (bEl) bEl.value = chip.getAttribute("data-b");
        if (cEl) cEl.value = chip.getAttribute("data-c");
        runVietSandbox();
      });
    });

    // Chẩn đoán kỹ năng: Mở Sổ tay lỗi sai & Thi thử nhanh
    const openMistakesBtn = document.getElementById("openMistakesBtn");
    if (openMistakesBtn) {
      openMistakesBtn.addEventListener("click", () => {
        const firstMistakeId = state.progress.mistakeExercises[0];
        const firstMistake = exercises.find((e) => e.id === firstMistakeId);
        state.practiceStatusFilter = "mistakes";
        state.practiceTypeFilter = "all";
        switchView("practice", { levelId: firstMistake ? firstMistake.levelId : "co-ban" });
      });
    }

    const startQuickExamBtn = document.getElementById("startQuickExamBtn");
    if (startQuickExamBtn) {
      startQuickExamBtn.addEventListener("click", () => switchView("exam"));
    }

    // Bộ lọc, Chế độ từng câu & Máy sinh bài tập vô hạn trong Khu luyện tập
    const statusFilterEl = document.getElementById("practiceStatusFilter");
    if (statusFilterEl) {
      statusFilterEl.addEventListener("change", () => {
        state.practiceStatusFilter = statusFilterEl.value;
        state.focusIndex = 0;
        renderPracticeView();
      });
    }

    const typeFilterEl = document.getElementById("practiceTypeFilter");
    if (typeFilterEl) {
      typeFilterEl.addEventListener("change", () => {
        state.practiceTypeFilter = typeFilterEl.value;
        state.focusIndex = 0;
        renderPracticeView();
      });
    }

    const toggleFocusBtn = document.getElementById("toggleFocusModeBtn");
    if (toggleFocusBtn) {
      toggleFocusBtn.addEventListener("click", () => {
        state.focusMode = !state.focusMode;
        state.focusIndex = 0;
        renderPracticeView();
      });
    }

    const focusPrevBtn = document.getElementById("focusPrevBtn");
    if (focusPrevBtn) {
      focusPrevBtn.addEventListener("click", () => {
        state.focusIndex -= 1;
        renderPracticeView();
      });
    }

    const focusNextBtn = document.getElementById("focusNextBtn");
    if (focusNextBtn) {
      focusNextBtn.addEventListener("click", () => {
        state.focusIndex += 1;
        renderPracticeView();
      });
    }

    const generateDrillBtn = document.getElementById("generateDrillBtn");
    if (generateDrillBtn) {
      generateDrillBtn.addEventListener("click", () => {
        if (!window.VIET_GENERATOR) return;
        const batch = window.VIET_GENERATOR.generateBatch(state.activePracticeLevel, 3);
        state.generatedByLevel[state.activePracticeLevel] = batch.concat(
          state.generatedByLevel[state.activePracticeLevel] || []
        );
        state.practiceStatusFilter = "all";
        state.practiceTypeFilter = "all";
        state.focusIndex = 0;
        renderPracticeView();
      });
    }

    // Phòng Thi thử tính giờ
    document.querySelectorAll("[data-exam-mode]").forEach((btn) => {
      btn.addEventListener("click", () => startExam(btn.getAttribute("data-exam-mode")));
    });

    const submitExamBtn = document.getElementById("submitExamBtn");
    if (submitExamBtn) {
      submitExamBtn.addEventListener("click", () => {
        const answeredCount = Object.keys(state.exam.answers).filter((k) => {
          const v = state.exam.answers[k];
          return v !== undefined && v !== "" && v !== null;
        }).length;
        if (answeredCount < state.exam.questions.length) {
          const ok = window.confirm(
            `Bạn mới làm ${answeredCount}/${state.exam.questions.length} câu. Bạn có chắc muốn nộp bài ngay không?`
          );
          if (!ok) return;
        }
        submitExam();
      });
    }

    const cancelExamBtn = document.getElementById("cancelExamBtn");
    if (cancelExamBtn) {
      cancelExamBtn.addEventListener("click", () => {
        const ok = window.confirm("Thoát bài thi hiện tại? Kết quả đang làm sẽ không được lưu.");
        if (!ok) return;
        stopExamTimer();
        state.exam.active = false;
        state.exam.submitted = false;
        renderExamView();
      });
    }

    // Chuyển chế độ Flashcard / Bảng công thức trong Góc ghi nhớ
    document.querySelectorAll("[data-memory-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.memoryMode = btn.getAttribute("data-memory-mode");
        renderMemoryView();
      });
    });

    // Sự kiện Góc Gia Sư
    document.querySelectorAll("[data-tutor-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tutorTab = btn.getAttribute("data-tutor-tab");
        renderTutorView();
      });
    });

    // Sự kiện Chuyên đề Đường tròn Nội tiếp & Ngoại tiếp
    document.querySelectorAll("[data-circle-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.circleTab = btn.getAttribute("data-circle-tab");
        renderCirclesView();
      });
    });

    document.querySelectorAll(".circle-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const aEl = document.getElementById("triA");
        const bEl = document.getElementById("triB");
        const cEl = document.getElementById("triC");
        if (aEl) aEl.value = btn.getAttribute("data-sa");
        if (bEl) bEl.value = btn.getAttribute("data-sb");
        if (cEl) cEl.value = btn.getAttribute("data-sc");
        renderCircleLab();
      });
    });

    const runCircleLabBtn = document.getElementById("runCircleLabBtn");
    if (runCircleLabBtn) {
      runCircleLabBtn.addEventListener("click", renderCircleLab);
    }
    ["triA", "triB", "triC", "toggleCircum", "toggleIncircle", "toggleGuides"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", renderCircleLab);
    });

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
