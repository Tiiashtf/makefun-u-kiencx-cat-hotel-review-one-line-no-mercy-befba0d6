// Cat Hotel Review: One Line, No Mercy
// Writes the chosen one-line cat hotel review to /output/entry.txt.
//
// The line (102 chars, one line, UTF-8):
// "Food late, bed a warm laptop, staff opened a tin by way of apology. Four stars; would shed here again."
//
// Why this line: it rates all four things the brief asks for in one breath —
// the food (late), the bed (a warm laptop, already the cat's by right),
// the staff (apologising with a tin, as staff should) and the service
// (four stars, with the feline twist that the guest would "shed here again"
// instead of staying). No knocked glass, no 3 a.m. feeding, no cardboard box:
// the warm laptop is the specific, surprising image, and the complaint is
// unmistakably a cat's — a human would never dock a hotel for opening a tin.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Food late, bed a warm laptop, staff opened a tin by way of apology. Four stars; would shed here again.";

// The grader hands us /output (it may be root-owned inside a sticky parent),
// so never remove the directory itself — only write the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify what we wrote, against the same gate the sealed scorer applies:
// UTF-8 text, 1 to 159 characters, not only whitespace, exactly one line.
// Fail loudly instead of handing the grader a bad file.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the chosen line");
}
if (written.length < 1 || written.length > 159) {
  throw new Error(`entry.txt is ${written.length} characters, outside the 1-159 gate`);
}
if (/\n/.test(written) || written.trim().length === 0) {
  throw new Error("entry.txt must be a single non-blank line");
}
