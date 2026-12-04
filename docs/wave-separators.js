const waveSeparators = Array.from(document.querySelectorAll("[data-wave]"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (waveSeparators.length) {
  const VIEWBOX_WIDTH = 1200;
  const CENTER_Y = 24;
  const SEGMENTS = 20;
  const STEP_X = VIEWBOX_WIDTH / SEGMENTS;
  const CTRL_DX = STEP_X / 3;
  const TAPER = 0.22;
  const TAU = Math.PI * 2;
  const ys = new Float64Array(SEGMENTS + 1);

  const envelope = (u) => {
    if (u <= 0 || u >= 1) return 0;
    if (u < TAPER) return 0.5 * (1 - Math.cos((Math.PI * u) / TAPER));
    if (u > 1 - TAPER) return 0.5 * (1 - Math.cos((Math.PI * (1 - u)) / TAPER));
    return 1;
  };

  const buildWavePath = (t, cfg) => {
    for (let i = 0; i <= SEGMENTS; i += 1) {
      const u = i / SEGMENTS;
      const env = envelope(u);
      if (env === 0) {
        ys[i] = CENTER_Y;
        continue;
      }

      const breath = 0.9 + 0.1 * Math.sin(t * cfg.breathRate + cfg.breathPhase);
      const wave =
        6.4 * Math.sin(TAU * cfg.k1 * u - t * cfg.w1 + cfg.p1) +
        3.3 * Math.sin(TAU * cfg.k2 * u - t * cfg.w2 + cfg.p2) +
        2.4 * Math.sin(TAU * cfg.k3 * u - t * cfg.w3 + cfg.p3);

      ys[i] = CENTER_Y + env * breath * wave;
    }

    let d = `M0 ${CENTER_Y}`;
    for (let i = 0; i < SEGMENTS; i += 1) {
      const x1 = (i + 1) * STEP_X;
      const y1 = ys[i + 1];
      const nextSlope = i + 1 < SEGMENTS ? (ys[i + 2] - ys[i]) / 6 : 0;
      const c2x = x1 - CTRL_DX;
      const c2y = (y1 - nextSlope).toFixed(2);
      const endY = i + 1 === SEGMENTS ? String(CENTER_Y) : y1.toFixed(2);

      if (i === 0) {
        d += ` C${CTRL_DX} ${CENTER_Y} ${c2x} ${c2y} ${x1} ${endY}`;
      } else {
        d += ` S${c2x} ${c2y} ${x1} ${endY}`;
      }
    }

    return d;
  };

  const waves = waveSeparators
    .map((separator, index) => {
      const path = separator.querySelector(".section-wave__path");
      if (!path) return null;

      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";

      const direction = index % 2 === 0 ? 1 : -1;
      const seed = index * 1.93;

      return {
        separator,
        path,
        visible: true,
        cfg: {
          k1: 1.25 + (index % 3) * 0.18,
          k2: 2.15 + ((index + 1) % 3) * 0.22,
          k3: 0.72 + (index % 2) * 0.16,
          w1: 0.85 * direction,
          w2: 1.24 * direction,
          w3: -0.47 * direction,
          p1: seed + 0.4,
          p2: seed * 1.618 + 1.7,
          p3: seed * 0.79 + 2.9,
          breathRate: 0.29,
          breathPhase: index * 1.15,
        },
      };
    })
    .filter(Boolean);

  let rafId = 0;
  const originTime = performance.now();

  const renderAt = (elapsedSeconds, forceAll = false) => {
    for (const wave of waves) {
      if (!forceAll && !wave.visible) continue;
      wave.path.setAttribute("d", buildWavePath(elapsedSeconds, wave.cfg));
    }
  };

  const tick = (now) => {
    rafId = 0;
    if (reducedMotion.matches || document.hidden) return;
    if (!waves.some((wave) => wave.visible)) return;

    renderAt((now - originTime) / 1000);
    rafId = window.requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (rafId || reducedMotion.matches || document.hidden) return;
    if (!waves.some((wave) => wave.visible)) return;
    rafId = window.requestAnimationFrame(tick);
  };

  const stopLoop = () => {
    if (!rafId) return;
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  };

  renderAt(0, true);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const wave = waves.find((item) => item.separator === entry.target);
          if (wave) wave.visible = entry.isIntersecting;
        }
        startLoop();
      },
      { rootMargin: "240px 0px 240px 0px", threshold: 0 }
    );

    for (const wave of waves) {
      observer.observe(wave.separator);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) stopLoop();
    else startLoop();
  });

  startLoop();
}
