(function () {
  "use strict";

  var THEMES = ["ocean", "milktea", "sakura", "matcha", "sunset", "notebook"];
  var SPEEDS = [1.0, 0.75, 1.25];
  var CHEERS = [
    "一起學中文吧！",
    "加油喔！你最棒！",
    "今天也要開心學習～",
    "歡迎來到臺灣！",
    "Phồn thể siêu dễ luôn!"
  ];
  var cheerIdx = 0;

  var state = {
    theme: localStorage.getItem("nhung_theme") || window.NHUNG_CONFIG.DEFAULT_THEME || "ocean",
    lesson: null,
    lessonBaseDir: "",
    slideIndex: 0,
    showPinyin: true,
    showMeaning: true,
    drawMode: false,
    teacherMode: new URLSearchParams(location.search).get("mode") === "teacher",
    speedIdx: 0,
    loopAudio: false,
    timerId: null,
    timerLeft: 60,
  };

  var audioEl = document.getElementById("global-audio");
  var hubView = document.getElementById("hub-view");
  var playerView = document.getElementById("player-view");
  var slideCard = document.getElementById("slide-card");
  var drawCanvas = document.getElementById("draw-overlay");
  var drawCtx = drawCanvas.getContext("2d");

  function playChime(ok) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = ok ? "sine" : "triangle";
      osc.frequency.setValueAtTime(ok ? 587.33 : 240, ctx.currentTime);
      if (ok) osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {}
  }

  function burstConfetti() {
    var layer = document.getElementById("confetti-layer");
    if (!layer) return;
    layer.innerHTML = "";
    var icons = ["✨", "🐬", "💛", "🌸", "⭐", "🎉"];
    for (var i = 0; i < 18; i++) {
      var el = document.createElement("span");
      el.className = "confetti-piece";
      el.textContent = icons[i % icons.length];
      var angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.4;
      var dist = 90 + Math.random() * 190;
      el.style.setProperty("--tx", Math.round(Math.cos(angle) * dist) + "px");
      el.style.setProperty("--ty", Math.round(Math.sin(angle) * dist - 40) + "px");
      el.style.setProperty("--rot", Math.round((Math.random() - 0.5) * 360) + "deg");
      layer.appendChild(el);
    }
    setTimeout(function () { layer.innerHTML = ""; }, 1200);
  }

  function applyTheme(t) {
    if (THEMES.indexOf(t) === -1) t = "ocean";
    state.theme = t;
    document.body.setAttribute("data-theme", t);
    localStorage.setItem("nhung_theme", t);
    document.querySelectorAll(".theme-dot").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-set-theme") === t);
    });
  }

  function playAudio(src, btnEl) {
    if (!src) return;
    var url = window.resolveMediaUrl(src);
    document.querySelectorAll(".audio-btn.playing").forEach(function (b) { b.classList.remove("playing"); });
    if (audioEl.src === new URL(url, location.href).href && !audioEl.paused) {
      audioEl.pause();
      audioEl.currentTime = 0;
      return;
    }
    audioEl.src = url;
    audioEl.playbackRate = SPEEDS[state.speedIdx];
    audioEl.loop = state.loopAudio;
    if (btnEl) btnEl.classList.add("playing");
    audioEl.play().catch(function () {
      if (btnEl) btnEl.classList.remove("playing");
      alert("Chưa có file âm thanh tại: " + src + "\nHãy nén audio vào content/audio/ hoặc chạy tools/make_taiwan_audio.py.");
    });
  }

  audioEl.addEventListener("ended", function () {
    document.querySelectorAll(".audio-btn.playing").forEach(function (b) { b.classList.remove("playing"); });
  });

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Interactive Hub Dolphin
  var hubMascotBtn = document.getElementById("hub-mascot-btn");
  if (hubMascotBtn) {
    hubMascotBtn.addEventListener("click", function () {
      cheerIdx = (cheerIdx + 1) % CHEERS.length;
      var bubble = document.getElementById("hub-cheer");
      if (bubble) bubble.textContent = CHEERS[cheerIdx];
      var m = document.getElementById("hub-mascot");
      if (m) {
        m.classList.remove("squish-pop");
        void m.offsetWidth;
        m.classList.add("squish-pop");
      }
      playChime(true);
    });
  }

  async function loadHub() {
    document.getElementById("hub-mascot").innerHTML = window.DOLPHIN_SVG.wave;
    var container = document.getElementById("course-books");
    try {
      var res = await fetch(window.NHUNG_CONFIG.COURSES_MANIFEST, { cache: "no-store" });
      if (!res.ok) throw new Error("Không đọc được courses.json");
      var manifest = await res.json();
      container.innerHTML = "";

      (manifest.books || []).forEach(function (book) {
        var sec = document.createElement("section");
        sec.className = "book-section";
        sec.innerHTML = '<h2 class="book-heading">📖 ' + esc(book.title) + "</h2>";
        var grid = document.createElement("div");
        grid.className = "lesson-grid";

        (book.lessons || []).forEach(function (lesson) {
          var card = document.createElement("button");
          card.className = "lesson-card";
          card.innerHTML =
            '<span class="lesson-chip">✿ ' + esc(lesson.code || lesson.id) + "</span>" +
            '<div class="lesson-card-title">' + esc(lesson.title) + "</div>" +
            '<div class="lesson-card-sub">' + esc(lesson.subtitle || "Chạm để mở sổ bài giảng") + "</div>" +
            '<div class="lesson-card-footer"><span>' + (lesson.slideCount || 0) + ' trang slide</span><span>Vào học →</span></div>';
          card.addEventListener("click", function () { openLesson(lesson); });
          grid.appendChild(card);
        });

        sec.appendChild(grid);
        container.appendChild(sec);
      });
    } catch (err) {
      container.innerHTML = '<p style="color:#e11d48;font-weight:800;">Lỗi tải khóa học: ' + esc(err.message) + "</p>";
    }
  }

  async function openLesson(lessonMeta) {
    try {
      var res = await fetch(window.resolveMediaUrl(lessonMeta.path), { cache: "no-store" });
      if (!res.ok) throw new Error("Không tải được " + lessonMeta.path);
      state.lesson = await res.json();
      state.lessonBaseDir = lessonMeta.baseDir || "";
      state.slideIndex = 0;

      if (state.lesson.theme && THEMES.indexOf(state.lesson.theme) !== -1) {
        applyTheme(state.lesson.theme);
      }

      document.getElementById("lesson-title-pill").textContent = state.lesson.title || lessonMeta.title;
      hubView.classList.add("hidden");
      playerView.classList.remove("hidden");
      renderSlide();
      resizeDrawCanvas();
    } catch (err) {
      alert("Lỗi mở bài học: " + err.message);
    }
  }

  function backToHub() {
    audioEl.pause();
    document.body.classList.remove("clean-share");
    clearDrawOverlay();
    playerView.classList.add("hidden");
    hubView.classList.remove("hidden");
  }

  function renderSlide() {
    if (!state.lesson || !Array.isArray(state.lesson.slides)) return;
    var slides = state.lesson.slides;
    var slide = slides[state.slideIndex] || {};
    audioEl.pause();
    clearDrawOverlay();

    // Re-trigger smooth slide transition animation
    slideCard.style.animation = "none";
    void slideCard.offsetWidth;
    slideCard.style.animation = "";

    document.getElementById("slide-counter").textContent = (state.slideIndex + 1) + " / " + slides.length;
    document.getElementById("btn-prev").disabled = state.slideIndex <= 0;
    document.getElementById("btn-next").disabled = state.slideIndex >= slides.length - 1;

    var html = "";
    var mood = slide.mascot || "teach";

    if (slide.type === "cover") {
      mood = "wave";
      html =
        '<div class="cover-layout">' +
          '<div>' +
            '<span class="slide-eyebrow">✿ ' + esc(slide.badge || state.lesson.courseBook || "當代中文課程") + '</span>' +
            '<h1 class="slide-h1">' + esc(slide.title || state.lesson.title) + '</h1>' +
            (slide.pinyin ? '<div class="cover-pinyin pinyin-text">' + esc(slide.pinyin) + '</div>' : '') +
            (slide.subtitle ? '<div class="cover-meaning meaning-text">' + esc(slide.subtitle) + '</div>' : '') +
            (slide.audio ? '<div style="margin-top:18px"><button class="audio-btn" data-audio="' + esc(slide.audio) + '">🔊 Nghe tiêu đề</button></div>' : '') +
          '</div>' +
          '<div class="cover-mascot float-bob" id="slide-mascot-tap">' + window.DOLPHIN_SVG.wave + '</div>' +
        '</div>';
    } else if (slide.type === "objectives") {
      mood = "wave";
      html =
        '<span class="slide-eyebrow">🎯 ' + esc(slide.badge || "Mục tiêu bài học") + '</span>' +
        '<h2 class="slide-h2">' + esc(slide.title || "Hôm nay mình học gì?") + '</h2>' +
        '<div class="obj-list">' +
          (slide.items || []).map(function (it, idx) {
            return '<div class="obj-card"><span class="obj-num">' + (idx + 1) + '</span><div>' + esc(it) + '</div></div>';
          }).join("") +
        '</div>';
    } else if (slide.type === "vocab-table") {
      mood = "listen";
      html =
        '<span class="slide-eyebrow">✨ ' + esc(slide.badge || "生詞 · Từ vựng") + '</span>' +
        '<h2 class="slide-h2">' + esc(slide.title || "Từ vựng trọng tâm") + '</h2>' +
        '<div class="vocab-grid">' +
          (slide.items || []).map(function (v) {
            return (
              '<div class="vocab-card">' +
                '<div class="vocab-top">' +
                  '<span class="vocab-hanzi">' + esc(v.hanzi) + '</span>' +
                  (v.pos ? '<span class="vocab-pos">' + esc(v.pos) + '</span>' : '') +
                '</div>' +
                '<div class="vocab-pinyin pinyin-text">' + esc(v.pinyin) + '</div>' +
                '<div class="vocab-meaning meaning-text">' + esc(v.meaning) + '</div>' +
                (v.audio ? '<div style="margin-top:6px"><button class="audio-btn" data-audio="' + esc(v.audio) + '">🔊 Nghe</button></div>' : '') +
              '</div>'
            );
          }).join("") +
        '</div>';
    } else if (slide.type === "dialogue") {
      mood = "listen";
      html =
        '<span class="slide-eyebrow">💬 ' + esc(slide.badge || "對話 · Hội thoại") + '</span>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px">' +
          '<h2 class="slide-h2" style="margin:0">' + esc(slide.title || "Hội thoại") + '</h2>' +
          (slide.audio ? '<button class="audio-btn" data-audio="' + esc(slide.audio) + '">🔊 Nghe cả đoạn</button>' : '') +
        '</div>' +
        '<div class="dialogue-list">' +
          (slide.lines || []).map(function (ln, idx) {
            var side = idx % 2 === 1 ? " right" : "";
            return (
              '<div class="bubble-row' + side + '">' +
                '<span class="speaker-badge">' + esc(ln.speaker) + '</span>' +
                '<div class="bubble">' +
                  '<div class="bubble-hanzi">' + esc(ln.hanzi) + '</div>' +
                  '<div class="bubble-pinyin pinyin-text">' + esc(ln.pinyin) + '</div>' +
                  '<div class="bubble-meaning meaning-text">' + esc(ln.meaning) + '</div>' +
                  (ln.audio ? '<div style="margin-top:8px"><button class="audio-btn" data-audio="' + esc(ln.audio) + '">🔊 Nghe câu</button></div>' : '') +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>';
    } else if (slide.type === "grammar") {
      mood = "teach";
      html =
        '<span class="slide-eyebrow">📘 ' + esc(slide.badge || "語法 · Ngữ pháp") + '</span>' +
        '<h2 class="slide-h2">' + esc(slide.title || "Điểm ngữ pháp") + '</h2>' +
        (slide.formula ? '<div class="grammar-formula">' + esc(slide.formula) + '</div>' : '') +
        (slide.explanation ? '<div class="grammar-note">' + esc(slide.explanation) + '</div>' : '') +
        '<div class="example-list">' +
          (slide.examples || []).map(function (ex) {
            return (
              '<div class="example-item">' +
                '<div>' +
                  '<div class="bubble-hanzi">' + esc(ex.hanzi) + '</div>' +
                  '<div class="bubble-pinyin pinyin-text">' + esc(ex.pinyin) + '</div>' +
                  '<div class="bubble-meaning meaning-text">' + esc(ex.meaning) + '</div>' +
                '</div>' +
                (ex.audio ? '<button class="audio-btn" data-audio="' + esc(ex.audio) + '">🔊</button>' : '') +
              '</div>'
            );
          }).join("") +
        '</div>';
    } else if (slide.type === "stroke-order") {
      mood = "write";
      html =
        '<span class="slide-eyebrow">✍️ ' + esc(slide.badge || "寫字 · Tập viết Phồn Thể") + '</span>' +
        '<h2 class="slide-h2">' + esc(slide.title || "Luyện viết bằng Apple Pencil / Ngón tay") + '</h2>' +
        '<div class="stroke-layout">' +
          '<div class="tianzi-wrap">' +
            '<div class="tianzi-grid"></div>' +
            '<div class="tianzi-ghost">' + esc(slide.char || "臺") + '</div>' +
            '<canvas id="stroke-canvas" width="340" height="340"></canvas>' +
          '</div>' +
          '<div>' +
            '<div class="vocab-hanzi" style="font-size:3rem">' + esc(slide.char || "臺") + '</div>' +
            '<div class="vocab-pinyin pinyin-text" style="font-size:1.4rem;margin:6px 0">' + esc(slide.pinyin || "") + '</div>' +
            '<div class="vocab-meaning meaning-text" style="font-size:1.18rem;margin-bottom:14px">' + esc(slide.meaning || "") + '</div>' +
            (slide.tip ? '<p style="color:var(--muted);line-height:1.55;font-weight:700">' + esc(slide.tip) + '</p>' : '') +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">' +
              '<button class="tool-btn active" id="btn-clear-stroke">🧹 Xóa ô tập viết</button>' +
              (slide.audio ? '<button class="audio-btn" data-audio="' + esc(slide.audio) + '">🔊 Nghe phát âm</button>' : '') +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (slide.type === "mcq") {
      mood = "celebrate";
      html =
        '<span class="slide-eyebrow">🎮 ' + esc(slide.badge || "練習 · Trắc nghiệm nhanh") + '</span>' +
        '<h2 class="slide-h2">' + esc(slide.question || "") + '</h2>' +
        (slide.pinyin ? '<div class="vocab-pinyin pinyin-text" style="margin-bottom:8px">' + esc(slide.pinyin) + '</div>' : '') +
        '<div class="quiz-options">' +
          (slide.options || []).map(function (opt, idx) {
            return '<button class="quiz-opt" data-opt-idx="' + idx + '">' + esc(opt) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="quiz-feedback" id="quiz-feedback"></div>';
    } else {
      html =
        '<span class="slide-eyebrow">✿ ' + esc(slide.badge || "Nội dung") + '</span>' +
        '<h2 class="slide-h2">' + esc(slide.title || "") + '</h2>' +
        '<p style="font-size:1.15rem;line-height:1.65;font-weight:700">' + esc(slide.body || "") + '</p>';
    }

    if (state.teacherMode && slide.notes) {
      html += '<div class="teacher-note-box"><strong>👩‍🏫 Ghi chú Giáo viên:</strong> ' + esc(slide.notes) + '</div>';
    }

    if (slide.type !== "cover") {
      html += '<div class="slide-mascot-corner float-bob" id="slide-mascot-tap" title="Chạm vào Bé Cá Heo!">' + (window.DOLPHIN_SVG[mood] || window.DOLPHIN_SVG.teach) + '</div>';
    }

    slideCard.innerHTML = html;

    // Interactive bounce on slide mascot
    var tapMascot = document.getElementById("slide-mascot-tap");
    if (tapMascot) {
      tapMascot.addEventListener("click", function () {
        tapMascot.classList.remove("squish-pop");
        void tapMascot.offsetWidth;
        tapMascot.classList.add("squish-pop");
        playChime(true);
      });
    }

    slideCard.querySelectorAll("[data-audio]").forEach(function (btn) {
      btn.addEventListener("click", function () { playAudio(btn.getAttribute("data-audio"), btn); });
    });

    if (slide.type === "stroke-order") initStrokeCanvas();

    if (slide.type === "mcq") {
      slideCard.querySelectorAll(".quiz-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var chosen = Number(btn.getAttribute("data-opt-idx"));
          var correct = Number(slide.answerIndex);
          var fb = document.getElementById("quiz-feedback");
          slideCard.querySelectorAll(".quiz-opt").forEach(function (b) { b.classList.remove("correct", "wrong"); });
          if (chosen === correct) {
            btn.classList.add("correct");
            fb.style.color = "#15803d";
            fb.textContent = "🎉 Chính xác! " + (slide.explain || "Giỏi quá!");
            playChime(true);
            burstConfetti();
          } else {
            btn.classList.add("wrong");
            fb.style.color = "#be123c";
            fb.textContent = "🐬 Chưa đúng rồi, thử lại lần nữa nhé!";
            playChime(false);
          }
        });
      });
    }
  }

  function initStrokeCanvas() {
    var c = document.getElementById("stroke-canvas");
    if (!c) return;
    var ctx = c.getContext("2d");
    var drawing = false;
    function getPos(e) {
      var rect = c.getBoundingClientRect();
      return { x: (e.clientX - rect.left) * (c.width / rect.width), y: (e.clientY - rect.top) * (c.height / rect.height) };
    }
    c.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      c.setPointerCapture(e.pointerId);
      drawing = true;
      var p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineWidth = e.pressure && e.pressure > 0 ? Math.max(5, e.pressure * 14) : 10;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#47302a";
    });
    c.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      e.preventDefault();
      var p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    c.addEventListener("pointerup", function () { drawing = false; });
    c.addEventListener("pointercancel", function () { drawing = false; });
    var clearBtn = document.getElementById("btn-clear-stroke");
    if (clearBtn) clearBtn.addEventListener("click", function () { ctx.clearRect(0, 0, c.width, c.height); });
  }

  function resizeDrawCanvas() {
    var wrap = document.getElementById("stage-wrap");
    if (!wrap) return;
    drawCanvas.width = wrap.clientWidth;
    drawCanvas.height = wrap.clientHeight;
  }
  function clearDrawOverlay() { drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height); }

  var overlayDrawing = false;
  drawCanvas.addEventListener("pointerdown", function (e) {
    if (!state.drawMode) return;
    e.preventDefault();
    drawCanvas.setPointerCapture(e.pointerId);
    overlayDrawing = true;
    var r = drawCanvas.getBoundingClientRect();
    drawCtx.beginPath();
    drawCtx.moveTo(e.clientX - r.left, e.clientY - r.top);
    drawCtx.strokeStyle = "#ef4444";
    drawCtx.lineWidth = 4;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
  });
  drawCanvas.addEventListener("pointermove", function (e) {
    if (!overlayDrawing) return;
    e.preventDefault();
    var r = drawCanvas.getBoundingClientRect();
    drawCtx.lineTo(e.clientX - r.left, e.clientY - r.top);
    drawCtx.stroke();
  });
  drawCanvas.addEventListener("pointerup", function () { overlayDrawing = false; });
  drawCanvas.addEventListener("pointercancel", function () { overlayDrawing = false; });
  window.addEventListener("resize", resizeDrawCanvas);

  function goSlide(delta) {
    if (!state.lesson) return;
    var next = state.slideIndex + delta;
    if (next >= 0 && next < state.lesson.slides.length) {
      state.slideIndex = next;
      renderSlide();
    }
  }

  document.getElementById("btn-back-hub").addEventListener("click", backToHub);
  document.getElementById("btn-prev").addEventListener("click", function () { goSlide(-1); });
  document.getElementById("btn-next").addEventListener("click", function () { goSlide(1); });

  document.getElementById("btn-toggle-pinyin").addEventListener("click", function (e) {
    state.showPinyin = !state.showPinyin;
    document.body.classList.toggle("hide-pinyin", !state.showPinyin);
    e.currentTarget.classList.toggle("active", state.showPinyin);
  });
  document.getElementById("btn-toggle-meaning").addEventListener("click", function (e) {
    state.showMeaning = !state.showMeaning;
    document.body.classList.toggle("hide-meaning", !state.showMeaning);
    e.currentTarget.classList.toggle("active", state.showMeaning);
  });
  document.getElementById("btn-toggle-draw").addEventListener("click", function (e) {
    state.drawMode = !state.drawMode;
    drawCanvas.classList.toggle("active", state.drawMode);
    e.currentTarget.classList.toggle("active", state.drawMode);
    document.getElementById("btn-clear-draw").classList.toggle("hidden", !state.drawMode);
    if (state.drawMode) resizeDrawCanvas();
  });
  document.getElementById("btn-clear-draw").addEventListener("click", clearDrawOverlay);
  document.getElementById("btn-cycle-theme").addEventListener("click", function () {
    applyTheme(THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length]);
  });
  document.getElementById("btn-clean-share").addEventListener("click", function () { document.body.classList.add("clean-share"); });
  document.getElementById("btn-exit-clean").addEventListener("click", function () { document.body.classList.remove("clean-share"); });

  document.getElementById("btn-teacher-mode").addEventListener("click", function (e) {
    if (!state.teacherMode) {
      var pin = prompt("Nhập mã PIN Giáo viên (mặc định: " + window.NHUNG_CONFIG.TEACHER_PIN + "):");
      if (pin !== window.NHUNG_CONFIG.TEACHER_PIN) return;
    }
    state.teacherMode = !state.teacherMode;
    e.currentTarget.classList.toggle("active", state.teacherMode);
    renderSlide();
  });

  document.getElementById("btn-speed").addEventListener("click", function (e) {
    state.speedIdx = (state.speedIdx + 1) % SPEEDS.length;
    audioEl.playbackRate = SPEEDS[state.speedIdx];
    e.currentTarget.textContent = "🔊 " + SPEEDS[state.speedIdx] + "x";
  });
  document.getElementById("btn-loop").addEventListener("click", function (e) {
    state.loopAudio = !state.loopAudio;
    audioEl.loop = state.loopAudio;
    e.currentTarget.classList.toggle("active", state.loopAudio);
  });
  document.getElementById("btn-timer").addEventListener("click", function (e) {
    var btn = e.currentTarget;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
      state.timerLeft = 60;
      btn.textContent = "⏱ 60s";
      btn.classList.remove("active");
      return;
    }
    state.timerLeft = 60;
    btn.classList.add("active");
    btn.textContent = "⏱ " + state.timerLeft + "s";
    state.timerId = setInterval(function () {
      state.timerLeft -= 1;
      if (state.timerLeft <= 0) {
        clearInterval(state.timerId);
        state.timerId = null;
        btn.textContent = "⏱ Hết giờ!";
        playChime(true);
        burstConfetti();
      } else {
        btn.textContent = "⏱ " + state.timerLeft + "s";
      }
    }, 1000);
  });

  document.querySelectorAll(".theme-dot").forEach(function (dot) {
    dot.addEventListener("click", function () { applyTheme(dot.getAttribute("data-set-theme")); });
  });

  window.addEventListener("keydown", function (e) {
    if (playerView.classList.contains("hidden")) return;
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); goSlide(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goSlide(-1); }
    else if (e.key === "p" || e.key === "P") { document.getElementById("btn-toggle-pinyin").click(); }
    else if (e.key === "v" || e.key === "V") { document.getElementById("btn-toggle-meaning").click(); }
    else if (e.key === "d" || e.key === "D") { document.getElementById("btn-toggle-draw").click(); }
    else if (e.key === "c" || e.key === "C") { document.body.classList.toggle("clean-share"); }
    else if (e.key === "Escape") {
      if (document.body.classList.contains("clean-share")) document.body.classList.remove("clean-share");
      else backToHub();
    }
  });

  var touchStartX = null;
  slideCard.addEventListener("touchstart", function (e) {
    if (state.drawMode || (e.target && e.target.id === "stroke-canvas")) return;
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  slideCard.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 65) goSlide(dx < 0 ? 1 : -1);
  }, { passive: true });

  applyTheme(state.theme);
  loadHub();
})();
