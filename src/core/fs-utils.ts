const fs = require("fs-extra");
const path = require("path");

const { logSuccess } = require("./logger");

/**
 * Ensures a directory exists (creates recursively).
 */
export async function ensureDir(dirPath: string) {
  await fs.ensureDir(dirPath);
}

/**
 * Does a file or directory exist?
 */
export function exists(p: string) {
  return fs.pathExistsSync(p);
}

/**
 * Creates directory only if not exists.
 * Returns status: created | existed
 */
export async function createDirIfNotExists(
  dirPath: string,
  force = false
): Promise<{ created: boolean; existed: boolean }> {
  const already = exists(dirPath);

  if (already && !force) {
    return { created: false, existed: true };
  }

  await fs.ensureDir(dirPath);
  return { created: !already, existed: already };
}

/**
 * Creates child folder inside a parent folder safely.
 */
export async function createChildFolder(
  parent: string,
  child: string,
  force = false
): Promise<{ created: boolean; existed: boolean; fullPath: string }> {
  const fullPath = path.join(parent, child);
  const result = await createDirIfNotExists(fullPath, force);
  return { ...result, fullPath };
}

/**
 * Create listed children under a parent folder if parent exists.
 * Uses createDirIfNotExists to get created/existed status.
 */
export async function createChildrenIfNotExists(
  projectPath: string,
  parentRel: string,
  children: string[],
  force = false
) {
  const parentAbs = path.join(projectPath, parentRel);
  if (!(await exists(parentAbs))) return;

  for (const child of children) {
    const childRel = path.posix.join(parentRel, child);
    const childAbs = path.join(projectPath, childRel);
    const { created } = await createDirIfNotExists(childAbs, force);
    if (created) {
      logSuccess(`   └─ Created: ${childRel}`);
    }
  }
}
