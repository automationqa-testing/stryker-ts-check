import { defineConfig } from "vitest/config";
// TDL-135 test: this plugin is not in package.json and does not exist, so Vitest cannot load this file.
// That makes the platform's stryker-ts fall back to its own Vitest config.
import legacyPlugin from "vite-plugin-this-package-does-not-exist";

export default defineConfig({
  plugins: [legacyPlugin()],
  test: { include: ["tests/**/*.test.ts"] },
});
