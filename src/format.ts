const CODES = {
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  dim: "\x1b[2m",
  bold: "\x1b[1m",
  reset: "\x1b[0m",
} as const;

const enabled = process.stdout.isTTY && process.env.NO_COLOR === undefined;

function paint(code: string, text: string): string {
  return enabled ? `${code}${text}${CODES.reset}` : text;
}

export const red = (s: string) => paint(CODES.red, s);
export const yellow = (s: string) => paint(CODES.yellow, s);
export const cyan = (s: string) => paint(CODES.cyan, s);
export const green = (s: string) => paint(CODES.green, s);
export const dim = (s: string) => paint(CODES.dim, s);
export const bold = (s: string) => paint(CODES.bold, s);
