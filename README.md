<img src="site/assets/kepler.png" width="72" alt="Kepler">

# Kepler

A free desktop Kubernetes IDE for macOS, Windows and Linux. Bring your kubeconfig, follow a request across services, and jump into the logs of the pod that needs attention.

[Explore the interactive tour](https://daviddesmet.github.io/getkepler/) · [Download Kepler](https://github.com/daviddesmet/getkepler/releases/latest) · [Report an issue](https://github.com/daviddesmet/getkepler/issues/new/choose)

[![Kepler cluster overview with resource usage, workload health and recent trends](site/assets/overview-aurora.webp)](https://daviddesmet.github.io/getkepler/#tour)

## Download

| System | Latest installer |
| --- | --- |
| macOS on Apple silicon | [DMG](https://github.com/daviddesmet/getkepler/releases/latest/download/Kepler-macOS-arm64.dmg) |
| Windows x64 | [EXE](https://github.com/daviddesmet/getkepler/releases/latest/download/Kepler-Windows-x64.exe) |
| Linux x86-64 | [AppImage](https://github.com/daviddesmet/getkepler/releases/latest/download/Kepler-Linux-x86_64.AppImage) or [DEB](https://github.com/daviddesmet/getkepler/releases/latest/download/Kepler-Linux-amd64.deb) |

See the [release notes](https://github.com/daviddesmet/getkepler/releases/latest) for installation instructions and signing information. [Verify your download with SHA-256](https://github.com/daviddesmet/getkepler/releases/latest/download/SHA256SUMS).

## Explore your clusters

- Compare declared topology with live service traffic and investigate failed requests in rich logs.
- Review workload health, audit findings, resource headroom and estimated costs. Model how many replicas will fit.
- Inspect container images, compare YAML changes, manage Helm releases and forward ports.
- Choose from 16 built-in color schemes, or import your own.
- [Save tokens on cluster investigations](https://daviddesmet.github.io/getkepler/#mcp). Kepler’s MCP server can return specific findings to your assistant in place of long `kubectl` listings. You choose what to share.

The [tour](https://daviddesmet.github.io/getkepler/#tour) uses Kepler screens with sample data. It runs without access to your clusters.

## Support Kepler

Kepler is free. If it helps you, you can [buy me a coffee](https://www.buymeacoffee.com/daviddesmet).

This repository hosts the website, desktop installers and public issue tracker. See the [publishing guide](PUBLISHING.md) and [third-party credits](site/assets/NOTICE.txt).
