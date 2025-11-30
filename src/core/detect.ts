const fs = require("fs-extra");
const path = require("path");

export type Framework = "react" | "next" | "vite" | null;

/**
 * Detect framework by reading package.json & config files.
 */
export function detectFramework(projectPath: string): Framework {
  const pkgPath = path.join(projectPath, "package.json");

  // No package.json = no detection
  if (!fs.existsSync(pkgPath)) return null;

  let pkg: any;
  try {
    pkg = fs.readJsonSync(pkgPath);
  } catch {
    // corrupted package.json should not crash CLI
    return null;
  }

  // -------------------------
  // Detect Next.js
  // -------------------------
  const nextConfigs = ["next.config.js", "next.config.mjs", "next.config.cjs"];

  if (
    nextConfigs.some((file) => fs.existsSync(path.join(projectPath, file))) ||
    pkg.dependencies?.next
  ) {
    return "next";
  }

  // -------------------------
  // Detect Vite
  // -------------------------
  const viteConfigs = [
    "vite.config.js",
    "vite.config.ts",
    "vite.config.mjs",
    "vite.config.mts",
  ];

  if (
    pkg.devDependencies?.vite ||
    pkg.dependencies?.vite ||
    viteConfigs.some((file) => fs.existsSync(path.join(projectPath, file)))
  ) {
    return "vite";
  }

  // -------------------------
  // Detect React (CRA / Generic React)
  // -------------------------
  if (pkg.dependencies?.react || pkg.devDependencies?.react) {
    return "react";
  }

  return null;
}
