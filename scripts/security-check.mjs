import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const IGNORE_DIRS = new Set([
  ".git",
  ".next",
  "node_modules",
  "out",
  "dist",
]);

const DISALLOWED_EXTENSIONS = new Set([
  ".exe",
  ".dll",
  ".scr",
  ".vbs",
  ".ps1",
  ".bat",
  ".cmd",
  ".msi",
  ".jar",
  ".com",
  ".pif",
  ".pem",
  ".key",
]);

const DISALLOWED_FILENAMES = new Set([
  ".env",
  ".env.local",
  ".env.production",
  ".env.development",
  "id_rsa",
  "id_ed25519",
]);

const CODE_EXTENSIONS = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".mjs",
  ".cjs",
  ".json",
]);

const SUSPICIOUS_PATTERNS = [
  { name: "Obfuscated eval(atob(...))", regex: /\beval\s*\(\s*atob\s*\(/i },
  { name: "Obfuscated Function(atob(...))", regex: /\bFunction\s*\(\s*atob\s*\(/i },
  { name: "Obfuscated Buffer.from base64 eval", regex: /\beval\s*\(\s*Buffer\.from\s*\(/i },
  { name: "Pipe remote script to shell (curl | sh)", regex: /\b(curl|wget)\b[^\n|]*\|\s*(ba)?sh\b/i },
  { name: "Encoded PowerShell execution", regex: /\bpowershell(\.exe)?\b[^\n]*(-enc|-encodedcommand|iex\b|invoke-expression)/i },
  { name: "Node child_process execution", regex: /\bfrom\s+["'](node:)?child_process["']|require\s*\(\s*["'](node:)?child_process["']\s*\)/i },
  { name: "Hardcoded GitHub Personal Access Token", regex: /\b(ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,})\b/ },
  { name: "Private Key block", regex: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
];

const DANGEROUS_NPM_HOOKS = ["preinstall", "install", "postinstall", "prepare"];

const findings = [];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(ROOT, fullPath).replaceAll("\\", "/");

    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (relPath === "scripts/security-check.mjs") continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (DISALLOWED_EXTENSIONS.has(ext)) {
      findings.push(`Disallowed executable/key file: ${relPath}`);
      continue;
    }

    if (DISALLOWED_FILENAMES.has(entry.name.toLowerCase())) {
      findings.push(`Sensitive secret file committed: ${relPath}`);
      continue;
    }

    if (CODE_EXTENSIONS.has(ext)) {
      const content = fs.readFileSync(fullPath, "utf8");
      for (const { name, regex } of SUSPICIOUS_PATTERNS) {
        if (regex.test(content)) {
          findings.push(`Suspicious pattern (${name}) in ${relPath}`);
        }
      }
    }
  }
}

function checkPackageJson() {
  const pkgPath = path.join(ROOT, "package.json");
  if (!fs.existsSync(pkgPath)) return;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const scripts = pkg.scripts || {};
  for (const hook of DANGEROUS_NPM_HOOKS) {
    if (scripts[hook]) {
      findings.push(`Suspicious npm lifecycle hook "${hook}" in package.json: ${scripts[hook]}`);
    }
  }
}

walk(ROOT);
checkPackageJson();

if (findings.length > 0) {
  console.error("\n[SECURITY GATE FAILED] Issues detected:\n");
  for (const item of findings) {
    console.error(`  - ${item}`);
  }
  console.error("");
  process.exit(1);
}

console.log("[SECURITY GATE PASSED] No suspicious files, patterns, secrets, or risky npm hooks found.");
