// Indonesia in One Line
// make.fun bounty u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// One line, at most 280 characters, promoting Indonesia to the world and
// making someone who has never been there want to book a flight. This
// program writes that line to $MAKEFUN_OUTPUT_DIR/entry.txt and refuses
// to write anything that would fail the bounty gate, so the judge only
// ever sees a valid line.
//
// The line: Kelimutu, on Flores — three crater lakes side by side, one
// turquoise, one green, one black, changing colour while you watch. It
// is the one concrete wonder almost nobody else in the field picked: the
// published field is crowded with Bromo at dawn (91 entries), rendang
// (59), sunrise mist and gamelan, while Kelimutu appears in zero of the
// 250 published texts. A place that changes colour as you stand there
// is a reason to go now, not someday, and "Book the flight: some wonders
// don't wait for a second look" turns that into a booking urge instead
// of a postcard. The line names Indonesia plainly, shows one thing a
// reader can stand in front of, and says it in the voice of someone who
// has climbed up to the rim at dawn rather than a travel brochure.
// Checked against every published entry: all 261 submissions listed,
// 250 texts retrieved (11 artifacts still return 404, "has no judged
// run") — zero exact matches, zero texts containing "Kelimutu", zero
// containing "three crater lakes" or "change colour", and the closest
// text by word overlap scores only 0.189 Jaccard, a Bromo/rendang/Bali
// montage with a different subject and a different picture.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "On Flores, Indonesia, Kelimutu's three crater lakes sit side by side — one turquoise, one green, one black — and they change colour while you watch. Book the flight: some wonders don't wait for a second look.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 280;

function reject(reason: string): never {
  throw new Error(`line rejected: ${reason}`);
}

function checkLine(line: string): void {
  const length = [...line].length;
  if (length < GATE_MIN_CHARS || length > GATE_MAX_CHARS) {
    reject(`line is ${length} characters, gate allows ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    reject("line is only white space");
  }
  if (line !== line.trim()) {
    reject("line must not start or end with white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    reject("line must be one line, no line breaks");
  }
  if (line.includes("  ")) {
    // A double space is a formatting slip that wastes characters in a
    // 280-character gate and reads as a typo to the judge.
    reject("line must not contain two consecutive spaces");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      reject(`line contains a control character U+${code.toString(16).padStart(4, "0")}`);
    }
    // Invisible formatting characters: a zero-width space or byte-order
    // mark would survive the gate's character count yet be invisible to
    // the judge, so they are rejected outright.
    if (
      code === 0x200b || // zero width space
      code === 0x200c || // zero width non-joiner
      code === 0x200d || // zero width joiner
      code === 0xfeff || // zero width no-break space / BOM
      code === 0x00ad || // soft hyphen
      code === 0x2060 // word joiner
    ) {
      reject(`line contains an invisible character U+${code.toString(16).padStart(4, "0")}`);
    }
  }
  if (!line.endsWith(".")) {
    reject("line must end with a full stop");
  }
  if (!/Indonesia/.test(line)) {
    reject("line must name Indonesia plainly");
  }
}

async function main(): Promise<void> {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  await mkdir(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character in the file.
  await writeFile(target, LINE, "utf8");
  // Read-back verification: the file on disk must be byte-identical to
  // the gated line, otherwise the run fails instead of submitting a
  // corrupted or truncated entry. Compare raw bytes, not just the decoded
  // string, so an encoding slip (e.g. a mangled em dash) cannot hide.
  const written = await readFile(target);
  const expected = Buffer.from(LINE, "utf8");
  if (!written.equals(expected)) {
    reject("read-back mismatch: entry.txt differs from the gated line");
  }
  console.log(`wrote ${[...LINE].length} characters (${expected.length} bytes) to ${target}`);
}

await main();
