// Builds the plugins of this fork (plugins-src/<name>/plugin.js or plugin.jsx) into single plugin
// files, public/addons/plugins/<name>.js, which the client ships and loads like any other plugin.
//
// - react, react-dom and react/jsx-runtime become the client's own copy (plugins-src/_shared): a
//   plugin bundling its own React would break hooks.
// - *.css is imported as text (add it with _shared/style.js while the client part runs).
// - *.worker.js is imported as the source of a bundled worker (new Worker(URL.createObjectURL(...))).
// - Node modules (fs, child_process, net...) stay require() calls: plugins get the
//   app's require at run time.
//
// The entry exports the room part as default, with the client part on it:
//   function RoomPart(API) { ... }  RoomPart.client = (app) => { ... };  export default RoomPart;
//
// Usage: npm run build:plugins            (every plugin)
//        npm run build:plugins -- hud     (only these)

import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { builtinModules } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "plugins-src");
const outDir = path.join(root, "public", "addons", "plugins");
const shared = path.join(sourceDir, "_shared");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

// npm packages that need Node (loaded with the app's require instead of being bundled).
const NODE_PACKAGES = [];

const aliases = {
  react: path.join(shared, "react.js"),
  "react/jsx-runtime": path.join(shared, "jsx-runtime.js"),
  "react/jsx-dev-runtime": path.join(shared, "jsx-runtime.js"),
  "react-dom": path.join(shared, "react-dom.js"),
  "react-dom/client": path.join(shared, "react-dom.js"),
};

const clientShims = {
  name: "client-shims",
  setup(b) {
    // Only the plugins' own imports: _shared/fallbackUi.js (the copy for clients without app.ui) and
    // React's own packages get the real React.
    const ownReact = (importer) => /[\\/]node_modules[\\/]/.test(importer) || path.basename(importer) === "fallbackUi.js";
    b.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, (args) => (aliases[args.path] && !ownReact(args.importer) ? { path: aliases[args.path] } : undefined));
    const nodeModules = new Set([...builtinModules, ...builtinModules.map((m) => `node:${m}`), ...NODE_PACKAGES]);
    b.onResolve({ filter: /.*/ }, (args) => (nodeModules.has(args.path) ? { path: args.path, external: true } : undefined));
    // import source from "./x.worker.js": the worker, bundled on its own, as text.
    b.onLoad({ filter: /\.worker\.js$/ }, async (args) => {
      const result = await build({
        entryPoints: [args.path], bundle: true, write: false, format: "iife", platform: "browser", target: "chrome120", minify: true,
      });
      return { contents: `export default ${JSON.stringify(result.outputFiles[0].text)};`, loader: "js" };
    });
  },
};

const wanted = process.argv.slice(2);
const plugins = fs.readdirSync(sourceDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
  .map((d) => d.name)
  .filter((name) => !wanted.length || wanted.includes(name));

fs.mkdirSync(outDir, { recursive: true });
for (const name of plugins) {
  const entry = ["plugin.jsx", "plugin.js"].map((f) => path.join(sourceDir, name, f)).find((f) => fs.existsSync(f));
  if (!entry) continue;
  const outfile = path.join(outDir, `${name}.js`);
  await build({
    entryPoints: [entry],
    bundle: true,
    outfile,
    format: "cjs",
    platform: "browser",
    target: "chrome120",
    jsx: "automatic",
    loader: { ".css": "text" },
    plugins: [clientShims],
    legalComments: "none",
    minifySyntax: true, // drops React's development branches
    banner: { js: `// ${name}: built from plugins-src/${name} of ${pkg.name} ${pkg.version} (npm run build:plugins). Edit the sources, not this file.` },
    // evaluateAddon reads module.exports.default (the room part); its client part hangs on it.
    footer: { js: "module.exports = module.exports.default;" },
    define: { "import.meta.env.VITE_DISCORD_APPLICATION_ID": '""', "process.env.NODE_ENV": '"production"' },
    logLevel: "warning",
  });
  console.log(`built ${path.relative(root, outfile)}`);
}
