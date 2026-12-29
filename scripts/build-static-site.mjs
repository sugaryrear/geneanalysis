import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(packageRoot, "dist");
const templatePath = path.join(packageRoot, "index.template.html");
const configTemplatePath = path.join(packageRoot, "demo-config.template.js");
const sourceAssets = path.join(packageRoot, "assets");

function getBasePath() {
  const argumentIndex = process.argv.indexOf("--base-path");
  const value = argumentIndex === -1
    ? (process.env.PAGES_BASE_PATH || "/")
    : process.argv[argumentIndex + 1];

  if (!value || !value.startsWith("/") || value.includes("?") || value.includes("#")) {
    throw new Error("Base path must start with / and cannot contain a query or fragment.");
  }

  const segments = value.split("/").filter(Boolean);
  if (segments.some((segment) => segment === "." || segment === "..")) {
    throw new Error("Base path cannot contain . or .. segments.");
  }

  return segments.length === 0 ? "/" : `/${segments.map(encodeURIComponent).join("/")}`;
}

function replaceExactlyOnce(source, search, replacement, description) {
  const firstIndex = source.indexOf(search);
  if (firstIndex === -1 || source.indexOf(search, firstIndex + search.length) !== -1) {
    throw new Error(`Expected exactly one ${description} in the app bundle.`);
  }

  return source.slice(0, firstIndex) + replacement + source.slice(firstIndex + search.length);
}

function replacePatternExactlyOnce(source, pattern, replacement, description) {
  const matches = [...source.matchAll(pattern)];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly one ${description} in the app bundle.`);
  }

  return source.replace(pattern, replacement);
}

function replaceExpectedCount(source, search, replacement, expectedCount, description) {
  const count = source.split(search).length - 1;
  if (count !== expectedCount) {
    throw new Error(`Expected ${expectedCount} ${description} in the app bundle; found ${count}.`);
  }

  return source.split(search).join(replacement);
}

const basePath = getBasePath();
const assetPrefix = basePath === "/" ? "" : basePath;
const template = await readFile(templatePath, "utf8");
const html = template
  .replaceAll("__PAGES_ASSET_PREFIX__", assetPrefix)
  .replaceAll("__PAGES_BASE_PATH__", basePath);

if (html.includes("__PAGES_")) {
  throw new Error("The generated page still contains an unresolved Pages placeholder.");
}

const outputAssets = path.join(outputDirectory, "assets");
await mkdir(outputAssets, { recursive: true });
await cp(sourceAssets, outputAssets, { recursive: true, force: true });

const configTemplate = await readFile(configTemplatePath, "utf8");
const config = configTemplate.replaceAll("__PAGES_BASE_PATH__", JSON.stringify(basePath));
if (config.includes("__PAGES_")) {
  throw new Error("The generated config still contains an unresolved Pages placeholder.");
}
await writeFile(path.join(outputAssets, "demo-config.js"), config);

const requiredAssets = [
  "ChromosomeChart.css",
  "ancestrymap.png",
  "bmc-full-logo-no-background.png",
  "demo-aging-enhancements.js",
  "demo-config.js",
  "demo-health-pharmacology.js",
  "demo-nutrition-enhancements.js",
  "demo-page.css",
  "demo-trait-enhancements.js",
  "demo-ui-enhancements.js",
  "favicon.ico",
  "index-DdMAXXdN.js",
  "index-GKn17gDH.css",
  "pglite-DQrJQvW3.data",
  "pglite-DuuwwZqb.wasm",
  "pglite-Lf3kJVPR.js",
  "histamine-breakdown.svg",
  "screenshot.webp",
  "widgets/hormone-widgets.css",
  "widgets/hormone-widgets.js",
];
for (const asset of requiredAssets) {
  await readFile(path.join(outputAssets, asset));
}

const appBundlePath = path.join(outputAssets, "index-DdMAXXdN.js");
let appBundle = await readFile(appBundlePath, "utf8");
appBundle = replacePatternExactlyOnce(
  appBundle,
  /basename:\s*\(window\.location\.pathname\.match\([\s\S]*?\)\[1\],(?=\s*children: h\.jsx\(bse, \{\}\),)/g,
  "basename: window.__DEMO_BASE_PATH__,",
  "PHP router basename",
);
for (const [fileName, expectedCount] of [
  ["bmc-full-logo-no-background.png", 3],
  ["ancestrymap.png", 1],
  ["screenshot.webp", 1],
]) {
  appBundle = replaceExpectedCount(
    appBundle,
    `src: "/${fileName}"`,
    `src: new URL("./${fileName}", import.meta.url).href`,
    expectedCount,
    `root-relative ${fileName} image reference(s)`,
  );
}
await writeFile(appBundlePath, appBundle);

const pgliteBundlePath = path.join(outputAssets, "pglite-Lf3kJVPR.js");
let pgliteBundle = await readFile(pgliteBundlePath, "utf8");
pgliteBundle = replaceExactlyOnce(
  pgliteBundle,
  'assetsURL=function(e){return"/"+e}',
  "assetsURL=function(e){return new URL(e,import.meta.url).href}",
  "PGlite preload asset base",
);
await writeFile(pgliteBundlePath, pgliteBundle);

await writeFile(path.join(outputDirectory, "index.html"), html);
await writeFile(path.join(outputDirectory, "404.html"), html);
console.log(`Built static demo for base path ${basePath} in ${path.relative(packageRoot, outputDirectory)}.`);
