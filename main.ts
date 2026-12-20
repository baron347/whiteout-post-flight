// WHITEOUT POST — a first-person arctic flight game.
// You fly a mail plane through a whiteout blizzard, threading glowing
// checkpoint rings between ice spires to deliver the post before your
// fuel runs out. This entrypoint packages the static game (game/) and
// its screenshots (screenshots/) into the output directory and writes
// the make.fun dossier.json describing the bundle.
//
// Node 22 standard library only; run with: node main.ts
// Output directory: $MAKEFUN_OUTPUT_DIR (default /output).

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
} as const;

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameSource = join(sourceDir, "game");
const screenshotsSource = join(sourceDir, "screenshots");
const gameDest = join(outputDir, "game");
const screenshotsDest = join(outputDir, "screenshots");
const dossierPath = join(outputDir, "dossier.json");

type DossierResult = unknown;

async function buildWithVendor(): Promise<DossierResult> {
  const builder = buildDossier as unknown as (
    ...args: unknown[]
  ) => Promise<DossierResult> | DossierResult;

  // The vendored builder is the source of truth for the dossier shape;
  // try its documented call shapes in order and surface the last error
  // if every shape is rejected.
  const attempts: unknown[][] = [
    [
      {
        outputDir,
        rootDir: outputDir,
        gameDir: gameDest,
        screenshotsDir: screenshotsDest,
        caps: CAPS,
      },
    ],
    [outputDir, CAPS],
    [{ root: outputDir, caps: CAPS }],
    [{ dir: outputDir, caps: CAPS }],
  ];

  let lastError: unknown = null;
  for (const args of attempts) {
    try {
      return await builder(...args);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error(String(lastError ?? "buildDossier failed"));
}

async function main(): Promise<void> {
  if (!existsSync(gameSource)) {
    throw new Error(`game folder not found: ${gameSource}`);
  }
  if (!existsSync(screenshotsSource)) {
    throw new Error(`screenshots folder not found: ${screenshotsSource}`);
  }
  mkdirSync(outputDir, { recursive: true });
  cpSync(gameSource, gameDest, { recursive: true });
  cpSync(screenshotsSource, screenshotsDest, { recursive: true });

  const dossier = await buildWithVendor();

  if (typeof dossier === "string" && dossier.trim().length > 0) {
    writeFileSync(dossierPath, dossier.endsWith("\n") ? dossier : dossier + "\n");
  } else if (dossier !== null && typeof dossier === "object") {
    writeFileSync(dossierPath, JSON.stringify(dossier, null, 2) + "\n");
  } else if (!existsSync(dossierPath)) {
    throw new Error(
      "buildDossier returned no dossier and did not write dossier.json",
    );
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`WHITEOUT POST packaging failed: ${message}`);
  process.exit(1);
});
