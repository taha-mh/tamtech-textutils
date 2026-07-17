import { readdir, readFile, stat } from "node:fs/promises";
import { extname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const ignoredProtocols = /^(?:https?:|mailto:|tel:|data:|javascript:|#)/i;
const failures = [];

async function collectFiles(directory, files = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) await collectFiles(path, files);
    else files.push(path);
  }
  return files;
}

function fail(file, message) {
  failures.push(`${file.replace(`${root}\\`, "")}: ${message}`);
}

async function validateReference(file, value) {
  if (!value || ignoredProtocols.test(value) || value.startsWith("//")) return;
  const clean = decodeURIComponent(value.split(/[?#]/)[0]);
  if (!clean) return;
  const target = clean === "/"
    ? resolve(root, "index.html")
    : clean.startsWith("/")
      ? resolve(root, `.${clean}`)
      : resolve(file, "..", clean);
  try {
    if (!(await stat(target)).isFile()) fail(file, `reference is not a file: ${value}`);
  } catch {
    fail(file, `missing referenced file: ${value}`);
  }
}

const files = await collectFiles(root);
const htmlFiles = files.filter((file) => extname(file) === ".html");

for (const file of htmlFiles) {
  const source = await readFile(file, "utf8");
  const markup = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  if (!/<!doctype html>/i.test(source)) fail(file, "missing HTML doctype");
  if (!/<html[^>]+lang=["'][^"']+["']/i.test(source)) fail(file, "missing document language");
  if (!/<meta[^>]+charset=["']?utf-8/i.test(source)) fail(file, "missing UTF-8 charset");
  if (!/<title>[^<]+<\/title>/i.test(source)) fail(file, "missing page title");
  if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']+/i.test(source)) fail(file, "missing meta description");

  const ids = [...source.matchAll(/\sid=["']([^"']+)["']/gi)].map((match) => match[1]);
  for (const id of new Set(ids)) {
    if (ids.filter((candidate) => candidate === id).length > 1) fail(file, `duplicate id: ${id}`);
  }

  for (const match of markup.matchAll(/\s(?:href|src)=["']([^"']+)["']/gi)) {
    await validateReference(file, match[1]);
  }
}

if (failures.length) {
  console.error(`Validation failed with ${failures.length} problem(s):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Validated ${htmlFiles.length} HTML pages and ${files.length} repository files.`);

