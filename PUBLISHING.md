# Publishing Kepler

Open [site/index.html](site/index.html) directly to review the website. All fonts, screenshots, video and scripts are local. GitHub Pages serves only the contents of `site/`. GitHub Releases hosts the installers separately, so visitors download them only when they choose a platform.

## First launch

1. Push the reviewed `main` branch to `daviddesmet/getkepler`. Pushes, pull requests and published releases trigger no workflows.
2. In [Settings → Pages](https://github.com/daviddesmet/getkepler/settings/pages), set **Source** to **GitHub Actions**. In the repository's About panel, set the website to `https://daviddesmet.github.io/getkepler/` and the description to “Kepler, a free desktop Kubernetes IDE for macOS, Windows and Linux.” Keep Issues enabled.
3. Verify the prepared files, then create a draft with the commands below. Use Node.js 22.18 or later and the GitHub CLI authenticated with release access. On a fresh checkout, run the preparation step in the next section first.

   ```sh
   node scripts/release.mjs verify v0.11.0
   node scripts/release.mjs draft v0.11.0
   ```

4. Review the draft in [Releases](https://github.com/daviddesmet/getkepler/releases). Check the notes, the four installers and `SHA256SUMS`. Publish as the latest stable release when ready. The draft command never publishes.
5. Run `node scripts/check-pages.mjs` locally. It will fail until the public release matches the advertised version and checksums. Once it passes, open [Publish Kepler website](https://github.com/daviddesmet/getkepler/actions/workflows/pages.yml), choose **Run workflow** on **main** once, and test the [site](https://daviddesmet.github.io/getkepler/) and downloads in a signed-out browser.

## Preparing a release

Set `BUILD_REPO` to the owner and name of the repository containing the original desktop release. The public website and its deployment workflow need no access to that repository.

```sh
node scripts/release.mjs prepare v0.11.0 "$BUILD_REPO"
```

Substitute the new tag for each release. Preparation downloads missing files into the ignored `.release/<tag>/` directory, checks the original GitHub SHA-256 digests and copies the installers under stable public filenames in `public/` inside that directory. It refuses to overwrite an existing checksum manifest or mismatched files. Keep installers out of Git.

Write `releases/<tag>/notes.md` with version-specific download links. Update the version and highlights in `site/index.html` and `site/assets/site.js`, check platform support and signing details, and refresh captures when needed. Review and commit the site, notes and `SHA256SUMS` together. After pushing, repeat the verification and draft steps for that tag. Draft creation checks the notes and checksums against public `main` and targets that commit.

The homepage uses stable `releases/latest/download/` URLs. Keep all four filenames unchanged on every stable release. Publishing a new latest release switches those links immediately. The workflow checks GitHub's public asset digests against the manifest before deploying the matching homepage. Repeat step 5 whenever the site needs updating.

## Actions usage

Only a manual deployment from public `main` runs a job. It uses one standard Ubuntu runner with a five-minute timeout and one day of retention for the site artifact. Installer transfers and browser tests run locally. [GitHub exempts standard hosted runners for public repositories and GitHub Pages from compute charges](https://docs.github.com/en/billing/concepts/product-billing/github-actions).

## Local checks

The static site needs no build. The optional browser test uses an installed Google Chrome. It checks the tour, light and dark comparison, theme picker, logs, feature search, download links, small screens and reduced motion.

```sh
tool_dir="$(mktemp -d)"
npm install --prefix "$tool_dir" playwright-core@1.66.0 three@0.187.0 esbuild@0.28.2
export NODE_PATH="$tool_dir/node_modules"
node scripts/verify.cjs
node scripts/check-pages.mjs
actionlint .github/workflows/pages.yml
```

Only after changing the Three.js scene, regenerate its deferred bundle and repeat the browser test.

```sh
"$NODE_PATH/.bin/esbuild" scripts/scene.js --bundle --minify \
  --banner:js='/* Generated from scripts/scene.js. See site/assets/NOTICE.txt. */' \
  --outfile=site/assets/scene.min.js
```
