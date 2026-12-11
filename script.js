/* =====================================================================
   SAO MAI • BIRTHDAY EXPERIENCE
   Editable copy, media and interaction settings live in CONFIG below.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. CONFIG: TẬP TRUNG TOÀN BỘ NỘI DUNG CÓ THỂ CHỈNH SỬA SAU NÀY
   --------------------------------------------------------------------- */
const CONFIG = {
  // Chương 1: Đêm Giáng sinh
  intro: {
    date: "25 • 12 • 2003",
    lead: "25/12 — cả thế giới đón Giáng sinh, còn nhà mình đón một ngôi sao.",
    emphasis: ["Giáng sinh", "một ngôi sao"],
    hint: "Nhấn giữ ngôi sao để bắt đầu",
    holdDurationMs: 1000,
  },

  // Chương 2: Bánh kem line-art & nghi thức thổi nến
  cake: {
    eyebrow: "Điều ước tuổi 23",
    hint: "Nhấn giữ ngọn nến để thổi tắt & ước tuổi 23",
    holdDurationMs: 800,
    climaxDurationMs: 1500,
  },

  // Tab 4: Ba ngôi sao bình minh
  orbs: {
    eyebrow: "Ba ngôi sao bình minh",
    defaultTag: "Chọn một ngôi sao",
    defaultText: "Mỗi ánh sao cất giữ một lời chúc nhỏ dành riêng cho chị.",
    progressUnit: "ngôi sao",
    items: [
      {
        label: "Bình an",
        tag: "Tia sáng Bình An",
        message: "Mong những ngày bận rộn nhất, lòng chị vẫn có một khoảng lặng thật êm.",
        tone: "champagne",
      },
      {
        label: "Vững vàng",
        tag: "Tia sáng Vững Vàng",
        message: "Chúc chị luôn tin vào lựa chọn của mình và đi tới đâu cũng gặp người tử tế.",
        tone: "amber",
      },
      {
        label: "Rực rỡ",
        tag: "Tia sáng Rực Rỡ",
        message: "Tuổi 23 đừng tự tạo áp lực quá nhiều, hãy cứ tỏa sáng theo nhịp của riêng chị.",
        tone: "pearl",
      },
    ],
  },

  // Tab 3: Lá thư chân thành từ em trai
  letter: {
    eyebrow: "Gửi chị Phạm Thị Sao Mai",
    title: "Rạng Đông Tuổi 23",
    body:
      "Chúc mừng sinh nhật tuổi 23 của chị Sao Mai. Em ít khi nói mấy lời tình cảm, nhưng năm qua thấy chị cố gắng nhiều rồi. Tuổi mới chúc chị bớt áp lực, giữ sức khỏe, làm điều mình thích và lúc nào cũng vững vàng như chính cái tên của chị.",
    sign: "— Em trai của chị",
  },

  // Tab 5: Ảnh kỷ niệm & 3 thẻ nhắn nhủ
  photo: {
    src: "assets/sister.jpg",
    alt: "Ảnh kỷ niệm của chị Phạm Thị Sao Mai",
    fallbackTitle: "Phạm Thị Sao Mai",
    fallbackSub: "25 • 12 • 2003 — 25 • 12 • 2026",
    cardNextHint: "Chạm để mở lời nhắn tiếp theo →",
    cardReplayHint: "Đã đọc đủ ba lời nhắn • Chạm để xem lại",
  },

  cards: [
    {
      title: "Sức khỏe",
      message:
        "Tuổi 23 bận rộn đến đâu cũng nhớ ăn uống đầy đủ và ngủ sớm hơn một chút, đừng tự ôm hết áp lực vào mình.",
    },
    {
      title: "Hành trình",
      message:
        "Chúc chị luôn giữ được sự bình tĩnh và tỏa sáng theo cách riêng của chị trong mọi lựa chọn sắp tới.",
    },
    {
      title: "Nhà tài trợ kim cương",
      message:
        "Cảm ơn 'nhà tài trợ kim cương' đã âm thầm cứu đói và cho em tiền tiêu vặt suốt năm qua. Chúc chị tuổi mới kiếm tiền gấp đôi năm cũ để quỹ tiêu vặt của em trai luôn duy trì ổn định.",
    },
  ],

  // Tab 6: Bưu thiếp lưu niệm & niêm phong vân tay
  postcard: {
    name: "Phạm Thị Sao Mai",
    dates: "25.12.2003 — 25.12.2026",
    wish: "“Chúc tuổi 23 rực rỡ như ánh bình minh”",
    signature: "Em trai • 25.12.2026",
    sealHint: "Nhấn giữ vân tay để niêm phong tuổi 23",
    sealHoldMs: 850,
    fileName: "SaoMai-23.png",
  },

  interface: {
    introAria: "Nhấn giữ ngôi sao Sao Mai để bắt đầu",
    cakeAria: "Nhấn giữ ngọn nến 0.8 giây để thổi tắt và ước tuổi 23",
    continue: "Tiếp tục",
    viewMemory: "Xem ảnh kỷ niệm",
    viewPostcard: "Mở bưu thiếp tuổi 23",
    storyAria: "Chạm để đọc lời nhắn tiếp theo",
    age: "23",
    dedication: "Dành tặng",
    postcardEdition: "BIRTHDAY EDITION",
    postcardNumber: "NO. 23",
    sealed: "SEALED",
    sealAria: "Nhấn giữ vân tay để niêm phong khoảnh khắc tuổi 23",
    save: "Lưu tấm thiệp này",
    saveLoading: "Đang tạo ảnh thiệp...",
    saveUnavailable: "Đang tải công cụ lưu ảnh, vui lòng thử lại sau giây lát.",
    saveError: "Không thể lưu tự động trên trình duyệt này, chị có thể chụp màn hình nhé.",
    replay: "Xem lại từ đầu",
  },

  // Nhạc nền piano nhẹ tự động phát ngay từ cú chạm đầu tiên
  audio: {
    src: "assets/music.mp3",
    volume: 0.35,
    startTimeSeconds: 6,
  },
};

/* ---------------------------------------------------------------------
   2. STATE MACHINE: SIX-TAB EXPERIENCE
   --------------------------------------------------------------------- */
const AppState = {
  currentStep: 1,
  dawnStage: 0,
  isCandleBlown: false,
  isTransitioning: false,
  caughtOrbs: new Set(),
  cardIndex: 0,
  hasViewedAllCards: false,
  isSealed: false,
  isStarCharging: false,
  audioStarted: false,
  audioAvailable: true,
  timers: [],
};

const DOM = {
  body: document.body,
  steps: Array.from(document.querySelectorAll(".step")),
  starTrigger: document.getElementById("star-trigger"),
  introLead: document.getElementById("intro-lead"),
  candleTrigger: document.getElementById("candle-trigger"),
  candleFlame: document.getElementById("candle-flame"),
  cakeHint: document.getElementById("cake-hint"),
  orbsArena: document.getElementById("orbs-arena"),
  orbsProgress: document.getElementById("orbs-progress"),
  orbRevealTag: document.getElementById("orb-reveal-tag"),
  orbRevealText: document.getElementById("orb-reveal-text"),
  step4Next: document.getElementById("step-4-next"),
  photoFrame: document.getElementById("photo-frame"),
  sisterPhoto: document.getElementById("sister-photo"),
  storyCard: document.getElementById("story-card"),
  storyCardTitle: document.getElementById("story-card-title"),
  storyCardCounter: document.getElementById("story-card-counter"),
  storyCardBody: document.getElementById("story-card-body"),
  storyCardHint: document.getElementById("story-card-hint"),
  step5Next: document.getElementById("step-5-next"),
  postcardCapture: document.getElementById("postcard-capture"),
  postcardWishText: document.getElementById("postcard-wish-text"),
  sealGate: document.getElementById("seal-gate"),
  fingerprintBtn: document.getElementById("fingerprint-btn"),
  postcardActions: document.getElementById("postcard-actions"),
  saveBtn: document.getElementById("save-postcard-btn"),
  saveBtnText: document.getElementById("save-btn-text"),
  saveFeedback: document.getElementById("save-feedback"),
  replayBtn: document.getElementById("replay-btn"),
  bgMusic: document.getElementById("bg-music"),
  touchEffects: document.getElementById("touch-effects"),
};

// Hàm điều khiển hiệu ứng bụi sao từ Canvas Engine
let emitStarDustBurst = () => {};
let clearBurstParticles = () => {};

function clearPendingTimers() {
  AppState.timers.forEach((id) => window.clearTimeout(id));
  AppState.timers = [];
}

function setDawnStage(stage) {
  AppState.dawnStage = stage;
  DOM.body.classList.remove(
    "dawn-stage-0",
    "dawn-stage-1",
    "dawn-stage-2",
    "dawn-stage-3",
    "dawn-stage-4"
  );
  DOM.body.classList.add(`dawn-stage-${stage}`);
}

function unlockButton(btn, unlocked) {
  if (!btn) return;
  btn.classList.toggle("is-locked", !unlocked);
  btn.setAttribute("aria-hidden", String(!unlocked));
  btn.tabIndex = unlocked ? 0 : -1;
}

function goToStep(stepNumber) {
  AppState.currentStep = stepNumber;

  DOM.steps.forEach((section) => {
    const isTarget = Number(section.dataset.step) === stepNumber;
    section.classList.toggle("is-active", isTarget);
    section.setAttribute("aria-hidden", String(!isTarget));
  });

}

/**
 * Cao trào Chương 2: Tắt nến -> Khói bay -> Pháo bụi sao -> Rạng đông -> Chương 3.
 */
function triggerCandleClimax() {
  if (AppState.isCandleBlown || AppState.currentStep !== 2) return;
  AppState.isCandleBlown = true;
  AppState.isTransitioning = true;

  DOM.candleTrigger.classList.remove("is-holding");
  DOM.candleTrigger.classList.add("is-blown");
  DOM.body.classList.remove("is-candle-dimming");
  DOM.body.classList.add("is-candle-burst");
  if (DOM.cakeHint) DOM.cakeHint.classList.add("is-hidden");

  let burstX = window.innerWidth * 0.5;
  let burstY = window.innerHeight * 0.42;
  if (DOM.candleFlame) {
    const rect = DOM.candleFlame.getBoundingClientRect();
    if (rect.width > 0) {
      burstX = rect.left + rect.width * 0.5;
      burstY = rect.top + rect.height * 0.5;
    }
  }
  emitStarDustBurst(burstX, burstY, 95);

  setDawnStage(1);
  ensureMusicPlaying();

  const nextTimer = window.setTimeout(() => {
    DOM.body.classList.remove("is-candle-burst");
    goToStep(3);
    AppState.isTransitioning = false;
  }, CONFIG.cake.climaxDurationMs);

  AppState.timers.push(nextTimer);
}

/**
 * Đặt lại toàn bộ hành trình sáu tab về Tab 1.
 */
function resetExperience() {
  clearPendingTimers();
  clearBurstParticles();

  AppState.isTransitioning = false;
  AppState.isCandleBlown = false;
  AppState.caughtOrbs.clear();
  AppState.cardIndex = 0;
  AppState.hasViewedAllCards = false;
  AppState.isSealed = false;
  AppState.isStarCharging = false;

  setDawnStage(0);

  // Reset Chương 2
  if (DOM.candleTrigger) DOM.candleTrigger.classList.remove("is-holding", "is-blown");
  if (DOM.cakeHint) DOM.cakeHint.classList.remove("is-hidden");
  DOM.body.classList.remove("is-candle-dimming", "is-candle-burst");

  DOM.starTrigger?.classList.remove("is-charging", "is-arrived");
  DOM.body.classList.remove("is-star-charging", "is-star-arrived");

  // Reset Tab 4
  renderOrbs();
  unlockButton(DOM.step4Next, false);

  // Reset Tab 5
  renderSingleCard(false);
  unlockButton(DOM.step5Next, false);

  // Reset Tab 6
  if (DOM.postcardCapture) DOM.postcardCapture.classList.remove("is-sealed");
  if (DOM.fingerprintBtn) DOM.fingerprintBtn.classList.remove("is-holding");
  if (DOM.sealGate) DOM.sealGate.classList.remove("is-hidden");
  if (DOM.postcardActions) DOM.postcardActions.classList.add("is-hidden");
  if (DOM.saveFeedback) DOM.saveFeedback.textContent = "";

  goToStep(1);
}

/* ---------------------------------------------------------------------
   3. CANVAS ENGINE: HẠT SAO NỀN & PHÁO BỤI SAO VÀNG CHAMPAGNE
   --------------------------------------------------------------------- */
function initStarfieldCanvas() {
  const canvas = document.getElementById("starfield-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const STAR_COUNT = 64;
  let width = 0;
  let height = 0;
  let stars = [];
  let burstParticles = [];

  function createStar() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.75,
      speedY: 0.1 + Math.random() * 0.24,
      driftX: (Math.random() - 0.5) * 0.16,
      alpha: 0.25 + Math.random() * 0.58,
      twinkleSpeed: 0.009 + Math.random() * 0.015,
      twinklePhase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.42,
    };
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (stars.length === 0) {
      stars = Array.from({ length: STAR_COUNT }, createStar);
    }
  }

  emitStarDustBurst = (originX, originY, count = 60) => {
    const palette = ["230, 194, 122", "248, 245, 240", "201, 123, 75"];

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 5.2;
      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.25,
        radius: 0.9 + Math.random() * 2.3,
        life: 1,
        decay: 0.01 + Math.random() * 0.012,
        gravity: 0.042,
        drag: 0.975,
        rgb: palette[i % palette.length],
        isSpark: i % 4 === 0,
      });
    }
  };

  clearBurstParticles = () => {
    burstParticles = [];
  };

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      s.y += s.speedY;
      s.x += s.driftX;
      s.twinklePhase += s.twinkleSpeed;

      if (s.y > height + 6) {
        s.y = -6;
        s.x = Math.random() * width;
      }
      if (s.x > width + 6) s.x = -6;
      if (s.x < -6) s.x = width + 6;

      const twinkle = 0.55 + 0.45 * Math.sin(s.twinklePhase);
      const alpha = s.alpha * twinkle * 0.85;
      const rgb = s.isGold ? "230, 194, 122" : "248, 245, 240";

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    for (let i = burstParticles.length - 1; i >= 0; i -= 1) {
      const b = burstParticles[i];
      b.vx *= b.drag;
      b.vy = b.vy * b.drag + b.gravity;
      b.x += b.vx;
      b.y += b.vy;
      b.life -= b.decay;

      if (b.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      const alpha = Math.max(0, b.life).toFixed(3);
      if (b.isSpark) {
        ctx.strokeStyle = `rgba(${b.rgb}, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(b.x - b.radius * 1.8, b.y);
        ctx.lineTo(b.x + b.radius * 1.8, b.y);
        ctx.moveTo(b.x, b.y - b.radius * 1.8);
        ctx.lineTo(b.x, b.y + b.radius * 1.8);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${b.rgb}, ${alpha})`;
        ctx.fill();
      }
    }

    window.requestAnimationFrame(render);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.requestAnimationFrame(render);
}

function setupTouchFeedback() {
  if (!DOM.touchEffects) return;

  document.addEventListener("pointerdown", (event) => {
    const ripple = document.createElement("span");
    ripple.className = "touch-ripple";
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    DOM.touchEffects.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });

    emitStarDustBurst(event.clientX, event.clientY, 5);
  });
}

/* ---------------------------------------------------------------------
   4. INTERACTIONS: SOUND, STAR CHARGE, CANDLE, ORBS, MEMORY CARDS & POSTCARD
   --------------------------------------------------------------------- */

function hydrateFromConfig() {
  if (DOM.introLead) {
    const emphasis = CONFIG.intro.emphasis;
    const pattern = new RegExp(
      `(${emphasis.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
      "g"
    );
    DOM.introLead.replaceChildren();
    CONFIG.intro.lead.split(pattern).forEach((part) => {
      if (emphasis.includes(part)) {
        const accent = document.createElement("em");
        accent.textContent = part;
        DOM.introLead.appendChild(accent);
      } else {
        DOM.introLead.appendChild(document.createTextNode(part));
      }
    });
  }

  const bindings = {
    introDate: CONFIG.intro.date,
    introLead: CONFIG.intro.lead,
    introHint: CONFIG.intro.hint,
    cakeEyebrow: CONFIG.cake.eyebrow,
    cakeHint: CONFIG.cake.hint,
    orbsEyebrow: CONFIG.orbs.eyebrow,
    letterEyebrow: CONFIG.letter.eyebrow,
    letterTitle: CONFIG.letter.title,
    letterBody: CONFIG.letter.body,
    letterSign: CONFIG.letter.sign,
    photoFallbackTitle: CONFIG.photo.fallbackTitle,
    photoFallbackSub: CONFIG.photo.fallbackSub,
    postcardName: CONFIG.postcard.name,
    postcardDates: CONFIG.postcard.dates,
    postcardWish: CONFIG.postcard.wish,
    postcardSignature: CONFIG.postcard.signature,
    sealHint: CONFIG.postcard.sealHint,
  };

  Object.entries(bindings).forEach(([key, value]) => {
    const el = document.querySelector(`[data-config="${key}"]`);
    if (el) el.textContent = value;
  });

  Object.entries(CONFIG.interface).forEach(([key, value]) => {
    document.querySelectorAll(`[data-copy="${key}"]`).forEach((el) => {
      el.textContent = value;
    });
  });

  document.querySelectorAll("[data-copy-aria]").forEach((el) => {
    const key = el.dataset.copyAria;
    if (CONFIG.interface[key]) el.setAttribute("aria-label", CONFIG.interface[key]);
  });
}

function seekMusicToStartOffset() {
  if (!DOM.bgMusic) return;
  const offset = Number(CONFIG.audio.startTimeSeconds) || 0;
  if (offset <= 0 || DOM.bgMusic.readyState < 1) return;

  const duration = DOM.bgMusic.duration;
  if (Number.isFinite(duration) && duration <= offset) return;

  if (DOM.bgMusic.currentTime < offset) {
    try {
      DOM.bgMusic.currentTime = offset;
    } catch {
      // Bỏ qua nếu trình duyệt chưa cho phép tua trước khi phát
    }
  }
}

/**
 * Tự động phát nhạc nền piano nhẹ ngay từ cú chạm đầu tiên của người dùng.
 * Không hiện nút góc màn hình; xử lý lỗi an toàn nếu chưa có file assets/music.mp3.
 */
function ensureMusicPlaying() {
  if (!DOM.bgMusic || !AppState.audioAvailable || AppState.audioStarted) return;

  DOM.bgMusic.volume = CONFIG.audio.volume;
  seekMusicToStartOffset();

  const playPromise = DOM.bgMusic.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        AppState.audioStarted = true;
        seekMusicToStartOffset();
      })
      .catch(() => {
        // Bỏ qua an toàn nếu trình duyệt chưa cho phép hoặc thiếu file
      });
  }
}

function setupAutoAudio() {
  if (!DOM.bgMusic) return;

  if (DOM.bgMusic.getAttribute("src") !== CONFIG.audio.src) {
    DOM.bgMusic.src = CONFIG.audio.src;
  }

  DOM.bgMusic.addEventListener("loadedmetadata", seekMusicToStartOffset);

  DOM.bgMusic.addEventListener("error", () => {
    AppState.audioAvailable = false;
  });

  const onFirstInteraction = () => {
    ensureMusicPlaying();
  };

  document.addEventListener("pointerdown", onFirstInteraction, { once: true, capture: true });
  document.addEventListener("keydown", onFirstInteraction, { once: true, capture: true });
}

/**
 * Chương 1: Chạm ngôi sao để bước vào nghi thức bánh kem.
 */
function setupStarStep1() {
  if (!DOM.starTrigger) return;

  let holdTimer = null;
  const cancelCharge = () => {
    if (!AppState.isStarCharging) return;
    window.clearTimeout(holdTimer);
    holdTimer = null;
    AppState.isStarCharging = false;
    DOM.body.classList.remove("is-star-charging");
    DOM.starTrigger.classList.remove("is-charging");
  };

  const beginCharge = (event) => {
    if (AppState.currentStep !== 1 || AppState.isTransitioning || AppState.isStarCharging) return;
    if (event && event.button !== undefined && event.button !== 0) return;

    AppState.isStarCharging = true;
    DOM.body.classList.add("is-star-charging");
    DOM.starTrigger.classList.add("is-charging");

    holdTimer = window.setTimeout(() => {
      holdTimer = null;
      AppState.isStarCharging = false;
      AppState.isTransitioning = true;
      DOM.body.classList.remove("is-star-charging");
      DOM.body.classList.add("is-star-arrived");
      DOM.starTrigger.classList.remove("is-charging");
      DOM.starTrigger.classList.add("is-arrived");

      const rect = DOM.starTrigger.getBoundingClientRect();
      emitStarDustBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 48);
      const transitionTimer = window.setTimeout(() => {
        DOM.body.classList.remove("is-star-arrived");
        DOM.starTrigger.classList.remove("is-arrived");
        AppState.isTransitioning = false;
        goToStep(2);
      }, 360);
      AppState.timers.push(transitionTimer);
    }, CONFIG.intro.holdDurationMs);
  };

  document.addEventListener("pointerdown", beginCharge, true);
  window.addEventListener("pointerup", cancelCharge);
  window.addEventListener("pointercancel", cancelCharge);
  DOM.starTrigger.addEventListener("contextmenu", (event) => event.preventDefault());
  DOM.starTrigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      beginCharge();
    }
  });
  DOM.starTrigger.addEventListener("keyup", cancelCharge);
  DOM.starTrigger.addEventListener("blur", cancelCharge);
}

/**
 * Chương 2: Nhấn giữ ngọn nến 0.8 giây để thổi tắt và bùng nổ hiệu ứng.
 */
function setupCandleRitual() {
  if (!DOM.candleTrigger) return;

  let holdTimer = null;

  const cancelHold = () => {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = null;
    }
    DOM.candleTrigger.classList.remove("is-holding");
    DOM.body.classList.remove("is-candle-dimming");
  };

  DOM.candleTrigger.addEventListener("contextmenu", (e) => e.preventDefault());

  DOM.candleTrigger.addEventListener("pointerdown", (e) => {
    if (AppState.currentStep !== 2 || AppState.isCandleBlown) return;
    if (e.button !== undefined && e.button !== 0) return;

    cancelHold();
    DOM.candleTrigger.classList.add("is-holding");
    DOM.body.classList.add("is-candle-dimming");

    holdTimer = window.setTimeout(() => {
      holdTimer = null;
      triggerCandleClimax();
    }, CONFIG.cake.holdDurationMs);
  });

  DOM.candleTrigger.addEventListener("pointerup", () => {
    if (!AppState.isCandleBlown) cancelHold();
  });
  DOM.candleTrigger.addEventListener("pointercancel", () => {
    if (!AppState.isCandleBlown) cancelHold();
  });
  DOM.candleTrigger.addEventListener("pointerleave", () => {
    if (!AppState.isCandleBlown) cancelHold();
  });

  DOM.candleTrigger.addEventListener("keydown", (e) => {
    if (
      (e.key === "Enter" || e.key === " ") &&
      AppState.currentStep === 2 &&
      !AppState.isCandleBlown &&
      !holdTimer
    ) {
      e.preventDefault();
      DOM.candleTrigger.classList.add("is-holding");
      DOM.body.classList.add("is-candle-dimming");
      holdTimer = window.setTimeout(() => {
        holdTimer = null;
        triggerCandleClimax();
      }, CONFIG.cake.holdDurationMs);
    }
  });
}

/**
 * Chương 4: Ba ngôi sao bình minh có vùng chạm cố định.
 */
function renderOrbs() {
  if (!DOM.orbsArena) return;
  DOM.orbsArena.innerHTML = "";

  const total = CONFIG.orbs.items.length;
  if (DOM.orbsProgress) {
    DOM.orbsProgress.textContent = `0/${total} ${CONFIG.orbs.progressUnit}`;
  }
  if (DOM.orbRevealTag) DOM.orbRevealTag.textContent = CONFIG.orbs.defaultTag;
  if (DOM.orbRevealText) DOM.orbRevealText.textContent = CONFIG.orbs.defaultText;

  const initialPositions = [
    { x: 24, y: 34 },
    { x: 74, y: 38 },
    { x: 50, y: 70 },
  ];

  CONFIG.orbs.items.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dawn-orb";
    btn.dataset.tone = item.tone;
    btn.dataset.label = item.label;
    btn.setAttribute("aria-label", `Chạm vào ngôi sao ${item.label}`);

    const pos = initialPositions[index % initialPositions.length];
    btn.style.left = `${pos.x}%`;
    btn.style.top = `${pos.y}%`;

    btn.addEventListener("click", () => {
      if (!AppState.caughtOrbs.has(index)) {
        AppState.caughtOrbs.add(index);
        btn.classList.add("is-caught");

        const rect = btn.getBoundingClientRect();
        emitStarDustBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 32);
      }

      if (DOM.orbRevealTag) DOM.orbRevealTag.textContent = item.tag;
      if (DOM.orbRevealText) DOM.orbRevealText.textContent = item.message;

      const count = AppState.caughtOrbs.size;
      if (DOM.orbsProgress) {
        DOM.orbsProgress.textContent = `${count}/${total} ${CONFIG.orbs.progressUnit}`;
      }

      if (count >= total) {
        setDawnStage(3);
        unlockButton(DOM.step4Next, true);
      }
    });

    DOM.orbsArena.appendChild(btn);
  });
}

/**
 * Chương 6: Ảnh kỷ niệm (object-position center 20% + onerror fallback) & Thẻ 1/3 -> 3/3.
 */
function setupMemoryPhoto() {
  if (!DOM.sisterPhoto || !DOM.photoFrame) return;

  const showFallback = () => DOM.photoFrame.classList.add("is-fallback");
  const showPhoto = () => DOM.photoFrame.classList.remove("is-fallback");

  DOM.sisterPhoto.addEventListener("error", showFallback);
  DOM.sisterPhoto.addEventListener("load", showPhoto);

  if (DOM.sisterPhoto.complete) {
    if (DOM.sisterPhoto.naturalWidth === 0) showFallback();
    else showPhoto();
  }

  if (DOM.sisterPhoto.getAttribute("src") !== CONFIG.photo.src) {
    DOM.sisterPhoto.src = CONFIG.photo.src;
  }
  DOM.sisterPhoto.alt = CONFIG.photo.alt;
}

function renderSingleCard(animate = true) {
  if (!DOM.storyCard || !CONFIG.cards.length) return;

  const total = CONFIG.cards.length;
  const current = CONFIG.cards[AppState.cardIndex];

  const applyContent = () => {
    DOM.storyCardTitle.textContent = current.title;
    DOM.storyCardCounter.textContent = `${AppState.cardIndex + 1}/${total}`;
    DOM.storyCardBody.textContent = current.message;
    DOM.storyCardHint.textContent =
      AppState.cardIndex < total - 1
        ? CONFIG.photo.cardNextHint
        : CONFIG.photo.cardReplayHint;
  };

  if (!animate) {
    applyContent();
    return;
  }

  DOM.storyCard.classList.add("is-switching");
  window.setTimeout(() => {
    applyContent();
    DOM.storyCard.classList.remove("is-switching");
  }, 170);
}

function setupSingleCardInteraction() {
  if (!DOM.storyCard) return;

  renderSingleCard(false);
  unlockButton(DOM.step5Next, false);

  const advanceCard = () => {
    if (DOM.storyCard.classList.contains("is-switching")) return;
    const total = CONFIG.cards.length;
    AppState.cardIndex = (AppState.cardIndex + 1) % total;

    if (AppState.cardIndex === total - 1) {
      AppState.hasViewedAllCards = true;
      unlockButton(DOM.step5Next, true);
    }

    renderSingleCard(true);
  };

  DOM.storyCard.addEventListener("click", advanceCard);
  DOM.storyCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      advanceCard();
    }
  });
}

/**
 * Tab 6: Nhấn giữ vân tay để niêm phong tuổi 23 & lưu ảnh bưu thiếp PNG.
 */
function completeSealRitual() {
  if (AppState.isSealed || AppState.currentStep !== 6) return;
  AppState.isSealed = true;

  DOM.fingerprintBtn?.classList.remove("is-holding");
  DOM.postcardCapture?.classList.add("is-sealed");
  emitStarDustBurst(window.innerWidth * 0.5, window.innerHeight * 0.56, 75);

  const revealTimer = window.setTimeout(() => {
    DOM.sealGate?.classList.add("is-hidden");
    DOM.postcardActions?.classList.remove("is-hidden");
  }, 420);
  AppState.timers.push(revealTimer);
}

function setupFingerprintSeal() {
  if (!DOM.fingerprintBtn) return;

  let holdTimer = null;

  const cancelHold = () => {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = null;
    }
    DOM.fingerprintBtn.classList.remove("is-holding");
  };

  DOM.fingerprintBtn.addEventListener("contextmenu", (e) => e.preventDefault());

  DOM.fingerprintBtn.addEventListener("pointerdown", (e) => {
    if (AppState.currentStep !== 6 || AppState.isSealed) return;
    if (e.button !== undefined && e.button !== 0) return;

    cancelHold();
    DOM.fingerprintBtn.classList.add("is-holding");
    holdTimer = window.setTimeout(() => {
      holdTimer = null;
      completeSealRitual();
    }, CONFIG.postcard.sealHoldMs);
  });

  DOM.fingerprintBtn.addEventListener("pointerup", () => {
    if (!AppState.isSealed) cancelHold();
  });
  DOM.fingerprintBtn.addEventListener("pointercancel", () => {
    if (!AppState.isSealed) cancelHold();
  });
  DOM.fingerprintBtn.addEventListener("pointerleave", () => {
    if (!AppState.isSealed) cancelHold();
  });

  DOM.fingerprintBtn.addEventListener("keydown", (e) => {
    if (
      (e.key === "Enter" || e.key === " ") &&
      AppState.currentStep === 6 &&
      !AppState.isSealed &&
      !holdTimer
    ) {
      e.preventDefault();
      DOM.fingerprintBtn.classList.add("is-holding");
      holdTimer = window.setTimeout(() => {
        holdTimer = null;
        completeSealRitual();
      }, CONFIG.postcard.sealHoldMs);
    }
  });
}

function setupNavigationButtons() {
  document.querySelectorAll(".next-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-locked")) return;
      const nextStep = Number(btn.dataset.next);
      if (nextStep) goToStep(nextStep);
    });
  });

  if (DOM.replayBtn) {
    DOM.replayBtn.addEventListener("click", resetExperience);
  }
}

function setupSavePostcard() {
  if (!DOM.saveBtn || !DOM.postcardCapture) return;

  DOM.saveBtn.addEventListener("click", async () => {
    if (typeof window.html2canvas !== "function") {
      DOM.saveFeedback.textContent = CONFIG.interface.saveUnavailable;
      return;
    }

    DOM.saveBtn.disabled = true;
    DOM.saveBtnText.textContent = CONFIG.interface.saveLoading;
    DOM.saveFeedback.textContent = "";

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = await window.html2canvas(DOM.postcardCapture, {
        scale: 2,
        backgroundColor: "#0F172A",
        useCORS: true,
        logging: false,
      });

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = CONFIG.postcard.fileName;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      DOM.saveFeedback.textContent = `Đã lưu tấm thiệp ${CONFIG.postcard.fileName}`;
    } catch (err) {
      DOM.saveFeedback.textContent = CONFIG.interface.saveError;
    } finally {
      DOM.saveBtn.disabled = false;
      DOM.saveBtnText.textContent = CONFIG.interface.save;
    }
  });
}

/* ---------------------------------------------------------------------
   5. INIT: KHỞI CHẠY TOÀN BỘ HÀNH TRÌNH
   --------------------------------------------------------------------- */
function init() {
  hydrateFromConfig();
  setupAutoAudio();
  initStarfieldCanvas();
  setupTouchFeedback();
  setupStarStep1();
  setupCandleRitual();
  renderOrbs();
  setupMemoryPhoto();
  setupSingleCardInteraction();
  setupFingerprintSeal();
  setupNavigationButtons();
  setupSavePostcard();
  setDawnStage(0);
  goToStep(1);
}

init();
