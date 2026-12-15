/**
 * awssesh has a successor: stayin, a new tool rather than a port. Everything
 * that tells the user so reads from here, so the wording is written once.
 */

export const SUCCESSOR_NAME = "stayin";
export const SUCCESSOR_URL = "https://github.com/tux86/stayin";

/** One line, short enough for the dashboard's status row. */
export const DEPRECATION_SHORT = `awssesh is now ${SUCCESSOR_NAME} → ${SUCCESSOR_URL}`;

/**
 * The full notice, for the terminal once the dashboard has handed it back and
 * for the commands a person runs by hand.
 */
export function deprecationNotice(): string {
  return [
    `awssesh is deprecated. Its successor is ${SUCCESSOR_NAME}: a new tool, written in Rust,`,
    `that keeps every credential alive from one dashboard. AWS today, more to come.`,
    `Your profiles and ⟳ settings carry over, and the same commands still work.`,
    `Get it at ${SUCCESSOR_URL}`,
  ].join("\n");
}

/**
 * Print the notice to stderr, never stdout: `eval $(awssesh export …)` and
 * `credential_process` parse stdout, and a notice in there would break them.
 */
export function printDeprecationNotice(stream: { write: (text: string) => unknown } = process.stderr): void {
  stream.write(`\n${deprecationNotice()}\n`);
}
