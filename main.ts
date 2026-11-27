// makefun-x-reposts-02 entry (Node 22, standard library only).
// The entry is the posts themselves: seven of my own posts on X, each one a
// quote of a different post from make.fun's newest posts on x.com/makefunai,
// all from the one public account @Fitrafifit_. This program only hands their
// addresses to the grader: it copies POSTS.json from the repository root to
// /output/POSTS.json, where the gate reads it. The house reads each post's
// reposts, quotes and likes from X itself; nothing written here is scored.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');

// Fail loudly if the list is missing or unreadable, instead of handing the
// grader an empty output directory.
const list = JSON.parse(readFileSync(source, 'utf8'));
const posts = list.posts;
if (!Array.isArray(posts) || posts.length === 0) {
  console.error('POSTS.json names no posts');
  process.exit(1);
}

// Every address must be an x.com status link, so a typo fails here in the
// open instead of silently scoring zero at the deadline.
const bad = posts.filter((p) => typeof p !== 'string' || !p.startsWith('https://x.com/') || !p.includes('/status/'));
if (bad.length > 0) {
  console.error(`POSTS.json has ${bad.length} address(es) that are not x.com status links`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`handed in ${posts.length} posts`);
