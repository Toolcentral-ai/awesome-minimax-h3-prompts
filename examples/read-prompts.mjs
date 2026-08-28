#!/usr/bin/env node
import { readFileSync } from "node:fs";

const prompts = JSON.parse(readFileSync(new URL("../data/minimax-h3-prompts.json", import.meta.url), "utf8"));
console.log(`${prompts.length} MiniMax H3 prompts`);
for (const prompt of prompts.slice(0, 5)) {
  console.log(`- [${prompt.inputMode}] ${prompt.title}: ${prompt.source.caseUrl}`);
}
