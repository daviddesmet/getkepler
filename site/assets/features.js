/* global document, icon */
// Each entry links a concrete workflow to its closest interactive screen.
const catalog = [
  [
    "layers",
    "Cluster navigation",
    "Overview",
    [
      "Import kubeconfig contexts and group clusters by team or environment.",
      "Pin favorites to the hotbar, drag to reorder, or jump by keyboard from the command palette.",
      "Keep the last namespace selection for each cluster across restarts.",
      "Open a cluster, object, topology, or pod log directly from a kortex:// link.",
      "Mark production with a red window edge, PROD badge, and confirmation banner. Approve sign-in plugins before they run.",
    ],
  ],
  [
    "network",
    "Topology and live traffic",
    "Live traffic",
    [
      "Trace Ingress, Gateway, and route connections through Services to pods. Group by namespace, search, or focus on one object.",
      "Watch Hubble flows or read Istio, Beyla, and Caretta metrics through Prometheus. Inspect rates, 5xx share, and latency where available.",
      "Pin workloads and switch between just those services, one hop, or the path from ingress to egress.",
      "Pause a busy map. Set up Beyla with preflight checks, resume an interrupted install, or clean it up.",
    ],
  ],
  [
    "logs",
    "Rich logs",
    "Rich logs",
    [
      "Follow a workload in one tab. Filter pods and containers, including init containers, or read a previous instance.",
      "Filter ERR, WARN, INFO, DBG, and OTHER across JSON, klog, logfmt, and plain text. Alt-click a level to isolate it.",
      "Use regular expressions (regex), case-sensitive search, Only hits, and next or previous match.",
      "Switch between local, UTC, relative, original, or hidden timestamps. Wrap lines, hide repeated prefixes, show container names, or tint warnings and errors.",
      "Scroll up without losing your place. Jump to new lines, resume after a reconnect, save the current view, or download the whole log.",
    ],
  ],
  [
    "triangle-alert",
    "Issues and events",
    "Issues",
    [
      "Group symptoms under a likely cause across scheduling, startup, runtime, configuration, networking, storage, and platform issues.",
      "Read evidence and confidence for probe failures, out-of-memory kills, crash loops, and chronic restarts.",
      "Review the last hour of warnings and see where permissions or a missing watch limit coverage.",
      "Highlight the failure chain in Topology and narrow traffic to the affected workloads.",
    ],
  ],
  [
    "activity",
    "Health and metrics",
    "Overview",
    [
      "See node readiness, pod health, replica shortfalls, and warnings even without Prometheus.",
      "Compare live CPU and memory with requests and allocatable capacity. Identify the busiest pods.",
      "Use Metrics Server for live readings and a trace since opening the overview.",
      "Connect an existing Prometheus for history or install and size a stack from Kepler.",
    ],
  ],
  [
    "gauge",
    "Capacity planning",
    "Workload planning",
    [
      "Inspect node groups, resource requests, and remaining scheduling capacity across Karpenter, Cluster Autoscaler, or static pools.",
      "Explain why a pod is pending, which pools can take it, or why a node is failing to join.",
      "Plan a new workload or replica change. Compare fit now and after growth, then check what constrains it first.",
      "Review node pool limits, scheduling rules, and recent changes.",
    ],
  ],
  [
    "boxes",
    "Resources and workloads",
    "Deployment details",
    [
      "Browse 40+ resource kinds and custom resources (CRDs). Filter, sort, and export lists to CSV.",
      "Follow Controlled by from Pod to ReplicaSet to Deployment. Inspect labels, annotations, conditions, and manifests.",
      "Check autoscalers, disruption budgets, quotas, endpoints, storage, access policies, and container ports.",
      "Resolve environment variables from ConfigMaps and Secrets. Filter variables and choose what to include in a .env export.",
    ],
  ],
  [
    "file-code-2",
    "YAML and rollouts",
    "Edit YAML",
    [
      "Create resources, edit YAML, and review a diff before applying changes.",
      "Scale or restart workloads. Inspect past revisions and preview a Deployment rollback.",
      "Suspend, resume, or trigger CronJobs. Cordon, uncordon, or drain a node and evict pods.",
      "Delete individual objects or a selection. Identity checks protect a replacement that reused an old name.",
    ],
  ],
  [
    "terminal",
    "Shells and port forwards",
    "Port forwards",
    [
      "Run a cluster terminal, exec into a container, or open a node shell from the dock.",
      "Keep logs and terminals in separate tabs. Customize the shell, font, size, and copy-on-select behavior.",
      "Forward a pod port to your machine. View active connections in Port Forwards and stop a tunnel when finished.",
    ],
  ],
  [
    "anchor",
    "Helm releases",
    "Helm",
    [
      "Manage chart repositories, search for charts, and install with your own values.",
      "Filter releases by namespace, chart, or name. Find failed and pending releases by count.",
      "Inspect release history, upgrade, roll back, or uninstall. Identify stacks installed by Kepler.",
    ],
  ],
  [
    "folder-tree",
    "Image filesystem",
    "Image files",
    [
      "Examine the image digest a pod actually ran even when the container never started or has no shell.",
      "Walk build steps, browse files by layer, and find removed or overwritten files. Preview and save individual files.",
      "Locate setuid, setgid, or world-writable files. Use pod pull secrets, saved registry logins, or local Docker credentials.",
    ],
  ],
  [
    "shield-check",
    "Security and audit",
    "Security",
    [
      "Run 26 built-in best-practice checks against live objects without installing an agent.",
      "Review RBAC, host access, security contexts, image tags, network policies, resources, probes, and disruption budgets.",
      "See CIS, NSA/CISA, and Pod Security Standards references. Ignore findings per cluster.",
      "Install Trivy Operator, inspect image and configuration reports, and export the image list to CSV.",
    ],
  ],
  [
    "circle-dollar-sign",
    "Cost monitoring",
    "Cost",
    [
      "Connect Kubecost or OpenCost, or use Kepler’s estimate based on your rates and cluster metrics.",
      "Compare spending by namespace, node, or workload over time.",
      "Find unused reservations and unallocated capacity. Export a cost table as CSV.",
    ],
  ],
  [
    "sparkles",
    "AI assistants and MCP",
    "AI Assistants",
    [
      "Use fewer tokens by asking Kepler’s MCP server for specific findings. An assistant can skip reading pages of raw kubectl output and request more detail when needed.",
      "Share selected clusters with a Model Context Protocol client like Claude Code. Secret values require a separate opt-in with Full access.",
      "Review requests, limits, probes, rollout settings, autoscaling, disruption budgets, and memory pressure in one workload report.",
      "Choose read access, approval for changes, or full access. Set separate access for production.",
      "Review proposed actions, check the Activity trail, and undo supported changes.",
    ],
  ],
  [
    "panels-top-left",
    "Themes and preferences",
    "Overview",
    [
      "Try all 16 built-in color schemes in the tour. The app can follow the system with separate light and dark picks.",
      "Import and export YAML themes or extend a built-in scheme. Style the editor, terminal, and charts together.",
      "Choose a time zone, configure proxy and tool paths, and control startup and application logging.",
    ],
  ],
];
globalThis.setupFeatures = function setupFeatures() {
  const root = document.querySelector("#features");
  root.innerHTML = `<div class="feature-title"><div><div class="eyebrow">Feature index</div><h2>Explore Kepler</h2></div>
    <label>${icon("search")}<input aria-label="Search features" type="search" placeholder="Search features, e.g. Helm"></label></div>
    <div class="index-grid"></div><p role="status"></p>`;
  const input = root.querySelector("input");
  function filter() {
    const query = input.value.trim().toLowerCase();
    const results = catalog.filter(([, name, , lines]) =>
      [name, ...lines].join(" ").toLowerCase().includes(query),
    );
    root.querySelector(".index-grid").innerHTML = results
      .map(
        ([glyph, name, target, lines]) => `
      <details ${query ? "open" : ""}><summary>${icon(glyph)} ${name} ${icon("plus")}</summary>
      <ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul>
      ${target === "Rich logs" ? '<a href="#logs">Try rich logs' : `<a href="#tour" data-page="${target}">See ${target}`} ${icon("arrow-right")}</a></details>`,
      )
      .join("");
    root.querySelector("[role=status]").textContent = !results.length
      ? "No matches. Try “capacity”, “logs”, or “MCP”."
      : query
        ? results.length + " of " + catalog.length + " categories"
        : "";
  }
  input.oninput = filter;
  filter();
};
