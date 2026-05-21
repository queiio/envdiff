import type { EnvMap } from "./parser.js";

export interface EnvDiff {
  missing: string[];
  empty: string[];
  extra: string[];
}

export function diffEnv(actual: EnvMap, expected: EnvMap): EnvDiff {
  const missing: string[] = [];
  const empty: string[] = [];
  for (const key of expected.keys()) {
    if (!actual.has(key)) {
      missing.push(key);
    } else if (actual.get(key) === "") {
      empty.push(key);
    }
  }
  const extra: string[] = [];
  for (const key of actual.keys()) {
    if (!expected.has(key)) extra.push(key);
  }
  return {
    missing: missing.sort(),
    empty: empty.sort(),
    extra: extra.sort(),
  };
}
