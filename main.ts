#!/usr/bin/env node
// main.ts — copy game/ + screenshots/ into the output dir, then write dossier.json
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  mkdirSync(outDir, { recursive: true });
  for (const name of ["game", "screenshots"]) {
    const src = join(root, name);
    if (existsSync(src)) cpSync(src, join(outDir, name), { recursive: true });
  }
  let dossier: unknown;
  try {
    dossier = buildDossier({
      entryDir: root,
      gameDir: join(root, "game"),
      screenshotsDir: join(root, "screenshots"),
      outDir,
      caps,
    });
  } catch (e) {
    // retry positional args in case vendor expects them
    if (!(e instanceof TypeError)) throw e;
    dossier = buildDossier(join(root, "game"), join(root, "screenshots"), outDir, caps);
  }
  if (dossier != null) {
    writeFileSync(
      join(outDir, "dossier.json"),
      typeof dossier === "string" ? dossier : JSON.stringify(dossier, null, 2)
    );
  }
  console.log("dossier written to", outDir);
} catch (err: any) {
  console.error(String(err?.message ?? err));
  process.exit(1);
}
