const path = require("path");
const {
  exists,
  createDirIfNotExists,
  createChildrenIfNotExists,
} = require("./fs-utils");
const { logInfo, logSuccess, logWarn } = require("./logger");

type Options = {
  projectPath: string;
  framework: "react" | "next" | "vite" | null;
  typescript?: boolean;
  withTests?: boolean;
  dryRun?: boolean;
  eslint?: boolean;
  force?: boolean;
};

const commonFolders = [
  "src/assets",
  "src/components",
  "src/features",
  "src/hooks",
  "src/api",
  "src/utils",
  "src/styles",
  "src/types",
];

export async function createStructure(opts: Options) {
  const {
    projectPath,
    framework,
    typescript = true,
    withTests = false,
    dryRun = false,
    eslint = false,
    force = false,
  } = opts;

  if (!framework) {
    logWarn(
      "No supported framework detected. You can pass --framework to force one."
    );
  } else {
    logInfo(`Framework: ${framework}`);
  }

  // Build final folder list
  const folders = [...commonFolders];

  // framework-specific tweaks
  if (framework === "next") {
    // next often needs public/ and app or pages
    folders.unshift("public");
    // add both app and pages - user can keep whichever they use
    folders.push("src/pages");
    folders.push("src/app");
    folders.push("src/middleware");
  } else if (framework === "vite" || framework === "react") {
    // typical
    folders.push("src/pages");
  }

  if (withTests) folders.push("src/__tests__");
  if (eslint) folders.push("config/eslint");
  if (typescript) folders.push("src/@types");

  // Always ensure src root is present in the listing (so dry-run prints it)
  if (!folders.includes("src")) {
    folders.unshift("src");
  }

  // Dry-run: print summary and exit
  if (dryRun) {
    logInfo("Dry-run mode — these folders would be created:");
    for (const f of folders) logInfo(`  - ${f}`);
    return;
  }

  // Create folders and collect summary
  const summary: { created: string[]; existed: string[] } = {
    created: [],
    existed: [],
  };

  for (const rel of folders) {
    const abs = path.join(projectPath, rel);

    try {
      const { created, existed } = await createDirIfNotExists(abs, force);
      if (created) {
        logSuccess(`Created: ${rel}`);
        summary.created.push(rel);
      } else {
        logWarn(`Exists: ${rel}`);
        summary.existed.push(rel);
      }
    } catch (err: any) {
      logWarn(`Failed to create ${rel}: ${String(err?.message ?? err)}`);
    }
  }

  // Create recommended subfolders for certain parents (example: components children)
  // This is optional — kept small to avoid overreach
  async function createChildrenIfNeeded(parentRel: string, children: string[]) {
    const parentAbs = path.join(projectPath, parentRel);
    if (!exists(parentAbs)) return;
    for (const child of children) {
      const childRel = path.posix.join(parentRel, child);
      const childAbs = path.join(projectPath, childRel);
      const { created } = await createDirIfNotExists(childAbs, force);
      if (created) {
        logSuccess(`   └─ Created: ${childRel}`);
        summary.created.push(childRel);
      }
    }
  }

  // Add the smaller common children (mirrors your previous layout)
  await createChildrenIfNeeded("src/components", [
    "common",
    "layouts",
    "page-index",
    "modules",
  ]);
  if (typescript) {
    await createChildrenIfNeeded("src/@types", [
      "common",
      "layouts",
      "page-index",
      "modules",
    ]);
  }
  if (withTests) {
    await createChildrenIfNotExists(
      projectPath,
      "src/__tests__",
      ["common", "layouts", "page-index", "modules"],
      force
    );
  }

  // Final summary
  logInfo("\n✨ Folder structure setup complete!");
  logInfo(
    `  Created: ${summary.created.length}   Existing: ${summary.existed.length}`
  );
  if (summary.created.length)
    logInfo(`  Example created: ${summary.created.slice(0, 5).join(", ")}`);
}
