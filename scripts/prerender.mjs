// Injects the server-rendered app and JSON-LD into dist/index.html, then checks the result.
// Any failure throws or exits non-zero, so a build can never ship an empty shell.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const indexPath = resolve(root, "dist/index.html");
const serverEntry = resolve(root, "dist-ssr/entry-server.js");

const ROOT_MARKER = '<div id="root"></div>';
const HEAD_END = "</head>";
const SECTION_IDS = ["about", "projects", "skills", "experience", "contact"];

const { render, jsonLd, profile, projects, SITE_URL } = await import(pathToFileURL(serverEntry).href);

const template = readFileSync(indexPath, "utf8");
if (template.split(ROOT_MARKER).length !== 2) {
  throw new Error(`prerender: expected exactly one ${ROOT_MARKER} in dist/index.html`);
}
if (!template.includes(HEAD_END)) {
  throw new Error(`prerender: ${HEAD_END} not found in dist/index.html`);
}

const appHtml = render();
// "<" is escaped so no string in the data can close the script element early.
const ldJson = JSON.stringify(jsonLd()).replace(/</g, "\\u003c");
const ldTag = `<script type="application/ld+json">${ldJson}</script>`;

const out = template
  .replace(ROOT_MARKER, () => `<div id="root">${appHtml}</div>`)
  .replace(HEAD_END, () => `${ldTag}\n  ${HEAD_END}`);
writeFileSync(indexPath, out);

// Self-verification of the written file.
const problems = [];
const written = readFileSync(indexPath, "utf8");

const rootStart = written.indexOf('<div id="root">');
const bodyEnd = written.lastIndexOf("</body>");
const rootHtml = rootStart >= 0 && bodyEnd > rootStart ? written.slice(rootStart, bodyEnd) : "";
const rootText = decodeEntities(
  rootHtml
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]*>/g, " "),
)
  .replace(/\s+/g, " ")
  .trim();

if (rootText.length === 0) problems.push("root has no text");
if (!rootText.includes(profile.name)) problems.push(`root text lacks name "${profile.name}"`);
for (const { title } of projects) {
  if (!rootText.includes(title)) problems.push(`root text lacks project title "${title}"`);
}

for (const id of SECTION_IDS) {
  if (!new RegExp(String.raw`<section[^>]*\sid="${id}"`).test(rootHtml)) problems.push(`root lacks section id "${id}"`);
}

const canonical = written.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
if (canonical !== SITE_URL) problems.push(`canonical href is ${canonical}, expected ${SITE_URL}`);
const ogUrl = written.match(/<meta property="og:url" content="([^"]*)"/)?.[1];
if (ogUrl !== SITE_URL) problems.push(`og:url content is ${ogUrl}, expected ${SITE_URL}`);
const IMAGE_URL = `${SITE_URL}profile.png`;
const ogImage = written.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
if (ogImage !== IMAGE_URL) problems.push(`og:image content is ${ogImage}, expected ${IMAGE_URL}`);

const ldMatch = written.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ldMatch) {
  problems.push("JSON-LD block missing");
} else {
  try {
    const parsed = JSON.parse(ldMatch[1]);
    if (parsed.name !== profile.name) problems.push("JSON-LD name does not match profile");
    if (parsed["@type"] !== "Person") problems.push(`JSON-LD @type is ${parsed["@type"]}, expected Person`);
    if (parsed.url !== SITE_URL) problems.push(`JSON-LD url is ${parsed.url}, expected ${SITE_URL}`);
    if (parsed.image !== IMAGE_URL) problems.push(`JSON-LD image is ${parsed.image}, expected ${IMAGE_URL}`);
  } catch (err) {
    problems.push(`JSON-LD does not parse: ${err.message}`);
  }
}

for (const file of ["robots.txt", "sitemap.xml", "profile.png"]) {
  if (!existsSync(resolve(root, "dist", file))) problems.push(`dist/${file} is missing`);
}

if (problems.length > 0) {
  console.error("prerender: verification failed");
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  `prerender: ok (${rootText.length} chars of text, ${projects.length} project titles, JSON-LD valid)`,
);

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}
