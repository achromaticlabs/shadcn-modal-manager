import { defineConfig } from "tsup";

export default defineConfig({
	entry: ["src/index.ts"],
	format: ["esm", "cjs"],
	dts: true,
	splitting: false,
	sourcemap: true,
	clean: true,
	// Keep the client directive; esbuild already tree-shakes the bundled entry.
	treeshake: false,
	minify: false,
	external: ["react", "react-dom"],
	banner: {
		js: '"use client";',
	},
});
