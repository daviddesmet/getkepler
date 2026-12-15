Kepler is a free desktop Kubernetes IDE for macOS, Windows and Linux. Connect with your kubeconfig, trace live traffic, search structured logs and plan a rollout before applying changes.

## Highlights in 0.11.0

- Ask a connected MCP assistant to review workload settings across the clusters you share. Find missing probes, pods nearing memory limits and rollouts that could require extra capacity.
- Inspect HorizontalPodAutoscalers and PodDisruptionBudgets alongside the workloads they affect.
- Get more accurate usage and cost estimates when Prometheus scrapes the same target twice. Network totals exclude host-network pods, and cost estimates distinguish new pods from earlier ones with the same name.
- Kepler retries the Windows migration when another program briefly locks a file.

## Choose an installer

| Platform | File | Installation |
| --- | --- | --- |
| macOS on Apple silicon | [DMG](https://github.com/daviddesmet/getkepler/releases/download/v0.11.0/Kepler-macOS-arm64.dmg) | Open the signed and notarized disk image and drag Kepler to Applications. |
| Windows x64 | [EXE](https://github.com/daviddesmet/getkepler/releases/download/v0.11.0/Kepler-Windows-x64.exe) | The installer is unsigned. Windows SmartScreen may show a warning. Verify the checksum before running it. |
| Linux x86-64 | [AppImage](https://github.com/daviddesmet/getkepler/releases/download/v0.11.0/Kepler-Linux-x86_64.AppImage) | Run `chmod +x Kepler-Linux-x86_64.AppImage` and open the file. |
| Debian or Ubuntu amd64 | [DEB](https://github.com/daviddesmet/getkepler/releases/download/v0.11.0/Kepler-Linux-amd64.deb) | Run `sudo apt install ./Kepler-Linux-amd64.deb`. |

Linux uses a Secret Service keyring for credentials. Install Helm locally if you plan to manage charts.

Compare the SHA-256 hash of your installer with [SHA256SUMS](https://github.com/daviddesmet/getkepler/releases/download/v0.11.0/SHA256SUMS). Use `shasum -a 256` on macOS, `Get-FileHash` in PowerShell or `sha256sum` on Linux, followed by the downloaded filename.

GitHub's automatically generated source archives contain the website files. Choose one of the four installers above for the desktop app.
