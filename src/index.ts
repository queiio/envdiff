#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { diffEnv } from "./diff.js";
import { bold, cyan, dim, green, red, yellow } from "./format.js";
import { parseEnv } from "./parser.js";

const USAGE = `envdiff — compare an .env file against a reference template

Usage:
  envdiff [actual] [expected]

Defaults:
  actual   = .env
  expected = .env.example

Flags:
  -h, --help     show this help

Exit codes:
  0  all expected keys present
  1  one or more keys missing
  2  a file does not exist`;

function main(): number {
  const args = process.argv.slice(2);
  if (args.includes("-h") || args.includes("--help")) {
    console.log(USAGE);
    return 0;
  }

  const actualPath = resolve(args[0] ?? ".env");
  const expectedPath = resolve(args[1] ?? ".env.example");

  for (const path of [actualPath, expectedPath]) {
    if (!existsSync(path)) {
      console.error(red(`error: file not found: ${path}`));
      return 2;
    }
  }

  const actual = parseEnv(readFileSync(actualPath, "utf8"));
  const expected = parseEnv(readFileSync(expectedPath, "utf8"));
  const { missing, empty, extra } = diffEnv(actual, expected);

  console.log(dim(`actual:   ${actualPath}`));
  console.log(dim(`expected: ${expectedPath}`));
  console.log();

  if (missing.length === 0 && empty.length === 0 && extra.length === 0) {
    console.log(green("all expected keys present, no extras, no empty values"));
    return 0;
  }

  if (missing.length > 0) {
    console.log(bold(red(`missing (${missing.length}):`)));
    for (const key of missing) console.log(red(`  - ${key}`));
    console.log();
  }
  if (empty.length > 0) {
    console.log(bold(yellow(`empty (${empty.length}):`)));
    for (const key of empty) console.log(yellow(`  - ${key}`));
    console.log();
  }
  if (extra.length > 0) {
    console.log(bold(cyan(`extra (${extra.length}):`)));
    for (const key of extra) console.log(cyan(`  + ${key}`));
    console.log();
  }

  return missing.length > 0 ? 1 : 0;
}

process.exit(main());
