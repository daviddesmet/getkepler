/* global CustomEvent, IntersectionObserver, document, icon, matchMedia, navigator, showDialog, themes */
// The tour controls are outside the app. Every product image is a capture
// from Kepler, with offline sample data.
const tourViews = {
  "Live traffic": [
    "topology",
    "Follow a request through checkout",
    "Watch the Hubble traffic map as checkout calls inventory and payments. The moving dots show the direction of each call.",
  ],
  Topology: [
    "resources",
    "Trace the routes your cluster declares",
    "Follow the store gateway through HTTP routes to Services and Deployments. Switch to Live traffic to compare with actual calls.",
  ],
  Overview: [
    "overview",
    "Check the whole cluster",
    "See the health of six nodes, compare requests with actual usage, and review the last hour of CPU and memory. Try all 16 color schemes here.",
  ],
  Issues: [
    "issues",
    "Find out why a pod is waiting",
    "Follow a scheduling failure from insufficient CPU to the pending checkout pod. Kepler shows its evidence and suggests what to check next.",
  ],
  Capacity: [
    "capacity",
    "Find room to grow",
    "Compare the CPU and memory available in each node group, including capacity already promised to other pods.",
  ],
  "Workload planning": [
    "plan",
    "Test a rollout before you start it",
    "The Plan tab estimates how many replicas fit on existing nodes, how many would fit after growth, and what limits each group.",
  ],
  Workloads: [
    "workloads",
    "Spot the shortfall",
    "The checkout Deployment has five of six replicas ready. Compare it with the rest of the store namespace.",
  ],
  "Deployment details": [
    "details",
    "Inspect a running deployment",
    "Check replica health, resource history, and the container image together in the details drawer.",
  ],
  Security: [
    "security",
    "Review built-in audit findings",
    "Scan configuration, access, and reliability with 26 checks. Expand a finding to see affected workloads and a suggested fix.",
  ],
  Cost: [
    "cost",
    "See where the budget goes",
    "Follow a day of estimated spend by namespace. Separate idle capacity from unused reservations and see which workloads merit a closer look.",
  ],
  Helm: [
    "helm",
    "Review releases across namespaces",
    "Check chart and app versions, current revisions, and deployment status. Open a release in Kepler to inspect history or roll back.",
  ],
  "Port forwards": [
    "forwards",
    "Connect to a service locally",
    "Start a port forward from a pod or Service. Kepler keeps the destination and local address together so you can open or stop it.",
  ],
  "Image files": [
    "image",
    "Read the files in an image",
    "Inspect the checkout image layer by layer and preview its configuration without a running container or shell.",
  ],
  "Edit YAML": [
    "yaml",
    "Review a change before applying it",
    "See the exact diff as checkout moves from six replicas to eight, updates its image, and changes its resource requests.",
  ],
  "AI Assistants": [
    "assistants",
    "Give your assistant focused answers",
    "Kepler’s MCP server can save tokens by filtering cluster data locally. Here, the assistant can read staging and needs approval to make changes.",
  ],
  Appearance: [
    "appearance",
    "Choose a work environment",
    "Pick separate light and dark schemes, follow the system, or import your own YAML theme. The overview in this tour shows every built-in scheme.",
  ],
};

function showCapture(src, alt) {
  const dialog = document.querySelector("dialog");
  dialog.classList.add("viewer");
  showDialog('<h2 id="dialog-title"></h2><div class="zoom-pane"><img></div>');
  dialog.querySelector("h2").textContent = alt;
  const image = dialog.querySelector("img");
  image.alt = alt;
  image.src = src;
  image.onclick = () => image.classList.toggle("magnified");
  dialog.addEventListener("close", () => dialog.classList.remove("viewer"), { once: true });
}

globalThis.setupTour = function setupTour() {
  const tour = document.querySelector("#tour");
  const names = Object.keys(tourViews);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let current = "Live traffic";
  let scheme = "aurora";
  let compare = false,
    visible = false,
    playing = !motion.matches && !navigator.connection?.saveData;
  const option = (id, label) => `<option value="${id}">${label}</option>`;
  tour.innerHTML = `
    <div class="screens">
      <button class="shot" aria-label="Enlarge screenshot" aria-haspopup="dialog"></button>
      <div class="divider" hidden>${icon("arrow-left-right")}</div>
      <input hidden type="range" min="0" max="100" value="50" aria-label="Light theme visible percentage">
    </div>
    <div class="tour-bar">
      <div class="switcher">
        <button aria-label="Previous screen">${icon("arrow-left")}</button>
        <select aria-label="Product screen">${names.map((name) => option(name, name)).join("")}</select>
        <button aria-label="Next screen">${icon("arrow-right")}</button>
      </div>
      <button class="playback"></button>
      <div class="modes" role="group" aria-label="App appearance">
        <button data-theme="aurora">Aurora</button>
        <button data-theme="both">${icon("arrow-left-right")} Compare</button>
        <button data-theme="light">Light</button>
      </div>
      <button class="enlarge" aria-label="Enlarge product screenshot">${icon("expand")}</button>
    </div>
    <div class="caption" aria-live="polite">
      <div class="eyebrow"></div><div><h3></h3><p></p></div>
      <label hidden>Overview theme <select>${Object.entries(themes)
        .map(([key, t]) => option(key, t.name))
        .join("")}</select></label>
    </div>`;
  const $ = (selector) => tour.querySelector(selector);
  const shot = $(".shot"),
    slider = $("input"),
    picker = $(".switcher select"),
    palette = $(".caption select");
  const still = (theme) => `assets/${tourViews[current][0]}-${theme}.webp`;
  const video = (theme) => `assets/traffic${theme === "light" ? "-light" : ""}.mp4`;
  function updatePlayback() {
    const control = $(".playback");
    control.hidden = current !== "Live traffic";
    const active =
      playing &&
      !document.hidden &&
      (shot.closest("dialog") || (visible && !document.querySelector("dialog").open));
    control.innerHTML = icon(playing ? "pause" : "play");
    control.title = playing ? "Pause traffic" : "Play traffic";
    control.setAttribute("aria-label", control.title);
    for (const player of shot.querySelectorAll("video")) {
      if (!active) {
        player.pause();
        continue;
      }
      if (!player.src) player.src = video(player.dataset.scheme);
      player.play().catch((error) => {
        if (error.name !== "AbortError" && player.isConnected && playing) {
          playing = false;
          updatePlayback();
        }
      });
    }
  }
  function layer(theme) {
    return `<span class="capture"><img loading="lazy" width="1244" height="720" alt="Kepler · ${current} · ${themes[theme].name}" src="${still(theme)}">
       ${current === "Live traffic" ? `<video aria-hidden="true" data-scheme="${theme}" muted loop playsinline preload="none"></video>` : ""}</span>`;
  }
  function setSplit() {
    slider.parentElement.style.setProperty("--split", slider.value + "%");
    slider.setAttribute("aria-valuetext", slider.value + "% Light, " + (100 - slider.value) + "% Aurora");
  }
  function render() {
    const [, title, description] = tourViews[current];
    if (current !== "Overview") scheme = themes[scheme].mode === "light" ? "light" : "aurora";
    picker.value = current;
    palette.value = scheme;
    $(".caption label").hidden = current !== "Overview";
    $(".caption h3").textContent = title;
    $(".caption p").textContent = description;
    $(".caption .eyebrow").textContent =
      String(names.indexOf(current) + 1).padStart(2, "0") + " / " + names.length + "  ·  Sample data";
    tour.querySelectorAll("[data-theme]").forEach((button) => {
      button.ariaPressed = String(button.dataset.theme === (compare ? "both" : scheme));
    });
    slider.hidden = $(".divider").hidden = !compare;
    shot.disabled = compare;
    shot.tabIndex = compare ? -1 : 0;
    shot.innerHTML = compare ? layer("aurora") + layer("light") : layer(scheme);
    for (const player of shot.querySelectorAll("video")) {
      player.onplaying = () => {
        const first = shot.querySelector("video");
        if (player !== first && Math.abs(player.currentTime - first.currentTime) > 0.05)
          player.currentTime = first.currentTime;
        player.classList.add("loaded");
      };
    }
    updatePlayback();
  }
  function change(name) {
    current = name;
    render();
  }
  function step(direction) {
    change(names[(names.indexOf(current) + direction + names.length) % names.length]);
  }
  $(".switcher button:first-child").onclick = () => step(-1);
  $(".switcher button:last-child").onclick = () => step(1);
  picker.onchange = () => change(picker.value);
  slider.oninput = setSplit;
  function setMode(mode) {
    compare = mode === "both";
    if (!compare) {
      scheme = mode;
      document.dispatchEvent(new CustomEvent("kepler-theme", { detail: themes[mode].mode }));
    } else {
      slider.value = 50;
      setSplit();
    }
    render();
    if (compare) slider.focus({ preventScroll: true });
  }
  tour.querySelectorAll("[data-theme]").forEach((btn) => (btn.onclick = () => setMode(btn.dataset.theme)));
  palette.onchange = () => setMode(palette.value);
  $(".playback").onclick = () => {
    playing = !playing;
    updatePlayback();
  };
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-page]");
    if (target && tourViews[target.dataset.page]) change(target.dataset.page);
  });
  $(".enlarge").onclick = shot.onclick = () => {
    if (compare) {
      const modal = document.querySelector("dialog");
      modal.classList.add("viewer");
      showDialog('<h2 id="dialog-title">Light and Aurora</h2><div class="magnifier"></div>');
      const stage = slider.parentElement;
      modal.querySelector(".magnifier").append(stage);
      slider.focus({ preventScroll: true });
      modal.addEventListener(
        "close",
        () => {
          tour.insertBefore(stage, $(".tour-bar"));
          modal.classList.remove("viewer");
          updatePlayback();
        },
        { once: true },
      );
    } else {
      showCapture(still(scheme), current + " · " + themes[scheme].name);
    }
    updatePlayback();
  };
  document.querySelector("dialog").addEventListener("close", updatePlayback);
  document.addEventListener("visibilitychange", updatePlayback);
  motion.onchange = () => {
    if (motion.matches) {
      playing = false;
      updatePlayback();
    }
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(tour);
  render();
};
