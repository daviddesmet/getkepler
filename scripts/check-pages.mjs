import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// The site can be pushed before its installers. Only deploy when the public
// "latest" URLs point at the release advertised by the checked-out homepage.
const html = readFileSync("site/index.html", "utf8");
const tag = html.match(/Kepler (v\d+\.\d+\.\d+)/)?.[1];
if (!tag) throw new Error("Missing release version on the homepage.");
const response = await fetch("https://api.github.com/repos/daviddesmet/getkepler/releases/latest", {
  headers:
    process.env.GITHUB_ACTIONS && process.env.GH_TOKEN
      ? { Authorization: "Bearer " + process.env.GH_TOKEN }
      : {},
});
if (!response.ok && response.status !== 404) throw new Error(`Release lookup failed (${response.status})`);
const latest = response.ok ? await response.json() : null;
if (latest?.tag_name !== tag)
  throw new Error(`Publish ${tag} as the latest public release before deploying.`);
const sums = readFileSync(`releases/${tag}/SHA256SUMS`, "utf8");
const expected = sums
  .trimEnd()
  .split("\n")
  .map((line) => line.split("  "));
if (expected.length !== 4) throw new Error("Expected four installers.");
expected.push([createHash("sha256").update(sums).digest("hex"), "SHA256SUMS"]);
for (const [hash, name] of expected) {
  const file = latest.assets.find((asset) => asset.name === name);
  if (file?.state !== "uploaded" || file.digest !== "sha256:" + hash) {
    throw new Error(`Missing or mismatched public asset: ${name}`);
  }
}
console.log(`All public downloads verified for ${tag}.`);
