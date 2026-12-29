/* global document, matchMedia, navigator, paths, requestIdleCallback, setTimeout, setupFeatures, setupLogs, setupTour, window */
const repository = "https://github.com/daviddesmet/getkepler";
const latest = repository + "/releases/latest";
const installers = [
  ["macOS", "Apple silicon · DMG", "Kepler-macOS-arm64.dmg"],
  ["Windows", "x64 · EXE", "Kepler-Windows-x64.exe"],
  ["Linux", "x64 · AppImage", "Kepler-Linux-x86_64.AppImage"],
  ["Linux", "x64 · DEB", "Kepler-Linux-amd64.deb"],
];
function icon(name) {
  return `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const menuButton = document.querySelector(".hamburger");
function toggleMenu(open) {
  document.querySelector("nav").classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.innerHTML = icon(open ? "x" : "menu");
}
menuButton.onclick = () => toggleMenu(menuButton.getAttribute("aria-expanded") !== "true");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
document.addEventListener("click", (e) => {
  if (menuButton.ariaExpanded === "true" && !menuButton.contains(e.target)) toggleMenu(false);
});
const dialog = document.querySelector("dialog");
function showDialog(content) {
  dialog.innerHTML = `<button class="close" aria-label="Close">${icon("x")}</button>${content}`;
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.showModal();
}
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  }
};
document.querySelectorAll("[data-download]").forEach(
  (btn) =>
    (btn.onclick = () => {
      showDialog(`<div class="eyebrow">Desktop app · Free</div><h2 id="dialog-title">Get Kepler</h2>
    <p>Choose an installer for your computer. The macOS app is signed and notarized. The Windows installer is unsigned.</p>
    ${installers.map(([os, format, name]) => `<a class="installer" href="${latest}/download/${name}">${os}<span>${format}</span>${icon("download")}</a>`).join("")}
    <div class="release-links"><a href="${latest}">Release notes ${icon("arrow-up-right")}</a>
    <a href="${latest}/download/SHA256SUMS">SHA-256 checksums</a></div>`);
    }),
);
document.querySelectorAll("[data-news]").forEach(
  (btn) =>
    (btn.onclick = () => {
      showDialog(`<div class="eyebrow">Kepler v0.12.0</div><h2 id="dialog-title">Large clusters open faster and use far less memory</h2>
    <p>Kepler now keeps cluster data in a much lighter form. On the two large clusters we tested, the main window used 69% and 81% less memory with the cluster open, and opening one took less than half the processor time.</p>
    <a class="btn" href="https://github.com/daviddesmet/getkepler/releases/tag/v0.12.0">Full release notes ${icon("arrow-up-right")}</a>`);
      dialog.querySelector("a").onclick = () => dialog.close();
    }),
);
const questions = [
  [
    "Is Kepler free?",
    "Yes. There’s no subscription, account, or trial period. All features are included. Supporting development is optional.",
  ],
  [
    "Does Kepler collect my data?",
    "No. Kepler doesn’t send any data to its developer. That includes personal information, cluster data, usage telemetry, and crash reports. Kepler keeps its logs on your device. If you connect an AI assistant or another external service, its privacy policy applies to the data you share with it.",
  ],
  [
    "How do I connect a cluster?",
    "Open Kepler and choose a context from your kubeconfig. Kepler asks before running a sign-in program. You can add other kubeconfig locations in Settings.",
  ],
  [
    "What do I need to install?",
    "Kepler runs on macOS with Apple silicon, Windows x64, and Linux x64. Install Helm locally for chart operations. On Linux, use a Secret Service keyring for credentials.",
  ],
  [
    "Do I need Prometheus or a traffic agent?",
    "The overview works with the Kubernetes API. Metrics Server adds live CPU and memory. Prometheus provides history. Traffic uses Hubble, Istio, Beyla, or Caretta, with guided setup for Beyla.",
  ],
  [
    "How does Kepler help an AI assistant use fewer tokens?",
    "Kepler filters Kubernetes data before it reaches the model. For example, an assistant can ask for workloads missing readiness probes in one focused query. With kubectl, it might read every deployment’s YAML to find the same answer. Savings depend on the question, the cluster and how precisely the assistant filters its commands.",
  ],
  [
    "Can I use my own AI assistant?",
    "Yes. Connect an MCP client and select which clusters it may access. Production access has additional controls. The assistant can only use shared, connected clusters while Kepler is open.",
  ],
];
document.querySelector("#faq .questions").innerHTML = questions
  .map(([q, a]) => `<details><summary>${q}${icon("plus")}</summary><p>${a}</p></details>`)
  .join("");
document.querySelector("#support").innerHTML =
  `<div><div class="eyebrow">Support Kepler</div><h2>Buy me a coffee</h2><p>I build Kepler independently and keep it free. If Kepler saved you a late night debugging a cluster, a coffee helps me keep going.</p></div>
  <a class="btn" href="https://www.buymeacoffee.com/daviddesmet">${icon("coffee")} Buy me a coffee ${icon("arrow-up-right")}</a>`;
document.querySelector("footer").innerHTML =
  `<a href="#top">↑ &nbsp; Kepler</a><a href="${latest}">Releases</a>
  <a href="#coming-soon">Coming soon</a><a href="#faq">FAQ</a><a href="${repository}/issues">Browse issues</a><span>© 2026 David De Smet</span><a href="assets/NOTICE.txt">Credits</a>`;
// A schematic of the sample result, with one dot per workload.
const workloadMap = document.querySelector(".workload-map");
if (workloadMap) {
  workloadMap.innerHTML = Array.from({ length: 87 }, (_, i) =>
    (i * 37) % 87 < 15 ? '<i class="match"></i>' : "<i></i>",
  ).join("");
}
setupTour();
setupLogs();
setupFeatures();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData) {
  const load = () => {
    const script = document.createElement("script");
    script.src = "assets/scene.min.js";
    document.head.append(script);
  };
  if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 1500 });
  else setTimeout(load, 300);
}
