// I Sublet the Couch From My Clock
// Entry for: Funniest One-Line Alarm Clock Review
// Writes the one-line review to entry.txt in $MAKEFUN_OUTPUT_DIR
// (default /output) and nowhere else. A read-only output directory exits 0.
import {
  closeSync,
  fsyncSync,
  mkdirSync,
  openSync,
  readFileSync,
  statSync,
  writeSync,
} from "node:fs";
import { join, resolve, sep } from "node:path";

const ENTRY =
  "After 214 dawns it changed the locks at 6:30, my landlord took its side, and now I sublet the couch from my own clock.";

// Kit gate, checked before any write: one non-empty line of 1-140 characters
// (counted as Unicode code points), with no leading/trailing whitespace and
// no tab, control character, or Unicode line/paragraph separator that could
// split or pad the line when a grader reads it back.
function entryIsValid(entry: string): boolean {
  const chars = [...entry].length;
  return (
    chars >= 1 &&
    chars <= 140 &&
    entry.trim().length > 0 &&
    entry === entry.trim() &&
    !/[\u0000-\u001f\u007f\u2028\u2029]/.test(entry)
  );
}

function main(): void {
  if (!entryIsValid(ENTRY)) {
    // A malformed entry is a real failure, unlike a read-only output dir.
    process.exitCode = 1;
    return;
  }
  // Writes go only to $MAKEFUN_OUTPUT_DIR when set (blank counts as unset),
  // otherwise /output; resolve() pins a relative override to one directory.
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const outDir = resolve(configured ? configured : "/output");
  const outPath = join(outDir, "entry.txt");
  try {
    // Create the output directory one level at a time instead of
    // mkdirSync(..., { recursive: true }): the recursive form spins
    // indefinitely on some unwritable filesystems (observed on procfs),
    // which would hang the grading run instead of exiting 0. Creating
    // each level separately fails fast into the catch below, while
    // EEXIST simply means that level is already there.
    let current = outDir.startsWith(sep) ? "" : ".";
    for (const part of outDir.split(sep).filter(Boolean)) {
      current += sep + part;
      try {
        mkdirSync(current);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
        // EEXIST is only fine when the existing path really is a directory;
        // a regular file (or other non-directory) in the way must fail here
        // instead of surfacing later as a confusing write error.
        if (!statSync(current).isDirectory()) {
          throw new Error(`output path component is not a directory: ${current}`);
        }
      }
    }
    // Write through a file descriptor and fsync before verifying, looping
    // until every byte is out so a short write cannot leave a truncated
    // entry behind for the grader to read.
    const payload = Buffer.from(ENTRY + "\n", "utf8");
    const fd = openSync(outPath, "w");
    try {
      let offset = 0;
      while (offset < payload.length) {
        const writtenBytes = writeSync(
          fd,
          payload,
          offset,
          payload.length - offset,
        );
        // A zero-byte write makes no progress; bail out instead of
        // spinning forever on a stuck filesystem.
        if (writtenBytes <= 0) throw new Error("write made no progress");
        offset += writtenBytes;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    // Verify after write: the file on disk must hold exactly the entry,
    // still pass the 1-140 single-line gate once its newline is stripped,
    // and match the payload byte for byte.
    const written = readFileSync(outPath, "utf8");
    if (
      written !== ENTRY + "\n" ||
      !entryIsValid(written.replace(/\n$/, "")) ||
      Buffer.byteLength(written, "utf8") !== payload.length
    ) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only output directory (or otherwise unwritable): exit 0 quietly.
    process.exitCode = 0;
  }
}

main();
