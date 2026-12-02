// Builds open-source-resume.pdf from README.md, so the two never drift apart.
// Usage: npm install && npm run build   (needs Google Chrome or Chromium)
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { marked } from "marked";

const md = readFileSync("README.md", "utf8")
  .replace(/^PDF version:.*\n\n?/m, "") // the PDF doesn't need a link to itself
  .replace(/^## License[\s\S]*$/m, ""); // nor the license section

const css = `
@page { size: letter; margin: 0.6in 0.65in; }
body { font: 10.5pt/1.5 "Helvetica Neue", Helvetica, Arial, sans-serif; color: #161412; }
h1 { font-size: 21pt; margin: 0 0 8px; }
h2 { font-size: 14pt; margin: 22px 0 6px; padding-bottom: 3px; border-bottom: 1.5px solid #161412; break-after: avoid; }
h3 { font-size: 11.5pt; margin: 14px 0 2px; break-after: avoid; }
p, ul { margin: 0 0 8px; }
li { margin: 2px 0; }
a { color: #1f4fb3; text-decoration: none; }
code { font: 9.5pt Menlo, Consolas, monospace; background: #f1eee8; padding: 0 3px; border-radius: 2px; }
blockquote { margin: 8px 0; padding: 8px 12px; background: #f5f2ec; border-left: 3px solid #b3341f; font-size: 9.5pt; }
blockquote p { margin: 0; }
table { border-collapse: collapse; width: 100%; font-size: 9pt; break-inside: avoid; }
th, td { text-align: left; padding: 4px 6px; border-bottom: 1px solid #d9d2c5; vertical-align: top; }
th { border-bottom: 1.5px solid #161412; }
`;

writeFileSync(
  "resume.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Jordan Last: open source resume</title><style>${css}</style></head><body>${marked.parse(md)}</body></html>`,
);

const chrome = process.env.CHROME || "google-chrome";
execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${process.cwd()}/open-source-resume.pdf`,
  `file://${process.cwd()}/resume.html`,
]);
console.log("wrote open-source-resume.pdf");
