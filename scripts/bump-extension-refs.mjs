#!/usr/bin/env node
// Bump every non-local extension entry to the upstream default-branch HEAD.
// Local recipes (`local:<name>`) and our own packages repo stay pinned.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const REGISTRY = "ci/extension/registry.json";
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error("GITHUB_TOKEN is required");
  process.exit(1);
}
const doc = JSON.parse(readFileSync(REGISTRY, "utf8"));
const entries = doc.packages ?? doc;
let changed = 0;

async function head(repo) {
  const res = await fetch(`https://api.github.com/repos/${repo}/commits/HEAD`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`${repo}: HTTP ${res.status}`);
  return (await res.json()).sha;
}

for (const entry of entries) {
  if (entry.source !== "extension") continue;
  if (!entry.repo || entry.repo.startsWith("wuyuzaddd/combinewrt-packages")) continue;
  if (typeof entry.recipe === "string" && entry.recipe.startsWith("local:")) continue;
  const sha = await head(entry.repo);
  if (!sha || sha === entry.ref) continue;
  const subdir = entry.subdir ?? ".";
  const recipe = `github:${entry.repo}@${sha}/${subdir}`;
  entry.ref = sha;
  entry.pin = sha;
  entry.recipe = recipe;
  entry.recipeHash = createHash("sha256").update(recipe).digest("hex");
  changed += 1;
  console.log(`bump ${entry.name}: ${entry.ref?.slice(0, 8)} -> ${sha.slice(0, 8)}`);
}

writeFileSync(REGISTRY, `${JSON.stringify(doc, null, 2)}\n`);
console.log(`changed=${changed}`);
