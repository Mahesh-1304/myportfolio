#!/usr/bin/env node
/**
 * Deterministic static asset, source safety, and prerendered HTML audit
 * for Next.js App Router sites.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const HTML_DIR = path.join(ROOT, ".next", "server", "app");
const SOURCE_DIRS = ["app", "components", "lib"];

const failures = [];
const warnings = [];
const passed = [];

function walkFiles(dir, extensions) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Verify all local public asset paths referenced in source files exist
const sourceFiles = SOURCE_DIRS.flatMap((d) =>
  walkFiles(path.join(ROOT, d), [".ts", ".tsx", ".js", ".jsx", ".css"])
);

const localAssetRegex = /["'`](\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|svg|ico|woff2?|mp4|pdf))["'`]/g;
const checkedAssets = new Set();

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, "utf8");
  let match;
  while ((match = localAssetRegex.exec(content)) !== null) {
    const assetPath = match[1];
    if (checkedAssets.has(assetPath)) continue;
    checkedAssets.add(assetPath);
    const diskPath = path.join(PUBLIC_DIR, assetPath.slice(1));
    if (!fs.existsSync(diskPath)) {
      failures.push(
        `Missing public asset "${assetPath}" referenced in ${path.relative(ROOT, file)}`
      );
    }
  }

  // Check target="_blank" links include rel="noopener"
  const blankTargetLines = content.split("\n");
  blankTargetLines.forEach((line, idx) => {
    if (line.includes('target="_blank"') && !content.includes("noopener")) {
      warnings.push(
        `Possible missing rel="noopener noreferrer" near ${path.relative(ROOT, file)}:${idx + 1}`
      );
    }
  });
}

if (checkedAssets.size > 0 && failures.length === 0) {
  passed.push(`Verified ${checkedAssets.size} referenced public asset(s) exist on disk.`);
}

// 2. Audit prerendered HTML files
const htmlFiles = walkFiles(HTML_DIR, [".html"]).filter(
  (f) => !path.basename(f).startsWith("_")
);

if (htmlFiles.length === 0) {
  failures.push("No prerendered route HTML files found in .next/server/app. Run production build first.");
} else {
  for (const htmlFile of htmlFiles) {
    const rel = path.relative(HTML_DIR, htmlFile);
    const html = fs.readFileSync(htmlFile, "utf8");

    if (!/<html[^>]+lang="[a-zA-Z-]+"/i.test(html)) {
      failures.push(`${rel}: Missing lang attribute on <html>`);
    }

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      failures.push(`${rel}: Missing or empty <title>`);
    }

    if (!/<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html)) {
      failures.push(`${rel}: Missing <meta name="description">`);
    }

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      warnings.push(`${rel}: Expected 1 <h1> landmark, found ${h1Count}`);
    }

    // Check for leaked placeholder text
    const leaked = html.match(/\b(Lorem ipsum|TODO:|FIXME:|Contact Page)\b/i);
    if (leaked) {
      failures.push(`${rel}: Found placeholder text "${leaked[0]}"`);
    }

    // Check <img> tags without alt attribute
    const imgs = html.match(/<img\b[^>]*>/gi) || [];
    for (const img of imgs) {
      if (!/\balt=/.test(img)) {
        failures.push(`${rel}: Found <img> missing alt attribute`);
      }
    }
  }
  passed.push(`Audited ${htmlFiles.length} prerendered route HTML file(s): ${htmlFiles.map((f) => path.basename(f)).join(", ")}`);
}

// 3. Report summary
console.log("=== Web QA Suite: Static & Markup Audit ===");
for (const msg of passed) console.log(`PASS: ${msg}`);
for (const msg of warnings) console.log(`WARN: ${msg}`);
for (const msg of failures) console.log(`FAIL: ${msg}`);

if (failures.length > 0) {
  console.error(`\nAudit failed with ${failures.length} error(s).`);
  process.exit(1);
}

console.log(`\nAudit passed (${warnings.length} warning(s)).`);
