<img src="site/assets/kepler.png" width="72" alt="Kepler">

# Kepler

A free desktop Kubernetes IDE for macOS, Windows and Linux. Bring your kubeconfig, follow a request across services, and jump into the logs of the pod that needs attention.

[Explore the interactive tour](https://daviddesmet.github.io/getkepler/) · [Download Kepler](https://github.com/daviddesmet/getkepler/releases/latest) · [Report a bug](https://github.com/daviddesmet/getkepler/issues/new?template=bug.yml) · [Request a feature](https://github.com/daviddesmet/getkepler/issues/new?template=feature.yml)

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

## [Coming soon](https://daviddesmet.github.io/getkepler/#coming-soon)

- **Argo CD** will show application health, sync status, and differences between Git and your cluster.
- **Team Collab** will let you claim an issue, leave a note, and hand it off. Your cluster will store shared notes and assignments under your Kubernetes access rules.

## Privacy and feedback

The Kepler desktop app doesn’t send any data to its developer. That includes personal information, cluster data, usage telemetry, and crash reports. Application logs stay on your device. If you connect an external service, its own privacy policy applies to the data you share with it.

When [reporting a bug](https://github.com/daviddesmet/getkepler/issues/new?template=bug.yml), include your version from **Settings → About → Copy version** and describe what happened. GitHub issues are public. Remove private information from any log excerpts or screenshots before posting.

## Support Kepler

I build Kepler independently and keep it free. If it helps you, you can [buy me a coffee](https://www.buymeacoffee.com/daviddesmet).

This repository hosts the website, desktop installers and public issue tracker. See the [publishing guide](PUBLISHING.md) and [third-party credits](site/assets/NOTICE.txt).
