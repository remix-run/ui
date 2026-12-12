import { transform } from "esbuild"
import { svelte } from "@sveltejs/vite-plugin-svelte"
import react from "@vitejs/plugin-react"
import vue from "@vitejs/plugin-vue"
import solid from "@solidjs/vite-plugin"
import tailwind from "@tailwindcss/vite"
import { defineConfig } from "vite"
import { compiledAngular } from "./angular-plugin"
import { ssrFixtures } from "./ssr-plugin"
import { solidSsr } from "./solid-ssr.ts"

// Solid, Remix and React all compile .tsx, so each plugin takes its own files.
const solidFiles = [
  "**/packages/solid/**",
  "**/fixtures/*/solid*.tsx",
  "**/examples/*/solid/**",
  "**/examples/components/*/solid/**",
]

const remixFiles = ["**/packages/remix/**", "**/fixtures/*/remix*.tsx"]

function isRemixTsx(id: string) {
  const path = id.split("?", 1)[0]
  return (
    path.endsWith(".tsx") &&
    /\/(packages\/remix\/|fixtures\/[^/]+\/remix[^/]*\.tsx$)/.test(path)
  )
}

function remixJsx() {
  return {
    name: "remix-jsx",
    enforce: "pre" as const,
    async transform(code: string, id: string) {
      if (!isRemixTsx(id)) {
        return null
      }
      const result = await transform(code, {
        loader: "tsx",
        jsx: "automatic",
        jsxImportSource: "@remix-run/component",
        sourcefile: id,
        sourcemap: true,
      })
      return { code: result.code, map: result.map }
    },
  }
}

export default defineConfig({
  plugins: [
    remixJsx(),
    react({ exclude: [...solidFiles, ...remixFiles] }),
    vue(),
    svelte(),
    solid({ include: solidFiles, ssr: true }),
    solidSsr(),
    tailwind(),
    ssrFixtures(),
    compiledAngular(),
  ],
  // The linker runs on Angular's packages as files, not as a bundled dependency.
  optimizeDeps: {
    exclude: ["@angular/core", "@angular/common", "@angular/platform-browser"],
  },
})
