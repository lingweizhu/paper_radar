#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.cwd(), "research-data");

const defaults = new Map([
  ["profile.json", {
    currentVersion: 1,
    versions: [{
      version: 1,
      createdAt: new Date().toISOString(),
      summary: "No research profile has been processed yet.",
      topics: [],
      methods: [],
      mathematics: [],
      categories: [],
      exclusions: [],
      seeds: [],
      changeSummary: ["Created an empty local research profile."],
      sourceInboxIds: [],
    }],
  }],
  ["library.json", { runs: [], papers: [] }],
  ["activity.json", []],
]);

await Promise.all(["inbox", "reports", "uploads"].map((name) =>
  mkdir(path.join(root, name), { recursive: true })
));

const created = [];
for (const [name, value] of defaults) {
  try {
    await writeFile(path.join(root, name), `${JSON.stringify(value, null, 2)}\n`, { flag: "wx" });
    created.push(name);
  } catch (error) {
    if (error?.code !== "EEXIST") throw error;
  }
}

process.stdout.write(created.length
  ? `Initialized ${created.join(", ")} in research-data.\n`
  : "Local research data already exists; nothing was overwritten.\n");
