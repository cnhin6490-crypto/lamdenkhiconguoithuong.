/* ==========================================================================
   Đề đóm Giáng Sinh — Cozy Liquid Glass, Santa Gifts & Dynamic Island
   ========================================================================== */

(function () {
  'use strict';

  const hasGsap = typeof window.gsap !== 'undefined';
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const ScrollToPlugin = window.ScrollToPlugin;
  const CustomEase = window.CustomEase;

  if (hasGsap) {
    const plugins = [ScrollTrigger, ScrollToPlugin, CustomEase].filter(Boolean);
    if (plugins.length) gsap.registerPlugin(...plugins);
    if (CustomEase) CustomEase.create('liquidSettle', '0.22, 1, 0.36, 1');
    gsap.defaults({ duration: 0.32, ease: CustomEase ? 'liquidSettle' : 'power2.out' });
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReducedMotion = () => reducedMotionQuery.matches;

  let lenis = null;
  let lenisTickerFn = null;
  const scrollLocks = {
    island: false,
    setupModal: false,
    resultModal: false,
    confirmModal: false,
    mobileSheet: false,
    searchModal: false,
    diagramModal: false,
    giftModal: false,
    todayModal: false,
    onboardingModal: false
  };

  function syncLenisScrollLock() {
    if (!lenis) return;
    const locked = Object.values(scrollLocks).some(Boolean);
    if (locked) lenis.stop();
    else lenis.start();
  }

  function destroyLenis() {
    if (lenisTickerFn && hasGsap) {
      gsap.ticker.remove(lenisTickerFn);
      lenisTickerFn = null;
    }
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
  }

  function initLenis() {
    if (typeof window.Lenis === 'undefined' || isReducedMotion()) {
      destroyLenis();
      return;
    }
    if (lenis) return;

    lenis = new window.Lenis({
      autoRaf: false,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
      stopInertiaOnNavigate: true
    });

    if (hasGsap) {
      if (ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
      lenisTickerFn = (time) => {
        if (lenis) lenis.raf(time * 1000);
      };
      gsap.ticker.add(lenisTickerFn);
      gsap.ticker.lagSmoothing(0);
    } else {
      const rafLoop = (time) => {
        if (!lenis) return;
        lenis.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    }

    syncLenisScrollLock();
  }

  reducedMotionQuery.addEventListener('change', () => {
    if (isReducedMotion()) destroyLenis();
    else initLenis();
    if (typeof refreshAllGlassModes === 'function') refreshAllGlassModes();
  });

  const LESSONS = window.LESSONS || [];
  const PARTS = window.PARTS || [];
  const QUESTIONS = window.QUESTIONS || [];

  const STORAGE_KEY = 'sinh12_cozy_state_v3';
  const SETTINGS_KEY = 'sinh12_cozy_settings_v3';
  const ONBOARDING_DISMISSED_KEY = 'sinh12_onboarding_dismissed_v1';

  const SUBJECTS_CATALOG = [
    {
      id: 'sinh12',
      name: 'Sinh học 12',
      icon: '🧬',
      subtitle: 'Di truyền học, Tiến hóa & Sinh thái học',
      available: true
    },
    {
      id: 'toan12',
      name: 'Toán học',
      icon: '📐',
      subtitle: 'Giải tích, Xác suất & Hình học Oxyz',
      available: false
    },
    {
      id: 'ly12',
      name: 'Vật lí',
      icon: '⚡',
      subtitle: 'Vật lí nhiệt, Khí lí tưởng & Từ trường',
      available: false
    },
    {
      id: 'hoa12',
      name: 'Hóa học',
      icon: '🧪',
      subtitle: 'Ester - Lipid, Carbohydrate & Điện hóa',
      available: false
    },
    {
      id: 'van12',
      name: 'Ngữ văn',
      icon: '✒️',
      subtitle: 'Đọc hiểu văn bản & Nghị luận xã hội',
      available: false
    },
    {
      id: 'anh12',
      name: 'Tiếng Anh',
      icon: '🌍',
      subtitle: 'Reading, Cloze Test & Từ vựng trọng tâm',
      available: false
    }
  ];

  const PLAYLIST = [
    { title: 'Chẳng Giống Giáng Sinh', src: 'changgionggiangsinh.mp3' },
    { title: 'Chàng Trai Bất Tử', src: 'Chàng Trai Bất Tử.mp3' },
    { title: 'Đường tôi chở em về', src: 'duongtoichoemve.mp3' },
    { title: 'Giải cứu', src: 'giaicuu.mp3' },
    { title: 'Hẹn em dưới pháo hoa', src: 'henemduoiphaohoa.mp3' },
    { title: 'Hư không', src: 'hukhong.mp3' },
    { title: 'Không buông', src: 'khongbuong.mp3' },
    { title: 'Ngày này năm ấy', src: 'ngaynaynamay.mp3' },
    { title: 'Nhẹ buông', src: 'nhebuong.mp3' },
    { title: 'Rồi ta sẽ ngắm pháo hoa cùng nhau', src: 'roitasengamphaohoacungnhau.mp3' },
    { title: 'Tâm sự', src: 'tamsu.mp3' },
    { title: 'Tìm em', src: 'timem.mp3' },
    { title: 'Trước khi em tồn tại', src: 'truockhiemtontai.mp3' },
    { title: 'WN1', src: 'wn1.mp3' }
  ];

  // Exact original greetings from index.html
  const ORIGINAL_GREETINGS = [
    'Merry Christmas! Chúc cậu luôn được yêu thương. ❤️',
    'Mong mùa đông này cậu có người cùng đi chơi nha! ☃️',
    'Chúc cậu gặp được thật nhiều điều dịu dàng. 💗',
    'Trời có thể lạnh, nhưng mong trái tim cậu luôn ấm áp. ❄️',
    'Chúc người đang đọc dòng này luôn hạnh phúc nhé! 💗',
    'Mong mùa Noel này mang đến cho cậu những điều thật đặc biệt. 🎁',
    'Chúc cậu luôn là nhân vật chính trong những ngày hạnh phúc của mình. ✨',
    'Yay! Một ngày mới để học vui và tiến bộ hơn một chút! ⭐',
    'Tớ tin cậu sẽ làm bài thật tốt. Cố lên nha! 🎄'
  ];

  // Exact original right / wrong popups from index.html
  const RIGHT_MESSAGES = [
    'Yay đúng rồi 🎄',
    'Giỏi quá nè ⭐',
    'Chuẩn luôn ✨',
    'Noel này chắc chắn điểm cao ❄️',
    'Đỉnh quá 🫶'
  ];

  const WRONG_MESSAGES = [
    'Gần đúng rồi ❄️',
    'Thử lại nha 💫',
    'Không sao, học từ từ thôi 🎄',
    'Câu này hơi khoai, xem giải thích nhé',
    'Cố lên, lần sau sẽ được 💪',
    'Đồ ngốc này! 💗'
  ];

  // Auto-opening cute gift drop wishes from Santa's sleigh
  const GIFT_WISHES = [
    '💯 Chúc cậu đạt điểm 10 tròn trĩnh nha! ✨',
    '📚 Chúc cậu vượt qua kỳ thi cuối kì thật nhẹ nhàng! 🍀',
    '💗 Chúc cậu sớm có người thương đi chơi Noel cùng nha! ☃️',
    '🌟 Ông già Noel gửi bùa may mắn cho cậu nè! 🎁',
    '🧸 Chúc cậu lúc nào cũng vui vẻ và được yêu thương! 🎄',
    '☕ Nghỉ xíu nhấp ngụm nước ấm rồi làm tiếp cực đỉnh luôn! 🦌'
  ];

  const GLOBE_WISHES = [
    '✨ Điều ước tuyết rơi: Thi Sinh đạt điểm 10 nha!',
    '🎅 Chúc cậu vượt qua kỳ thi cuối kì thật suôn sẻ!',
    '❄️ Chúc cậu luôn gặp thật nhiều điều dịu dàng!'
  ];

  // =========================================================================
  // 1. STATE & PERSISTENCE
  // =========================================================================
  const defaultSettings = {
    theme: 'dark',
    aurora: true,
    snow: true,
    santa: true,
    lights: true,
    sfx: true,
    haptic: true,
    autoMini: true,
    autoNext: false,
    toast: true,
    randomTrack: true,
    shortcuts: true,
    swipe: true,
    volume: 0.75
  };

  let settings = loadSettings();
  let savedProgress = loadProgress();

  const state = {
    view: 'home',
    homeHubView: 'subjects',
    mode: 'practice',
    layoutMode: savedProgress.layoutMode || 'list',
    focusIndex: 0,
    lastQuestionId: savedProgress.lastQuestionId || null,
    quickSubsetIds: null, // used by "Khởi động nhanh 10 câu"
    selectedLessons: new Set(savedProgress.selectedLessons || LESSONS.map(l => l.id)),
    multiLessonMode: Boolean(savedProgress.multiLessonMode),
    selectedParts: new Set(savedProgress.selectedParts || PARTS.map(p => p.id)),
    shuffleQuestions: false,
    shuffleOptions: false,
    showExplanation: true,
    onlyWrong: false,
    questionOrder: [],
    optionOrders: {},
    userAnswers: savedProgress.userAnswers || {},
    examSubmitted: false,
    examSecondsLeft: 30 * 60,
    examTimerId: null,
    celebratedKeys: new Set()
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return { ...defaultSettings, theme: prefersDark ? 'dark' : 'light' };
      }
      return { ...defaultSettings, ...JSON.parse(raw) };
    } catch {
      return { ...defaultSettings };
    }
  }

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        userAnswers: state.userAnswers,
        selectedLessons: Array.from(state.selectedLessons),
        selectedParts: Array.from(state.selectedParts),
        multiLessonMode: state.multiLessonMode,
        layoutMode: state.layoutMode,
        lastQuestionId: state.lastQuestionId
      }));
    } catch { /* ignore */ }
  }

  // =========================================================================
  // 1B. ADAPTIVE 60FPS GOVERNOR, AURORA WEBGL & DUAL-PLATFORM GLASS MOTION
  // =========================================================================
  let auroraCtrl = null;
  let lowFxMode = false;

  function triggerHaptic(ms) {
    if (!settings.haptic || isReducedMotion()) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(ms || 8); } catch { /* ignore */ }
    }
  }

  function getAuroraPalette() {
    const isDark = settings.theme === 'dark';
    return isDark
      ? { bg: '#081b15', surface: '#112f23', ink: '#f8fafc', muted: '#94a3b8', accent: '#2dd4a8', accentInk: '#062018' }
      : { bg: '#e9eefb', surface: '#ffffff', ink: '#1c1c1e', muted: '#5c554f', accent: '#156e4c', accentInk: '#ffffff' };
  }

  async function initAuroraBackdrop() {
    const el = document.getElementById('aurora-bg');
    if (!el) return;
    document.body.classList.toggle('aurora-off', !settings.aurora);
    if (!settings.aurora || isReducedMotion()) return;
    if (auroraCtrl) {
      auroraCtrl.setPalette(getAuroraPalette());
      auroraCtrl.resume();
      return;
    }
    try {
      const [{ default: fx }, { default: auroraEffect }] = await Promise.all([
        import('/src/fx/fx.js'),
        import('/src/fx/aurora-curtains/effect.js')
      ]);
      if (!settings.aurora || isReducedMotion()) return;
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      auroraCtrl = await fx.mount(el, auroraEffect, {
        palette: getAuroraPalette(),
        seed: 2512,
        params: {
          speed: 0.045,
          bands: isCoarse || lowFxMode ? 2 : 3,
          height: 0.64,
          rayDetail: isCoarse || lowFxMode ? 0.42 : 0.65,
          waviness: 0.55,
          intensity: lowFxMode ? 0.85 : 1.08,
          stars: 0.25,
          calm: 0.68,
          calmX: 0.5,
          calmY: 0.52
        }
      });
    } catch {
      // Fallback CSS gradient remains visible
    }
  }

  function syncAuroraState() {
    document.body.classList.toggle('aurora-off', !settings.aurora);
    if (!settings.aurora || isReducedMotion()) {
      if (auroraCtrl) auroraCtrl.pause();
    } else if (auroraCtrl) {
      auroraCtrl.setPalette(getAuroraPalette());
      auroraCtrl.resume();
    } else {
      initAuroraBackdrop();
    }
  }

  function initFpsGovernor() {
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
    if (lowCores) {
      lowFxMode = true;
      document.body.classList.add('low-fx');
      refreshAllGlassModes();
      return;
    }
    let frames = 0;
    const t0 = performance.now();
    function measure() {
      frames++;
      if (frames < 26) {
        requestAnimationFrame(measure);
      } else {
        const avgMs = (performance.now() - t0) / frames;
        if (avgMs > 28) {
          lowFxMode = true;
          document.body.classList.add('low-fx');
          if (auroraCtrl) auroraCtrl.set({ bands: 2, rayDetail: 0.35, intensity: 0.82 });
          refreshAllGlassModes();
        }
      }
    }
    requestAnimationFrame(measure);
  }

  // =========================================================================
  // 1C-GLASS. OPTICAL GLASSSURFACE ENGINE (SVG feDisplacementMap + RGB Dispersion)
  // =========================================================================
  const GLASS_PRESETS = {
    strong: {
      borderWidth: 0.072,
      brightness: 50,
      opacity: 0.94,
      blur: 11,
      displace: 0.48,
      saturation: 1.24,
      distortionScale: -115,
      redOffset: 0,
      greenOffset: 7,
      blueOffset: 15
    },
    std: {
      borderWidth: 0.068,
      brightness: 50,
      opacity: 0.94,
      blur: 10.5,
      displace: 0.42,
      saturation: 1.18,
      distortionScale: -92,
      redOffset: 0,
      greenOffset: 6,
      blueOffset: 13
    }
  };

  let glassSvgSupported = null;
  let glassDefsEl = null;
  let glassFilterSeq = 0;
  const glassFilterCache = new Map();
  const glassObservedSet = new Set();
  const glassMetaMap = new WeakMap();
  let glassResizeObs = null;
  let glassInterObs = null;
  let glassMutationObs = null;
  let glassScanRaf = 0;

  function checkGlassSvgSupport() {
    if (glassSvgSupported !== null) return glassSvgSupported;
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      glassSvgSupported = false;
      return false;
    }
    const ua = navigator.userAgent || '';
    const isWebkit = /Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua);
    const isFirefox = /Firefox/.test(ua);
    if (isWebkit || isFirefox) {
      glassSvgSupported = false;
      return false;
    }
    const probe = document.createElement('div');
    probe.style.backdropFilter = 'url(#glass-surface-probe)';
    glassSvgSupported = probe.style.backdropFilter !== '';
    return glassSvgSupported;
  }

  function ensureGlassSvgBank() {
    if (glassDefsEl) return glassDefsEl;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('id', 'glass-surface-svg-bank');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:0;height:0;pointer-events:none;opacity:0;';
    const defs = document.createElementNS(svgNS, 'defs');
    defs.setAttribute('id', 'glass-surface-defs');
    svg.appendChild(defs);
    document.body.appendChild(svg);
    glassDefsEl = defs;
    return glassDefsEl;
  }

  function buildGlassDisplacementDataUrl(w, h, radius, opts) {
    const edgeSize = Math.min(w, h) * (opts.borderWidth * 0.5);
    const uid = ++glassFilterSeq;
    const redId = `gs-r-${uid}`;
    const blueId = `gs-b-${uid}`;
    const softId = `gs-s-${uid}`;
    const svgContent = `
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${redId}" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="red"/>
          </linearGradient>
          <linearGradient id="${blueId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="blue"/>
          </linearGradient>
          <filter id="${softId}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB">
            <feGaussianBlur stdDeviation="${opts.blur}" />
          </filter>
        </defs>
        <rect x="0" y="0" width="${w}" height="${h}" fill="black"></rect>
        <rect x="0" y="0" width="${w}" height="${h}" rx="${radius}" fill="url(#${redId})" />
        <rect x="0" y="0" width="${w}" height="${h}" rx="${radius}" fill="url(#${blueId})" style="mix-blend-mode: difference" />
        <rect x="${edgeSize}" y="${edgeSize}" width="${Math.max(2, w - edgeSize * 2)}" height="${Math.max(2, h - edgeSize * 2)}" rx="${radius}" fill="hsl(0 0% ${opts.brightness}% / ${opts.opacity})" filter="url(#${softId})" />
      </svg>
    `;
    return `data:image/svg+xml,${encodeURIComponent(svgContent)}`;
  }

  function getOrCreateGlassFilterId(w, h, radius, variant) {
    const qw = Math.max(40, Math.round(w / 8) * 8);
    const qh = Math.max(36, Math.round(h / 8) * 8);
    const qr = Math.max(4, Math.min(Math.round(Math.min(qw, qh) / 2), Math.round(radius)));
    const cacheKey = `${qw}x${qh}-r${qr}-${variant}`;

    const existing = glassFilterCache.get(cacheKey);
    if (existing) {
      // Touch LRU order
      glassFilterCache.delete(cacheKey);
      glassFilterCache.set(cacheKey, existing);
      return existing.id;
    }

    const defs = ensureGlassSvgBank();
    const svgNS = 'http://www.w3.org/2000/svg';
    const opts = GLASS_PRESETS[variant] || GLASS_PRESETS.std;
    const filterId = `glass-opt-${++glassFilterSeq}`;
    const filter = document.createElementNS(svgNS, 'filter');
    filter.setAttribute('id', filterId);
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    filter.setAttribute('x', '0%');
    filter.setAttribute('y', '0%');
    filter.setAttribute('width', '100%');
    filter.setAttribute('height', '100%');

    const feImg = document.createElementNS(svgNS, 'feImage');
    feImg.setAttribute('x', '0');
    feImg.setAttribute('y', '0');
    feImg.setAttribute('width', '100%');
    feImg.setAttribute('height', '100%');
    feImg.setAttribute('preserveAspectRatio', 'none');
    feImg.setAttribute('result', 'map');
    feImg.setAttribute('href', buildGlassDisplacementDataUrl(qw, qh, qr, opts));
    filter.appendChild(feImg);

    const channels = [
      { offset: opts.redOffset, result: 'red', matrix: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', disp: 'dispRed' },
      { offset: opts.greenOffset, result: 'green', matrix: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', disp: 'dispGreen' },
      { offset: opts.blueOffset, result: 'blue', matrix: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', disp: 'dispBlue' }
    ];
    channels.forEach(ch => {
      const disp = document.createElementNS(svgNS, 'feDisplacementMap');
      disp.setAttribute('in', 'SourceGraphic');
      disp.setAttribute('in2', 'map');
      disp.setAttribute('scale', String(opts.distortionScale + ch.offset));
      disp.setAttribute('xChannelSelector', 'R');
      disp.setAttribute('yChannelSelector', 'G');
      disp.setAttribute('result', ch.disp);
      filter.appendChild(disp);

      const cm = document.createElementNS(svgNS, 'feColorMatrix');
      cm.setAttribute('in', ch.disp);
      cm.setAttribute('type', 'matrix');
      cm.setAttribute('values', ch.matrix);
      cm.setAttribute('result', ch.result);
      filter.appendChild(cm);
    });

    const blend1 = document.createElementNS(svgNS, 'feBlend');
    blend1.setAttribute('in', 'red');
    blend1.setAttribute('in2', 'green');
    blend1.setAttribute('mode', 'screen');
    blend1.setAttribute('result', 'rg');
    filter.appendChild(blend1);

    const blend2 = document.createElementNS(svgNS, 'feBlend');
    blend2.setAttribute('in', 'rg');
    blend2.setAttribute('in2', 'blue');
    blend2.setAttribute('mode', 'screen');
    blend2.setAttribute('result', 'output');
    filter.appendChild(blend2);

    const blurNode = document.createElementNS(svgNS, 'feGaussianBlur');
    blurNode.setAttribute('in', 'output');
    blurNode.setAttribute('stdDeviation', String(opts.displace));
    filter.appendChild(blurNode);

    defs.appendChild(filter);
    glassFilterCache.set(cacheKey, { id: filterId, el: filter });

    // Cap cache safely without dropping active filters
    if (glassFilterCache.size > 40) {
      const activeIds = new Set();
      glassObservedSet.forEach(el => {
        const m = glassMetaMap.get(el);
        if (m && m.activeFilterId) activeIds.add(m.activeFilterId);
      });
      for (const [k, v] of glassFilterCache.entries()) {
        if (glassFilterCache.size <= 32) break;
        if (!activeIds.has(v.id)) {
          v.el.remove();
          glassFilterCache.delete(k);
        }
      }
    }

    return filterId;
  }

  function applyGlassModeToElement(el) {
    if (!el || !el.isConnected) return;
    const meta = glassMetaMap.get(el);
    if (!meta) return;

    const svgAllowed = checkGlassSvgSupport() && !lowFxMode && !isReducedMotion();
    const w = el.offsetWidth;
    const h = el.offsetHeight;

    if (!svgAllowed || !meta.visible || w < 24 || h < 20) {
      if (meta.mode !== 'frosted') {
        meta.mode = 'frosted';
        meta.activeFilterId = '';
        el.dataset.glassMode = 'frosted';
        el.style.backdropFilter = '';
        el.style.webkitBackdropFilter = '';
      }
      return;
    }

    const variant = (el.classList.contains('liquid-glass-strong') || el.classList.contains('hero-glass-panel') || el.classList.contains('dynamic-island') || el.classList.contains('island-sheet'))
      ? 'strong'
      : 'std';
    const cs = getComputedStyle(el);
    const rawRad = parseFloat(cs.borderTopLeftRadius) || 22;
    const radius = Math.min(rawRad, Math.min(w, h) / 2);
    const filterId = getOrCreateGlassFilterId(w, h, radius, variant);
    const opts = GLASS_PRESETS[variant];
    const nextFilterVal = `url(#${filterId}) saturate(${opts.saturation})`;

    if (meta.mode !== 'svg' || meta.activeFilterId !== filterId) {
      meta.mode = 'svg';
      meta.activeFilterId = filterId;
      el.dataset.glassMode = 'svg';
      el.style.backdropFilter = nextFilterVal;
      el.style.webkitBackdropFilter = nextFilterVal;
    }
  }

  function registerGlassElement(el) {
    if (!el || glassMetaMap.has(el)) return;
    const isFixedOverlay =
      el.classList.contains('dynamic-island') ||
      el.classList.contains('island-sheet') ||
      el.classList.contains('mobile-sheet') ||
      Boolean(el.closest('.fixed'));
    glassMetaMap.set(el, { visible: isFixedOverlay, mode: '', activeFilterId: '' });
    glassObservedSet.add(el);
    if (glassResizeObs) glassResizeObs.observe(el);
    if (glassInterObs) glassInterObs.observe(el);
    applyGlassModeToElement(el);
  }

  function scanAndSyncGlassSurfaces() {
    glassScanRaf = 0;
    glassObservedSet.forEach(el => {
      if (!el.isConnected) {
        glassObservedSet.delete(el);
        if (glassResizeObs) glassResizeObs.unobserve(el);
        if (glassInterObs) glassInterObs.unobserve(el);
      }
    });
    const targets = document.querySelectorAll('.liquid-glass, .liquid-glass-strong, .hero-glass-panel, .dynamic-island, .island-sheet');
    targets.forEach(registerGlassElement);
  }

  function scheduleGlassScan() {
    if (glassScanRaf) return;
    glassScanRaf = requestAnimationFrame(scanAndSyncGlassSurfaces);
  }

  function refreshAllGlassModes() {
    glassObservedSet.forEach(el => {
      if (el.isConnected) applyGlassModeToElement(el);
    });
  }

  function initGlassSurfaceEngine() {
    if (typeof ResizeObserver !== 'undefined') {
      glassResizeObs = new ResizeObserver((entries) => {
        for (const entry of entries) {
          applyGlassModeToElement(entry.target);
        }
      });
    }
    if (typeof IntersectionObserver !== 'undefined') {
      glassInterObs = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const meta = glassMetaMap.get(entry.target);
          if (!meta) continue;
          meta.visible = entry.isIntersecting;
          applyGlassModeToElement(entry.target);
        }
      }, { rootMargin: '220px 0px' });
    }
    scanAndSyncGlassSurfaces();
    if (typeof MutationObserver !== 'undefined') {
      glassMutationObs = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.addedNodes.length || m.removedNodes.length) {
            scheduleGlassScan();
            break;
          }
        }
      });
      glassMutationObs.observe(document.body, { childList: true, subtree: true });
    }
  }

  function initGlassAndTouchMotion() {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (isFinePointer && !isReducedMotion()) {
      const tiltCache = new WeakMap();
      let activeSpotCard = null;
      let spotRaf = 0;
      let sx = 0, sy = 0;

      const getTiltCtrl = (card) => {
        if (!hasGsap || lowFxMode || card.classList.contains('question-card')) return null;
        let ctrl = tiltCache.get(card);
        if (!ctrl) {
          gsap.set(card, { transformPerspective: 1000 });
          ctrl = {
            rx: gsap.quickTo(card, 'rotationX', { duration: 0.42, ease: 'power3.out' }),
            ry: gsap.quickTo(card, 'rotationY', { duration: 0.42, ease: 'power3.out' }),
            y: gsap.quickTo(card, 'y', { duration: 0.34, ease: 'power3.out' })
          };
          tiltCache.set(card, ctrl);
        }
        return ctrl;
      };

      const resetTiltCard = (card) => {
        if (!card) return;
        const ctrl = tiltCache.get(card);
        if (ctrl) {
          ctrl.rx(0);
          ctrl.ry(0);
          ctrl.y(0);
        }
      };

      document.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.liquid-glass-interactive');
        if (!card) return;
        if (activeSpotCard && activeSpotCard !== card) {
          resetTiltCard(activeSpotCard);
        }
        activeSpotCard = card;
        sx = e.clientX;
        sy = e.clientY;
        if (!spotRaf) {
          spotRaf = requestAnimationFrame(() => {
            spotRaf = 0;
            if (!activeSpotCard) return;
            const rect = activeSpotCard.getBoundingClientRect();
            const relX = sx - rect.left;
            const relY = sy - rect.top;
            activeSpotCard.style.setProperty('--spot-x', `${relX.toFixed(1)}px`);
            activeSpotCard.style.setProperty('--spot-y', `${relY.toFixed(1)}px`);
            const ctrl = getTiltCtrl(activeSpotCard);
            if (ctrl && rect.width > 0 && rect.height > 0) {
              const nx = (relX / rect.width) - 0.5;
              const ny = (relY / rect.height) - 0.5;
              ctrl.rx(-ny * 4.2);
              ctrl.ry(nx * 4.2);
              ctrl.y(-2.5);
            }
          });
        }
      }, { passive: true });

      document.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.liquid-glass-interactive');
        if (card && (!e.relatedTarget || !card.contains(e.relatedTarget))) {
          resetTiltCard(card);
          if (activeSpotCard === card) activeSpotCard = null;
        }
      }, { passive: true });

      // Smooth magnetic pull on primary CTA buttons
      ['btn-start-study', 'btn-start-exam', 'btn-confirm-setup'].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn || !hasGsap) return;
        const magX = gsap.quickTo(btn, 'x', { duration: 0.28, ease: 'power3.out' });
        const magY = gsap.quickTo(btn, 'y', { duration: 0.28, ease: 'power3.out' });
        btn.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          magX(dx * 8);
          magY(dy * 5);
        }, { passive: true });
        btn.addEventListener('pointerleave', () => { magX(0); magY(0); });
      });
    }

    // Touch specular ripple on taps (phone & tablet)
    document.addEventListener('pointerdown', (e) => {
      if (isReducedMotion()) return;
      if (e.pointerType === 'mouse') return;
      const target = e.target.closest('button, .bento-lesson-card, .opt-btn');
      if (!target) return;
      const ripple = document.createElement('span');
      ripple.className = 'touch-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 480);
    }, { passive: true });

    // Auto-hide mobile thumb dock when soft keyboard opens on inputs
    document.addEventListener('focusin', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName) && e.target.type !== 'checkbox' && e.target.type !== 'range') {
        document.body.classList.add('kb-open');
      }
    });
    document.addEventListener('focusout', () => {
      setTimeout(() => {
        const active = document.activeElement;
        const stillTyping = active && ['INPUT', 'TEXTAREA'].includes(active.tagName) && active.type !== 'checkbox' && active.type !== 'range';
        if (!stillTyping) document.body.classList.remove('kb-open');
      }, 80);
    });
  }

  // =========================================================================
  // 1C. TODAY VISITOR & ACTIVITY ANALYTICS CLIENT
  // =========================================================================
  const ANON_SID_KEY = 'sinh12_anon_sid_v1';
  function getAnonSessionId() {
    try {
      let sid = localStorage.getItem(ANON_SID_KEY);
      if (!sid) {
        sid = 's_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        localStorage.setItem(ANON_SID_KEY, sid);
      }
      return sid;
    } catch {
      return 's_guest';
    }
  }

  function postAnalytics(action, detail, label) {
    try {
      const payload = JSON.stringify({
        sessionId: getAnonSessionId(),
        action,
        detail: detail || '',
        label: label || ''
      });
      fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true
      }).then(r => r.ok ? r.json() : null).then(data => {
        if (data && typeof data.uniqueVisitors === 'number') {
          const badge = document.getElementById('home-today-visitors');
          if (badge) badge.textContent = String(data.uniqueVisitors);
        }
      }).catch(() => {});
    } catch {
      // Ignore network errors
    }
  }

  function fetchTodayAnalyticsSummary(renderToModal) {
    fetch('/api/analytics/today')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data) return;
        const badge = document.getElementById('home-today-visitors');
        if (badge) badge.textContent = String(data.uniqueVisitors || 1);
        if (!renderToModal) return;

        const dateEl = document.getElementById('today-date-label');
        if (dateEl) dateEl.textContent = `Ngày ${data.date} · Cập nhật trực tiếp`;
        document.getElementById('today-stat-visitors').textContent = String(data.uniqueVisitors || 0);
        document.getElementById('today-stat-events').textContent = String(data.totalEvents || 0);
        document.getElementById('today-stat-study').textContent = String(data.counts?.studyOpens || 0);
        document.getElementById('today-stat-exam').textContent = String((data.counts?.examStarts || 0) + (data.counts?.examSubmits || 0));

        const topLessonsEl = document.getElementById('today-top-lessons');
        const lessonMap = data.counts?.lessonOpens || {};
        const entries = Object.entries(lessonMap).sort((a, b) => b[1] - a[1]);
        if (topLessonsEl) {
          topLessonsEl.innerHTML = entries.length
            ? entries.map(([id, cnt]) => {
                const lObj = LESSONS.find(l => String(l.id) === String(id));
                const name = lObj ? lObj.short : `Bài ${id}`;
                return `<span class="liquid-pill px-2.5 py-1 rounded-full font-semibold">${escapeHtml(name)}: <strong class="font-mono-num">${cnt}</strong> lượt</span>`;
              }).join('')
            : '<span class="text-xs opacity-70">Chưa có lượt chọn bài riêng lẻ hôm nay.</span>';
        }

        const feedEl = document.getElementById('today-activity-feed');
        const recent = Array.isArray(data.recent) ? data.recent : [];
        if (feedEl) {
          feedEl.innerHTML = recent.length
            ? recent.map(item => `
                <div class="flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-black/5 dark:bg-white/[0.06] text-xs">
                  <span class="font-medium truncate">${escapeHtml(item.label || item.action)}</span>
                  <span class="font-mono-num text-[11px] shrink-0" style="color: var(--ink-muted);">${escapeHtml(item.time || '')}</span>
                </div>
              `).join('')
            : '<p class="text-xs text-center py-6 opacity-70">Hôm nay chưa có hoạt động nào được ghi nhận.</p>';
        }
      })
      .catch(() => {});
  }

  function openTodayModal() {
    const m = document.getElementById('today-modal');
    const card = document.getElementById('today-modal-card');
    if (!m) return;
    scrollLocks.todayModal = true;
    syncLenisScrollLock();
    m.classList.remove('hidden');
    m.classList.add('flex');
    fetchTodayAnalyticsSummary(true);
    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(m, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, overwrite: 'auto' });
      if (card) gsap.fromTo(card, { y: 16, scale: 0.94, filter: 'blur(6px)', autoAlpha: 0 }, { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' });
    }
  }

  function closeTodayModal() {
    const m = document.getElementById('today-modal');
    if (!m || m.classList.contains('hidden')) return;
    scrollLocks.todayModal = false;
    syncLenisScrollLock();
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  // =========================================================================
  // 2. WEB AUDIO (SFX + COZY FIREPLACE)
  // =========================================================================
  let audioCtx = null;
  let fireplaceNodes = null;
  let fireplaceTimer = null;
  let fireplaceOn = false;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(type) {
    if (!settings.sfx) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'right') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(990, now + 0.11);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === 'wrong') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.14);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (type === 'bell') {
      osc.type = 'sine';
      const pitches = [1046, 1174, 1318, 1567];
      osc.frequency.setValueAtTime(pitches[Math.floor(Math.random() * pitches.length)], now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.34);
    } else if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + i * 0.08);
        g.gain.setValueAtTime(0.07, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.36);
      });
    }
  }

  function toggleFireplace() {
    fireplaceOn = !fireplaceOn;
    const btn = document.getElementById('btn-fireplace');
    const badge = document.getElementById('fireplace-badge');
    if (btn) btn.setAttribute('aria-pressed', String(fireplaceOn));
    if (badge) {
      badge.textContent = fireplaceOn ? 'Đang cháy' : 'Tắt';
      badge.className = fireplaceOn
        ? 'text-[10px] px-2 py-0.5 rounded-full bg-amber-500/35 text-amber-200'
        : 'text-[10px] px-2 py-0.5 rounded-full bg-white/15';
    }

    if (fireplaceOn) {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.4;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      const gain = ctx.createGain();
      gain.gain.value = 0.22;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
      fireplaceNodes = { noise, gain };

      fireplaceTimer = setInterval(() => {
        if (!fireplaceOn || !audioCtx) return;
        if (Math.random() > 0.45) {
          const t = audioCtx.currentTime;
          const pop = audioCtx.createOscillator();
          const pg = audioCtx.createGain();
          pop.type = 'triangle';
          pop.frequency.setValueAtTime(900 + Math.random() * 1400, t);
          pg.gain.setValueAtTime(0.025 + Math.random() * 0.02, t);
          pg.gain.exponentialRampToValueAtTime(0.0005, t + 0.03);
          pop.connect(pg);
          pg.connect(audioCtx.destination);
          pop.start(t);
          pop.stop(t + 0.035);
        }
      }, 320);

      showIslandToast(true, '🔥 Đã bật tiếng lò sưởi ấm áp');
    } else {
      if (fireplaceNodes) {
        try { fireplaceNodes.noise.stop(); } catch { /* ignore */ }
        fireplaceNodes = null;
      }
      if (fireplaceTimer) {
        clearInterval(fireplaceTimer);
        fireplaceTimer = null;
      }
    }
  }

  // =========================================================================
  // 3. ICON SNOWSTORM -> GENTLE ICON SNOWFALL & 3D MOUNTAINS PARALLAX
  // =========================================================================
  function initSnowCanvas() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glyphs = ['❄', '❅', '❆', '✦'];
    let width = 0, height = 0, dpr = 1;
    let flakes = [];
    let rafId = null;
    const startTs = performance.now();
    const stormDurationMs = 3800; // Welcome snowstorm for 3.8s

    function makeFlake(randomY) {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
        size: depth < 0.45 ? (10 + Math.random() * 4) : depth < 0.85 ? (14 + Math.random() * 6) : (20 + Math.random() * 6),
        vy: 0.55 + depth * 1.15,
        vx: (Math.random() - 0.5) * 0.45,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.42 + depth * 0.5,
        warm: depth > 0.88
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 28 : 48;
      flakes = Array.from({ length: count }, () => makeFlake(true));
    }

    function draw(now) {
      if (document.hidden || !settings.snow || reduced) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const elapsed = now - startTs;
      const stormFactor = elapsed < stormDurationMs ? Math.max(0, 1 - elapsed / stormDurationMs) : 0;
      const windX = stormFactor * 3.4;
      const speedBoost = 1 + stormFactor * 1.9;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.018;
        f.rot += f.vRot * speedBoost;
        f.y += f.vy * speedBoost;
        f.x += (f.vx + Math.sin(f.phase) * 0.45) + windX;

        if (f.y > height + 24) { f.y = -20; f.x = Math.random() * width; }
        if (f.x > width + 24) f.x = -20;
        if (f.x < -24) f.x = width + 20;

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.font = `${f.size}px "Plus Jakarta Sans", sans-serif`;
        if (f.warm) {
          ctx.fillStyle = `rgba(253, 224, 145, ${Math.min(0.95, f.alpha)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(255, 252, 248, ${f.alpha})`
            : `rgba(255, 255, 255, ${Math.min(0.96, f.alpha + 0.15)})`;
        }
        ctx.fillText(f.glyph, 0, 0);
        ctx.restore();
      }
      rafId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && settings.snow && !reduced && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });
    window.restartSnowLoop = () => {
      if (settings.snow && !reduced && !rafId) rafId = requestAnimationFrame(draw);
    };

    resize();
    if (settings.snow && !reduced) rafId = requestAnimationFrame(draw);
  }

  function initAmbientGsap() {
    if (!hasGsap) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.cozy-wallpaper',
        { xPercent: -1.6, yPercent: -1.1, scale: 1.02 },
        { xPercent: 1.6, yPercent: 1.3, scale: 1.05, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true }
      );
    });
  }

  function playHomeEntrance() {
    if (!hasGsap || isReducedMotion()) return;
    gsap.killTweensOf('.home-stagger');
    gsap.fromTo(
      '.home-stagger',
      { y: 18, scale: 0.986, filter: 'blur(7px)', autoAlpha: 0 },
      { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.56, stagger: 0.065, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
    );
  }

  function init3DMountainsParallax() {
    if (!hasGsap || isReducedMotion()) return;
    const far = document.getElementById('mountain-far');
    const mid = document.getElementById('mountain-mid');
    const near = document.getElementById('mountain-near');
    if (!far || !mid || !near) return;

    const farX = gsap.quickTo(far, 'x', { duration: 0.55, ease: 'power3.out' });
    const farY = gsap.quickTo(far, 'y', { duration: 0.55, ease: 'power3.out' });
    const midX = gsap.quickTo(mid, 'x', { duration: 0.5, ease: 'power3.out' });
    const midY = gsap.quickTo(mid, 'y', { duration: 0.5, ease: 'power3.out' });
    const nearX = gsap.quickTo(near, 'x', { duration: 0.45, ease: 'power3.out' });
    const nearY = gsap.quickTo(near, 'y', { duration: 0.45, ease: 'power3.out' });

    let mouseX = 0;
    let mouseY = 0;

    function updateDepth(e) {
      const y = e && typeof e.scroll === 'number' ? e.scroll : window.scrollY;
      const scrollRatio = Math.min(y / 900, 1);
      farX(mouseX * 10);
      farY(mouseY * 5 + scrollRatio * 20);
      midX(mouseX * 18);
      midY(mouseY * 8 + scrollRatio * 11);
      nearX(mouseX * 28);
      nearY(mouseY * 11);
    }

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
      updateDepth();
    }, { passive: true });

    if (lenis) {
      lenis.on('scroll', updateDepth);
    } else {
      window.addEventListener('scroll', updateDepth, { passive: true });
    }
  }

  // =========================================================================
  // 4. FLYING SANTA SLEIGH (RANDOM DIAGONAL MULTI-ALTITUDE) + STUDY HIDE
  // =========================================================================
  let resetSantaRandomPass = null;

  function syncSantaSkyVisibility() {
    const isHome = state.view === 'home';
    document.body.classList.toggle('study-santa-hidden', !isHome);
    const layer = document.getElementById('santa-sky-layer');
    if (layer && (!isHome || !settings.santa)) {
      layer.querySelectorAll('.falling-gift-box, .gift-wish-popup, .santa-trail-particle').forEach(node => {
        if (hasGsap) gsap.killTweensOf(node);
        node.remove();
      });
    }
    if (isHome && settings.santa && typeof resetSantaRandomPass === 'function') {
      resetSantaRandomPass();
    }
  }

  function initSantaAndGifts() {
    const layer = document.getElementById('santa-sky-layer');
    const sleigh = document.getElementById('santa-sleigh-craft');
    if (!layer || !sleigh) return;
    if (isReducedMotion()) return;

    let pass = null;
    let x = -220;
    let t = 0;
    let lastTrail = 0;
    let lastGift = performance.now() - 8200;
    let giftIdx = 0;
    let giftDroppedThisPass = false;

    function createRandomPass() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const minSkyY = w < 640 ? 64 : 74;
      const maxSkyY = Math.max(minSkyY + 95, Math.min(h * 0.72, h - 135));
      const span = maxSkyY - minSkyY;
      const direction = Math.random() > 0.5 ? 1 : -1;
      const startX = direction === 1 ? -210 : w + 180;
      const endX = direction === 1 ? w + 180 : -250;

      const startY = minSkyY + Math.random() * span;
      let endY = minSkyY + Math.random() * span;
      const minDiagonalDelta = Math.min(115, span * 0.42);
      if (Math.abs(endY - startY) < minDiagonalDelta) {
        endY = startY < minSkyY + span * 0.5
          ? Math.min(maxSkyY, startY + minDiagonalDelta + Math.random() * 45)
          : Math.max(minSkyY, startY - minDiagonalDelta - Math.random() * 45);
      }

      const speed = (w < 640 ? 1.35 : 1.9) + Math.random() * (w < 640 ? 0.95 : 1.35);
      const waveAmp = 10 + Math.random() * 18;
      const waveFreq = 0.02 + Math.random() * 0.018;
      const wavePhase = Math.random() * Math.PI * 2;
      const giftAtProgress = 0.24 + Math.random() * 0.52;

      return {
        direction,
        startX,
        endX,
        startY,
        endY,
        speed,
        waveAmp,
        waveFreq,
        wavePhase,
        giftAtProgress
      };
    }

    function startNewPass() {
      pass = createRandomPass();
      x = pass.startX;
      t = 0;
      giftDroppedThisPass = false;
    }

    resetSantaRandomPass = startNewPass;
    startNewPass();
    syncSantaSkyVisibility();

    function spawnTrail(sx, sy, dir) {
      if (state.view !== 'home' || !settings.santa) return;
      const p = document.createElement('span');
      p.className = 'santa-trail-particle';
      p.textContent = Math.random() > 0.45 ? '✨' : '❄';
      p.style.left = `${sx}px`;
      p.style.top = `${sy}px`;
      layer.appendChild(p);
      if (hasGsap) {
        gsap.fromTo(
          p,
          { x: 0, y: 0, scale: 1, autoAlpha: 0.95 },
          { x: -18 * dir, y: 24, scale: 0.4, autoAlpha: 0, duration: 1.05, ease: 'power2.out', onComplete: () => p.remove() }
        );
      } else {
        setTimeout(() => p.remove(), 1100);
      }
    }

    function revealAutoGiftWish(wx, wy) {
      if (state.view !== 'home' || !settings.santa || document.hidden) return;
      const safeX = Math.max(135, Math.min(window.innerWidth - 135, wx));
      const safeY = Math.max(78, Math.min(window.innerHeight - 110, wy));
      const pop = document.createElement('div');
      pop.className = 'gift-wish-popup';
      pop.style.left = `${safeX}px`;
      pop.style.top = `${safeY}px`;
      const wish = GIFT_WISHES[giftIdx % GIFT_WISHES.length];
      giftIdx++;
      pop.textContent = wish;
      layer.appendChild(pop);

      if (hasGsap) {
        gsap.timeline({ onComplete: () => pop.remove() })
          .set(pop, { xPercent: -50 })
          .fromTo(
            pop,
            { y: 10, scale: 0.72, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.36, ease: 'back.out(1.6)' }
          )
          .to(pop, { y: -14, duration: 2.5, ease: 'none' })
          .to(pop, { y: -26, scale: 0.94, autoAlpha: 0, duration: 0.45, ease: 'power2.in' });
      } else {
        setTimeout(() => pop.remove(), 3650);
      }
    }

    function dropAutoGift(gx, gy) {
      if (state.view !== 'home' || !settings.santa || document.hidden) return;
      const clampedX = Math.max(70, Math.min(window.innerWidth - 70, gx));
      const box = document.createElement('div');
      box.className = 'falling-gift-box';
      box.innerHTML = `<span class="text-[11px] leading-none opacity-80">🪂</span><span class="text-2xl leading-none">🎁</span>`;
      box.style.left = `${clampedX}px`;
      box.style.top = '0px';
      layer.appendChild(box);

      const startY = Math.max(46, Math.min(window.innerHeight - 150, gy + 12));
      const targetDropY = Math.max(92, Math.min(window.innerHeight - 115, startY + 95));

      if (hasGsap) {
        const swayAmp = (Math.random() > 0.5 ? 1 : -1) * 18;
        const dropTl = gsap.timeline({
          onComplete: () => {
            const finalX = clampedX + (Number(gsap.getProperty(box, 'x')) || 0);
            box.remove();
            if (state.view === 'home' && settings.santa && !document.hidden) {
              revealAutoGiftWish(finalX, targetDropY);
            }
          }
        });
        dropTl
          .fromTo(box, { y: startY, scale: 0.7, autoAlpha: 0 }, { y: startY + 12, scale: 1, autoAlpha: 1, duration: 0.25, ease: 'back.out(1.4)' })
          .to(box, { y: targetDropY, duration: 1.5, ease: 'power1.inOut' }, '<')
          .to(box, { x: swayAmp, rotation: 10, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 0);
      } else {
        box.remove();
        revealAutoGiftWish(clampedX, targetDropY);
      }
    }

    function tick(now) {
      if (state.view === 'home' && !document.hidden && settings.santa && pass) {
        t += pass.waveFreq;
        const w = window.innerWidth;
        x += pass.speed * pass.direction;

        const totalSpanX = pass.endX - pass.startX;
        const progress = totalSpanX !== 0 ? Math.max(0, Math.min(1, (x - pass.startX) / totalSpanX)) : 0;

        if ((pass.direction === 1 && x > pass.endX) || (pass.direction === -1 && x < pass.endX)) {
          startNewPass();
        } else {
          const baseY = pass.startY + (pass.endY - pass.startY) * progress;
          const y = Math.max(54, Math.min(window.innerHeight - 86, baseY + Math.sin(pass.wavePhase + t) * pass.waveAmp));
          const scaleX = pass.direction === 1 ? -1 : 1;
          const slopeDeg = (Math.atan2(pass.endY - pass.startY, Math.abs(totalSpanX)) * 180) / Math.PI;
          const clampedPitch = Math.max(-16, Math.min(16, slopeDeg * 0.72));
          const tilt = (pass.direction === 1 ? clampedPitch : -clampedPitch) + Math.cos(pass.wavePhase + t) * 3.2;

          if (hasGsap) {
            gsap.set(sleigh, { x, y, scaleX, rotation: tilt });
          } else {
            sleigh.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${scaleX}) rotate(${tilt}deg)`;
          }

          if (now - lastTrail > 155) {
            lastTrail = now;
            const tailOffset = pass.direction === 1 ? 10 : 120;
            spawnTrail(x + tailOffset, y + 18, pass.direction);
          }

          if (!giftDroppedThisPass && progress >= pass.giftAtProgress && now - lastGift > 9500 && x > 60 && x < w - 60) {
            lastGift = now;
            giftDroppedThisPass = true;
            dropAutoGift(x + 50, y + 20);
          }
        }
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const colors = ['#e11d48', '#16a34a', '#fbbf24', '#ffffff', '#fb7185'];
    const pieces = Array.from({ length: 90 }, () => ({
      x: w * (0.2 + Math.random() * 0.6),
      y: h * 0.35,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 11 - 4,
      size: 5 + Math.random() * 6,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of pieces) {
        p.vy += 0.28; p.x += p.vx; p.y += p.vy; p.rot += p.vRot; p.life -= 0.011;
        if (p.life > 0 && p.y < h + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 150) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(step);
  }

  // =========================================================================
  // 5. FAIRY LIGHTS
  // =========================================================================
  function initFairyLights() {
    const container = document.getElementById('fairy-lights');
    if (!container) return;
    const count = window.innerWidth < 640 ? 12 : 24;
    const colors = [
      { c: '#fbbf24', g: 'rgba(251, 191, 36, 0.85)' },
      { c: '#fb7185', g: 'rgba(251, 113, 133, 0.85)' },
      { c: '#34d399', g: 'rgba(52, 211, 153, 0.8)' },
      { c: '#fde68a', g: 'rgba(253, 230, 138, 0.85)' }
    ];
    container.innerHTML = Array.from({ length: count }, (_, i) => {
      const col = colors[i % colors.length];
      const drop = (i % 3) * 4;
      return `
        <div class="fairy-bulb-wrap" style="padding-top:${drop}px">
          <span class="fairy-wire"></span>
          <span class="fairy-bulb" style="--bulb-color:${col.c};--bulb-glow:${col.g};--bulb-delay:${(i * 0.25).toFixed(2)}s"></span>
        </div>
      `;
    }).join('');

    const react = (e) => {
      const wrap = e.target.closest('.fairy-bulb-wrap');
      if (!wrap) return;
      playSfx('bell');
      if (hasGsap && !isReducedMotion()) {
        gsap.fromTo(
          wrap,
          { rotation: 10, scale: 1.08 },
          { rotation: 0, scale: 1, duration: 0.48, ease: 'liquidSettle', overwrite: 'auto' }
        );
      }
    };
    container.addEventListener('pointerenter', react, true);
    container.addEventListener('click', react);
  }

  // =========================================================================
  // 6. DYNAMIC ISLAND (GSAP SHEET + VINYL + TOAST + SLIDING TABS)
  // =========================================================================
  const islandEl = document.getElementById('dynamic-island');
  const islandSheet = document.getElementById('island-sheet');
  const islandBackdrop = document.getElementById('island-backdrop');
  const islandCompact = document.getElementById('island-compact');
  const islandChevron = document.getElementById('island-chevron');
  const islandPrimary = document.getElementById('island-primary-text');
  const islandSub = document.getElementById('island-sub-text');
  const islandMiniVinyl = document.getElementById('island-vinyl-mini');
  const sheetMiniVinyl = document.getElementById('sheet-vinyl-mini');
  const sheetHeaderTitle = document.getElementById('sheet-header-title');
  const sheetHeaderSub = document.getElementById('sheet-header-sub');
  const islandEq = document.getElementById('island-eq');
  const islandTimerPill = document.getElementById('island-timer-pill');
  const btnIslandPlay = document.getElementById('btn-island-play');
  const btnSheetPlay = document.getElementById('btn-sheet-play');
  const btnSheetClose = document.getElementById('btn-sheet-close');
  const btnIslandMin = document.getElementById('btn-island-minimize');
  const islandTabIndicator = document.getElementById('island-tab-indicator');

  const ISLAND_TABS = ['music', 'settings', 'study'];
  let activeTabIdx = 0;
  let islandExpanded = false;
  let islandMini = window.innerWidth < 640; // Default mini on phone!
  let manualExpandedFromMini = false;
  let islandToastTimer = null;
  let activeToastText = null;
  let vinylSpinTweens = [];

  function applyIslandStateClasses(instant) {
    const durScale = (instant || isReducedMotion()) ? 0 : 1;
    islandEl.classList.toggle('is-expanded-hidden', islandExpanded);
    islandEl.classList.toggle('is-mini', !islandExpanded && islandMini);
    islandSheet.classList.toggle('open', islandExpanded);
    islandSheet.setAttribute('aria-hidden', String(!islandExpanded));
    islandBackdrop.classList.toggle('open', islandExpanded);
    islandCompact.setAttribute('aria-expanded', String(islandExpanded));

    if (hasGsap) {
      if (islandExpanded) {
        gsap.to(islandEl, { y: -4, scale: 0.92, autoAlpha: 0, duration: 0.16 * durScale, ease: 'power2.in', overwrite: 'auto' });
        gsap.to(islandBackdrop, { autoAlpha: 1, duration: 0.2 * durScale, ease: 'power2.out', overwrite: 'auto' });
        gsap.fromTo(
          islandSheet,
          { xPercent: -50, y: -10, scale: 0.92, autoAlpha: 0 },
          { xPercent: -50, y: 0, scale: 1, autoAlpha: 1, duration: 0.28 * durScale, ease: 'liquidSettle', overwrite: 'auto' }
        );
      } else {
        gsap.to(islandSheet, { xPercent: -50, y: -10, scale: 0.92, autoAlpha: 0, duration: 0.2 * durScale, ease: 'power2.inOut', overwrite: 'auto' });
        gsap.to(islandBackdrop, { autoAlpha: 0, duration: 0.18 * durScale, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(islandEl, { y: 0, scale: 1, autoAlpha: 1, duration: 0.24 * durScale, ease: 'liquidSettle', overwrite: 'auto' });
      }
      if (islandChevron) {
        gsap.to(islandChevron, { rotation: islandExpanded ? 180 : 0, duration: 0.22 * durScale, overwrite: 'auto' });
      }
    }
  }

  function setIslandExpanded(expand) {
    islandExpanded = expand;
    scrollLocks.island = expand;
    syncLenisScrollLock();
    if (expand) {
      manualExpandedFromMini = false;
      if (activeToastText) {
        clearTimeout(islandToastTimer);
        activeToastText = null;
        islandEl.classList.remove('is-toast');
        islandPrimary.style.color = '';
        syncIslandSummary();
      }
    }
    applyIslandStateClasses(false);
  }

  function setIslandMini(mini) {
    islandMini = mini;
    applyIslandStateClasses(false);
  }

  let lastMessage = '';
  function pickMessage(list) {
    let next = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1 && next === lastMessage) {
      next = list[(list.indexOf(next) + 1) % list.length];
    }
    lastMessage = next;
    return next;
  }

  function clearIslandToast() {
    clearTimeout(islandToastTimer);
    activeToastText = null;
    islandEl.classList.remove('is-toast');
    islandPrimary.style.color = '';
    syncIslandSummary();
  }

  function showIslandToast(ok, customText) {
    if (!settings.toast && !customText) return;
    if (islandExpanded) setIslandExpanded(false);
    const text = customText || pickMessage(ok ? RIGHT_MESSAGES : WRONG_MESSAGES);
    activeToastText = text;
    islandEl.classList.add('is-toast');
    islandPrimary.textContent = text;
    islandPrimary.style.color = ok ? '#86efac' : '#fda4af';

    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(
        islandEl,
        { scale: 0.94, y: -3 },
        { scale: 1, y: 0, duration: 0.28, ease: 'back.out(1.4)', overwrite: 'auto' }
      );
    }

    const durationMs = text.length > 40 ? 2850 : 1950;
    clearTimeout(islandToastTimer);
    islandToastTimer = setTimeout(clearIslandToast, durationMs);
  }

  // Music Player
  const audioEl = document.getElementById('study-audio');
  let trackIdx = settings.randomTrack ? Math.floor(Math.random() * PLAYLIST.length) : 0;
  let randomMode = false;

  function formatSec(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function renderPlaylistUI() {
    const listEl = document.getElementById('music-playlist-list');
    if (!listEl) return;
    listEl.innerHTML = PLAYLIST.map((tr, i) => `
      <button type="button" data-track-idx="${i}"
        class="w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between gap-2 transition cursor-pointer ${
          i === trackIdx ? 'bg-amber-500/25 text-amber-200 font-bold' : 'text-white/75 hover:bg-white/10'
        }">
        <span class="truncate">${i + 1}. ${tr.title}</span>
        ${i === trackIdx ? '<span class="text-[10px]">♪</span>' : ''}
      </button>
    `).join('');
  }

  function loadTrack(idx, autoPlay) {
    trackIdx = (idx + PLAYLIST.length) % PLAYLIST.length;
    const track = PLAYLIST[trackIdx];
    audioEl.src = encodeURI(track.src);
    document.getElementById('music-track-index').textContent = `Bài ${trackIdx + 1} / ${PLAYLIST.length}`;
    document.getElementById('music-track-name').textContent = track.title;
    if (sheetHeaderTitle) sheetHeaderTitle.textContent = `♪ ${track.title}`;
    if (sheetHeaderSub) sheetHeaderSub.textContent = `Bài ${trackIdx + 1} / ${PLAYLIST.length} · Noel Sinh Học`;
    document.getElementById('music-current-time').textContent = '0:00';
    document.getElementById('music-duration').textContent = '0:00';
    document.getElementById('music-seek').value = 0;
    renderPlaylistUI();
    syncIslandSummary();
    if (autoPlay) audioEl.play().catch(() => {});
  }

  function syncIslandAmbientGlow() {
    const active = !audioEl.paused || studyTimerState.running || Boolean(state.examTimerId);
    islandEl.classList.toggle('is-ambient-active', active);
  }

  function syncPlayStateUI() {
    const playing = !audioEl.paused;
    if (playing) {
      const hv = document.getElementById('hero-noel-video');
      if (hv && !hv.muted) {
        hv.muted = true;
        const mb = document.getElementById('btn-hero-video-mute');
        if (mb) { mb.textContent = '🔇'; mb.setAttribute('aria-pressed', 'false'); }
      }
    }
    const icon = playing ? '⏸' : '▶';
    btnIslandPlay.textContent = icon;
    if (btnSheetPlay) btnSheetPlay.textContent = icon;
    document.getElementById('btn-music-main-play').textContent = icon;
    islandEq.classList.toggle('playing', playing);
    syncIslandAmbientGlow();

    if (hasGsap) {
      vinylSpinTweens.forEach(tw => {
        if (playing && !isReducedMotion()) tw.play();
        else tw.pause();
      });
      gsap.to('.vinyl-arm', {
        rotation: playing ? 2 : -28,
        duration: isReducedMotion() ? 0 : 0.35,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
    syncIslandSummary();
  }

  function syncIslandSummary() {
    if (activeToastText) return;
    const playing = !audioEl.paused;
    const track = PLAYLIST[trackIdx];
    if (state.view === 'study') {
      const list = getFilteredQuestions();
      const idx = Math.min(list.length, state.focusIndex + 1);
      const doneCount = list.filter(q => getQuestionStatus(q).attempted).length;
      if (islandMini && !islandExpanded) {
        islandPrimary.textContent = playing
          ? track.title
          : (state.mode === 'exam' && !state.examSubmitted
            ? `Thi ${idx}/${list.length}`
            : `Câu ${idx}/${list.length}`);
      } else {
        islandPrimary.textContent = state.mode === 'exam' && !state.examSubmitted
          ? `⏱️ Thi thử · Câu ${idx}/${list.length}`
          : (playing ? `♪ ${track.title}` : `✨ Câu ${idx}/${list.length} · Đã làm ${doneCount}`);
      }
      return;
    }
    if (islandMini && !islandExpanded) {
      islandPrimary.textContent = playing ? track.title : 'Nhạc Noel';
    } else {
      islandPrimary.textContent = `♪ ${track.title}`;
    }
  }

  function initMusicPlayer() {
    if (hasGsap) {
      vinylSpinTweens = [islandMiniVinyl, sheetMiniVinyl, document.getElementById('vinyl-disc')]
        .filter(Boolean)
        .map(el => gsap.to(el, { rotation: 360, duration: 4.5, ease: 'none', repeat: -1, paused: true }));
    }

    audioEl.volume = settings.volume;
    document.getElementById('music-volume').value = String(settings.volume);
    loadTrack(trackIdx, false);

    const togglePlay = () => {
      if (audioEl.paused) {
        const hv = document.getElementById('hero-noel-video');
        if (hv && !hv.muted) {
          hv.muted = true;
          const mb = document.getElementById('btn-hero-video-mute');
          if (mb) { mb.textContent = '🔇'; mb.setAttribute('aria-pressed', 'false'); }
        }
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    };

    btnIslandPlay.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
    if (btnSheetPlay) btnSheetPlay.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
    document.getElementById('btn-music-main-play').addEventListener('click', togglePlay);
    document.getElementById('btn-music-prev').addEventListener('click', () => loadTrack(trackIdx - 1, true));
    document.getElementById('btn-music-next').addEventListener('click', () => {
      if (randomMode && PLAYLIST.length > 1) {
        let next = trackIdx;
        while (next === trackIdx) next = Math.floor(Math.random() * PLAYLIST.length);
        loadTrack(next, true);
      } else {
        loadTrack(trackIdx + 1, true);
      }
    });

    document.getElementById('btn-music-random').addEventListener('click', (e) => {
      randomMode = !randomMode;
      e.currentTarget.classList.toggle('bg-emerald-500/35', randomMode);
      e.currentTarget.textContent = randomMode ? '🔀 Ngẫu nhiên: Bật' : '🔀 Ngẫu nhiên';
    });

    document.getElementById('btn-music-loop').addEventListener('click', (e) => {
      audioEl.loop = !audioEl.loop;
      e.currentTarget.classList.toggle('bg-emerald-500/35', audioEl.loop);
      e.currentTarget.textContent = audioEl.loop ? '🔁 Lặp: Bật' : '🔁 Lặp';
    });

    document.getElementById('music-seek').addEventListener('input', (e) => {
      if (audioEl.duration) audioEl.currentTime = (Number(e.target.value) / 100) * audioEl.duration;
    });

    document.getElementById('music-volume').addEventListener('input', (e) => {
      settings.volume = Number(e.target.value);
      audioEl.volume = settings.volume;
      saveSettings();
    });

    document.getElementById('music-playlist-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track-idx]');
      if (!btn) return;
      loadTrack(Number(btn.dataset.trackIdx), true);
    });

    document.getElementById('btn-fireplace').addEventListener('click', toggleFireplace);

    audioEl.addEventListener('play', syncPlayStateUI);
    audioEl.addEventListener('pause', syncPlayStateUI);
    audioEl.addEventListener('loadedmetadata', () => {
      document.getElementById('music-duration').textContent = formatSec(audioEl.duration);
    });
    audioEl.addEventListener('timeupdate', () => {
      if (!audioEl.duration) return;
      document.getElementById('music-seek').value = String((audioEl.currentTime / audioEl.duration) * 100);
      document.getElementById('music-current-time').textContent = formatSec(audioEl.currentTime);
    });
    audioEl.addEventListener('ended', () => {
      if (randomMode && PLAYLIST.length > 1) {
        let next = trackIdx;
        while (next === trackIdx) next = Math.floor(Math.random() * PLAYLIST.length);
        loadTrack(next, true);
      } else {
        loadTrack(trackIdx + 1, true);
      }
    });
  }

  function switchIslandTab(tab) {
    const nextIdx = ISLAND_TABS.indexOf(tab);
    if (nextIdx === -1 || nextIdx === activeTabIdx) return;

    const dir = nextIdx > activeTabIdx ? 1 : -1;
    activeTabIdx = nextIdx;
    const dur = isReducedMotion() ? 0 : 0.25;

    if (islandTabIndicator && hasGsap) {
      gsap.to(islandTabIndicator, {
        xPercent: nextIdx * 100,
        duration: dur,
        ease: 'liquidSettle',
        overwrite: 'auto'
      });
    }

    document.querySelectorAll('.island-tab-btn').forEach(b => {
      const active = b.dataset.islandTab === tab;
      b.classList.toggle('text-white', active);
      b.classList.toggle('text-white/75', !active);
    });

    ISLAND_TABS.forEach(p => {
      const panel = document.getElementById(`island-panel-${p}`);
      if (!panel) return;
      if (p === tab) {
        panel.classList.remove('hidden');
        if (hasGsap && !isReducedMotion()) {
          gsap.fromTo(
            panel,
            { x: dir * 22, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.25, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility', overwrite: 'auto' }
          );
        }
      } else {
        panel.classList.add('hidden');
      }
    });
  }

  function initIslandInteractions() {
    if (hasGsap) {
      gsap.set(islandSheet, { xPercent: -50, y: -10, scale: 0.92, autoAlpha: 0 });
      gsap.set(islandBackdrop, { autoAlpha: 0 });
    }
    applyIslandStateClasses(true);

    btnIslandMin.addEventListener('click', (e) => {
      e.stopPropagation();
      setIslandExpanded(false);
      setIslandMini(true);
    });

    if (btnSheetClose) {
      btnSheetClose.addEventListener('click', () => {
        setIslandExpanded(false);
        if (window.innerWidth < 640 || manualExpandedFromMini) setIslandMini(true);
      });
    }

    islandCompact.addEventListener('click', (e) => {
      if (e.target.closest('#btn-island-play') || e.target.closest('#btn-island-minimize')) return;
      if (activeToastText) {
        clearIslandToast();
        return;
      }
      if (islandMini && !islandExpanded) {
        setIslandMini(false);
        setIslandExpanded(true);
        manualExpandedFromMini = true;
      } else {
        setIslandExpanded(!islandExpanded);
      }
    });

    islandCompact.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (islandMini && !islandExpanded) { setIslandMini(false); setIslandExpanded(true); }
        else setIslandExpanded(!islandExpanded);
      }
    });

    islandBackdrop.addEventListener('click', () => {
      setIslandExpanded(false);
      if (window.innerWidth < 640 || manualExpandedFromMini) setIslandMini(true);
    });

    document.querySelectorAll('.island-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchIslandTab(btn.dataset.islandTab));
    });

    document.getElementById('btn-island-go-home').addEventListener('click', () => {
      setIslandExpanded(false);
      if (state.view === 'study' && state.mode === 'exam' && !state.examSubmitted) {
        showConfirm('Thoát chế độ Thi thử?', 'Đồng hồ thi thử đang chạy, quay về trang chủ sẽ dừng bài thi này.', navigateHome);
      } else {
        navigateHome();
      }
    });
    document.getElementById('btn-island-go-study').addEventListener('click', () => {
      setIslandExpanded(false);
      if (state.view === 'study') {
        openSetupModal(state.mode);
      } else {
        openSetupModal('practice');
      }
    });
    document.getElementById('btn-island-mode-practice').addEventListener('click', () => {
      setIslandExpanded(false);
      openSetupModal('practice');
    });
    document.getElementById('btn-island-mode-exam').addEventListener('click', () => {
      setIslandExpanded(false);
      openSetupModal('exam');
    });
    document.getElementById('btn-island-change-setup')?.addEventListener('click', () => {
      setIslandExpanded(false);
      openSetupModal(state.mode);
    });
    document.getElementById('btn-open-tree-island')?.addEventListener('click', () => {
      setIslandExpanded(false);
      openMobileSheet();
    });
    document.getElementById('btn-island-submit-exam')?.addEventListener('click', () => {
      setIslandExpanded(false);
      const list = getFilteredQuestions();
      const unanswered = list.filter(q => !getQuestionStatus(q).attempted).length;
      const msg = unanswered > 0
        ? `Cậu còn ${unanswered} câu chưa làm. Nộp bài và chấm điểm ngay chứ?`
        : 'Hệ thống sẽ chấm điểm và hiện giải thích cho từng câu.';
      showConfirm('Nộp bài thi thử?', msg, submitExam);
    });
    document.getElementById('btn-island-toggle-layout')?.addEventListener('click', () => {
      state.layoutMode = state.layoutMode === 'focus' ? 'list' : 'focus';
      saveProgress();
      setIslandExpanded(false);
      renderQuestionsList();
    });

    // Smart auto-mini on scroll
    let scrollTick = false;
    window.addEventListener('scroll', () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        if (!islandExpanded && settings.autoMini) {
          if (window.scrollY > 90) setIslandMini(true);
          else if (window.innerWidth >= 640) setIslandMini(false);
        }
        scrollTick = false;
      });
    }, { passive: true });
  }

  // =========================================================================
  // 6B. DUAL STUDY TIMER (STOPWATCH + POMODORO 25/5 & 50/10)
  // =========================================================================
  const STUDY_TIME_KEY = 'sinh12_study_time_v1';
  const studyTimerState = {
    mode: 'stopwatch', // 'stopwatch' | 'pomodoro'
    pomoPreset: 25, // 25 | 50
    pomoPhase: 'focus', // 'focus' | 'break'
    running: false,
    secondsElapsed: 0,
    secondsLeft: 25 * 60,
    intervalId: null
  };

  function getTodayDateKeyLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadTodayStudySeconds() {
    try {
      const raw = JSON.parse(localStorage.getItem(STUDY_TIME_KEY) || '{}');
      return raw.date === getTodayDateKeyLocal() ? Number(raw.seconds || 0) : 0;
    } catch {
      return 0;
    }
  }

  function addTodayStudySecond() {
    try {
      const today = getTodayDateKeyLocal();
      const cur = loadTodayStudySeconds() + 1;
      localStorage.setItem(STUDY_TIME_KEY, JSON.stringify({ date: today, seconds: cur }));
      const el = document.getElementById('today-study-minutes');
      if (el) el.textContent = `Hôm nay: ${Math.floor(cur / 60)}p`;
    } catch { /* ignore */ }
  }

  function updateStudyTimerUI() {
    const readout = document.getElementById('study-timer-readout');
    const phaseEl = document.getElementById('study-timer-phase');
    const toggleBtn = document.getElementById('btn-study-timer-toggle');
    const todayEl = document.getElementById('today-study-minutes');
    const pomoWrap = document.getElementById('pomodoro-preset-wrap');
    const segInd = document.getElementById('timer-seg-indicator');
    const btnSw = document.getElementById('btn-timer-mode-stopwatch');
    const btnPo = document.getElementById('btn-timer-mode-pomodoro');

    const isPomo = studyTimerState.mode === 'pomodoro';
    const secVal = isPomo ? studyTimerState.secondsLeft : studyTimerState.secondsElapsed;
    const formatted = formatSec(secVal);

    if (readout) readout.textContent = formatted;
    if (todayEl) todayEl.textContent = `Hôm nay: ${Math.floor(loadTodayStudySeconds() / 60)}p`;
    if (phaseEl) {
      phaseEl.textContent = isPomo
        ? (studyTimerState.pomoPhase === 'focus' ? `🍅 Phiên tập trung (${studyTimerState.pomoPreset}p)` : '☕ Giờ nghỉ giải lao')
        : '⏱ Đếm thời gian học liên tục';
    }
    if (toggleBtn) toggleBtn.textContent = studyTimerState.running ? '⏸ Tạm dừng' : '▶ Bắt đầu';
    if (pomoWrap) {
      pomoWrap.classList.toggle('hidden', !isPomo);
      pomoWrap.classList.toggle('flex', isPomo);
    }
    if (btnSw && btnPo) {
      btnSw.classList.toggle('text-white', !isPomo);
      btnSw.classList.toggle('text-white/70', isPomo);
      btnPo.classList.toggle('text-white', isPomo);
      btnPo.classList.toggle('text-white/70', !isPomo);
    }
    if (segInd && hasGsap) {
      gsap.to(segInd, { xPercent: isPomo ? 100 : 0, duration: isReducedMotion() ? 0 : 0.24, ease: 'liquidSettle', overwrite: 'auto' });
    }
    const b25 = document.getElementById('btn-pomo-25');
    const b50 = document.getElementById('btn-pomo-50');
    if (b25 && b50) {
      b25.className = studyTimerState.pomoPreset === 25
        ? 'px-2.5 py-1 rounded-lg bg-rose-500/45 border border-rose-300/45 text-white font-mono-num font-bold cursor-pointer'
        : 'px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 font-mono-num font-bold cursor-pointer';
      b50.className = studyTimerState.pomoPreset === 50
        ? 'px-2.5 py-1 rounded-lg bg-rose-500/45 border border-rose-300/45 text-white font-mono-num font-bold cursor-pointer'
        : 'px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 font-mono-num font-bold cursor-pointer';
    }

    if (!state.examTimerId) {
      if (studyTimerState.running || (isPomo && studyTimerState.secondsLeft < studyTimerState.pomoPreset * 60) || (!isPomo && studyTimerState.secondsElapsed > 0)) {
        islandTimerPill.classList.remove('hidden');
        islandTimerPill.textContent = (isPomo ? '🍅 ' : '⏱ ') + formatted;
      } else {
        islandTimerPill.classList.add('hidden');
      }
    }
    syncIslandAmbientGlow();
  }

  function startStudyTimer() {
    if (studyTimerState.running) return;
    studyTimerState.running = true;
    studyTimerState.intervalId = setInterval(() => {
      if (studyTimerState.mode === 'stopwatch') {
        studyTimerState.secondsElapsed++;
        addTodayStudySecond();
      } else {
        if (studyTimerState.pomoPhase === 'focus') addTodayStudySecond();
        studyTimerState.secondsLeft--;
        if (studyTimerState.secondsLeft <= 0) {
          playSfx('win');
          triggerHaptic(18);
          if (studyTimerState.pomoPhase === 'focus') {
            const breakMins = studyTimerState.pomoPreset === 50 ? 10 : 5;
            studyTimerState.pomoPhase = 'break';
            studyTimerState.secondsLeft = breakMins * 60;
            showIslandToast(true, `🍅 Xong phiên học! Nghỉ ${breakMins} phút nha ✨`);
          } else {
            studyTimerState.pomoPhase = 'focus';
            studyTimerState.secondsLeft = studyTimerState.pomoPreset * 60;
            showIslandToast(true, `🔔 Hết giờ nghỉ! Bắt đầu phiên ${studyTimerState.pomoPreset}p tiếp nào 💪`);
          }
        }
      }
      updateStudyTimerUI();
    }, 1000);
    updateStudyTimerUI();
  }

  function pauseStudyTimer() {
    studyTimerState.running = false;
    if (studyTimerState.intervalId) {
      clearInterval(studyTimerState.intervalId);
      studyTimerState.intervalId = null;
    }
    updateStudyTimerUI();
  }

  function resetStudyTimer() {
    pauseStudyTimer();
    studyTimerState.secondsElapsed = 0;
    studyTimerState.pomoPhase = 'focus';
    studyTimerState.secondsLeft = studyTimerState.pomoPreset * 60;
    updateStudyTimerUI();
  }

  function initStudyTimerControls() {
    document.getElementById('btn-timer-mode-stopwatch')?.addEventListener('click', () => {
      pauseStudyTimer();
      studyTimerState.mode = 'stopwatch';
      updateStudyTimerUI();
    });
    document.getElementById('btn-timer-mode-pomodoro')?.addEventListener('click', () => {
      pauseStudyTimer();
      studyTimerState.mode = 'pomodoro';
      studyTimerState.pomoPhase = 'focus';
      studyTimerState.secondsLeft = studyTimerState.pomoPreset * 60;
      updateStudyTimerUI();
    });
    document.getElementById('btn-pomo-25')?.addEventListener('click', () => {
      pauseStudyTimer();
      studyTimerState.pomoPreset = 25;
      studyTimerState.pomoPhase = 'focus';
      studyTimerState.secondsLeft = 25 * 60;
      updateStudyTimerUI();
    });
    document.getElementById('btn-pomo-50')?.addEventListener('click', () => {
      pauseStudyTimer();
      studyTimerState.pomoPreset = 50;
      studyTimerState.pomoPhase = 'focus';
      studyTimerState.secondsLeft = 50 * 60;
      updateStudyTimerUI();
    });
    document.getElementById('btn-study-timer-toggle')?.addEventListener('click', () => {
      if (studyTimerState.running) pauseStudyTimer();
      else startStudyTimer();
    });
    document.getElementById('btn-study-timer-reset')?.addEventListener('click', resetStudyTimer);
    updateStudyTimerUI();
  }

  // =========================================================================
  // 7. SETTINGS SYNC
  // =========================================================================
  function applySettingsToDOM() {
    const isDark = settings.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.getElementById('theme-label').textContent = isDark ? '🌙 Đêm ấm áp' : '☀️ Sáng ấm áp';

    const ab = document.getElementById('aurora-badge');
    if (ab) {
      ab.textContent = settings.aurora ? 'Bật' : 'Tắt';
      ab.className = settings.aurora ? 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200' : 'text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white/70';
    }
    syncAuroraState();

    document.documentElement.classList.toggle('snow-off', !settings.snow);
    const sb = document.getElementById('snow-badge');
    sb.textContent = settings.snow ? 'Bật' : 'Tắt';
    sb.className = settings.snow ? 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200' : 'text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white/70';
    if (settings.snow && window.restartSnowLoop) window.restartSnowLoop();

    document.documentElement.classList.toggle('santa-off', !settings.santa);
    const sab = document.getElementById('santa-badge');
    sab.textContent = settings.santa ? 'Bật' : 'Tắt';
    sab.className = settings.santa ? 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200' : 'text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white/70';
    syncSantaSkyVisibility();

    document.documentElement.classList.toggle('lights-off', !settings.lights);
    const lb = document.getElementById('lights-badge');
    lb.textContent = settings.lights ? 'Bật' : 'Tắt';
    lb.className = settings.lights ? 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200' : 'text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white/70';

    document.getElementById('setting-sfx').checked = settings.sfx;
    const sh = document.getElementById('setting-haptic');
    if (sh) sh.checked = settings.haptic;
    document.getElementById('setting-auto-mini').checked = settings.autoMini;
    document.getElementById('setting-auto-next').checked = settings.autoNext;
    document.getElementById('setting-explain-toast').checked = settings.toast;
    document.getElementById('setting-random-track').checked = settings.randomTrack;
    document.getElementById('setting-shortcuts').checked = settings.shortcuts;
    document.getElementById('setting-swipe').checked = settings.swipe;
  }

  function initSettingsHandlers() {
    applySettingsToDOM();

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
      saveSettings();
      applySettingsToDOM();
    });
    document.getElementById('btn-toggle-aurora')?.addEventListener('click', () => {
      settings.aurora = !settings.aurora;
      saveSettings();
      applySettingsToDOM();
    });
    document.getElementById('btn-toggle-snow-quick').addEventListener('click', () => {
      settings.snow = !settings.snow;
      saveSettings();
      applySettingsToDOM();
    });
    document.getElementById('btn-toggle-santa').addEventListener('click', () => {
      settings.santa = !settings.santa;
      saveSettings();
      applySettingsToDOM();
    });
    document.getElementById('btn-toggle-lights').addEventListener('click', () => {
      settings.lights = !settings.lights;
      saveSettings();
      applySettingsToDOM();
    });

    [
      ['setting-sfx', 'sfx'],
      ['setting-haptic', 'haptic'],
      ['setting-auto-mini', 'autoMini'],
      ['setting-auto-next', 'autoNext'],
      ['setting-explain-toast', 'toast'],
      ['setting-random-track', 'randomTrack'],
      ['setting-shortcuts', 'shortcuts'],
      ['setting-swipe', 'swipe']
    ].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', (e) => {
          settings[key] = e.target.checked;
          saveSettings();
        });
      }
    });

    document.getElementById('btn-clear-progress').addEventListener('click', () => {
      setIslandExpanded(false);
      showConfirm(
        'Xóa tiến độ đã lưu?',
        'Toàn bộ câu đã làm sẽ được đặt lại về 0 để cậu làm lại từ đầu nhé.',
        () => {
          state.userAnswers = {};
          state.lastQuestionId = null;
          state.examSubmitted = false;
          state.celebratedKeys.clear();
          saveProgress();
          renderHomeBento();
          if (state.view === 'study') renderStudyWorkspace();
          showIslandToast(true, '✨ Đã làm mới tiến độ');
        }
      );
    });
  }

  // =========================================================================
  // 8. QUIZ LOGIC, SCORING & SURGICAL DOM RENDERING
  // =========================================================================
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildOrders() {
    const ids = QUESTIONS.map(q => q.id);
    state.questionOrder = state.shuffleQuestions ? shuffleArray(ids) : ids;
    QUESTIONS.forEach(q => {
      if (q.part === 1) {
        state.optionOrders[q.id] = state.shuffleOptions ? shuffleArray([0, 1, 2, 3]) : [0, 1, 2, 3];
      }
    });
  }

  function getQuestionStatus(q) {
    const ans = state.userAnswers[q.id];
    if (!ans) return { attempted: false, isCorrect: false, hasWrong: false };

    if (q.part === 1) {
      if (ans.selected === undefined) return { attempted: false, isCorrect: false, hasWrong: false };
      const ok = ans.selected === q.correct;
      return { attempted: true, isCorrect: ok, hasWrong: !ok };
    }
    if (q.part === 2) {
      const sub = ans.sub || {};
      const keys = Object.keys(sub);
      if (keys.length === 0) return { attempted: false, isCorrect: false, hasWrong: false };
      const allDone = keys.length === q.items.length;
      let allRight = true;
      let anyWrong = false;
      q.items.forEach((item, idx) => {
        if (sub[idx] === undefined) allRight = false;
        else if (sub[idx] !== item.answer) {
          allRight = false;
          anyWrong = true;
        }
      });
      return { attempted: allDone, isCorrect: allDone && allRight, hasWrong: anyWrong };
    }
    if (q.part === 3) {
      if (!ans.checked) return { attempted: false, isCorrect: false, hasWrong: false };
      return { attempted: true, isCorrect: ans.isCorrect, hasWrong: !ans.isCorrect };
    }
    return { attempted: false, isCorrect: false, hasWrong: false };
  }

  function getFilteredQuestions() {
    const qMap = new Map(QUESTIONS.map(q => [q.id, q]));
    if (state.quickSubsetIds) {
      return state.quickSubsetIds
        .map(id => qMap.get(id))
        .filter(q => q && (!state.onlyWrong || getQuestionStatus(q).hasWrong));
    }
    return state.questionOrder
      .map(id => qMap.get(id))
      .filter(q => {
        if (!q) return false;
        if (!state.selectedLessons.has(q.lesson)) return false;
        if (!state.selectedParts.has(q.part)) return false;
        if (state.onlyWrong && !getQuestionStatus(q).hasWrong) return false;
        return true;
      });
  }

  function computeGlobalStats() {
    let attempted = 0, correct = 0, wrong = 0;
    QUESTIONS.forEach(q => {
      const st = getQuestionStatus(q);
      if (st.attempted) attempted++;
      if (st.isCorrect) correct++;
      if (st.hasWrong) wrong++;
    });
    const pct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { total: QUESTIONS.length, attempted, correct, wrong, pct };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function getLessonCompletionMap() {
    const map = {};
    LESSONS.forEach(l => {
      const qs = QUESTIONS.filter(q => q.lesson === l.id);
      const right = qs.filter(q => getQuestionStatus(q).isCorrect).length;
      map[l.id] = { total: qs.length, right, unlocked: qs.length > 0 && right === qs.length };
    });
    return map;
  }

  function buildChristmasTreeSvg(progressPct) {
    const thresholds = [8, 18, 28, 38, 48, 58, 68, 78, 88, 96];
    const ornaments = [
      { cx: 90, cy: 52, color: '#fbbf24' },
      { cx: 74, cy: 74, color: '#f43f5e' },
      { cx: 106, cy: 78, color: '#38bdf8' },
      { cx: 66, cy: 102, color: '#fbbf24' },
      { cx: 92, cy: 98, color: '#f43f5e' },
      { cx: 114, cy: 106, color: '#fde047' },
      { cx: 56, cy: 132, color: '#fb7185' },
      { cx: 82, cy: 128, color: '#fbbf24' },
      { cx: 104, cy: 134, color: '#38bdf8' },
      { cx: 124, cy: 132, color: '#f43f5e' }
    ];
    const starLit = progressPct >= 100;
    const bulbsHtml = ornaments.map((o, idx) => {
      const lit = progressPct >= thresholds[idx];
      return `
        <g>
          ${lit ? `<circle cx="${o.cx}" cy="${o.cy}" r="8" fill="${o.color}" opacity="0.28"/>` : ''}
          <circle cx="${o.cx}" cy="${o.cy}" r="4.6" fill="${lit ? o.color : '#334155'}" stroke="rgba(255,255,255,0.45)" stroke-width="0.9"/>
        </g>
      `;
    }).join('');

    const giftSlots = getLessonCompletionMap();
    const giftButtonsHtml = LESSONS.map((lesson) => {
      const info = giftSlots[lesson.id] || { total: 0, right: 0, unlocked: false };
      return `
        <button type="button" onclick="window.__quiz.openTreeGift(${lesson.id})"
          title="${info.unlocked ? `Mở hộp quà ${lesson.short}` : `${lesson.short}: ${info.right}/${info.total} câu đúng`}"
          class="tree-gift-btn px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer border ${
            info.unlocked
              ? 'is-unlocked bg-amber-500/25 border-amber-400/60 text-amber-700 dark:text-amber-200'
              : 'liquid-pill opacity-75'
          }">
          <span>${info.unlocked ? '🎁' : '🎀'}</span>
          <span>B${lesson.id}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="flex flex-col items-center gap-2">
        <svg viewBox="0 0 180 176" class="w-40 h-40 select-none" aria-label="Cây thông Noel ${progressPct}%">
          ${starLit ? '<circle cx="90" cy="20" r="16" fill="#fbbf24" opacity="0.35"/>' : ''}
          <polygon points="90,8 93.5,16 102,16.5 95.5,22 97.5,30 90,25.5 82.5,30 84.5,22 78,16.5 86.5,16"
            fill="${starLit ? '#fbbf24' : '#64748b'}" stroke="#fff7ed" stroke-width="0.8"/>
          <polygon points="90,28 58,72 122,72" fill="#15803d"/>
          <polygon points="90,52 46,108 134,108" fill="#166534"/>
          <polygon points="90,78 36,144 144,144" fill="#14532d"/>
          <path d="M 67 66 Q 90 77 113 66" fill="none" stroke="#fde68a" stroke-width="1.6" stroke-dasharray="3,2" opacity="${progressPct > 20 ? '0.85' : '0.25'}"/>
          <path d="M 55 100 Q 90 114 125 100" fill="none" stroke="#fde68a" stroke-width="1.8" stroke-dasharray="3,2" opacity="${progressPct > 50 ? '0.85' : '0.25'}"/>
          <path d="M 45 134 Q 90 148 135 134" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="3,2" opacity="${progressPct > 75 ? '0.85' : '0.25'}"/>
          ${bulbsHtml}
          <rect x="80" y="144" width="20" height="20" rx="3" fill="#78350f"/>
          <rect x="46" y="148" width="18" height="14" rx="2" fill="#e11d48"/>
          <line x1="55" y1="148" x2="55" y2="162" stroke="#fde047" stroke-width="2"/>
          <rect x="116" y="150" width="16" height="12" rx="2" fill="#d97706"/>
          <line x1="124" y1="150" x2="124" y2="162" stroke="#fff" stroke-width="2"/>
        </svg>
        <div class="flex flex-wrap items-center justify-center gap-1.5">${giftButtonsHtml}</div>
      </div>
    `;
  }

  let justAnsweredFeedback = null;

  function buildQuestionCardInner(q, displayIdx) {
    const lessonObj = LESSONS.find(l => l.id === q.lesson);
    const partObj = PARTS.find(p => p.id === q.part);
    const ans = state.userAnswers[q.id];
    const revealAnswers = state.mode === 'practice' || state.examSubmitted;
    const letters = ['A', 'B', 'C', 'D'];
    let bodyHtml = '';

    if (q.part === 1) {
      const order = state.optionOrders[q.id] || [0, 1, 2, 3];
      const isAnswered = ans && ans.selected !== undefined;

      const optionsHtml = order.map((origOptIdx, visualIdx) => {
        const letter = letters[visualIdx];
        const optText = q.options[origOptIdx];
        const isSelected = isAnswered && ans.selected === origOptIdx;
        const isRight = origOptIdx === q.correct;

        let cardCls = 'border-black/10 dark:border-white/15 bg-white/45 dark:bg-white/[0.05] hover:border-sky-500/50';
        let badgeCls = 'bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/15';
        let statusTag = '';
        let fxCls = '';

        if (isAnswered && revealAnswers) {
          if (isRight) {
            cardCls = 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/60';
            badgeCls = 'bg-emerald-600 text-white border-emerald-600';
            statusTag = '<span class="ml-auto text-xs font-bold text-emerald-600 dark:text-emerald-300 shrink-0">✓ Đúng</span>';
            if (justAnsweredFeedback && justAnsweredFeedback.qId === q.id && justAnsweredFeedback.ok && isSelected) fxCls = 'is-just-right';
          } else if (isSelected) {
            cardCls = 'border-rose-500 bg-rose-500/15 ring-1 ring-rose-500/60';
            badgeCls = 'bg-rose-600 text-white border-rose-600';
            statusTag = '<span class="ml-auto text-xs font-bold text-rose-600 dark:text-rose-300 shrink-0">✕ Sai</span>';
            if (justAnsweredFeedback && justAnsweredFeedback.qId === q.id && !justAnsweredFeedback.ok) fxCls = 'is-just-wrong';
          } else {
            cardCls = 'border-black/5 dark:border-white/5 opacity-60';
          }
        } else if (isSelected) {
          cardCls = 'border-amber-500 bg-amber-500/15 ring-1 ring-amber-500/60';
          badgeCls = 'bg-amber-500 text-white border-amber-500';
        }

        return `
          <button type="button" onclick="window.__quiz.selectMcq('${q.id}', ${origOptIdx})"
            class="opt-btn w-full text-left p-3 sm:p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer ${cardCls} ${fxCls}">
            <span class="w-7 h-7 rounded-xl border flex-shrink-0 flex items-center justify-center text-xs font-bold font-mono-num mt-0.5 ${badgeCls}">
              ${letter}
            </span>
            <span class="text-sm sm:text-[15px] leading-relaxed flex-1">${optText}</span>
            ${statusTag}
          </button>
        `;
      }).join('');

      const explainHtml = (isAnswered && revealAnswers && state.showExplanation) ? `
        <div class="explain-box mt-3 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm leading-relaxed">
          <p class="font-bold mb-1" style="color: var(--accent-pine);">💡 Giải thích</p>
          <p style="color: var(--ink-secondary);">${q.explanation}</p>
        </div>
      ` : '';

      bodyHtml = `<div class="grid grid-cols-1 gap-2 mt-3.5">${optionsHtml}</div>${explainHtml}`;
    }

    if (q.part === 2) {
      const subAnswers = (ans && ans.sub) ? ans.sub : {};
      const doneSubCount = Object.keys(subAnswers).length;
      const itemsHtml = q.items.map((item, idx) => {
        const chosen = subAnswers[idx];
        const hasChosen = chosen !== undefined;
        const isRight = hasChosen && chosen === item.answer;

        let rowCls = 'border-black/10 dark:border-white/15 bg-white/40 dark:bg-white/[0.04]';
        if (hasChosen && revealAnswers) {
          rowCls = isRight ? 'border-emerald-500/60 bg-emerald-500/10' : 'border-rose-500/60 bg-rose-500/10';
        }

        const trueBtn = chosen === true
          ? (revealAnswers ? (item.answer ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600') : 'bg-amber-500 text-white border-amber-500')
          : 'liquid-pill';
        const falseBtn = chosen === false
          ? (revealAnswers ? (!item.answer ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600') : 'bg-amber-500 text-white border-amber-500')
          : 'liquid-pill';

        const exp = (hasChosen && revealAnswers && state.showExplanation) ? `
          <div class="explain-box mt-2 pt-2 border-t border-black/10 dark:border-white/10 text-xs sm:text-sm ${isRight ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">
            <strong>${isRight ? '✓ Chính xác!' : `✕ Đáp án: ${item.answer ? 'Đúng' : 'Sai'}.`}</strong> ${item.explanation}
          </div>
        ` : '';

        return `
          <div class="p-3 sm:p-3.5 rounded-2xl border transition-colors ${rowCls}">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div class="text-sm sm:text-[15px] leading-relaxed flex-1">
                <strong class="mr-1">${item.label}</strong>
                <span>${item.text}</span>
              </div>
              <div class="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
                <button type="button" onclick="window.__quiz.selectTf('${q.id}', ${idx}, true)" class="min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold transition cursor-pointer sm:min-w-[68px] ${trueBtn}">Đúng</button>
                <button type="button" onclick="window.__quiz.selectTf('${q.id}', ${idx}, false)" class="min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold transition cursor-pointer sm:min-w-[68px] ${falseBtn}">Sai</button>
              </div>
            </div>
            ${exp}
          </div>
        `;
      }).join('');
      bodyHtml = `
        <div class="mt-3 flex items-center justify-between text-[11px] font-semibold" style="color: var(--ink-muted);">
          <span>Chọn Đúng hoặc Sai cho từng ý</span>
          <span class="font-mono-num">${doneSubCount}/${q.items.length} ý</span>
        </div>
        <div class="space-y-2.5 mt-2">${itemsHtml}</div>
      `;
    }

    if (q.part === 3) {
      const currentInput = ans ? (ans.input || '') : '';
      const isChecked = ans && ans.checked;
      const isCorrect = isChecked && ans.isCorrect;
      const isNumericAns = /^[\d.,-]+$/.test(String(q.displayAnswer || '').trim());

      let inputCls = 'border-black/15 dark:border-white/20 bg-white/65 dark:bg-black/25';
      if (isChecked && revealAnswers) {
        inputCls = isCorrect ? 'border-emerald-500 bg-emerald-500/10' : 'border-rose-500 bg-rose-500/10';
      }

      const feedback = (isChecked && revealAnswers) ? `
        <div class="explain-box mt-3 p-3.5 rounded-2xl border ${isCorrect ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}">
          <p class="font-bold text-xs sm:text-sm">
            ${isCorrect ? `🎉 Chính xác! Đáp án chuẩn là: <span class="underline">${q.displayAnswer}</span>` : `❌ Chưa chính xác! Đáp án đúng là: <span class="px-2 py-0.5 rounded bg-emerald-600 text-white">${q.displayAnswer}</span>`}
          </p>
          ${state.showExplanation ? `<p class="text-xs sm:text-sm mt-1.5" style="color: var(--ink-secondary);">💡 ${q.explanation}</p>` : ''}
        </div>
      ` : '';

      bodyHtml = `
        <div class="mt-3.5">
          <div class="flex flex-col sm:flex-row gap-2">
            <input type="text" id="input-${q.id}" value="${escapeHtml(currentInput)}"
              ${isNumericAns ? 'inputmode="decimal"' : ''} enterkeyhint="done"
              placeholder="${q.placeholder || 'Nhập câu trả lời của bạn...'}"
              onkeydown="if(event.key==='Enter'){ window.__quiz.checkShort('${q.id}'); }"
              class="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border text-sm sm:text-base outline-none transition ${inputCls}" />
            <button type="button" onclick="window.__quiz.checkShort('${q.id}')"
              class="min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer shrink-0">
              ${state.mode === 'exam' && !state.examSubmitted ? 'Lưu đáp án' : 'Kiểm tra đáp án'}
            </button>
          </div>
          ${feedback}
        </div>
      `;
    }

    return `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs" style="color: var(--ink-muted);">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-mono-num font-bold text-sm" style="color: var(--ink);">Câu ${displayIdx + 1}</span>
          <span aria-hidden="true">·</span>
          <span class="font-semibold" style="color: var(--accent-pine);">${lessonObj.short}</span>
          <span aria-hidden="true">·</span>
          <span>${partObj.short}</span>
        </div>
        <span class="font-mono-num">(Câu ${q.origNum} trong đề gốc)</span>
      </div>
      <div class="text-[15px] sm:text-base font-semibold leading-relaxed">
        ${q.question.replace(/\n/g, '<br/>')}
      </div>
      ${q.svg ? `<div class="diagram-zoom-host mt-3" title="Chạm để phóng to sơ đồ">${q.svg}<p class="text-[11px] mt-1 font-medium" style="color: var(--ink-muted);">🔬 Chạm vào hình để phóng to & soi chi tiết</p></div>` : ''}
      ${bodyHtml}
    `;
  }

  let questionTriggers = [];
  let focusNavDir = 0;

  function killQuestionTriggers() {
    questionTriggers.forEach(t => t.kill());
    questionTriggers = [];
  }

  function updateSingleCardDOM(qId) {
    const filtered = getFilteredQuestions();
    const idx = filtered.findIndex(item => item.id === qId);
    const cardEl = document.getElementById(`card-${qId}`);
    if (cardEl && idx !== -1) {
      cardEl.innerHTML = buildQuestionCardInner(filtered[idx], idx);
      if (hasGsap && !isReducedMotion()) {
        const boxes = cardEl.querySelectorAll('.explain-box');
        if (boxes.length) {
          gsap.fromTo(boxes, { y: 6, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.24, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' });
        }
      }
    }
    updateAllStatsUI(filtered);
  }

  function syncLayoutBtnsUI() {
    const isFocus = state.layoutMode === 'focus';
    const lBtn = document.getElementById('view-btn-list');
    const fBtn = document.getElementById('view-btn-focus');
    const ind = document.getElementById('view-seg-indicator');
    if (lBtn && fBtn) {
      lBtn.className = `relative z-10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${!isFocus ? 'text-white' : ''}`;
      fBtn.className = `relative z-10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${isFocus ? 'text-white' : ''}`;
    }
    if (ind && hasGsap) {
      gsap.to(ind, { xPercent: isFocus ? 100 : 0, duration: isReducedMotion() ? 0 : 0.24, ease: 'liquidSettle', overwrite: 'auto' });
    }
  }

  function syncFocusStageClasses() {
    syncLayoutBtnsUI();
    const isFocusActive = state.view === 'study' && state.layoutMode === 'focus' && !(state.mode === 'exam' && state.examSubmitted);
    document.body.classList.toggle('focus-stage-active', isFocusActive);
    const hintEl = document.getElementById('focus-swipe-hint');
    if (hintEl) {
      const hasList = getFilteredQuestions().length > 0;
      hintEl.classList.toggle('hidden', !isFocusActive || !hasList);
      if (isFocusActive && hasList) {
        hintEl.textContent = state.mode === 'exam'
          ? 'Vuốt ngang để chuyển câu · Chạm Dynamic Island ở trên để nhảy câu & Nộp bài'
          : 'Vuốt ngang để chuyển câu · Chạm Dynamic Island ở trên để nhảy câu & Đổi bài';
      }
    }
  }

  function renderQuestionsList() {
    killQuestionTriggers();
    const container = document.getElementById('questions-container');
    const emptyState = document.getElementById('empty-state');
    const focusBar = document.getElementById('focus-controls');
    const filtered = getFilteredQuestions();

    updateAllStatsUI(filtered);
    syncFocusStageClasses();

    if (filtered.length === 0) {
      container.innerHTML = '';
      emptyState.classList.remove('hidden');
      const gWrong = computeGlobalStats().wrong;
      const esEmoji = document.getElementById('empty-state-emoji');
      const esTitle = document.getElementById('empty-state-title');
      const esDesc = document.getElementById('empty-state-desc');
      if (state.onlyWrong && gWrong === 0) {
        if (esEmoji) esEmoji.textContent = '🎉';
        if (esTitle) esTitle.textContent = 'Tuyệt vời! Chưa có câu làm sai';
        if (esDesc) esDesc.textContent = 'Tất cả câu cậu đã làm đều chính xác. Bấm nút bên dưới để quay lại toàn bộ bài học nhé!';
      } else {
        if (esEmoji) esEmoji.textContent = '🎯';
        if (esTitle) esTitle.textContent = 'Không có câu hỏi nào khớp với bộ lọc hiện tại';
        if (esDesc) esDesc.textContent = 'Hãy thử bật thêm phần ôn tập hoặc tắt chế độ "Câu sai" để tiếp tục luyện tập nhé!';
      }
      if (hasGsap && !isReducedMotion()) {
        gsap.fromTo(emptyState, { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.28, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' });
      }
      focusBar.classList.add('hidden');
      focusBar.classList.remove('flex');
      return;
    }

    emptyState.classList.add('hidden');

    if (state.layoutMode === 'focus') {
      if (state.focusIndex >= filtered.length) state.focusIndex = filtered.length - 1;
      if (state.focusIndex < 0) state.focusIndex = 0;
      focusBar.classList.remove('hidden');
      focusBar.classList.add('flex');
      document.getElementById('focus-counter').textContent = `${state.focusIndex + 1} / ${filtered.length}`;
      const atStart = state.focusIndex <= 0;
      const atEnd = state.focusIndex >= filtered.length - 1;
      const prevBtn = document.getElementById('btn-focus-prev');
      const nextBtn = document.getElementById('btn-focus-next');
      if (prevBtn) prevBtn.classList.toggle('opacity-40', atStart);
      if (nextBtn) nextBtn.classList.toggle('opacity-40', atEnd);

      const q = filtered[state.focusIndex];
      const hasBackCard = state.focusIndex < filtered.length - 1;
      container.innerHTML = `
        <div class="focus-stack-wrap">
          ${hasBackCard ? '<div class="focus-depth-back" aria-hidden="true"></div>' : ''}
          <article id="card-${q.id}" class="question-card relative z-10 liquid-glass liquid-glass-interactive p-4 sm:p-6">${buildQuestionCardInner(q, state.focusIndex)}</article>
        </div>
      `;

      if (hasGsap && !isReducedMotion()) {
        const card = container.querySelector('.question-card');
        const back = container.querySelector('.focus-depth-back');
        if (card) {
          gsap.fromTo(
            card,
            { x: focusNavDir * 30, y: focusNavDir === 0 ? 12 : 0, scale: 0.978, filter: 'blur(4px)', autoAlpha: 0 },
            { x: 0, y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
          );
        }
        if (back) {
          gsap.fromTo(
            back,
            { scale: 0.945, y: 10, autoAlpha: 0.2 },
            { scale: 0.975, y: 0, autoAlpha: 0.48, duration: 0.38, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' }
          );
        }
      }
      focusNavDir = 0;
      if (lenis) lenis.resize();
    } else {
      focusBar.classList.add('hidden');
      focusBar.classList.remove('flex');
      const cardsHtml = filtered.map((q, idx) =>
        `<article id="card-${q.id}" class="question-card liquid-glass liquid-glass-interactive p-4 sm:p-6">${buildQuestionCardInner(q, idx)}</article>`
      ).join('');
      const answeredInList = filtered.filter(q => getQuestionStatus(q).attempted).length;
      const listSubmitHtml = (state.mode === 'exam' && !state.examSubmitted)
        ? `
          <div id="list-exam-submit-card" class="liquid-glass-strong p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p class="text-xs font-bold uppercase tracking-wider" style="color: var(--accent-pine);">Hoàn thành bài Thi thử</p>
              <p class="text-xs sm:text-sm font-medium mt-0.5" style="color: var(--ink-secondary);">
                Đã trả lời <strong id="list-exam-submit-count" class="font-mono-num">${answeredInList}/${filtered.length}</strong> câu. Bấm nộp bài khi cậu sẵn sàng nhé!
              </p>
            </div>
            <button id="btn-list-submit-exam" type="button" class="btn-cta-shine min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1E6B4F] to-[#278260] text-white text-xs sm:text-sm font-bold shadow-lg cursor-pointer whitespace-nowrap">
              ✅ Nộp bài & Chấm điểm
            </button>
          </div>
        `
        : '';
      container.innerHTML = cardsHtml + listSubmitHtml;

      if (hasGsap && ScrollTrigger && !isReducedMotion()) {
        const cards = gsap.utils.toArray('#questions-container .question-card');
        gsap.set(cards, { y: 14, autoAlpha: 0 });
        questionTriggers = ScrollTrigger.batch(cards, {
          interval: 0.08,
          batchMax: 6,
          start: 'top 94%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.36,
              stagger: 0.045,
              ease: 'liquidSettle',
              clearProps: 'transform,opacity,visibility',
              overwrite: true
            });
          }
        });
        if (lenis) lenis.resize();
        ScrollTrigger.refresh();
      } else if (lenis) {
        lenis.resize();
      }
    }
  }

  function renderLessonPills() {
    const container = document.getElementById('lesson-pills');
    const allSelected = !state.quickSubsetIds && state.selectedLessons.size === LESSONS.length;
    let html = `
      <button type="button" onclick="window.__quiz.selectAllLessons()"
        class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          allSelected ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'liquid-pill'
        }">Tất cả (${QUESTIONS.length})</button>
    `;
    LESSONS.forEach(lesson => {
      const count = QUESTIONS.filter(q => q.lesson === lesson.id).length;
      const active = !state.quickSubsetIds && (state.multiLessonMode ? state.selectedLessons.has(lesson.id) : (!allSelected && state.selectedLessons.has(lesson.id)));
      html += `
        <button type="button" onclick="window.__quiz.toggleLesson(${lesson.id})" title="${lesson.title}"
          class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
            active ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'liquid-pill'
          }">${lesson.short} <span class="opacity-75 font-mono-num">(${count})</span></button>
      `;
    });
    container.innerHTML = html;
  }

  function renderPartPills() {
    const container = document.getElementById('part-pills');
    const allParts = state.selectedParts.size === PARTS.length;
    let html = `
      <button type="button" onclick="window.__quiz.selectAllParts()"
        class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          allParts ? 'bg-amber-600 text-white border-amber-600 shadow-sm' : 'liquid-pill'
        }">Tất cả các phần</button>
    `;
    PARTS.forEach(part => {
      const count = QUESTIONS.filter(q => state.selectedLessons.has(q.lesson) && q.part === part.id).length;
      const active = state.selectedParts.has(part.id);
      html += `
        <button type="button" onclick="window.__quiz.togglePart(${part.id})"
          class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
            active ? 'bg-amber-600 text-white border-amber-600 shadow-sm' : 'liquid-pill'
          }">${part.short} <span class="opacity-75 font-mono-num">(${count})</span></button>
      `;
    });
    container.innerHTML = html;
  }

  let lastTreePct = 0;
  function updateAllStatsUI(filtered) {
    const list = filtered || getFilteredQuestions();
    const globalStats = computeGlobalStats();
    let fAttempted = 0, fCorrect = 0;
    list.forEach(q => {
      const st = getQuestionStatus(q);
      if (st.attempted) fAttempted++;
      if (st.isCorrect) fCorrect++;
    });

    const fPct = fAttempted > 0 ? Math.round((fCorrect / fAttempted) * 100) : 0;
    const treePct = list.length > 0
      ? Math.round(((state.mode === 'exam' && !state.examSubmitted ? fAttempted : fCorrect) / list.length) * 100)
      : 0;

    document.getElementById('wrong-count').textContent = String(globalStats.wrong);
    document.getElementById('island-stat-done').textContent = `${fAttempted}/${list.length}`;
    document.getElementById('island-stat-correct').textContent = String(fCorrect);
    document.getElementById('island-stat-pct').textContent = `${fPct}%`;
    islandSub.textContent = state.view === 'study'
      ? `${fAttempted}/${list.length} câu · Đúng ${fCorrect} (${fPct}%)`
      : `Sinh học 12 · ${globalStats.attempted}/${globalStats.total} câu`;

    const lessonLabel = state.quickSubsetIds
      ? 'Khởi động nhanh 10 câu'
      : (state.selectedLessons.size === LESSONS.length
        ? 'Tất cả 6 bài học'
        : LESSONS.filter(l => state.selectedLessons.has(l.id)).map(l => l.short).join(', '));
    document.getElementById('active-filter-summary').innerHTML =
      `<span style="color: var(--accent-pine);">${lessonLabel}</span> · <span class="font-mono-num">${list.length} câu hỏi</span>`;

    const treeSvg = buildChristmasTreeSvg(treePct);
    const deskTree = document.getElementById('desktop-tree-mount');
    const mobTree = document.getElementById('mobile-tree-mount');
    if (deskTree) deskTree.innerHTML = treeSvg;
    if (mobTree) mobTree.innerHTML = treeSvg;
    if (treePct > lastTreePct && hasGsap && !isReducedMotion()) {
      const svgs = [deskTree?.querySelector('svg'), mobTree?.querySelector('svg')].filter(Boolean);
      if (svgs.length) {
        gsap.fromTo(svgs, { scale: 0.94 }, { scale: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform' });
      }
    }
    lastTreePct = treePct;

    document.getElementById('tree-pct-label').textContent = `${treePct}%`;
    document.getElementById('tree-caption').textContent = treePct >= 100
      ? '🌟 Ngôi sao đỉnh cây đã sáng rực! Quá đỉnh!'
      : `Còn ${Math.max(0, list.length - (state.mode === 'exam' && !state.examSubmitted ? fAttempted : fCorrect))} câu nữa để thắp sáng hết cây thông nha!`;

    document.getElementById('nav-summary-count').textContent = `${fAttempted}/${list.length}`;
    const reveal = state.mode === 'practice' || state.examSubmitted;
    const navHtml = list.map((q, idx) => {
      const st = getQuestionStatus(q);
      let cls = 'liquid-pill';
      if (st.attempted || st.hasWrong) {
        if (!reveal) cls = 'bg-amber-500/25 border-amber-500/60 text-amber-800 dark:text-amber-200';
        else if (st.isCorrect) cls = 'bg-emerald-500/25 border-emerald-500/60 text-emerald-800 dark:text-emerald-200';
        else if (st.hasWrong) cls = 'bg-rose-500/25 border-rose-500/60 text-rose-800 dark:text-rose-200';
      }
      const activeFocus = state.layoutMode === 'focus' && idx === state.focusIndex ? 'ring-2 ring-sky-500' : '';
      return `<button type="button" onclick="window.__quiz.jumpTo(${idx}, '${q.id}')" class="h-8 rounded-lg border text-xs font-mono-num font-bold transition cursor-pointer ${cls} ${activeFocus}">${idx + 1}</button>`;
    }).join('');
    document.getElementById('desktop-nav-grid').innerHTML = navHtml;
    document.getElementById('mobile-nav-grid').innerHTML = navHtml;

    const islandStrip = document.getElementById('island-active-strip');
    const islandNavGrid = document.getElementById('island-nav-grid');
    const islandBadge = document.getElementById('island-session-badge');
    const islandSubmitBtn = document.getElementById('btn-island-submit-exam');
    const islandToggleLayoutBtn = document.getElementById('btn-island-toggle-layout');
    if (islandStrip && islandNavGrid) {
      const inStudy = state.view === 'study';
      islandStrip.classList.toggle('hidden', !inStudy);
      if (inStudy) {
        const isActiveExam = state.mode === 'exam' && !state.examSubmitted;
        if (islandBadge) {
          islandBadge.textContent = isActiveExam
            ? `⏱️ Thi thử · Đã làm ${fAttempted}/${list.length}`
            : `✨ Luyện tập · Đúng ${fCorrect}/${list.length}`;
        }
        if (islandSubmitBtn) islandSubmitBtn.classList.toggle('hidden', !isActiveExam);
        if (islandToggleLayoutBtn) {
          islandToggleLayoutBtn.classList.toggle('hidden', isActiveExam);
          islandToggleLayoutBtn.textContent = state.layoutMode === 'focus' ? '📋 Dạng danh sách' : '🎯 Chế độ Focus';
        }
        islandNavGrid.innerHTML = list.map((q, idx) => {
          const st = getQuestionStatus(q);
          let c = 'bg-white/10 text-white/85 border-white/15';
          if (st.attempted || st.hasWrong) {
            if (!reveal) c = 'bg-amber-500/35 text-amber-100 border-amber-400/60';
            else if (st.isCorrect) c = 'bg-emerald-500/35 text-emerald-100 border-emerald-400/60';
            else if (st.hasWrong) c = 'bg-rose-500/35 text-rose-100 border-rose-400/60';
          }
          const activeCur = state.layoutMode === 'focus' && idx === state.focusIndex ? 'ring-2 ring-sky-400' : '';
          return `<button type="button" onclick="window.__quiz.jumpTo(${idx}, '${q.id}')" class="h-8 rounded-lg border text-[11px] font-mono-num font-bold transition cursor-pointer ${c} ${activeCur}">${idx + 1}</button>`;
        }).join('');
      }
    }

    const focusSubmitBar = document.getElementById('focus-exam-submit-bar');
    const focusSubmitStatus = document.getElementById('focus-submit-status');
    if (focusSubmitBar) {
      const isFocusExam = state.view === 'study'
        && state.mode === 'exam'
        && !state.examSubmitted
        && state.layoutMode === 'focus'
        && list.length > 0;
      const showDirectSubmit = isFocusExam && (state.focusIndex >= list.length - 1 || fAttempted === list.length);
      focusSubmitBar.classList.toggle('hidden', !showDirectSubmit);
      if (showDirectSubmit && focusSubmitStatus) {
        focusSubmitStatus.textContent = fAttempted === list.length
          ? `🎉 Đã hoàn thành tất cả ${list.length}/${list.length} câu — sẵn sàng chấm điểm!`
          : `Đang ở câu cuối (${state.focusIndex + 1}/${list.length}) · Đã trả lời ${fAttempted}/${list.length} câu.`;
      }
    }
    const listSubmitCountEl = document.getElementById('list-exam-submit-count');
    if (listSubmitCountEl) {
      listSubmitCountEl.textContent = `${fAttempted}/${list.length}`;
    }

    syncIslandSummary();
  }

  function renderStudyWorkspace() {
    renderLessonPills();
    renderPartPills();
    renderQuestionsList();
  }

  // =========================================================================
  // 9. HOME STAGE (SUBJECT HUB -> BIOLOGY SLIDE + APPLE MUSIC RAIL)
  // =========================================================================
  function applyHomeHubVisibility() {
    const subView = document.getElementById('subjects-hub-view');
    const bioView = document.getElementById('bio-lessons-view');
    if (!subView || !bioView) return;
    const isBio = state.homeHubView === 'bio_lessons';
    subView.classList.toggle('hidden', isBio);
    bioView.classList.toggle('hidden', !isBio);
  }

  function animateBioRings() {
    if (!hasGsap || isReducedMotion()) return;
    document.querySelectorAll('#lesson-bento-grid .bento-ring').forEach((ring, i) => {
      const circ = Number(ring.dataset.circ);
      const targetOffset = Number(ring.dataset.targetOffset);
      gsap.fromTo(
        ring,
        { strokeDashoffset: circ },
        { strokeDashoffset: targetOffset, duration: 0.65, delay: i * 0.05, ease: 'power2.out' }
      );
    });
  }

  function switchHomeHubView(nextView) {
    if (state.homeHubView === nextView) return;
    const subView = document.getElementById('subjects-hub-view');
    const bioView = document.getElementById('bio-lessons-view');
    state.homeHubView = nextView;
    if (!subView || !bioView) return;

    const toBio = nextView === 'bio_lessons';
    if (hasGsap && !isReducedMotion()) {
      const outEl = toBio ? subView : bioView;
      const inEl = toBio ? bioView : subView;
      const slideOutX = toBio ? -26 : 26;
      const slideInX = toBio ? 28 : -28;
      gsap.killTweensOf([subView, bioView]);
      gsap.to(outEl, {
        x: slideOutX,
        filter: 'blur(4px)',
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          outEl.classList.add('hidden');
          gsap.set(outEl, { clearProps: 'transform,opacity,visibility,filter' });
          inEl.classList.remove('hidden');
          gsap.fromTo(
            inEl,
            { x: slideInX, filter: 'blur(5px)', autoAlpha: 0 },
            { x: 0, filter: 'blur(0px)', autoAlpha: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
          );
          if (toBio) {
            gsap.fromTo(
              '#lesson-bento-grid .bento-lesson-card',
              { y: 12, scale: 0.97, autoAlpha: 0 },
              { y: 0, scale: 1, autoAlpha: 1, duration: 0.38, stagger: 0.04, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' }
            );
            animateBioRings();
          } else {
            gsap.fromTo(
              '#subjects-grid > button',
              { y: 10, scale: 0.98, autoAlpha: 0 },
              { y: 0, scale: 1, autoAlpha: 1, duration: 0.32, stagger: 0.035, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' }
            );
          }
          if (lenis) lenis.resize();
        }
      });
    } else {
      applyHomeHubVisibility();
      if (lenis) lenis.resize();
    }
  }

  function renderHomeBento() {
    const stats = computeGlobalStats();
    document.getElementById('home-bio-stat').textContent = `${stats.attempted}/${stats.total}`;
    const pctEl = document.getElementById('home-stat-pct');
    if (pctEl) pctEl.textContent = `${stats.pct}%`;
    const wrongStatEl = document.getElementById('home-stat-wrong');
    if (wrongStatEl) wrongStatEl.textContent = String(stats.wrong);
    document.getElementById('home-wrong-count').textContent = String(stats.wrong);

    const lastQ = state.lastQuestionId ? QUESTIONS.find(q => q.id === state.lastQuestionId) : null;
    const ctaLabel = document.getElementById('btn-start-study-label');
    if (ctaLabel) {
      if (lastQ) {
        const lObj = LESSONS.find(l => l.id === lastQ.lesson);
        ctaLabel.textContent = `📖 Tiếp tục câu ${lastQ.origNum} · ${lObj ? lObj.short : 'Sinh học'}`;
      } else if (stats.attempted > 0) {
        ctaLabel.textContent = `📖 Tiếp tục học (${stats.attempted}/${stats.total})`;
      } else {
        ctaLabel.textContent = '📖 Vào học Sinh học';
      }
    }

    const subjectsGrid = document.getElementById('subjects-grid');
    if (subjectsGrid) {
      subjectsGrid.innerHTML = SUBJECTS_CATALOG.map(subj => {
        if (subj.available) {
          const bioPct = stats.total > 0 ? Math.round((stats.attempted / stats.total) * 100) : 0;
          return `
            <button type="button" data-subject-id="${subj.id}"
              class="subject-card-active liquid-glass liquid-glass-interactive p-4 sm:p-5 text-left flex flex-col justify-between gap-3 cursor-pointer">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-10 h-10 rounded-2xl liquid-pill grid place-items-center text-xl shrink-0">${subj.icon}</span>
                  <div class="min-w-0">
                    <span class="text-[11px] font-bold uppercase tracking-wider" style="color: var(--accent-pine);">Sẵn sàng · ${LESSONS.length} bài</span>
                    <h3 class="font-display text-base sm:text-lg font-bold leading-snug truncate">${subj.name}</h3>
                  </div>
                </div>
                <span class="font-mono-num text-xs font-bold px-2.5 py-1 rounded-full liquid-pill shrink-0" style="color: var(--accent-berry);">${bioPct}%</span>
              </div>
              <p class="text-xs leading-relaxed" style="color: var(--ink-secondary);">${subj.subtitle}</p>
              <div class="flex items-center justify-between pt-1 text-xs font-bold">
                <span class="font-mono-num" style="color: var(--ink-muted);">${stats.attempted}/${stats.total} câu đã làm</span>
                <span style="color: var(--accent-pine);">Mở 6 chuyên đề →</span>
              </div>
            </button>
          `;
        }
        return `
          <button type="button" data-subject-soon="${escapeHtml(subj.name)}"
            class="subject-card-soon liquid-glass liquid-glass-interactive p-4 sm:p-5 text-left flex flex-col justify-between gap-3 cursor-pointer">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="w-10 h-10 rounded-2xl liquid-pill grid place-items-center text-xl shrink-0 opacity-85">${subj.icon}</span>
                <div class="min-w-0">
                  <h3 class="font-display text-base sm:text-lg font-bold leading-snug truncate">${subj.name}</h3>
                </div>
              </div>
              <span class="subject-soon-tag shrink-0">Coming soon...</span>
            </div>
            <p class="text-xs leading-relaxed" style="color: var(--ink-muted);">${subj.subtitle}</p>
            <div class="flex items-center justify-between pt-1 text-[11px] font-semibold" style="color: var(--ink-muted);">
              <span>Kho đề đang cập nhật</span>
              <span>Sắp ra mắt</span>
            </div>
          </button>
        `;
      }).join('');
    }

    const icons = ['🧬', '🧪', '🎛️', '⚡', '🔬', '🧫'];
    const grid = document.getElementById('lesson-bento-grid');
    grid.innerHTML = LESSONS.map((lesson, idx) => {
      const qs = QUESTIONS.filter(q => q.lesson === lesson.id);
      const done = qs.filter(q => getQuestionStatus(q).attempted).length;
      const right = qs.filter(q => getQuestionStatus(q).isCorrect).length;
      const pct = qs.length > 0 ? Math.round((done / qs.length) * 100) : 0;
      const r = 17;
      const circ = 2 * Math.PI * r;
      const offset = circ - (pct / 100) * circ;

      return `
        <button type="button" data-open-lesson="${lesson.id}"
          class="bento-lesson-card liquid-glass liquid-glass-interactive p-4 text-left flex items-start justify-between gap-3 cursor-pointer">
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-lg">${icons[idx % icons.length]}</span>
              <span class="text-xs font-bold uppercase tracking-wider" style="color: var(--accent-pine);">${lesson.short}</span>
              ${right === qs.length && qs.length > 0 ? '<span class="text-xs" title="Đã hoàn thành & mở quà">🎁</span>' : ''}
            </div>
            <h3 class="font-display text-base font-bold leading-snug line-clamp-2">
              ${lesson.title.replace(/^Bài \d+:\s*/, '')}
            </h3>
            <p class="text-xs font-mono-num" style="color: var(--ink-muted);">
              ${qs.length} câu · Đúng ${right}/${done}
            </p>
          </div>
          <div class="relative w-12 h-12 shrink-0 grid place-items-center">
            <svg class="w-12 h-12 -rotate-90" viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="${r}" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-width="4"/>
              <circle class="bento-ring" cx="21" cy="21" r="${r}" fill="none" stroke="var(--accent-berry)" stroke-width="4"
                stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" data-target-offset="${offset.toFixed(1)}" data-circ="${circ.toFixed(1)}"/>
            </svg>
            <span class="absolute text-[10px] font-mono-num font-bold">${pct}%</span>
          </div>
        </button>
      `;
    }).join('');

    const dotsWrap = document.getElementById('lesson-rail-dots');
    if (dotsWrap) {
      dotsWrap.innerHTML = LESSONS.map((_, i) =>
        `<button type="button" data-rail-dot="${i}" class="lesson-rail-dot ${i === 0 ? 'active' : ''}" aria-label="Bài ${i + 1}"></button>`
      ).join('');
    }

    applyHomeHubVisibility();

    if (hasGsap && !isReducedMotion()) {
      if (state.homeHubView === 'bio_lessons') {
        gsap.fromTo(
          '#lesson-bento-grid .bento-lesson-card',
          { y: 16, scale: 0.96, filter: 'blur(5px)', autoAlpha: 0 },
          { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.45, stagger: 0.048, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
        );
        animateBioRings();
      } else if (subjectsGrid) {
        gsap.fromTo(
          '#subjects-grid > button',
          { y: 14, scale: 0.97, filter: 'blur(4px)', autoAlpha: 0 },
          { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.42, stagger: 0.045, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
        );
      }
    }
  }

  function initHomeAtmosphere() {
    let greetingIdx = Math.floor(Math.random() * ORIGINAL_GREETINGS.length);
    const greeting = ORIGINAL_GREETINGS[greetingIdx];
    document.getElementById('home-greeting').textContent = greeting;
    document.getElementById('postcard-wish').textContent = ORIGINAL_GREETINGS[(greetingIdx + 1) % ORIGINAL_GREETINGS.length];

    const now = new Date();
    const xmas = new Date(now.getFullYear(), 11, 25);
    if (now > xmas && now.getDate() > 25) xmas.setFullYear(now.getFullYear() + 1);
    const diffDays = Math.ceil((xmas - now) / (1000 * 60 * 60 * 24));
    document.getElementById('xmas-countdown').textContent = diffDays <= 0
      ? '🎄 Merry Christmas!'
      : `🎄 Còn ${diffDays} ngày nữa tới Giáng Sinh`;

    const hr = now.getHours();
    document.getElementById('time-mood-badge').textContent =
      hr < 12 ? 'Buổi sáng ấm áp' : hr < 18 ? 'Chiều đông dịu nhẹ' : 'Đêm Noel bên đèn vàng';

    const updateClockMeta = () => {
      const d = new Date();
      const clockEl = document.getElementById('home-clock-meta');
      if (clockEl) {
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        clockEl.textContent = `${hh}:${mm}`;
      }
    };
    updateClockMeta();
    setInterval(updateClockMeta, 30000);

    const heroVideo = document.getElementById('hero-noel-video');
    const muteBtn = document.getElementById('btn-hero-video-mute');
    if (heroVideo && muteBtn) {
      if (isReducedMotion()) heroVideo.pause();
      else heroVideo.play().catch(() => {});

      const syncMuteUI = () => {
        const unmuted = !heroVideo.muted;
        muteBtn.textContent = unmuted ? '🔊' : '🔇';
        muteBtn.setAttribute('aria-pressed', String(unmuted));
      };
      muteBtn.addEventListener('click', () => {
        if (heroVideo.muted) {
          if (audioEl && !audioEl.paused) audioEl.pause();
          heroVideo.muted = false;
          if (heroVideo.paused) heroVideo.play().catch(() => {});
        } else {
          heroVideo.muted = true;
        }
        syncMuteUI();
      });

      if ('IntersectionObserver' in window) {
        const vidObs = new IntersectionObserver((entries) => {
          const e = entries[entries.length - 1];
          if (state.view !== 'home' || isReducedMotion()) return;
          if (e.isIntersecting) heroVideo.play().catch(() => {});
          else heroVideo.pause();
        }, { threshold: 0.1 });
        vidObs.observe(heroVideo);
      }
    }

    const globeBtn = document.getElementById('btn-snowglobe');
    const activeWishCards = [];

    function spawnRandomSnowglobeWish(wishText) {
      while (activeWishCards.length >= 4) {
        const oldest = activeWishCards.shift();
        if (oldest && oldest.parentNode) oldest.remove();
      }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cardW = Math.min(268, vw - 28);
      const minX = 14;
      const maxX = Math.max(14, vw - cardW - 14);
      const minY = 74;
      const maxY = Math.max(96, vh - 128);
      const x = minX + Math.random() * (maxX - minX);
      const y = minY + Math.random() * (maxY - minY);
      const tilt = (Math.random() - 0.5) * 4.4;

      const card = document.createElement('div');
      card.className = 'snowglobe-random-wish';
      card.style.left = `${x.toFixed(1)}px`;
      card.style.top = `${y.toFixed(1)}px`;
      card.textContent = wishText;
      card.title = 'Chạm để đóng';
      document.body.appendChild(card);
      activeWishCards.push(card);

      let tl = null;
      const cleanup = () => {
        const i = activeWishCards.indexOf(card);
        if (i !== -1) activeWishCards.splice(i, 1);
        if (card.parentNode) card.remove();
      };

      card.addEventListener('click', () => {
        if (tl) tl.kill();
        if (hasGsap && !isReducedMotion()) {
          gsap.to(card, { y: '-=14', scale: 0.92, autoAlpha: 0, duration: 0.22, ease: 'power2.in', onComplete: cleanup });
        } else {
          cleanup();
        }
      });

      if (hasGsap && !isReducedMotion()) {
        tl = gsap.timeline({ onComplete: cleanup })
          .fromTo(
            card,
            { scale: 0.74, y: 16, rotation: tilt * 1.4, filter: 'blur(6px)', autoAlpha: 0 },
            { scale: 1, y: 0, rotation: tilt, filter: 'blur(0px)', autoAlpha: 1, duration: 0.36, ease: 'back.out(1.45)' }
          )
          .to(card, { y: -20, duration: 3.0, ease: 'sine.inOut' })
          .to(card, { y: -38, scale: 0.94, filter: 'blur(5px)', autoAlpha: 0, duration: 0.44, ease: 'power2.in' });
      } else {
        setTimeout(cleanup, 3400);
      }
    }

    if (hasGsap && !isReducedMotion()) {
      globeBtn.addEventListener('pointerenter', () => gsap.to(globeBtn, { y: -2, scale: 1.06, duration: 0.22, ease: 'liquidSettle', overwrite: 'auto' }));
      globeBtn.addEventListener('pointerleave', () => gsap.to(globeBtn, { y: 0, scale: 1, rotation: 0, duration: 0.24, ease: 'liquidSettle', overwrite: 'auto' }));
    }
    globeBtn.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const wishText = pickMessage(GLOBE_WISHES);
      playSfx('bell');
      triggerHaptic(10);
      if (hasGsap && !isReducedMotion()) {
        gsap.timeline({ overwrite: 'auto' })
          .to(btn, { rotation: -12, scale: 1.1, duration: 0.08, ease: 'power1.out' })
          .to(btn, { rotation: 11, duration: 0.09, ease: 'power1.inOut' })
          .to(btn, { rotation: -7, duration: 0.08, ease: 'power1.inOut' })
          .to(btn, { rotation: 4, duration: 0.08, ease: 'power1.inOut' })
          .to(btn, { rotation: 0, scale: 1, duration: 0.16, ease: 'back.out(1.6)' });
      }
      spawnRandomSnowglobeWish(wishText);
    });

    const waxBtn = document.getElementById('wax-seal-btn');
    if (hasGsap && !isReducedMotion()) {
      waxBtn.addEventListener('pointerenter', () => gsap.to(waxBtn, { y: -2, scale: 1.06, duration: 0.2, overwrite: 'auto' }));
      waxBtn.addEventListener('pointerleave', () => gsap.to(waxBtn, { y: 0, scale: 1, duration: 0.2, overwrite: 'auto' }));
    }
    waxBtn.addEventListener('click', () => {
      greetingIdx = (greetingIdx + 1) % ORIGINAL_GREETINGS.length;
      const el = document.getElementById('postcard-wish');
      playSfx('bell');
      triggerHaptic(8);
      if (hasGsap && !isReducedMotion()) {
        gsap.timeline()
          .to(waxBtn, { scale: 0.88, rotation: -12, duration: 0.1, ease: 'power2.in' })
          .to(waxBtn, { scale: 1, rotation: 0, duration: 0.34, ease: 'back.out(1.8)' });
        gsap.to(el, {
          autoAlpha: 0,
          y: 4,
          duration: 0.15,
          ease: 'power2.in',
          onComplete: () => {
            el.textContent = ORIGINAL_GREETINGS[greetingIdx];
            gsap.fromTo(el, { autoAlpha: 0, y: -4 }, { autoAlpha: 1, y: 0, duration: 0.24, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' });
          }
        });
      } else {
        el.textContent = ORIGINAL_GREETINGS[greetingIdx];
      }
    });

    const subjectsGrid = document.getElementById('subjects-grid');
    if (subjectsGrid) {
      subjectsGrid.addEventListener('click', (e) => {
        const bioBtn = e.target.closest('[data-subject-id="sinh12"]');
        if (bioBtn) {
          triggerHaptic(8);
          switchHomeHubView('bio_lessons');
          return;
        }
        const soonBtn = e.target.closest('[data-subject-soon]');
        if (soonBtn) {
          const name = soonBtn.dataset.subjectSoon || 'Môn này';
          triggerHaptic(6);
          if (hasGsap && !isReducedMotion()) {
            gsap.fromTo(soonBtn, { x: -4 }, { x: 0, duration: 0.36, ease: 'elastic.out(1.2, 0.4)', clearProps: 'transform' });
          }
          showIslandToast(true, `📚 Môn ${name} — Coming soon...`);
        }
      });
    }

    document.getElementById('btn-back-subjects')?.addEventListener('click', () => {
      triggerHaptic(6);
      switchHomeHubView('subjects');
    });

    const lessonRail = document.getElementById('lesson-bento-grid');
    lessonRail.addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-lesson]');
      if (!card) return;
      const lid = Number(card.dataset.openLesson);
      const lObj = LESSONS.find(l => l.id === lid);
      state.quickSubsetIds = null;
      state.selectedLessons = new Set([lid]);
      state.selectedParts = new Set(PARTS.map(p => p.id));
      state.onlyWrong = false;
      state.layoutMode = 'focus';
      state.focusIndex = 0;
      document.getElementById('toggle-only-wrong').checked = false;
      saveProgress();
      setMode('practice');
      postAnalytics('study_open', String(lid), `Mở ${lObj ? lObj.short : 'Bài ' + lid}`);
      enterStudyView();
    });

    // Apple Music mobile horizontal rail pagination dot sync
    let railTick = false;
    lessonRail.addEventListener('scroll', () => {
      if (railTick) return;
      railTick = true;
      requestAnimationFrame(() => {
        railTick = false;
        const firstCard = lessonRail.querySelector('.bento-lesson-card');
        if (!firstCard) return;
        const step = firstCard.offsetWidth + 12;
        const activeIdx = Math.max(0, Math.min(LESSONS.length - 1, Math.round(lessonRail.scrollLeft / step)));
        document.querySelectorAll('#lesson-rail-dots .lesson-rail-dot').forEach((d, idx) => {
          d.classList.toggle('active', idx === activeIdx);
        });
      });
    }, { passive: true });

    document.getElementById('lesson-rail-dots')?.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-rail-dot]');
      if (!dot) return;
      const idx = Number(dot.dataset.railDot);
      const card = lessonRail.querySelectorAll('.bento-lesson-card')[idx];
      if (card) card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });

    // Quick Part launchers -> Auto Focus
    document.querySelectorAll('[data-quick-part]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pMap = { p1: 1, p2: 2, p3: 3 };
        const pId = pMap[btn.dataset.quickPart] || 1;
        state.quickSubsetIds = null;
        state.selectedLessons = new Set(LESSONS.map(l => l.id));
        state.selectedParts = new Set([pId]);
        state.onlyWrong = false;
        state.layoutMode = 'focus';
        state.focusIndex = 0;
        document.getElementById('toggle-only-wrong').checked = false;
        saveProgress();
        setMode('practice');
        postAnalytics('study_open', `part_${pId}`, `Ôn nhanh Phần ${pId}`);
        enterStudyView();
      });
    });

    const openAll = () => {
      state.quickSubsetIds = null;
      state.selectedLessons = new Set(LESSONS.map(l => l.id));
      state.selectedParts = new Set(PARTS.map(p => p.id));
      state.onlyWrong = false;
      state.layoutMode = 'focus';
      state.focusIndex = 0;
      document.getElementById('toggle-only-wrong').checked = false;
      saveProgress();
      setMode('practice');
      postAnalytics('study_open', 'all', 'Mở tất cả 6 bài Sinh học');
      enterStudyView();
    };

    const resumeOrSetup = () => {
      const lastQ = state.lastQuestionId ? QUESTIONS.find(q => q.id === state.lastQuestionId) : null;
      if (lastQ) {
        state.quickSubsetIds = null;
        if (!state.selectedLessons.has(lastQ.lesson)) state.selectedLessons = new Set([lastQ.lesson]);
        state.selectedParts = new Set(PARTS.map(p => p.id));
        state.onlyWrong = false;
        state.layoutMode = 'focus';
        document.getElementById('toggle-only-wrong').checked = false;
        setMode('practice');
        postAnalytics('study_open', String(lastQ.lesson), `Tiếp tục từ câu ${lastQ.origNum}`);
        enterStudyView();
        const filtered = getFilteredQuestions();
        const idx = filtered.findIndex(item => item.id === lastQ.id);
        if (idx !== -1) setTimeout(() => window.__quiz.jumpTo(idx, lastQ.id), 90);
      } else {
        openSetupModal('practice');
      }
    };

    document.getElementById('btn-open-all-lessons').addEventListener('click', openAll);
    document.getElementById('btn-start-study').addEventListener('click', resumeOrSetup);

    document.getElementById('btn-start-exam').addEventListener('click', () => {
      openSetupModal('exam');
    });

    document.getElementById('btn-quick-10').addEventListener('click', () => {
      state.quickSubsetIds = shuffleArray(QUESTIONS.map(q => q.id)).slice(0, 10);
      state.onlyWrong = false;
      state.layoutMode = 'focus';
      state.focusIndex = 0;
      document.getElementById('toggle-only-wrong').checked = false;
      setMode('practice');
      postAnalytics('study_open', 'quick10', 'Khởi động nhanh 10 câu');
      enterStudyView();
      showIslandToast(true, '🔥 Khởi động nhanh 10 câu ngẫu nhiên!');
    });

    const openWrongReview = () => {
      const stats = computeGlobalStats();
      if (stats.wrong === 0) {
        showIslandToast(true, '🎉 Cậu chưa có câu làm sai nào đâu!');
        return;
      }
      state.quickSubsetIds = null;
      state.selectedLessons = new Set(LESSONS.map(l => l.id));
      state.selectedParts = new Set(PARTS.map(p => p.id));
      state.onlyWrong = true;
      state.layoutMode = 'focus';
      state.focusIndex = 0;
      document.getElementById('toggle-only-wrong').checked = true;
      setMode('practice');
      postAnalytics('wrong_review', '', 'Ôn lại câu làm sai');
      enterStudyView();
    };

    document.getElementById('btn-review-wrong').addEventListener('click', openWrongReview);
    document.getElementById('home-stat-wrong-btn')?.addEventListener('click', openWrongReview);
    document.getElementById('btn-open-today-home')?.addEventListener('click', openTodayModal);
    document.getElementById('btn-open-today-island')?.addEventListener('click', () => { setIslandExpanded(false); openTodayModal(); });
    document.getElementById('btn-close-today')?.addEventListener('click', closeTodayModal);
    document.getElementById('btn-refresh-today')?.addEventListener('click', () => fetchTodayAnalyticsSummary(true));
    document.getElementById('today-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'today-modal') closeTodayModal();
    });
  }

  // =========================================================================
  // 10. NAVIGATION, MODES & EXAM SCORING
  // =========================================================================
  function smoothScrollToTarget(targetOrY, offsetY, immediate) {
    if (lenis && !isReducedMotion()) {
      lenis.scrollTo(targetOrY, {
        offset: typeof targetOrY === 'number' ? 0 : -(offsetY || 76),
        duration: immediate ? 0 : 0.72,
        immediate: Boolean(immediate)
      });
    } else if (!immediate && hasGsap && ScrollToPlugin && !isReducedMotion()) {
      gsap.to(window, {
        scrollTo: typeof targetOrY === 'number' ? targetOrY : { y: targetOrY, offsetY: offsetY || 76 },
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    } else if (typeof targetOrY === 'number') {
      window.scrollTo({ top: targetOrY, behavior: 'auto' });
    } else if (targetOrY) {
      targetOrY.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
  }

  function enterStudyView() {
    state.view = 'study';
    syncSantaSkyVisibility();
    const hv = document.getElementById('hero-noel-video');
    if (hv) {
      hv.muted = true;
      hv.pause();
      const mb = document.getElementById('btn-hero-video-mute');
      if (mb) { mb.textContent = '🔇'; mb.setAttribute('aria-pressed', 'false'); }
    }
    const homeView = document.getElementById('home-view');
    const studyView = document.getElementById('study-view');
    homeView.classList.add('hidden');
    studyView.classList.remove('hidden');
    const drawerBtn = document.getElementById('btn-mobile-drawer');
    drawerBtn.classList.remove('hidden');
    drawerBtn.classList.add('inline-flex');
    smoothScrollToTarget(0, 0, true);
    switchIslandTab('study');
    renderStudyWorkspace();
    syncFocusStageClasses();
    syncIslandSummary();
    if (lenis) lenis.resize();
    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(studyView, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' });
    }
  }

  function navigateHome() {
    state.view = 'home';
    state.quickSubsetIds = null;
    stopExamTimer();
    killQuestionTriggers();
    syncFocusStageClasses();
    syncSantaSkyVisibility();
    const studyView = document.getElementById('study-view');
    const homeView = document.getElementById('home-view');
    studyView.classList.add('hidden');
    homeView.classList.remove('hidden');
    const drawerBtn = document.getElementById('btn-mobile-drawer');
    drawerBtn.classList.add('hidden');
    drawerBtn.classList.remove('inline-flex');
    const hv = document.getElementById('hero-noel-video');
    if (hv && !isReducedMotion()) hv.play().catch(() => {});
    smoothScrollToTarget(0, 0, true);
    renderHomeBento();
    playHomeEntrance();
    syncIslandSummary();
    if (lenis) lenis.resize();
  }

  function setMode(newMode) {
    state.mode = newMode;
    const isExam = newMode === 'exam';
    const pBtn = document.getElementById('mode-btn-practice');
    const eBtn = document.getElementById('mode-btn-exam');
    const ind = document.getElementById('mode-seg-indicator');
    if (pBtn && eBtn) {
      pBtn.className = `relative z-10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${!isExam ? 'text-white' : ''}`;
      eBtn.className = `relative z-10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${isExam ? 'text-white' : ''}`;
    }
    if (ind) {
      ind.className = `sliding-seg-indicator ${isExam ? 'bg-amber-600' : 'bg-emerald-600'}`;
      if (hasGsap) gsap.to(ind, { xPercent: isExam ? 100 : 0, duration: isReducedMotion() ? 0 : 0.24, ease: 'liquidSettle', overwrite: 'auto' });
    }

    document.getElementById('exam-banner').classList.toggle('hidden', !isExam);

    if (isExam) {
      state.examSubmitted = false;
      state.userAnswers = {};
      startExamTimer();
      showIslandToast(true, '⏱️ Bắt đầu chế độ Thi thử!');
    } else {
      stopExamTimer();
    }
    if (state.view === 'study') renderStudyWorkspace();
    syncIslandSummary();
  }

  function startExamTimer() {
    stopExamTimer();
    const mins = Number(document.getElementById('exam-duration-select').value) || 30;
    state.examSecondsLeft = mins * 60;
    updateExamTimerUI();
    islandTimerPill.classList.remove('hidden');

    state.examTimerId = setInterval(() => {
      state.examSecondsLeft--;
      updateExamTimerUI();
      if (state.examSecondsLeft <= 0) {
        stopExamTimer();
        submitExam();
      }
    }, 1000);
    syncIslandAmbientGlow();
  }

  function stopExamTimer() {
    if (state.examTimerId) { clearInterval(state.examTimerId); state.examTimerId = null; }
    updateStudyTimerUI();
  }

  function updateExamTimerUI() {
    const txt = formatSec(state.examSecondsLeft);
    const el = document.getElementById('exam-timer-display');
    if (el) el.textContent = txt;
    islandTimerPill.textContent = txt;
  }

  function submitExam() {
    stopExamTimer();
    state.examSubmitted = true;
    const list = getFilteredQuestions();
    let score = 0, maxScore = 0, p1Right = 0, p2Score = 0, p3Right = 0;
    const wrongJumpItems = [];

    list.forEach((q, idx) => {
      const ans = state.userAnswers[q.id];
      const st = getQuestionStatus(q);
      if (!st.isCorrect) wrongJumpItems.push({ q, idx });

      if (q.part === 1) {
        maxScore += 0.25;
        if (ans && ans.selected === q.correct) { score += 0.25; p1Right++; }
      } else if (q.part === 2) {
        maxScore += 1.0;
        const sub = (ans && ans.sub) || {};
        let rightItems = 0;
        q.items.forEach((it, i) => { if (sub[i] === it.answer) rightItems++; });
        const pts = rightItems === 1 ? 0.1 : rightItems === 2 ? 0.25 : rightItems === 3 ? 0.5 : rightItems === 4 ? 1.0 : 0;
        score += pts; p2Score += pts;
      } else if (q.part === 3) {
        maxScore += 0.25;
        if (ans && ans.checked && ans.isCorrect) { score += 0.25; p3Right++; }
      }
    });

    const scale10 = maxScore > 0 ? ((score / maxScore) * 10).toFixed(2) : '0.00';
    syncFocusStageClasses();
    renderQuestionsList();
    postAnalytics('exam_submit', '', `Nộp bài Thi thử (${scale10}/10)`);

    document.getElementById('result-emoji').textContent = Number(scale10) >= 8 ? '🏆' : '🎄';
    document.getElementById('result-title').textContent = `Điểm thi thử: ${scale10} / 10`;
    document.getElementById('result-subtitle').textContent =
      `Cậu đạt ${score.toFixed(2)} / ${maxScore.toFixed(2)} điểm trên ${list.length} câu hỏi đang chọn.`;
    const bd = document.getElementById('result-breakdown');
    bd.classList.remove('hidden');
    bd.innerHTML = `
      <div class="liquid-pill p-2.5 rounded-2xl"><p class="opacity-70">Phần I</p><p class="font-mono-num font-bold mt-0.5">${(p1Right * 0.25).toFixed(2)}đ</p></div>
      <div class="liquid-pill p-2.5 rounded-2xl"><p class="opacity-70">Phần II</p><p class="font-mono-num font-bold mt-0.5">${p2Score.toFixed(2)}đ</p></div>
      <div class="liquid-pill p-2.5 rounded-2xl"><p class="opacity-70">Phần III</p><p class="font-mono-num font-bold mt-0.5">${(p3Right * 0.25).toFixed(2)}đ</p></div>
    `;

    const wrongWrap = document.getElementById('result-wrong-wrap');
    const wrongList = document.getElementById('result-wrong-list');
    if (wrongWrap && wrongList) {
      if (wrongJumpItems.length > 0) {
        wrongWrap.classList.remove('hidden');
        wrongList.innerHTML = wrongJumpItems.map(({ q, idx }) => `
          <button type="button" data-result-jump-idx="${idx}" data-result-jump-id="${q.id}"
            class="liquid-pill px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-bold cursor-pointer hover:bg-rose-500/20" style="color: var(--accent-berry);">
            Câu ${idx + 1} (B${q.lesson})
          </button>
        `).join('');
      } else {
        wrongWrap.classList.add('hidden');
      }
    }

    openResultModal();
    if (Number(scale10) >= 7.5) { playSfx('win'); launchConfetti(); }
  }

  function checkPracticeCompletion() {
    if (state.mode !== 'practice' || state.onlyWrong) return;
    const filtered = getFilteredQuestions();
    if (filtered.length < 3) return;
    const allCorrect = filtered.every(q => getQuestionStatus(q).isCorrect);
    const key = (state.quickSubsetIds ? 'quick' : Array.from(state.selectedLessons).sort().join(',')) + '|' + Array.from(state.selectedParts).sort().join(',');
    if (allCorrect && !state.celebratedKeys.has(key)) {
      state.celebratedKeys.add(key);
      document.getElementById('result-emoji').textContent = '🎄';
      document.getElementById('result-title').textContent = 'Giỏi quá!';
      document.getElementById('result-subtitle').textContent =
        `Cậu đã làm đúng hết ${filtered.length} câu đang hiện! Noel này chắc chắn điểm cao ❄️`;
      document.getElementById('result-breakdown').classList.add('hidden');
      document.getElementById('result-wrong-wrap')?.classList.add('hidden');
      openResultModal();
      playSfx('win');
      launchConfetti();
    }
  }

  function openResultModal() {
    const m = document.getElementById('result-modal');
    const card = document.getElementById('result-modal-card');
    scrollLocks.resultModal = true;
    syncLenisScrollLock();
    m.classList.remove('hidden');
    m.classList.add('flex');
    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(m, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'power2.out', clearProps: 'opacity,visibility' });
      if (card) gsap.fromTo(card, { y: 18, scale: 0.93, filter: 'blur(6px)', autoAlpha: 0 }, { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.38, ease: 'back.out(1.3)', clearProps: 'transform,opacity,visibility,filter' });
    }
  }

  function closeResultModal() {
    const m = document.getElementById('result-modal');
    const card = document.getElementById('result-modal-card');
    scrollLocks.resultModal = false;
    syncLenisScrollLock();
    if (hasGsap && !isReducedMotion()) {
      gsap.to(card, { y: 10, scale: 0.94, autoAlpha: 0, duration: 0.18, ease: 'power2.in' });
      gsap.to(m, {
        autoAlpha: 0,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: () => {
          m.classList.add('hidden');
          m.classList.remove('flex');
          gsap.set([m, card], { clearProps: 'transform,opacity,visibility' });
        }
      });
    } else {
      m.classList.add('hidden');
      m.classList.remove('flex');
    }
  }

  function showConfirm(title, message, onOk) {
    const modal = document.getElementById('confirm-modal');
    const card = document.getElementById('confirm-modal-card');
    scrollLocks.confirmModal = true;
    syncLenisScrollLock();
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(modal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, ease: 'power2.out', clearProps: 'opacity,visibility' });
      if (card) gsap.fromTo(card, { y: 14, scale: 0.92, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.28, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility' });
    }

    const hideConfirm = (cb) => {
      okBtn.removeEventListener('click', handleOk);
      cancelBtn.removeEventListener('click', handleCancel);
      scrollLocks.confirmModal = false;
      syncLenisScrollLock();
      if (hasGsap && !isReducedMotion()) {
        gsap.to(card, { y: 8, scale: 0.95, autoAlpha: 0, duration: 0.16, ease: 'power2.in' });
        gsap.to(modal, {
          autoAlpha: 0,
          duration: 0.16,
          ease: 'power2.in',
          onComplete: () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            gsap.set([modal, card], { clearProps: 'transform,opacity,visibility' });
            if (cb) cb();
          }
        });
      } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        if (cb) cb();
      }
    };
    const handleCancel = () => hideConfirm();
    const handleOk = () => hideConfirm(onOk);
    const okBtn = document.getElementById('btn-confirm-ok');
    const cancelBtn = document.getElementById('btn-confirm-cancel');
    okBtn.addEventListener('click', handleOk);
    cancelBtn.addEventListener('click', handleCancel);
  }

  // =========================================================================
  // 11. QUIZ INTERACTION HANDLERS
  // =========================================================================
  function scheduleAutoNext(currentId) {
    if (!settings.autoNext || state.mode === 'exam') return;
    const visible = getFilteredQuestions();
    if (state.layoutMode === 'focus') {
      if (state.focusIndex < visible.length - 1) {
        setTimeout(() => { focusNavDir = 1; state.focusIndex++; renderQuestionsList(); }, 300);
      }
      return;
    }
    const idx = visible.findIndex(q => q.id === currentId);
    const next = visible.slice(idx + 1).find(q => !getQuestionStatus(q).attempted);
    if (next) {
      setTimeout(() => {
        const target = document.getElementById(`card-${next.id}`);
        if (target) smoothScrollToTarget(target, 84);
      }, 220);
    }
  }

  window.__quiz = {
    selectMcq(qId, origOptIdx) {
      state.userAnswers[qId] = { selected: origOptIdx };
      state.lastQuestionId = qId;
      saveProgress();
      const q = QUESTIONS.find(item => item.id === qId);
      if (state.mode === 'practice' && q) {
        const ok = origOptIdx === q.correct;
        justAnsweredFeedback = { qId, ok, optIdx: origOptIdx };
        playSfx(ok ? 'right' : 'wrong');
        triggerHaptic(ok ? 8 : 15);
        if (settings.toast) showIslandToast(ok);
      }
      updateSingleCardDOM(qId);
      justAnsweredFeedback = null;
      scheduleAutoNext(qId);
      checkPracticeCompletion();
    },
    selectTf(qId, itemIdx, boolVal) {
      if (!state.userAnswers[qId]) state.userAnswers[qId] = { sub: {} };
      state.userAnswers[qId].sub[itemIdx] = boolVal;
      state.lastQuestionId = qId;
      saveProgress();
      const q = QUESTIONS.find(item => item.id === qId);
      if (state.mode === 'practice' && q && q.items[itemIdx]) {
        const ok = boolVal === q.items[itemIdx].answer;
        playSfx(ok ? 'right' : 'wrong');
        triggerHaptic(ok ? 8 : 14);
        if (settings.toast) showIslandToast(ok);
      }
      updateSingleCardDOM(qId);
      if (q && getQuestionStatus(q).attempted) scheduleAutoNext(qId);
      checkPracticeCompletion();
    },
    checkShort(qId) {
      const inputEl = document.getElementById(`input-${qId}`);
      if (!inputEl) return;
      const rawVal = inputEl.value.trim();
      if (!rawVal) { inputEl.focus(); return; }
      const q = QUESTIONS.find(item => item.id === qId);
      const norm = rawVal.toLowerCase().replace(/\s+/g, '');
      const isCorrect = q.acceptedAnswers.some(a => a.toLowerCase().replace(/\s+/g, '') === norm);
      state.userAnswers[qId] = { input: rawVal, checked: true, isCorrect };
      state.lastQuestionId = qId;
      saveProgress();
      if (state.mode === 'practice') {
        playSfx(isCorrect ? 'right' : 'wrong');
        triggerHaptic(isCorrect ? 8 : 15);
        if (settings.toast) showIslandToast(isCorrect);
      }
      updateSingleCardDOM(qId);
      scheduleAutoNext(qId);
      checkPracticeCompletion();
    },
    openTreeGift(lessonId) {
      const info = getLessonCompletionMap()[lessonId] || { total: 0, right: 0, unlocked: false };
      const lessonObj = LESSONS.find(l => l.id === lessonId);
      if (!info.unlocked) {
        triggerHaptic(6);
        showIslandToast(false, `🎁 Hoàn thành hết ${lessonObj ? lessonObj.short : 'bài'} (${info.right}/${info.total}) để mở hộp quà nha!`);
        return;
      }
      closeMobileSheet();
      const modal = document.getElementById('gift-modal');
      const card = document.getElementById('gift-modal-card');
      const badge = document.getElementById('gift-modal-badge');
      const title = document.getElementById('gift-modal-title');
      const wishEl = document.getElementById('gift-modal-wish');
      const emojiEl = document.getElementById('gift-modal-emoji');
      if (!modal) return;
      const wishPool = [...ORIGINAL_GREETINGS, ...GIFT_WISHES];
      const wishText = wishPool[(lessonId + Math.floor(Math.random() * wishPool.length)) % wishPool.length];
      if (badge) badge.textContent = `Phần thưởng ${lessonObj ? lessonObj.short : 'Bài ' + lessonId}`;
      if (title) title.textContent = lessonObj ? lessonObj.title : 'Hộp quà Giáng Sinh';
      if (wishEl) wishEl.textContent = wishText;
      scrollLocks.giftModal = true;
      syncLenisScrollLock();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      playSfx('win');
      triggerHaptic(16);
      postAnalytics('gift_open', String(lessonId), `Mở hộp quà ${lessonObj ? lessonObj.short : 'Bài ' + lessonId}`);
      if (hasGsap && !isReducedMotion()) {
        gsap.fromTo(modal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, overwrite: 'auto' });
        if (card) gsap.fromTo(card, { y: 16, scale: 0.9, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.34, ease: 'back.out(1.45)', clearProps: 'transform,opacity,visibility' });
        if (emojiEl) gsap.fromTo(emojiEl, { scale: 0.5, rotation: -14 }, { scale: 1, rotation: 0, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform' });
      }
    },
    toggleLesson(lessonId) {
      state.quickSubsetIds = null;
      if (state.multiLessonMode) {
        if (state.selectedLessons.has(lessonId)) {
          if (state.selectedLessons.size > 1) state.selectedLessons.delete(lessonId);
        } else {
          state.selectedLessons.add(lessonId);
        }
      } else {
        state.selectedLessons = new Set([lessonId]);
      }
      state.focusIndex = 0;
      saveProgress();
      renderStudyWorkspace();
    },
    selectAllLessons() {
      state.quickSubsetIds = null;
      state.selectedLessons = new Set(LESSONS.map(l => l.id));
      state.focusIndex = 0;
      saveProgress();
      renderStudyWorkspace();
    },
    togglePart(partId) {
      if (state.selectedParts.has(partId)) {
        if (state.selectedParts.size > 1) state.selectedParts.delete(partId);
      } else {
        state.selectedParts.add(partId);
      }
      state.focusIndex = 0;
      saveProgress();
      renderStudyWorkspace();
    },
    selectAllParts() {
      state.selectedParts = new Set(PARTS.map(p => p.id));
      state.focusIndex = 0;
      saveProgress();
      renderStudyWorkspace();
    },
    jumpTo(idx, qId) {
      closeMobileSheet();
      if (islandExpanded) setIslandExpanded(false);
      if (qId) {
        state.lastQuestionId = qId;
        saveProgress();
      }
      if (state.layoutMode === 'focus') {
        focusNavDir = idx > state.focusIndex ? 1 : (idx < state.focusIndex ? -1 : 0);
        state.focusIndex = idx;
        renderQuestionsList();
      } else {
        const target = document.getElementById(`card-${qId}`);
        if (target) {
          smoothScrollToTarget(target, 78);
          if (hasGsap && !isReducedMotion()) {
            gsap.fromTo(
              target,
              { scale: 0.985 },
              { scale: 1, duration: 0.42, delay: 0.14, ease: 'liquidSettle', clearProps: 'transform' }
            );
          }
        }
      }
    }
  };

  // =========================================================================
  // 11B. QUICK QUESTION SEARCH + INTERACTIVE DIAGRAM ZOOM LIGHTBOX
  // =========================================================================
  function foldViText(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function openSearchModal() {
    const modal = document.getElementById('search-modal');
    const card = document.getElementById('search-modal-card');
    const input = document.getElementById('search-input');
    if (!modal || !input) return;
    scrollLocks.searchModal = true;
    syncLenisScrollLock();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 40);
    if (hasGsap && !isReducedMotion() && card) {
      gsap.fromTo(card, { y: -12, scale: 0.96, filter: 'blur(5px)', autoAlpha: 0 }, { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.28, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' });
    }
  }

  function closeSearchModal() {
    const modal = document.getElementById('search-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    scrollLocks.searchModal = false;
    syncLenisScrollLock();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function renderSearchResults(rawQuery) {
    const listEl = document.getElementById('search-results');
    const countEl = document.getElementById('search-count');
    const clearBtn = document.getElementById('search-clear-btn');
    if (!listEl) return;
    const qNorm = foldViText(rawQuery.trim());
    if (clearBtn) clearBtn.classList.toggle('hidden', qNorm.length === 0);

    const matches = qNorm
      ? QUESTIONS.filter(q => {
          const lessonObj = LESSONS.find(l => l.id === q.lesson);
          const hay = foldViText([
            q.question,
            q.explanation,
            lessonObj ? lessonObj.title : '',
            lessonObj ? lessonObj.short : '',
            `cau ${q.origNum}`,
            ...(q.options || []),
            ...((q.items || []).map(it => it.text))
          ].join(' '));
          return hay.includes(qNorm);
        })
      : QUESTIONS.slice(0, 12);

    if (countEl) {
      countEl.textContent = qNorm ? `Tìm thấy ${matches.length} câu hỏi` : 'Gợi ý nhanh (gõ từ khóa để tìm trong 105 câu)';
    }

    if (!matches.length) {
      listEl.innerHTML = '<p class="text-xs text-center py-6 opacity-70">Không tìm thấy câu hỏi phù hợp. Thử từ khóa khác nhé!</p>';
      return;
    }

    listEl.innerHTML = matches.slice(0, 30).map(q => {
      const lessonObj = LESSONS.find(l => l.id === q.lesson);
      const partObj = PARTS.find(p => p.id === q.part);
      return `
        <button type="button" data-search-qid="${q.id}"
          class="w-full text-left p-3 rounded-xl bg-black/5 dark:bg-white/[0.06] hover:bg-emerald-500/15 border border-black/10 dark:border-white/10 transition cursor-pointer space-y-1">
          <div class="flex items-center justify-between gap-2 text-[11px] font-bold">
            <span style="color: var(--accent-pine);">${lessonObj ? lessonObj.short : 'Bài ' + q.lesson} · ${partObj ? partObj.short : ''}</span>
            <span class="font-mono-num" style="color: var(--ink-muted);">Câu gốc ${q.origNum}</span>
          </div>
          <p class="text-xs sm:text-sm font-medium line-clamp-2">${escapeHtml(q.question.replace(/<[^>]+>/g, ''))}</p>
        </button>
      `;
    }).join('');
  }

  function initSearchAndDiagramModals() {
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear-btn');
    const searchResults = document.getElementById('search-results');

    document.getElementById('btn-open-search-home')?.addEventListener('click', openSearchModal);
    document.getElementById('btn-open-search-study')?.addEventListener('click', openSearchModal);
    document.getElementById('btn-open-search-island')?.addEventListener('click', () => { setIslandExpanded(false); openSearchModal(); });
    document.getElementById('btn-close-search')?.addEventListener('click', closeSearchModal);
    document.getElementById('search-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'search-modal') closeSearchModal();
    });
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        renderSearchResults('');
        searchInput.focus();
      });
    }
    if (searchResults) {
      searchResults.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-search-qid]');
        if (!btn) return;
        const qId = btn.dataset.searchQid;
        const q = QUESTIONS.find(item => item.id === qId);
        if (!q) return;
        closeSearchModal();
        state.quickSubsetIds = null;
        state.selectedLessons.add(q.lesson);
        state.selectedParts.add(q.part);
        state.onlyWrong = false;
        document.getElementById('toggle-only-wrong').checked = false;
        saveProgress();
        postAnalytics('search_use', qId, `Tìm câu ${q.origNum} (Bài ${q.lesson})`);
        if (state.view !== 'study') enterStudyView();
        else renderStudyWorkspace();
        const filtered = getFilteredQuestions();
        const idx = filtered.findIndex(item => item.id === qId);
        if (idx !== -1) setTimeout(() => window.__quiz.jumpTo(idx, qId), 80);
      });
    }

    // Gift modal close
    const closeGift = () => {
      const m = document.getElementById('gift-modal');
      if (!m || m.classList.contains('hidden')) return;
      scrollLocks.giftModal = false;
      syncLenisScrollLock();
      m.classList.add('hidden');
      m.classList.remove('flex');
    };
    document.getElementById('btn-close-gift')?.addEventListener('click', closeGift);
    document.getElementById('gift-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'gift-modal') closeGift();
    });

    // Diagram Zoom Lightbox
    const lb = document.getElementById('diagram-lightbox');
    const stage = document.getElementById('diagram-stage');
    const zoomLabel = document.getElementById('diagram-zoom-label');
    let dScale = 1, dX = 0, dY = 0;

    const applyDiagramTransform = () => {
      const target = stage?.firstElementChild;
      if (target) target.style.transform = `translate3d(${dX}px, ${dY}px, 0) scale(${dScale})`;
      if (zoomLabel) zoomLabel.textContent = `${Math.round(dScale * 100)}%`;
    };

    const closeDiagram = () => {
      if (!lb || lb.classList.contains('hidden')) return;
      scrollLocks.diagramModal = false;
      syncLenisScrollLock();
      lb.classList.add('hidden');
      lb.classList.remove('flex');
    };

    document.getElementById('questions-container')?.addEventListener('click', (e) => {
      const host = e.target.closest('.diagram-zoom-host');
      if (!host || !lb || !stage) return;
      const svgEl = host.querySelector('svg');
      const imgEl = host.querySelector('img');
      if (!svgEl && !imgEl) return;
      stage.innerHTML = '';
      const clone = (svgEl || imgEl).cloneNode(true);
      clone.style.maxWidth = '100%';
      clone.style.maxHeight = '58dvh';
      clone.style.transition = 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)';
      stage.appendChild(clone);
      dScale = 1; dX = 0; dY = 0;
      applyDiagramTransform();
      scrollLocks.diagramModal = true;
      syncLenisScrollLock();
      lb.classList.remove('hidden');
      lb.classList.add('flex');
      triggerHaptic(8);
    });

    document.getElementById('btn-diagram-zoom-in')?.addEventListener('click', () => {
      dScale = Math.min(2.5, +(dScale + 0.35).toFixed(2));
      applyDiagramTransform();
    });
    document.getElementById('btn-diagram-zoom-out')?.addEventListener('click', () => {
      dScale = Math.max(1, +(dScale - 0.35).toFixed(2));
      if (dScale === 1) { dX = 0; dY = 0; }
      applyDiagramTransform();
    });
    document.getElementById('btn-diagram-zoom-reset')?.addEventListener('click', () => {
      dScale = 1; dX = 0; dY = 0;
      applyDiagramTransform();
    });
    document.getElementById('btn-close-diagram')?.addEventListener('click', closeDiagram);
    lb?.addEventListener('click', (e) => { if (e.target === lb) closeDiagram(); });

    if (stage) {
      let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0, lastTap = 0;
      stage.addEventListener('dblclick', () => {
        dScale = dScale > 1.2 ? 1 : 2;
        if (dScale === 1) { dX = 0; dY = 0; }
        applyDiagramTransform();
      });
      stage.addEventListener('pointerdown', (e) => {
        const now = Date.now();
        if (now - lastTap < 280) {
          dScale = dScale > 1.2 ? 1 : 2;
          if (dScale === 1) { dX = 0; dY = 0; }
          applyDiagramTransform();
          lastTap = 0;
          return;
        }
        lastTap = now;
        if (dScale <= 1) return;
        dragging = true;
        startX = e.clientX; startY = e.clientY;
        origX = dX; origY = dY;
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dX = origX + (e.clientX - startX);
        dY = origY + (e.clientY - startY);
        applyDiagramTransform();
      });
      const stopDrag = () => { dragging = false; };
      stage.addEventListener('pointerup', stopDrag);
      stage.addEventListener('pointercancel', stopDrag);
    }

    // Result modal clickable wrong-question jump chips
    document.getElementById('result-wrong-list')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-result-jump-idx]');
      if (!chip) return;
      const idx = Number(chip.dataset.resultJumpIdx);
      const qId = chip.dataset.resultJumpId;
      closeResultModal();
      setTimeout(() => window.__quiz.jumpTo(idx, qId), 80);
    });

    initSetupModal();
    initOnboardingModal();
  }

  // =========================================================================
  // 11B-2. FIRST-DEVICE ONBOARDING GUIDE MODAL
  // =========================================================================
  function isOnboardingDismissed() {
    try {
      return localStorage.getItem(ONBOARDING_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  }

  function openOnboardingModal(fromSettings) {
    const modal = document.getElementById('onboarding-modal');
    const card = document.getElementById('onboarding-modal-card');
    const neverChk = document.getElementById('chk-onboarding-never');
    if (!modal) return;
    if (neverChk) {
      neverChk.checked = fromSettings ? isOnboardingDismissed() : false;
    }
    scrollLocks.onboardingModal = true;
    syncLenisScrollLock();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(modal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, overwrite: 'auto' });
      if (card) {
        gsap.fromTo(
          card,
          { y: 18, scale: 0.94, filter: 'blur(6px)', autoAlpha: 0 },
          { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
        );
      }
    }
  }

  function closeOnboardingModal() {
    const modal = document.getElementById('onboarding-modal');
    const card = document.getElementById('onboarding-modal-card');
    const neverChk = document.getElementById('chk-onboarding-never');
    if (neverChk) {
      try {
        if (neverChk.checked) localStorage.setItem(ONBOARDING_DISMISSED_KEY, '1');
        else localStorage.removeItem(ONBOARDING_DISMISSED_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    if (!modal || modal.classList.contains('hidden')) return;
    scrollLocks.onboardingModal = false;
    syncLenisScrollLock();
    if (hasGsap && !isReducedMotion() && card) {
      gsap.to(card, { y: 10, scale: 0.95, filter: 'blur(4px)', autoAlpha: 0, duration: 0.18, ease: 'power2.in' });
      gsap.to(modal, {
        autoAlpha: 0,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: () => {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          gsap.set([modal, card], { clearProps: 'transform,opacity,visibility,filter' });
        }
      });
    } else {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  function initOnboardingModal() {
    const modal = document.getElementById('onboarding-modal');
    if (!modal) return;
    document.getElementById('btn-close-onboarding')?.addEventListener('click', closeOnboardingModal);
    document.getElementById('btn-start-onboarding')?.addEventListener('click', closeOnboardingModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeOnboardingModal();
    });
    document.getElementById('btn-open-onboarding-settings')?.addEventListener('click', () => {
      setIslandExpanded(false);
      openOnboardingModal(true);
    });
  }

  // =========================================================================
  // 11C. UNIFIED STUDY & EXAM SETUP MODAL -> AUTO MINIMALIST FOCUS
  // =========================================================================
  const setupDraft = {
    mode: 'practice',
    lessons: new Set(LESSONS.map(l => l.id)),
    parts: new Set(PARTS.map(p => p.id)),
    duration: 30,
    shuffleQ: false,
    shuffleOpt: false,
    onlyWrong: false
  };

  function getSetupMatchingCount() {
    return QUESTIONS.filter(q => {
      if (!setupDraft.lessons.has(q.lesson)) return false;
      if (!setupDraft.parts.has(q.part)) return false;
      if (setupDraft.mode === 'practice' && setupDraft.onlyWrong) {
        const st = getQuestionStatus(q);
        return st.hasWrong;
      }
      return true;
    }).length;
  }

  function renderSetupModal() {
    const isExam = setupDraft.mode === 'exam';
    const pBtn = document.getElementById('setup-mode-practice');
    const eBtn = document.getElementById('setup-mode-exam');
    const ind = document.getElementById('setup-mode-indicator');
    if (pBtn && eBtn) {
      pBtn.className = `relative z-10 py-2 px-3 rounded-lg transition-colors cursor-pointer ${!isExam ? 'text-white' : ''}`;
      eBtn.className = `relative z-10 py-2 px-3 rounded-lg transition-colors cursor-pointer ${isExam ? 'text-white' : ''}`;
    }
    if (ind) {
      ind.className = `sliding-seg-indicator ${isExam ? 'bg-amber-600' : 'bg-emerald-600'}`;
      if (hasGsap) gsap.to(ind, { xPercent: isExam ? 100 : 0, duration: isReducedMotion() ? 0 : 0.22, ease: 'liquidSettle', overwrite: 'auto' });
    }

    const durRow = document.getElementById('setup-exam-duration-row');
    const wrongWrap = document.getElementById('setup-wrong-only-wrap');
    if (durRow) durRow.classList.toggle('hidden', !isExam);
    if (wrongWrap) wrongWrap.classList.toggle('hidden', isExam);

    const lessonsEl = document.getElementById('setup-lesson-chips');
    if (lessonsEl) {
      lessonsEl.innerHTML = LESSONS.map(l => {
        const active = setupDraft.lessons.has(l.id);
        const count = QUESTIONS.filter(q => q.lesson === l.id).length;
        return `<button type="button" data-setup-lesson="${l.id}" class="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          active ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'liquid-pill'
        }">${l.short} <span class="opacity-75 font-mono-num">(${count})</span></button>`;
      }).join('');
    }

    const partsEl = document.getElementById('setup-part-chips');
    if (partsEl) {
      partsEl.innerHTML = PARTS.map(p => {
        const active = setupDraft.parts.has(p.id);
        const count = QUESTIONS.filter(q => setupDraft.lessons.has(q.lesson) && q.part === p.id).length;
        return `<button type="button" data-setup-part="${p.id}" class="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          active ? 'bg-amber-600 text-white border-amber-600 shadow-sm' : 'liquid-pill'
        }">${p.short} <span class="opacity-75 font-mono-num">(${count})</span></button>`;
      }).join('');
    }

    document.querySelectorAll('[data-setup-mins]').forEach(btn => {
      const m = Number(btn.dataset.setupMins);
      const active = m === setupDraft.duration;
      btn.className = `min-h-[40px] rounded-xl text-xs font-mono-num font-bold border transition cursor-pointer ${
        active ? 'bg-rose-600 text-white border-rose-600 shadow-sm' : 'liquid-pill'
      }`;
    });

    const sqEl = document.getElementById('setup-shuffle-q');
    const soEl = document.getElementById('setup-shuffle-opt');
    const owEl = document.getElementById('setup-only-wrong');
    if (sqEl) sqEl.checked = setupDraft.shuffleQ;
    if (soEl) soEl.checked = setupDraft.shuffleOpt;
    if (owEl) owEl.checked = setupDraft.onlyWrong;

    const matchCount = getSetupMatchingCount();
    const previewEl = document.getElementById('setup-count-preview');
    const hintEl = document.getElementById('setup-mode-hint');
    const confirmBtn = document.getElementById('btn-confirm-setup');
    if (hintEl) {
      hintEl.textContent = isExam
        ? 'Thi thử: ẩn đáp án & giải thích cho tới khi cậu bấm Nộp bài.'
        : 'Luyện tập: xem đáp án & giải thích ngay trên màn hình Focus.';
    }
    if (previewEl) {
      previewEl.textContent = matchCount > 0
        ? `Tổng: ${matchCount} câu`
        : (setupDraft.onlyWrong ? 'Chưa có câu sai nào' : 'Chưa có câu phù hợp');
      previewEl.style.color = matchCount > 0 ? 'var(--accent-pine)' : 'var(--accent-berry)';
    }
    if (confirmBtn) {
      confirmBtn.disabled = matchCount === 0;
      confirmBtn.className = `btn-cta-shine min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-white text-xs sm:text-sm font-bold shadow-lg cursor-pointer whitespace-nowrap transition ${
        isExam ? 'bg-gradient-to-r from-rose-600 to-red-600' : 'bg-gradient-to-r from-emerald-600 to-teal-600'
      }${matchCount === 0 ? ' opacity-45 cursor-not-allowed' : ''}`;
      confirmBtn.textContent = isExam ? '⏱️ Bắt đầu Thi thử →' : '✨ Vào Luyện tập →';
    }
  }

  function openSetupModal(initialMode) {
    setupDraft.mode = initialMode || state.mode || 'practice';
    setupDraft.lessons = new Set(state.selectedLessons.size ? state.selectedLessons : LESSONS.map(l => l.id));
    setupDraft.parts = new Set(state.selectedParts.size ? state.selectedParts : PARTS.map(p => p.id));
    setupDraft.shuffleQ = Boolean(state.shuffleQuestions);
    setupDraft.shuffleOpt = Boolean(state.shuffleOptions);
    setupDraft.onlyWrong = setupDraft.mode === 'practice' ? Boolean(state.onlyWrong) : false;
    setupDraft.duration = Number(document.getElementById('exam-duration-select')?.value) || 30;
    renderSetupModal();

    const modal = document.getElementById('setup-modal');
    const card = document.getElementById('setup-modal-card');
    if (!modal) return;
    scrollLocks.setupModal = true;
    syncLenisScrollLock();
    modal.style.pointerEvents = '';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (hasGsap && !isReducedMotion()) {
      gsap.fromTo(modal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, overwrite: 'auto' });
      if (card) {
        gsap.fromTo(
          card,
          { y: 18, scale: 0.94, filter: 'blur(6px)', autoAlpha: 0 },
          { y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.34, ease: 'liquidSettle', clearProps: 'transform,opacity,visibility,filter' }
        );
      }
    }
  }

  function closeSetupModal() {
    const modal = document.getElementById('setup-modal');
    const card = document.getElementById('setup-modal-card');
    if (!modal || modal.classList.contains('hidden')) return;
    scrollLocks.setupModal = false;
    syncLenisScrollLock();
    modal.style.pointerEvents = 'none';
    if (hasGsap && !isReducedMotion() && card) {
      gsap.to(card, { y: 10, scale: 0.95, filter: 'blur(4px)', autoAlpha: 0, duration: 0.18, ease: 'power2.in' });
      gsap.to(modal, {
        autoAlpha: 0,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: () => {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          modal.style.pointerEvents = '';
          gsap.set([modal, card], { clearProps: 'transform,opacity,visibility,filter' });
        }
      });
    } else {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.style.pointerEvents = '';
    }
  }

  function initSetupModal() {
    const modal = document.getElementById('setup-modal');
    if (!modal) return;
    document.getElementById('btn-close-setup')?.addEventListener('click', closeSetupModal);
    document.getElementById('btn-cancel-setup')?.addEventListener('click', closeSetupModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeSetupModal(); });

    document.getElementById('setup-mode-practice')?.addEventListener('click', () => {
      setupDraft.mode = 'practice';
      renderSetupModal();
    });
    document.getElementById('setup-mode-exam')?.addEventListener('click', () => {
      setupDraft.mode = 'exam';
      renderSetupModal();
    });

    document.getElementById('setup-select-all-lessons')?.addEventListener('click', () => {
      setupDraft.lessons = new Set(LESSONS.map(l => l.id));
      renderSetupModal();
    });
    document.getElementById('setup-lesson-chips')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-setup-lesson]');
      if (!btn) return;
      const lid = Number(btn.dataset.setupLesson);
      if (setupDraft.lessons.has(lid)) {
        if (setupDraft.lessons.size > 1) setupDraft.lessons.delete(lid);
      } else {
        setupDraft.lessons.add(lid);
      }
      renderSetupModal();
    });
    document.getElementById('setup-part-chips')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-setup-part]');
      if (!btn) return;
      const pid = Number(btn.dataset.setupPart);
      if (setupDraft.parts.has(pid)) {
        if (setupDraft.parts.size > 1) setupDraft.parts.delete(pid);
      } else {
        setupDraft.parts.add(pid);
      }
      renderSetupModal();
    });
    document.getElementById('setup-duration-chips')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-setup-mins]');
      if (!btn) return;
      setupDraft.duration = Number(btn.dataset.setupMins) || 30;
      renderSetupModal();
    });

    document.getElementById('setup-shuffle-q')?.addEventListener('change', (e) => { setupDraft.shuffleQ = e.target.checked; });
    document.getElementById('setup-shuffle-opt')?.addEventListener('change', (e) => { setupDraft.shuffleOpt = e.target.checked; });
    document.getElementById('setup-only-wrong')?.addEventListener('change', (e) => {
      setupDraft.onlyWrong = e.target.checked;
      renderSetupModal();
    });

    document.getElementById('btn-confirm-setup')?.addEventListener('click', () => {
      if (getSetupMatchingCount() === 0) return;
      closeSetupModal();
      state.quickSubsetIds = null;
      state.selectedLessons = new Set(setupDraft.lessons);
      state.multiLessonMode = state.selectedLessons.size > 1;
      state.selectedParts = new Set(setupDraft.parts);
      state.shuffleQuestions = setupDraft.shuffleQ;
      state.shuffleOptions = setupDraft.shuffleOpt;
      state.onlyWrong = setupDraft.mode === 'practice' ? setupDraft.onlyWrong : false;
      state.layoutMode = 'focus';
      state.focusIndex = 0;

      const durSel = document.getElementById('exam-duration-select');
      if (durSel) durSel.value = String(setupDraft.duration);
      const chkMulti = document.getElementById('chk-multi-lesson');
      if (chkMulti) chkMulti.checked = state.multiLessonMode;
      const togSq = document.getElementById('toggle-shuffle-q');
      const togSo = document.getElementById('toggle-shuffle-opt');
      const togOw = document.getElementById('toggle-only-wrong');
      if (togSq) togSq.checked = state.shuffleQuestions;
      if (togSo) togSo.checked = state.shuffleOptions;
      if (togOw) togOw.checked = state.onlyWrong;

      buildOrders();
      saveProgress();
      setMode(setupDraft.mode);
      if (setupDraft.mode === 'exam') {
        postAnalytics('exam_start', '', `Thi thử ${getSetupMatchingCount()} câu (${setupDraft.duration}p)`);
      } else {
        postAnalytics('study_open', 'setup', `Luyện tập Focus (${getSetupMatchingCount()} câu)`);
      }
      enterStudyView();
    });
  }

  // =========================================================================
  // 12. MOBILE DRAWER, PASSIVE SCROLL & SHORTCUTS
  // =========================================================================
  function openMobileSheet() {
    updateAllStatsUI();
    const bd = document.getElementById('mobile-sheet-backdrop');
    const sh = document.getElementById('mobile-sheet');
    scrollLocks.mobileSheet = true;
    syncLenisScrollLock();
    document.body.classList.add('ios-sheet-open');
    bd.classList.add('open');
    sh.classList.add('open');
    if (hasGsap) {
      const dur = isReducedMotion() ? 0 : 0.28;
      gsap.to(bd, { autoAlpha: 1, duration: dur * 0.8, ease: 'power2.out', overwrite: 'auto' });
      gsap.fromTo(sh, { yPercent: 105, autoAlpha: 1 }, { yPercent: 0, y: 0, autoAlpha: 1, duration: dur, ease: 'liquidSettle', overwrite: 'auto' });
    }
  }

  function closeMobileSheet() {
    const bd = document.getElementById('mobile-sheet-backdrop');
    const sh = document.getElementById('mobile-sheet');
    scrollLocks.mobileSheet = false;
    syncLenisScrollLock();
    document.body.classList.remove('ios-sheet-open');
    bd.classList.remove('open');
    sh.classList.remove('open');
    if (hasGsap) {
      const dur = isReducedMotion() ? 0 : 0.24;
      gsap.to(bd, { autoAlpha: 0, duration: dur, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(sh, { yPercent: 110, y: 0, autoAlpha: 0, duration: dur, ease: 'power2.in', overwrite: 'auto' });
    }
  }

  function initWorkspaceControls() {
    document.getElementById('btn-back-home').addEventListener('click', () => {
      if (state.mode === 'exam' && !state.examSubmitted) {
        showConfirm('Thoát chế độ Thi thử?', 'Đồng hồ thi thử đang chạy, quay về trang chủ sẽ dừng bài thi này.', navigateHome);
      } else {
        navigateHome();
      }
    });

    document.getElementById('mode-btn-practice').addEventListener('click', () => setMode('practice'));
    document.getElementById('mode-btn-exam').addEventListener('click', () => openSetupModal('exam'));

    syncLayoutBtnsUI();

    document.getElementById('view-btn-list').addEventListener('click', () => {
      state.layoutMode = 'list'; saveProgress(); syncLayoutBtnsUI(); renderQuestionsList();
    });
    document.getElementById('view-btn-focus').addEventListener('click', () => {
      state.layoutMode = 'focus'; saveProgress(); syncLayoutBtnsUI(); renderQuestionsList();
    });

    const goFocusPrev = () => {
      if (state.focusIndex > 0) { focusNavDir = -1; state.focusIndex--; renderQuestionsList(); }
    };
    const goFocusNext = () => {
      const len = getFilteredQuestions().length;
      if (state.focusIndex < len - 1) { focusNavDir = 1; state.focusIndex++; renderQuestionsList(); }
    };

    document.getElementById('btn-focus-prev').addEventListener('click', goFocusPrev);
    document.getElementById('btn-focus-next').addEventListener('click', goFocusNext);

    document.getElementById('chk-multi-lesson').checked = state.multiLessonMode;
    document.getElementById('chk-multi-lesson').addEventListener('change', (e) => {
      state.multiLessonMode = e.target.checked; saveProgress(); renderLessonPills();
    });

    document.getElementById('toggle-shuffle-q').addEventListener('change', (e) => {
      state.shuffleQuestions = e.target.checked; buildOrders(); renderQuestionsList();
    });
    document.getElementById('toggle-shuffle-opt').addEventListener('change', (e) => {
      state.shuffleOptions = e.target.checked; buildOrders(); renderQuestionsList();
    });
    document.getElementById('toggle-explain').addEventListener('change', (e) => {
      state.showExplanation = e.target.checked; renderQuestionsList();
    });
    document.getElementById('toggle-only-wrong').addEventListener('change', (e) => {
      state.onlyWrong = e.target.checked; state.focusIndex = 0; renderQuestionsList();
    });

    document.getElementById('btn-reshuffle-now').addEventListener('click', () => {
      state.shuffleQuestions = true;
      state.shuffleOptions = true;
      document.getElementById('toggle-shuffle-q').checked = true;
      document.getElementById('toggle-shuffle-opt').checked = true;
      buildOrders();
      renderQuestionsList();
      showIslandToast(true, '🔀 Đã xáo trộn đề & đáp án');
    });

    document.getElementById('btn-reset-lesson')?.addEventListener('click', () => {
      const currentFiltered = getFilteredQuestions();
      if (!currentFiltered.length) return;
      showConfirm(`Làm lại ${currentFiltered.length} câu đang chọn?`, 'Chỉ đáp án của các câu đang lọc hiện tại được xóa, các bài khác vẫn giữ nguyên.', () => {
        currentFiltered.forEach(q => { delete state.userAnswers[q.id]; });
        state.examSubmitted = false;
        state.celebratedKeys.clear();
        saveProgress();
        renderStudyWorkspace();
        smoothScrollToTarget(0);
        showIslandToast(true, '↺ Đã làm mới phần đang chọn');
      });
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      showConfirm('Đặt lại toàn bộ bài làm?', 'Tất cả đáp án cậu đã chọn ở cả 6 bài sẽ được xóa để làm lại từ đầu nha.', () => {
        state.userAnswers = {};
        state.lastQuestionId = null;
        state.examSubmitted = false;
        state.onlyWrong = false;
        state.celebratedKeys.clear();
        document.getElementById('toggle-only-wrong').checked = false;
        saveProgress();
        buildOrders();
        if (state.mode === 'exam') startExamTimer();
        renderStudyWorkspace();
        smoothScrollToTarget(0);
      });
    });

    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      state.quickSubsetIds = null;
      state.selectedLessons = new Set(LESSONS.map(l => l.id));
      state.selectedParts = new Set(PARTS.map(p => p.id));
      state.onlyWrong = false;
      document.getElementById('toggle-only-wrong').checked = false;
      saveProgress();
      renderStudyWorkspace();
    });

    const promptSubmitExam = () => {
      showConfirm('Nộp bài thi thử?', 'Hệ thống sẽ chấm điểm và hiện giải thích cho từng câu.', submitExam);
    };
    document.getElementById('btn-submit-exam').addEventListener('click', promptSubmitExam);
    document.getElementById('btn-focus-submit-exam')?.addEventListener('click', promptSubmitExam);
    document.getElementById('questions-container').addEventListener('click', (e) => {
      if (e.target.closest('#btn-list-submit-exam')) promptSubmitExam();
    });
    document.getElementById('exam-duration-select').addEventListener('change', () => {
      if (state.mode === 'exam' && !state.examSubmitted) startExamTimer();
    });

    document.getElementById('btn-close-result').addEventListener('click', closeResultModal);

    document.getElementById('btn-mobile-drawer').addEventListener('click', openMobileSheet);
    document.getElementById('btn-close-mobile-sheet').addEventListener('click', closeMobileSheet);
    document.getElementById('mobile-sheet-backdrop').addEventListener('click', closeMobileSheet);

    // Mobile sheet handle & top-scroll drag-to-dismiss
    const mobileSheetEl = document.getElementById('mobile-sheet');
    const mobileSheetHandle = document.getElementById('mobile-sheet-handle');
    if (mobileSheetEl) {
      let sheetStartY = 0;
      let sheetDragY = 0;
      const beginSheetDrag = (e, fromHandle) => {
        if (fromHandle || mobileSheetEl.scrollTop <= 0) {
          sheetStartY = e.touches[0].clientY;
          sheetDragY = 0;
        } else {
          sheetStartY = 0;
        }
      };
      if (mobileSheetHandle) {
        mobileSheetHandle.addEventListener('touchstart', (e) => beginSheetDrag(e, true), { passive: true });
      }
      mobileSheetEl.addEventListener('touchstart', (e) => beginSheetDrag(e, false), { passive: true });
      mobileSheetEl.addEventListener('touchmove', (e) => {
        if (!sheetStartY || !scrollLocks.mobileSheet) return;
        const dy = e.touches[0].clientY - sheetStartY;
        if (dy > 0) {
          sheetDragY = dy;
          if (hasGsap) gsap.set(mobileSheetEl, { y: Math.min(dy * 0.72, 240) });
        }
      }, { passive: true });
      mobileSheetEl.addEventListener('touchend', () => {
        if (!sheetStartY) return;
        sheetStartY = 0;
        if (sheetDragY > 70) {
          closeMobileSheet();
        } else if (hasGsap && sheetDragY > 0) {
          gsap.to(mobileSheetEl, { y: 0, duration: 0.24, ease: 'liquidSettle' });
        }
        sheetDragY = 0;
      }, { passive: true });
    }

    const btnTop = document.getElementById('btn-scroll-top');
    const scrollRing = document.getElementById('scroll-progress-ring');
    const heroPanel = document.getElementById('home-hero-panel');
    const ringCircumference = 122.52;
    let btnTopShown = false;

    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const refreshMaxScroll = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(refreshMaxScroll);
      ro.observe(document.documentElement);
    }
    window.addEventListener('resize', refreshMaxScroll, { passive: true });

    const updateScrollBtnAndRing = (currentY, lenisProgress) => {
      const y = typeof currentY === 'number' ? currentY : window.scrollY;
      const show = y > 320;
      if (show !== btnTopShown) {
        btnTopShown = show;
        btnTop.classList.toggle('pointer-events-none', !show);
        if (hasGsap && !isReducedMotion()) {
          gsap.to(btnTop, {
            autoAlpha: show ? 1 : 0,
            scale: show ? 1 : 0.85,
            duration: 0.22,
            ease: 'liquidSettle',
            overwrite: 'auto'
          });
        } else {
          btnTop.classList.toggle('opacity-0', !show);
        }
      }
      const progress = typeof lenisProgress === 'number'
        ? Math.min(1, Math.max(0, lenisProgress))
        : Math.min(1, Math.max(0, y / cachedMaxScroll));
      if (scrollRing) {
        scrollRing.style.strokeDashoffset = (ringCircumference * (1 - progress)).toFixed(2);
      }

      // Mobile rim glint follows scroll smoothly
      document.documentElement.style.setProperty('--glint-pos', `${(16 + progress * 68).toFixed(1)}%`);

      // Subtle Hero Scroll Sink on Home
      if (heroPanel && state.view === 'home' && !isReducedMotion()) {
        const sink = Math.min(1, Math.max(0, y / 340));
        const sc = 1 - sink * 0.032;
        const op = 1 - sink * 0.14;
        heroPanel.style.transform = sink > 0.01 ? `scale(${sc.toFixed(4)})` : '';
        heroPanel.style.opacity = sink > 0.01 ? op.toFixed(3) : '';
      }
    };

    if (lenis) {
      lenis.on('scroll', ({ scroll, progress }) => updateScrollBtnAndRing(scroll, progress));
    } else {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          updateScrollBtnAndRing(window.scrollY);
          ticking = false;
        });
      }, { passive: true });
    }
    btnTop.addEventListener('click', () => smoothScrollToTarget(0));

    document.addEventListener('keydown', (e) => {
      // Quick Search shortcut (Ctrl+K / Cmd+K / '/')
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName))) {
        e.preventDefault();
        openSearchModal();
        return;
      }

      if (e.key === 'Escape') {
        if (scrollLocks.confirmModal) { document.getElementById('btn-confirm-cancel')?.click(); return; }
        if (scrollLocks.onboardingModal) { closeOnboardingModal(); return; }
        if (scrollLocks.diagramModal) { document.getElementById('btn-close-diagram')?.click(); return; }
        if (scrollLocks.setupModal) { closeSetupModal(); return; }
        if (scrollLocks.searchModal) { closeSearchModal(); return; }
        if (scrollLocks.giftModal) { document.getElementById('btn-close-gift')?.click(); return; }
        if (scrollLocks.todayModal) { closeTodayModal(); return; }
        if (scrollLocks.resultModal) { closeResultModal(); return; }
        if (scrollLocks.mobileSheet) { closeMobileSheet(); return; }
        if (islandExpanded) { setIslandExpanded(false); return; }
      }
      if (!settings.shortcuts || state.view !== 'study') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

      const list = getFilteredQuestions();
      if (!list.length) return;

      if (state.layoutMode === 'focus') {
        if (e.key === 'ArrowRight' && state.focusIndex < list.length - 1) { focusNavDir = 1; state.focusIndex++; renderQuestionsList(); return; }
        if (e.key === 'ArrowLeft' && state.focusIndex > 0) { focusNavDir = -1; state.focusIndex--; renderQuestionsList(); return; }
      }

      const active = state.layoutMode === 'focus'
        ? list[state.focusIndex]
        : list.find(q => (document.getElementById(`card-${q.id}`)?.getBoundingClientRect().top ?? -999) >= 40);
      if (!active) return;

      const k = e.key.toLowerCase();
      if (['a', 'b', 'c', 'd'].includes(k) && active.part === 1) {
        const idx = { a: 0, b: 1, c: 2, d: 3 }[k];
        const order = state.optionOrders[active.id] || [0, 1, 2, 3];
        window.__quiz.selectMcq(active.id, order[idx]);
        e.preventDefault();
      }
    });

    let sx = 0, sy = 0, swipingCard = null, swipingBack = null;
    const qc = document.getElementById('questions-container');
    qc.addEventListener('touchstart', (e) => {
      if (!settings.swipe) return;
      sx = e.changedTouches[0].clientX;
      sy = e.changedTouches[0].clientY;
      swipingCard = state.layoutMode === 'focus' ? qc.querySelector('.question-card') : null;
      swipingBack = state.layoutMode === 'focus' ? qc.querySelector('.focus-depth-back') : null;
    }, { passive: true });
    qc.addEventListener('touchmove', (e) => {
      if (!settings.swipe || state.layoutMode !== 'focus' || !swipingCard || !hasGsap || isReducedMotion()) return;
      const dx = e.touches[0].clientX - sx;
      const dy = e.touches[0].clientY - sy;
      if (Math.abs(dx) > Math.abs(dy) * 1.25 && Math.abs(dx) > 12) {
        const clamped = Math.max(-90, Math.min(90, dx * 0.36));
        gsap.set(swipingCard, { x: clamped, rotation: Math.max(-2.6, Math.min(2.6, dx * 0.017)) });
        if (swipingBack) {
          gsap.set(swipingBack, { scale: Math.min(0.995, 0.975 + Math.abs(dx) * 0.00018), x: -clamped * 0.14 });
        }
      }
    }, { passive: true });
    qc.addEventListener('touchend', (e) => {
      if (!settings.swipe) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      const cardRef = swipingCard;
      const backRef = swipingBack;
      swipingCard = null;
      swipingBack = null;
      if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.25) {
        if (cardRef && hasGsap && !isReducedMotion()) {
          gsap.to(cardRef, { x: 0, rotation: 0, duration: 0.24, ease: 'liquidSettle', clearProps: 'transform' });
        }
        if (backRef && hasGsap && !isReducedMotion()) {
          gsap.to(backRef, { x: 0, scale: 0.975, duration: 0.24, ease: 'liquidSettle', clearProps: 'transform' });
        }
        return;
      }
      const list = getFilteredQuestions();
      if (!list.length) return;
      if (state.layoutMode === 'focus') {
        if (dx < 0 && state.focusIndex < list.length - 1) { focusNavDir = 1; state.focusIndex++; triggerHaptic(6); renderQuestionsList(); }
        else if (dx > 0 && state.focusIndex > 0) { focusNavDir = -1; state.focusIndex--; triggerHaptic(6); renderQuestionsList(); }
        else {
          if (cardRef && hasGsap && !isReducedMotion()) {
            gsap.to(cardRef, { x: 0, rotation: 0, duration: 0.24, ease: 'liquidSettle', clearProps: 'transform' });
          }
          if (backRef && hasGsap && !isReducedMotion()) {
            gsap.to(backRef, { x: 0, scale: 0.975, duration: 0.24, ease: 'liquidSettle', clearProps: 'transform' });
          }
        }
      }
    }, { passive: true });
  }

  // =========================================================================
  // 13. BOOTSTRAP
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    buildOrders();
    initFpsGovernor();
    initAmbientGsap();
    initAuroraBackdrop();
    initLenis();
    initSnowCanvas();
    init3DMountainsParallax();
    initSantaAndGifts();
    initFairyLights();
    initGlassSurfaceEngine();
    initGlassAndTouchMotion();
    initSettingsHandlers();
    initMusicPlayer();
    initIslandInteractions();
    initStudyTimerControls();
    initSearchAndDiagramModals();
    initHomeAtmosphere();
    initWorkspaceControls();
    renderHomeBento();
    playHomeEntrance();
    syncIslandSummary();
    scheduleGlassScan();

    if (!isOnboardingDismissed()) {
      setTimeout(() => openOnboardingModal(false), 380);
    }

    // Log anonymous Today Visit & refresh counter
    try {
      if (!sessionStorage.getItem('sinh12_visit_logged')) {
        sessionStorage.setItem('sinh12_visit_logged', '1');
        postAnalytics('visit', '', 'Ghé thăm Đề đóm Giáng Sinh');
      } else {
        fetchTodayAnalyticsSummary(false);
      }
    } catch {
      fetchTodayAnalyticsSummary(false);
    }
  });
})();
