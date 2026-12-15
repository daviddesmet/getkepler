import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  copyFileSync,
  constants,
} from "node:fs";
import { join } from "node:path";

process.chdir(join(import.meta.dirname, ".."));
const destination = "daviddesmet/getkepler";
const [command, tag, source] = process.argv.slice(2);
if (!["prepare", "verify", "draft"].includes(command) || !/^v\d+\.\d+\.\d+$/.test(tag)) {
  throw new Error("Usage: node scripts/release.mjs prepare|verify|draft vX.Y.Z [source-owner/repository]");
}

const version = tag.slice(1);
const dir = join(".release", tag);
const output = join(dir, "public");
const metadata = join("releases", tag);
const sums = join(metadata, "SHA256SUMS");
const files = [
  ["aarch64.dmg", "Kepler-macOS-arm64.dmg"],
  ["x64-setup.exe", "Kepler-Windows-x64.exe"],
  ["amd64.AppImage", "Kepler-Linux-x86_64.AppImage"],
  ["amd64.deb", "Kepler-Linux-amd64.deb"],
];

async function sha256(path) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  return hash.digest("hex");
}

function gh(...args) {
  return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
}

if (command === "prepare") {
  if (!source || !/^[\w.-]+\/[\w.-]+$/.test(source))
    throw new Error("Supply the build repository as owner/name.");
  const release = JSON.parse(
    gh("release", "view", tag, "--repo", source, "--json", "assets,isDraft,isPrerelease"),
  );
  if (release.isDraft || release.isPrerelease) throw new Error("Expected a stable build.");
  mkdirSync(output, { recursive: true });
  mkdirSync(metadata, { recursive: true });
  let manifest = "";
  for (const [suffix, name] of files) {
    const original = `Kepler_${version}_${suffix}`;
    const path = join(dir, original);
    const asset = release.assets.find((item) => item.name === original);
    if (!asset?.digest) throw new Error(`Missing asset or digest for ${original}`);
    if (!existsSync(path))
      gh("release", "download", tag, "--repo", source, "--dir", dir, "--pattern", original);
    const digest = await sha256(path);
    if (asset.digest !== "sha256:" + digest) throw new Error(`Source checksum mismatch for ${original}`);
    const staged = join(output, name);
    if (!existsSync(staged)) copyFileSync(path, staged, constants.COPYFILE_EXCL);
    manifest += `${digest}  ${name}\n`;
  }
  if (!existsSync(sums)) writeFileSync(sums, manifest, { flag: "wx" });
  if (readFileSync(sums, "utf8") !== manifest) throw new Error("Build differs from the recorded SHA256SUMS.");
}

let actual = "";
const uploads = [];
for (const [, name] of files) {
  const path = join(output, name);
  actual += `${await sha256(path)}  ${name}\n`;
  uploads.push(path);
}
if (actual !== readFileSync(sums, "utf8")) throw new Error("Staged installers differ from SHA256SUMS.");
console.log(`Verified ${uploads.length} installers for ${tag} in ${output}`);

if (command === "draft") {
  const commit = gh("api", `repos/${destination}/commits/main`, "--jq", ".sha").trim();
  const notes = join(metadata, "notes.md");
  for (const file of [notes, sums]) {
    const remote = gh(
      "api",
      `repos/${destination}/contents/${file}?ref=${commit}`,
      "-H",
      "Accept: application/vnd.github.raw+json",
    );
    if (remote !== readFileSync(file, "utf8"))
      throw new Error(`Push the matching ${file} before creating a draft.`);
  }
  console.log(
    gh(
      "release",
      "create",
      tag,
      "--repo",
      destination,
      "--draft",
      "--target",
      commit,
      "--title",
      `Kepler ${tag}`,
      "--notes-file",
      notes,
      ...uploads,
      sums,
    ),
  );
}
