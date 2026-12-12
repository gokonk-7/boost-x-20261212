// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261212-2000), Node 22, standard library only.
//
// The entry itself is the four X posts listed in POSTS.json: each one quotes
// or directly replies to a different newest @makefunai post, carries make.fun
// and the play code makefun-sand-seagull-foam in its own words, and the same
// account liked each make.fun post answered. The house reads POSTS.json from
// this repository and the posts' reposts, quotes and likes from X.
//
// This program only copies POSTS.json into the output directory and exits 0,
// deterministically, with no network access. Nothing it writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
