#!/usr/bin/env node

const { Command } = require("commander");
const path = require("path");
const { detectFramework } = require("../core/detect");
const { createStructure } = require("../core/generator");
const { logInfo, logError, logWarn } = require("../core/logger");

const program = new Command();

program
  .name("web-arch")
  .description(
    "CLI tool to generate scalable folder architecture for React/Next apps"
  )
  .version("1.0.0");

program
  .command("init [target]")
  .description(
    "Initialize project folder structure (auto-detects framework if possible)"
  )
  .option("-f, --framework <framework>", "force framework (react|next|vite)")
  .option("-t, --typescript", "generate TypeScript structure")
  .option("-w, --with-tests", "create test folders")
  .option("--dry-run", "show what will be created (no folders created)")
  .option("-F, --force", "create folders even if already exist")
  .action(async (target = ".", options) => {
    try {
      const projectPath = path.resolve(process.cwd(), target);

      // Detect framework
      const auto = detectFramework(projectPath);
      let framework = options.framework ?? auto ?? null;

      if (
        options.framework &&
        !["react", "next", "vite"].includes(options.framework)
      ) {
        logWarn(
          `Invalid framework: ${options.framework}. Allowed: react | next | vite`
        );
        framework = null;
      }

      if (!framework) {
        logWarn(
          "No framework detected. Use --framework react|next|vite to force."
        );
      } else {
        logInfo(`Framework chosen: ${framework}`);
      }

      await createStructure({
        projectPath,
        framework,
        typescript: !!options.typescript,
        withTests: !!options.withTests,
        dryRun: !!options.dryRun,
        force: !!options.force,
      });

      process.exit(0);
    } catch (err: any) {
      logError(err.message || String(err));
      process.exit(1);
    }
  });

// Show help when no command is passed
if (process.argv.length <= 2) {
  program.help();
}

program.parse(process.argv);
