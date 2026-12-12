import path from "node:path"
import { build } from "esbuild"

const bundle = await build({
  entryPoints: [path.join(import.meta.dirname, "ssr.test.tsx")],
  bundle: true,
  platform: "node",
  format: "esm",
  jsx: "automatic",
  jsxImportSource: "@remix-run/component",
  write: false,
})

await import(
  `data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString("base64")}`
)
