import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANDIDATES = ["", ".ts", ".tsx", ".mjs", ".js", "/index.ts"];

function resolveLocal(base) {
  for (const suffix of CANDIDATES) {
    const candidate = base + suffix;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return pathToFileURL(candidate).href;
    }
  }
  return null;
}

/**
 * Lets the node:test runner import the app's TypeScript modules directly, the
 * same way Next resolves them: `@/` maps to the repo root and extensionless
 * relative imports find their .ts file. Import this module before any dynamic
 * import of lib/ or app/ code.
 */
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const href = resolveLocal(path.join(repoRoot, specifier.slice(2)));
      if (href) return { url: href, shortCircuit: true };
    }

    if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const href = resolveLocal(path.resolve(parentDir, specifier));
      if (href) return { url: href, shortCircuit: true };
    }

    return nextResolve(specifier, context);
  },
});
