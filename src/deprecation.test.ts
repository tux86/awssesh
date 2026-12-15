import { test, expect } from "bun:test";
import { DEPRECATION_SHORT, SUCCESSOR_URL, deprecationNotice, printDeprecationNotice } from "./deprecation";

test("the notice names the successor and where to get it", () => {
  expect(deprecationNotice()).toContain("deprecated");
  expect(deprecationNotice()).toContain("stayin");
  // A new tool, not a port: say what it is and what it is written in.
  expect(deprecationNotice()).toContain("a new tool, written in Rust");
  expect(deprecationNotice()).toContain(SUCCESSOR_URL);
});

test("the short form fits the status row of a narrow terminal", () => {
  expect(DEPRECATION_SHORT).toContain(SUCCESSOR_URL);
  expect(DEPRECATION_SHORT.length).toBeLessThanOrEqual(60);
});

test("printing goes to the stream it is given, set apart by a blank line", () => {
  let written = "";
  printDeprecationNotice({ write: (text) => (written += text) });
  expect(written.startsWith("\n")).toBe(true);
  expect(written.endsWith("\n")).toBe(true);
  expect(written).toContain(SUCCESSOR_URL);
});
