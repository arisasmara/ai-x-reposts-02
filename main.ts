// main.ts — makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry is the X posts themselves: posts of your own on X, all from one
// public account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your
// play code in each one's own words. This program only hands in their
// addresses: it reads POSTS.json from the repository root and writes it
// byte-for-byte to /output/POSTS.json, where the gate reads it. Nothing this
// program writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const destPath = join(OUTPUT_DIR, 'POSTS.json');

function fail(message: string, err: unknown): never {
  console.error(`${message}: ${(err as Error).message}`);
  process.exit(1);
}

let posts: Buffer;
try {
  posts = readFileSync(sourcePath);
} catch (err) {
  fail(`Could not read POSTS.json from ${sourcePath}`, err);
}

// Refuse to hand in a file the gate could never accept: an empty file, or
// one that is not JSON at all (for example a truncated write). The bytes
// written below are still the input's bytes, unchanged.
if (posts.length === 0) {
  console.error(`POSTS.json at ${sourcePath} is empty, nothing to hand in.`);
  process.exit(1);
}
try {
  JSON.parse(posts.toString('utf-8'));
} catch (err) {
  fail(`POSTS.json at ${sourcePath} is not valid JSON`, err);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(destPath, posts);
} catch (err) {
  fail(`Could not write POSTS.json to ${destPath}`, err);
}
