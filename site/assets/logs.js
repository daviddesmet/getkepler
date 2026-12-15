/* global IntersectionObserver, clearInterval, document, icon, matchMedia, navigator, setInterval, showCapture */
globalThis.setupLogs = function setupLogs() {
  const section = document.querySelector("#logs");
  const slides = [
    ["all", "All pods", "Each pod has its own color. The checkout API and its proxy share one timeline."],
    ["search", "Search", "Searching for “payments” highlights the 504 timeout and the successful retry below it."],
    [
      "levels",
      "Filter",
      "With only warnings and errors visible, you can see the same timeout across multiple pods.",
    ],
  ];
  section.innerHTML = `
    <div class="feature-title">
      <div><div class="eyebrow">Rich logs</div><h2>One stream across pods.</h2></div>
      <p>Trace a payment timeout through checkout. These screenshots show Kepler running with sample data.</p>
    </div>
    <div class="log-controls">
      <div role="group" aria-label="Log screenshots">
        ${slides.map(([, label]) => `<button>${label}</button>`).join("")}
      </div>
      <button class="log-play"></button>
      <button class="log-expand" aria-label="Enlarge screenshot">${icon("expand")}<span>Enlarge</span></button>
    </div>
    <button class="log-frame" aria-haspopup="dialog" aria-label="Enlarge log screenshot">
      ${slides.map(([, label]) => `<img loading="lazy" width="2560" height="792" alt="Kepler checkout logs · ${label}">`).join("")}
    </button>
    <p class="log-description"></p>`;

  const choices = [...section.querySelectorAll('[role="group"] button')];
  const preview = section.querySelector(".log-frame");
  const images = [...preview.querySelectorAll("img")];
  const caption = section.querySelector(".log-description");
  const play = section.querySelector(".log-play");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !motion.matches && !navigator.connection?.saveData,
    visible = false,
    current = 0,
    timer;
  let selectedTheme = "aurora";

  function setTheme(theme) {
    selectedTheme = theme;
    if (!visible) return;
    const suffix = theme === "light" ? "-light" : "";
    images.forEach((image, i) => {
      if(i !== current) return;
      const url = `assets/logs-${slides[i][0]}${suffix}.webp`;
      if (image.getAttribute("src") !== url) image.src = url;
    });
  }
  function show(index) {
    current = index;
    setTheme(selectedTheme);
    choices.forEach((button, i) => {
      button.ariaPressed = String(i === current);
      images[i].ariaHidden = String(i !== current);
    });
    caption.textContent = slides[current][2];
  }
  function schedule() {
    clearInterval(timer);
    if (playing && visible && !document.hidden) {
      timer = setInterval(() => show((current + 1) % slides.length), 5500);
    }
  }
  function setPlaying(value) {
    playing = value;
    const label = playing ? "Pause slideshow" : "Play slideshow";
    play.setAttribute("aria-label", label);
    play.title = label;
    play.innerHTML = icon(playing ? "pause" : "play");
    caption.ariaLive = playing ? "off" : "polite";
    schedule();
  }

  choices.forEach(
    (choice, i) =>
      (choice.onclick = () => {
        setPlaying(false);
        show(i);
      }),
  );
  play.onclick = () => setPlaying(!playing);
  section.querySelector(".log-expand").onclick = preview.onclick = () => {
    setPlaying(false);
    showCapture(images[current].src, images[current].alt);
  };
  document.addEventListener("kepler-theme", (event) => setTheme(event.detail));
  document.addEventListener("visibilitychange", schedule);
  motion.onchange = () => {
    if (motion.matches) setPlaying(false);
  };
  show(0);
  setPlaying(playing);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    setTheme(selectedTheme);
    schedule();
  }).observe(preview);
};
