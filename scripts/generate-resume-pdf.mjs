import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "scripts", "resume.html");
const outPath = path.join(root, "public", "Ravindranath_Yellapu_Resume.pdf");

const candidates = [
  process.env.CHROME_PATH,
  path.join(
    process.env.LOCALAPPDATA || "",
    "Google",
    "Chrome",
    "Application",
    "chrome.exe",
  ),
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const chrome = candidates.find((p) => p && fs.existsSync(p));
if (!chrome) {
  console.error("Chrome/Edge not found. Set CHROME_PATH.");
  process.exit(1);
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
const uri = pathToFileURL(htmlPath).href;
const result = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${outPath}`,
    uri,
  ],
  { stdio: "inherit", windowsHide: true },
);

if (result.status !== 0 || !fs.existsSync(outPath)) {
  console.error("PDF generation failed");
  process.exit(result.status || 1);
}

console.log(`Wrote ${outPath} (${fs.statSync(outPath).size} bytes) on ${os.platform()}`);
