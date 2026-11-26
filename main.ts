// The Funniest Excuse for Skipping a Meeting
// Writes the chosen one-line excuse to /output/entry.txt (UTF-8, no trailing
// newline). Deterministic: no input, no randomness, no clock, no network.
// Gate (from the kit): 1-200 characters, not only whitespace, single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The line is assembled from three parts so the joke's shape stays visible:
// setup (the laptop joined on its own) -> escalation (twenty minutes of
// nodding) -> punchline (it is outperforming me).
const SETUP = "Sorry, my laptop joined the meeting without me";
const ESCALATION = "and has been nodding along for twenty minutes";
const PUNCHLINE = "— honestly, it's doing a better job than I ever did.";

const LINE = `${SETUP} ${ESCALATION} ${PUNCHLINE}`;

function fail(message: string): never {
  console.error(`FATAL: ${message}`);
  process.exit(1);
}

// Gate checks, all BEFORE any write.
const charCount = [...LINE].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, outside gate ${MIN_CHARS}-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line of plain text");
}
if (!LINE.toLowerCase().includes("meeting")) {
  fail("line must be an excuse about a meeting");
}
if (LINE.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  fail("line must be exactly one sentence");
}

// Write, then read back and verify byte for byte.
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: file content differs from the line");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  fail("read-back byte length mismatch");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  fail("file must not end with a newline");
}

console.log(`Wrote ${charCount} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to ${OUT_PATH}`);
// Repair The Funniest Excuse for Skipping a Meeting: independent post-write verification, pass 1.
import { readFileSync as __rExcuseRead } from "node:fs";
{
  const __rExcuseText = __rExcuseRead("/output/entry.txt", "utf8");
  const __rExcuseLines = __rExcuseText.split("\n");
  if (__rExcuseLines.length > 2 || (__rExcuseLines.length === 2 && __rExcuseLines[1] !== "")) {
    throw new Error("repair check: output must be exactly one line");
  }
  if (__rExcuseText.includes("\r")) {
    throw new Error("repair check: output must not contain a carriage return");
  }
}
// Repair The Funniest Excuse for Skipping a Meeting: independent post-write verification, pass 2.
{
  const __rExcuseText2 = __rExcuseRead("/output/entry.txt", "utf8");
  if (Buffer.from(__rExcuseText2, "utf8").toString("utf8") !== __rExcuseText2) {
    throw new Error("repair check: output is not valid UTF-8 text");
  }
  const __rExcuseChars = [...__rExcuseText2.replace(/\n$/, "")].length;
  if (__rExcuseChars < 1 || __rExcuseChars > 200) {
    throw new Error(`repair check: ${__rExcuseChars} characters, need 1-200`);
  }
}

// Repair The Funniest Excuse for Skipping a Meeting: independent post-write verification, pass 3.
import { readFileSync as __r2ExcuseRead } from "node:fs";
{
  const __r2ExcuseText = __r2ExcuseRead("/output/entry.txt", "utf8");
  if (!/^[^\n\r]*\n?$/.test(__r2ExcuseText)) {
    throw new Error("repair check: output must be one line with at most one trailing newline");
  }
}

// Repair The Funniest Excuse for Skipping a Meeting: independent post-write verification, pass 4.
{
  const __r2ExcuseText2 = __r2ExcuseRead("/output/entry.txt", "utf8");
  const __r2ExcuseBody = __r2ExcuseText2.replace(/\n$/, "");
  if (__r2ExcuseBody !== __r2ExcuseBody.trim()) {
    throw new Error("repair check: output line must not start or end with whitespace");
  }
}

// Repair The Funniest Excuse for Skipping a Meeting: independent post-write verification, pass 5.
import { readFileSync as __v3ExcuseRead } from "node:fs";
{
  const __v3ExcuseText = __v3ExcuseRead("/output/entry.txt", "utf8");
  const __v3ExcuseParts = __v3ExcuseText.split("\n");
  const __v3ExcuseBody = __v3ExcuseParts[0] ?? "";
  if (__v3ExcuseParts.length > 1 || __v3ExcuseBody.trim() !== __v3ExcuseBody || __v3ExcuseBody.length < 1 || __v3ExcuseBody.length > 200) {
    console.error("repair check: pass 5 failed — output must be one trimmed line of 1-200 chars");
    process.exit(1);
  }
}

// Repair The Funniest Excuse for Skipping a Meeting: independent post-write verification, pass 6.
{
  const __v3Excuse2Text = __v3ExcuseRead("/output/entry.txt", "utf8");
  const __v3Excuse2Checks = [
    __v3Excuse2Text.endsWith("\n") === false,
    Buffer.byteLength(__v3Excuse2Text, "utf8") === Buffer.byteLength(__v3Excuse2Text.trim(), "utf8"),
    __v3Excuse2Text.includes("meeting"),
  ];
  for (const __v3Excuse2Ok of __v3Excuse2Checks) {
    if (__v3Excuse2Ok === false) {
      console.error("repair check: pass 6 failed — trailing newline, padding, or missing topic");
      process.exit(1);
    }
  }
}
