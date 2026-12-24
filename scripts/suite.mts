// Runs the .cljk test suite with Node alone: no JVM and no `kbb` on PATH.
//
//   node scripts/suite.mts --fetch   check out the engine and libraries (network)
//   node scripts/suite.mts           run test/run.cljk (offline once fetched)
//
// The libraries come from the commit nbb.edn pins, so there is one place to
// move them. Only the pinned library directories are checked out.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ENGINE = { url: "https://github.com/kotoba-lang/org-babashka-nbb.git", sha: "3c10bf3daa5a5b5c7500efef79b0e3936c043fec" };

export type Pins = { url: string; sha: string; roots: string[] };

export function pins(edn: string): Pins {
  const text = edn.replace(/;.*$/gm, "");
  const all = (key: string) => [...text.matchAll(new RegExp(`:${key}\\s+"([^"]+)"`, "g"))].map((m) => m[1]!);
  const [urls, shas, roots] = [all("git/url"), all("git/sha"), all("deps/root")];
  if (!roots.length || urls.length !== roots.length || shas.length !== roots.length) throw new Error("nbb.edn: every library needs :git/url, :git/sha and :deps/root");
  if (new Set(urls).size !== 1 || new Set(shas).size !== 1) throw new Error("nbb.edn: all libraries must share one repository and commit");
  if (!/^[0-9a-f]{40}$/.test(shas[0]!)) throw new Error("nbb.edn: :git/sha must be a full commit id");
  return { url: urls[0]!, sha: shas[0]!, roots };
}

/** The library directories next to `dir` that its deps.edn names. */
export function neighbours(dir: string, edn: string): string[] {
  return [...edn.replace(/;.*$/gm, "").matchAll(/:local\/root\s+"([^"]+)"/g)].map((m) => {
    const to = path.posix.normalize(path.posix.join(dir, m[1]!));
    if (!/^lib\/[\w.-]+$/.test(to)) throw new Error(`${dir}: ${m[1]} is outside lib/`);
    return to;
  });
}

const root = path.resolve(import.meta.dirname, "..");
const engineDir = path.join(root, ".nbb/engine");
const libsDir = path.join(root, ".nbb/kotoba");

function checkOut(dir: string, url: string, sha: string, only: string[]) {
  const git = (...args: string[]) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
  if (!existsSync(path.join(dir, ".git"))) execFileSync("git", ["init", "--quiet", dir]);
  if (only.length) git("sparse-checkout", "set", ...only);
  git("fetch", "--quiet", "--depth", "1", "--filter=blob:none", url, sha);
  // A partial clone reads missing files from its remote.
  git("config", "remote.origin.url", url);
  git("config", "remote.origin.promisor", "true");
  git("config", "remote.origin.partialclonefilter", "blob:none");
  git("checkout", "--quiet", "--detach", sha);
}

/** Whether the output is one finished run without a failure or an error. */
export function passed(output: string): boolean {
  const ran = [...output.matchAll(/^Ran (\d+) tests containing (\d+) assertions\.\n(\d+) failures, (\d+) errors\.$/gm)];
  return ran.length === 1 && Number(ran[0]![2]) > 0 && ran[0]![3] === "0" && ran[0]![4] === "0";
}

/** Every pinned library with the libraries it needs, as far as checked out. */
function closure(roots: string[]): string[] {
  const seen = new Set(roots);
  for (const r of seen) {
    const file = path.join(libsDir, r, "deps.edn");
    if (existsSync(file)) for (const n of neighbours(r, readFileSync(file, "utf8"))) seen.add(n);
  }
  return [...seen];
}

if (import.meta.main) {
  const libs = pins(readFileSync(path.join(root, "nbb.edn"), "utf8"));
  if (process.argv.includes("--fetch")) {
    checkOut(engineDir, ENGINE.url, ENGINE.sha, []);
    // Each checkout can reveal further libraries; stop when none is new.
    for (let known = libs.roots, size = 0; known.length !== size; known = closure(libs.roots)) {
      size = known.length;
      checkOut(libsDir, libs.url, libs.sha, known);
    }
  } else {
    if (!existsSync(path.join(engineDir, "cli.js"))) throw new Error("run `node scripts/suite.mts --fetch` first");
    // An empty configuration: the engine would resolve nbb.edn over the network.
    const config = path.join(root, ".nbb/engine.edn");
    writeFileSync(config, "{}\n");
    const classpath = ["src", "test", ...closure(libs.roots).map((r) => path.join(libsDir, r, "src"))].join(path.delimiter);
    const run = spawnSync(process.execPath, [path.join(engineDir, "cli.js"), "--config", config, "--classpath", classpath, "test/run.cljk"], { cwd: root, encoding: "utf8", env: { ...process.env, KBB_CLASSPATH_TAIL: classpath } });
    process.stdout.write(run.stdout ?? "");
    process.stderr.write(run.stderr ?? "");
    // Success must be reported by the suite itself, not only by the exit code.
    process.exit(run.status === 0 && passed(run.stdout ?? "") ? 0 : 1);
  }
}
