// NusaStats — make.fun entry program (Node 22, standard library only).
//
// What this program does, in three steps:
//   1. copies the finished static site (app/) and its screenshots into the
//      output directory the grader reads (/output, or MAKEFUN_OUTPUT_DIR
//      when run locally);
//   2. asks the vendored make.fun library to build /output/dossier.json,
//      the summary the judge reads — screenshots, first-load files and
//      bytes, and the site's source;
//   3. if the library refuses, prints every reason it can find and exits
//      non-zero instead of writing a bad dossier.
//
// The site itself needs no build step: app/index.html plus its local
// .js/.css files, served by any static server. Nothing in app/ loads
// over the network, and vendor/makefun-frontend.ts is the kit's copy,
// byte for byte — the scorer rebuilds the dossier with its own copy and
// compares, so this file must not be edited.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { closeSync, lstatSync, openSync, readdirSync, readSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  APP_PATH_MAX_BYTES,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  INDEX_HTML_MAX_BYTES,
  buildDossier,
  type DossierCaps,
} from "./vendor/makefun-frontend.ts";

// Where the entry lives, and where the grader expects its output.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's own caps, as published in the kit's reference/gate.json.
// text_max_bytes is the only one that shapes bytes; the rest mirror the
// scorer's refusals so a local run fails exactly the way a grading run
// would (too many screenshots, an oversized screenshot, app/ past 993
// entries or 16 MiB).
const gateCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

stageFiles(repoRoot, outputDir);
writeDossier(outputDir, gateCaps);

/** Copy app/ and screenshots/ from the repo into the output directory. */
function stageFiles(source: string, dest: string): void {
  mkdirSync(dest, { recursive: true });
  cpSync(join(source, "app"), join(dest, "app"), { recursive: true });
  mkdirSync(join(dest, "screenshots"), { recursive: true });
  const shots = join(source, "screenshots");
  if (existsSync(shots)) cpSync(shots, join(dest, "screenshots"), { recursive: true });
}

/** Build dossier.json; on a refusal, report every cause and exit 1. */
function writeDossier(dest: string, caps: DossierCaps): void {
  try {
    writeFileSync(join(dest, "dossier.json"), buildDossier(dest, caps));
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(describeRefusal(dest, caps, err));
    process.exitCode = 1;
  }
}

// ---------------------------------------------------------------------------
// Refusal reporting. buildDossier stops at the first problem it meets, so
// these helpers re-walk the staged output and list every problem, so one
// local run shows them all instead of one at a time.
// ---------------------------------------------------------------------------

const pretty = (v: number): string => v.toLocaleString("en-US");

function isDir(path: string): boolean {
  try {
    return lstatSync(path).isDirectory();
  } catch {
    return false;
  }
}

function readDir(path: string, label: string, problems: string[]) {
  try {
    return readdirSync(path, { withFileTypes: true });
  } catch {
    problems.push(`dossier: ${label} cannot be read`);
    return [];
  }
}

/** Walk app/ recursively, collecting its plain files and entry count. */
function collectAppFiles(appDir: string, problems: string[], maxPathBytes: number) {
  const files: { path: string; bytes: number }[] = [];
  let entries = 0;
  const walk = (rel: string): void => {
    const dir = rel === "" ? appDir : join(appDir, rel);
    for (const entry of readDir(dir, rel === "" ? "app/" : `app/${rel}/`, problems)) {
      const relPath = rel === "" ? entry.name : `${rel}/${entry.name}`;
      if (Buffer.byteLength(relPath) > maxPathBytes) {
        problems.push(`dossier cap: app/${relPath} is a path of ${pretty(Buffer.byteLength(relPath))} bytes (max ${pretty(maxPathBytes)})`);
      }
      entries += 1;
      const stats = lstatSync(join(appDir, relPath));
      if (stats.isDirectory()) walk(relPath);
      else if (stats.isFile()) files.push({ path: relPath, bytes: stats.size });
      else problems.push(`dossier: app/${relPath} is a symbolic link or special file (app/ holds plain files and directories only)`);
    }
  };
  walk("");
  return { files, entries };
}

function checkApp(dest: string, caps: DossierCaps, problems: string[]): void {
  const appDir = join(dest, "app");
  const maxEntries = caps.app_max_files ?? Infinity;
  const maxBytes = caps.app_max_bytes ?? Infinity;
  const maxPathBytes = caps.app_path_max_bytes ?? APP_PATH_MAX_BYTES;
  if (!isDir(appDir)) {
    problems.push("dossier: app/ is missing or not a directory (the site is a directory of static files, its index.html at its root)");
    return;
  }
  const { files, entries } = collectAppFiles(appDir, problems, maxPathBytes);
  if (entries > maxEntries) {
    problems.push(`dossier cap: app/ has ${pretty(entries)} files and directories (max ${pretty(maxEntries)})`);
  }
  const totalBytes = files.reduce((sum, f) => sum + f.bytes, 0);
  if (totalBytes > maxBytes) {
    const biggest = [...files]
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 3)
      .map((f) => `app/${f.path} (${pretty(f.bytes)} bytes)`);
    problems.push(`dossier cap: app/'s files come to ${pretty(totalBytes)} bytes (max ${pretty(maxBytes)}); the largest: ${biggest.join(", ")}`);
  }
  const index = files.find((f) => f.path === "index.html");
  if (index === undefined) {
    problems.push("dossier: app/index.html is missing (the page a browser opens, at app/'s root)");
  } else if (index.bytes > INDEX_HTML_MAX_BYTES) {
    problems.push(`dossier cap: app/index.html is ${pretty(index.bytes)} bytes (max ${pretty(INDEX_HTML_MAX_BYTES)})`);
  }
}

function checkScreenshots(dest: string, caps: DossierCaps, problems: string[]): void {
  const shotsDir = join(dest, "screenshots");
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDir(shotsDir)) {
    problems.push("dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)");
    return;
  }
  const names = readDir(shotsDir, "screenshots/", problems)
    .filter((e) => e.isFile() && !e.name.startsWith("."))
    .map((e) => e.name)
    .sort();
  if (names.length === 0) problems.push("dossier: screenshots/ holds no image (the first by name is the cover)");
  if (names.length > maxShots) {
    problems.push(`dossier cap: screenshots/ has ${pretty(names.length)} files (max ${pretty(maxShots)}): ${names.join(", ")}`);
  }
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const name of names) {
    const path = join(shotsDir, name);
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      problems.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
    }
    if (lstatSync(path).size > maxShotBytes) {
      problems.push(`dossier cap: screenshots/${name} is ${pretty(lstatSync(path).size)} bytes (max ${pretty(maxShotBytes)})`);
    }
    const head = Buffer.alloc(8);
    const fd = openSync(path, "r");
    try {
      readSync(fd, head, 0, 8, 0);
    } finally {
      closeSync(fd);
    }
    const isPng = head.equals(pngMagic);
    const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    if (!isPng && !isJpeg) {
      problems.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images: keep a file such as shots.json beside it)`);
    }
  }
}

/** Every refusal buildDossier would make of `dest` under `caps`, one line each. */
function findAllRefusals(dest: string, caps: DossierCaps): string[] {
  const problems: string[] = [];
  checkApp(dest, caps, problems);
  checkScreenshots(dest, caps, problems);
  return problems;
}

/** What main.ts prints on stderr when buildDossier refuses: every refusal, then buildDossier's own words. */
function describeRefusal(dest: string, caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = findAllRefusals(dest, caps);
  } catch {
    // A file that went away mid-walk: buildDossier's own words below still name what it refused.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length === 1 ? "1 reason" : `${found.length} reasons`}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join("\n");
}
