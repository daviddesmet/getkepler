## Large clusters open faster and use far less memory

Kepler now keeps cluster data in a much lighter form. On the two large clusters we tested, the main window used 69% and 81% less memory with the cluster open, and opening one took less than half the processor time.

### Performance

- **Less memory with a cluster open.** The main window went from 1,455 MB to 283 MB on a cluster with about 4,400 objects, and from 939 MB to 293 MB on one with about 2,200. We measured each once, on an Apple silicon Mac, so your numbers will differ.
- **Less work when you connect.** Opening those clusters took about 1.2 seconds of processor time in the main window, down from 3 to 4 seconds.
- **Lighter details panes.** Kepler prepares an object's manifest only when you open the Manifest section, instead of each time the object changes.

### Changed

- **Shorter manifests.** The Manifest section and the YAML editor no longer show `metadata.managedFields`, the record Kubernetes keeps of which tool last set each field. `kubectl get -o yaml` hides it by default too. Your cluster keeps the record, and editing an object in Kepler does not remove it. To see it, run `kubectl get <kind> <name> -o yaml --show-managed-fields`.

## Choose an installer

| Platform | File | Installation |
| --- | --- | --- |
| macOS on Apple silicon | [DMG](https://github.com/daviddesmet/getkepler/releases/download/v0.12.0/Kepler-macOS-arm64.dmg) | Open the signed and notarized disk image and drag Kepler to Applications. |
| Windows x64 | [EXE](https://github.com/daviddesmet/getkepler/releases/download/v0.12.0/Kepler-Windows-x64.exe) | The installer is unsigned. Windows SmartScreen may show a warning. Verify the checksum before running it. |
| Linux x86-64 | [AppImage](https://github.com/daviddesmet/getkepler/releases/download/v0.12.0/Kepler-Linux-x86_64.AppImage) | Run `chmod +x Kepler-Linux-x86_64.AppImage` and open the file. |
| Debian or Ubuntu amd64 | [DEB](https://github.com/daviddesmet/getkepler/releases/download/v0.12.0/Kepler-Linux-amd64.deb) | Run `sudo apt install ./Kepler-Linux-amd64.deb`. |

Linux uses a Secret Service keyring for credentials. Install Helm locally if you plan to manage charts.

Compare the SHA-256 hash of your installer with [SHA256SUMS](https://github.com/daviddesmet/getkepler/releases/download/v0.12.0/SHA256SUMS). Use `shasum -a 256` on macOS, `Get-FileHash` in PowerShell or `sha256sum` on Linux, followed by the downloaded filename.

GitHub's automatically generated source archives contain the website files. Choose one of the four installers above for the desktop app.
