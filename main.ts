// THE DAY IN THE WORLD — Sunday 29 November 2026 on one page.
//
// This entry is a single 1024x1024 front page (entry.png, kept beside this
// file) that packs the whole day into one image: a lead story on Spain's
// snap election, in which the People's Party and Vox won a majority and
// Pedro Sánchez conceded, then 38 more dated stories in three columns —
// world and conflict, politics, disasters and health, economy and
// business, science, space and tech, sport, culture and life — under a
// markets ticker.
//
// The program's whole job is to deliver that page to the grader unchanged:
// it copies entry.png to a file also named entry.png inside the output
// directory (the harness sets MAKEFUN_OUTPUT_DIR, or /output by default). It uses
// nothing but the Node 22 standard library and touches no network, so two
// runs always produce exactly the same bytes.
//
// Run it locally the same way the harness does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grading container.)

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// The output directory exists in the grading container, but create it when
// it does not, so a local run in a fresh checkout works the same way.
mkdirSync(outDir, { recursive: true });

copyFileSync(source, target);

// Verify the delivery before reporting it: the bytes written must be the
// bytes of the committed page, or the run has failed and must say so.
const expected = readFileSync(source);
const written = readFileSync(target);
if (!written.equals(expected)) {
  throw new Error(
    `the-day-in-the-world: verification failed: ${target} holds ${written.length} bytes, expected ${expected.length}`,
  );
}

// A one-line receipt on stderr (stdout stays clean): what was delivered.
const { size } = statSync(target);
console.error(`the-day-in-the-world: wrote ${target} (${size} bytes, verified identical)`);
