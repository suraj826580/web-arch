const chalk = require("chalk");

export const logInfo = (msg: string) => console.log(chalk.cyan("ℹ️ "), msg);
export const logSuccess = (msg: string) => console.log(chalk.green("✅"), msg);
export const logWarn = (msg: string) => console.log(chalk.yellow("⚠️"), msg);
export const logError = (msg: string) => console.error(chalk.red("❌"), msg);
