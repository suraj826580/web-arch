<p align="center">
  <a href="https://www.npmjs.com/package/web-arch">
    <img src="https://img.shields.io/npm/v/web-arch?color=blue&label=npm%20version" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/web-arch">
    <img src="https://img.shields.io/npm/dm/web-arch?color=brightgreen&label=downloads" alt="npm downloads" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/node/v/web-arch?color=orange&label=node" alt="node version" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="license" />
  </a>
</p>

<p align="center">
  <a href="https://bundlephobia.com/result?p=web-arch">
    <img src="https://img.shields.io/bundlephobia/minzip/web-arch?label=bundle%20size" alt="bundle size" />
  </a>
  <a href="https://github.com/your-user/web-arch/issues">
    <img src="https://img.shields.io/github/issues/your-user/web-arch?color=yellow" alt="issues" />
  </a>
  <a href="https://github.com/your-user/web-arch/stargazers">
    <img src="https://img.shields.io/github/stars/your-user/web-arch?color=gold" alt="stars" />
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs welcome" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/code%20style-prettier-ff69b4.svg" alt="code style: prettier" />
  <img src="https://img.shields.io/badge/build-passing-brightgreen.svg" alt="build passing" />
</p>




🌐 web-arch

Instantly generate clean, scalable folder architecture for React, Next.js, and Vite applications — all with one CLI command.

web-arch helps you start new frontend projects with a production-ready folder structure, optional TypeScript support, test folders, and predictable organization patterns.
Perfect for developers and teams who want consistency, quality, and speed.

📌 Highlights

🚀 Instant project architecture generation

🔍 Auto-detects React, Next.js, or Vite

📁 Clean, scalable, best-practice folder structure

🧩 Optional: TypeScript-friendly directories

🧪 Optional: Test directory generation

♻️ Safe mode + force override

🛠 CommonJS CLI (compatible everywhere)

⚡ Fast, zero dependencies in runtime logic

🧼 Clean and focused — no bloat

📦 Install
Global Install
npm install -g web-arch

On-demand (recommended)
npx web-arch init

🚀 Usage

Basic usage inside your project directory:

npx web-arch init


If web-arch can detect React, Next.js, or Vite, it will automatically scaffold the correct folder structure.

⚙️ CLI Options

web-arch provides several options to customize the generated architecture.

-f, --framework <framework>

Force a framework when auto-detection fails.

Supported values:

react

next

vite

Example:
npx web-arch init --framework react

-t, --typescript

Adds TypeScript-specific structure such as a @types/ directory.

Example:
npx web-arch init --typescript

-w, --with-tests

Generates a __tests__/ folder with structured subdirectories.

Example:
npx web-arch init --with-tests


Resulting test structure:

src/__tests__/
   ├── common/
   ├── layouts/
   ├── modules/
   └── page-index/

--dry-run

Preview folders without creating anything.

Example:
npx web-arch init --dry-run


Output example:

Would create: src/components
Would create: src/hooks
Would create: src/utils
...

-F, --force

Force creation of folders even if they already exist.

Example:
npx web-arch init --force

🔧 Full Example
npx web-arch init \
  --framework next \
  --typescript \
  --with-tests \
  --force


This will:

Create a Next.js-style structure

Add TypeScript folders

Add test folders

Overwrite existing folders (force mode)

📘 API (Programmatic Usage)

If you choose to call web-arch programmatically:

const { createStructure } = require("web-arch");

createStructure({
  projectPath: process.cwd(),
  framework: "react",
  typescript: true,
  withTests: true,
  force: false,
});

📚 Folder Architecture Philosophy

web-arch structures apps using modern, scalable patterns:

Components

Grouped by common/, layouts/, modules/, and page-index/.

Hooks

Reusable custom hooks.

Utils

Shared utilities and helper functions.

Store

State management (Redux, Zustand, Jotai, etc.).

Providers

Context providers and application-level wrappers.

Static

Assets and static files.

Types

TypeScript type declarations.

Tests

Structured test directories matching the component folders.

🔍 Framework Detection Logic

web-arch intelligently checks:

package.json dependencies

next.config.js

vite.config.js

CRA patterns

devDependencies

But you can override this with:

--framework react

🧪 Example Terminal Showcase
Basic
$ npx web-arch init
Framework detected: React
Created: src/components
Created: src/hooks
...
✨ Done!

Dry-run
$ npx web-arch init --dry-run
[DRY-RUN] Would create src/components
[DRY-RUN] Would create src/hooks
...

❓ FAQ
Does this modify existing files?

No — only creates folders.
Use --force if you want to overwrite existing structures.

Does it support TypeScript?

Yes — just add --typescript.

Is this compatible with Windows, macOS, Linux?

Yes. Fully tested on all three.

Will it auto-detect my framework?

Yes — unless you override with --framework.

🔗 Related

folder-structure-best-practices

react-clean-architecture guides

atomic design pattern

typescript project templates

👨‍💻 Maintainer

Suraj Yadav
Frontend Developer & CLI Tool Enthusiast
Creator of web-arch

📄 License

MIT © 2025
