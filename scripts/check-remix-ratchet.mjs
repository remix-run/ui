// Tracks Remix binding completeness across subpaths, helpers, playground
// fixtures, examples, docs and repo integration. Only advances forward.
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"
import { budgets } from "../tests/perf/budgets.ts"

const root = path.resolve(import.meta.dirname, "..")
const at = (...parts) => path.join(root, ...parts)
const ratchetPath = at("packages/remix/ratchet.json")

const ignoredCoreExports = new Set([
  ".",
  "./package.json",
  "./renderer",
  "./testing",
  "./internal/*",
  "./layer.css",
  "./web.css",
])

const frameworkSpecificFixtures = new Set([
  "cached-page",
  "react-transitions",
  "svelte-outro",
  "vue-updates",
  "web-lifecycle",
  "web-templates",
])

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"))
}

function readText(file) {
  return existsSync(file) ? readFileSync(file, "utf8") : ""
}

function rel(file) {
  return path.relative(root, file).split(path.sep).join("/")
}

function kindOfSubpath(subpath, coreTarget) {
  if (subpath === "./primitive" || subpath === "./preferences") {
    return "adapter"
  }
  if (subpath === "./textarea") {
    return "component"
  }
  if (coreTarget?.includes("/components/")) {
    return "component"
  }
  if (coreTarget?.includes("/page/")) {
    return "page"
  }
  return "utility"
}

function collectSubpaths() {
  const corePkg = readJson(at("packages/core/package.json"))
  const reactPkg = readJson(at("packages/react/package.json"))
  const remixPkg = readJson(at("packages/remix/package.json"))
  const remixPub = remixPkg.publishConfig?.exports ?? {}

  const subpaths = new Set([
    ...Object.keys(reactPkg.exports).filter((k) => k !== "./package.json"),
    ...Object.keys(corePkg.exports).filter((k) => !ignoredCoreExports.has(k)),
  ])

  const implemented = []
  const pending = []

  for (const subpath of [...subpaths].sort()) {
    const coreRel = corePkg.exports[subpath]
    const reactRel = reactPkg.exports[subpath]
    const remixRel = remixPkg.exports[subpath]
    const name = subpath.replace(/^\.\//, "")
    const kind = kindOfSubpath(subpath, coreRel)
    const core =
      typeof coreRel === "string"
        ? `packages/core/${coreRel.replace(/^\.\//, "")}`
        : null
    const reference =
      typeof reactRel === "string"
        ? `packages/react/${reactRel.replace(/^\.\//, "")}`
        : null
    const remixFile =
      typeof remixRel === "string"
        ? `packages/remix/${remixRel.replace(/^\.\//, "")}`
        : null
    const hasPublished = Boolean(remixPub[subpath])
    const exists = Boolean(remixFile && existsSync(at(remixFile)))

    if (exists && hasPublished) {
      implemented.push({
        id: subpath,
        kind,
        path: remixFile,
        core,
        reference,
      })
    } else {
      pending.push({
        id: subpath,
        kind,
        expectedPath: remixFile ?? `packages/remix/src/${name}.ts`,
        core,
        reference,
      })
    }
  }

  return { implemented, pending }
}

function collectHelpers() {
  const defs = [
    {
      id: "preferences",
      path: "packages/remix/src/preferences.tsx",
      reference: "packages/react/src/preferences.tsx",
      description:
        "Remix <Preferences> component with SSR script and attribute sync",
      check: () =>
        /export\s*\{[^}]*\bPreferences\b/.test(
          readText(at("packages/remix/src/preferences.tsx"))
        ),
    },
    {
      id: "overlays",
      path: "packages/remix/src/overlays.ts",
      expectedPath: "packages/remix/src/overlays.tsx",
      reference: "packages/react/src/overlays.tsx",
      description:
        "Remix <OverlayHost> component for global toast() and confirm()",
      check: () =>
        /\bOverlayHost\b/.test(
          readText(at("packages/remix/src/overlays.tsx")) ||
            readText(at("packages/remix/src/overlays.ts"))
        ),
    },
    {
      id: "shortcuts",
      path: "packages/remix/src/shortcuts.ts",
      expectedPath: "packages/remix/src/shortcuts.ts",
      reference: "packages/react/src/shortcuts.ts",
      description:
        "Handle-scoped shortcut helper that auto-unregisters on handle.signal",
      check: () =>
        /function\s+\w+Shortcut|const\s+\w+Shortcut\s*=/.test(
          readText(at("packages/remix/src/shortcuts.ts"))
        ),
    },
    {
      id: "async-options",
      path: "packages/remix/src/async-options.ts",
      expectedPath: "packages/remix/src/async-options.ts",
      reference: "packages/react/src/async-options.ts",
      description:
        "Handle-scoped async options helper that subscribes and cancels on handle.signal",
      check: () =>
        /function\s+\w+AsyncOptions|const\s+\w+AsyncOptions\s*=/.test(
          readText(at("packages/remix/src/async-options.ts"))
        ),
    },
  ]

  const implemented = []
  const pending = []

  for (const def of defs) {
    if (def.check()) {
      implemented.push({
        id: def.id,
        path: existsSync(at(def.expectedPath ?? def.path))
          ? (def.expectedPath ?? def.path)
          : def.path,
        reference: def.reference,
        description: def.description,
      })
    } else {
      pending.push({
        id: def.id,
        currentPath: def.path,
        expectedPath: def.expectedPath ?? def.path,
        reference: def.reference,
        description: def.description,
      })
    }
  }

  return { implemented, pending }
}

function collectFixtures() {
  const dir = at("apps/playground/src/fixtures")
  const names = readdirSync(dir)
    .filter((d) => statSync(path.join(dir, d)).isDirectory())
    .sort()

  const buckets = {
    base: { implemented: [], pending: [] },
    data: { implemented: [], pending: [] },
    ssr: { implemented: [], pending: [] },
    perf: { implemented: [], pending: [] },
    render: { implemented: [], pending: [] },
    kitchenSink: { implemented: [], pending: [] },
  }

  for (const name of names) {
    if (frameworkSpecificFixtures.has(name)) {
      continue
    }
    const folder = path.join(dir, name)
    const files = new Set(readdirSync(folder))

    if (files.has("react.tsx")) {
      const bucket = name.endsWith("-kitchen-sink")
        ? "kitchenSink"
        : name.endsWith("-render")
          ? "render"
          : name.endsWith("-perf")
            ? "perf"
            : "base"
      const target = `apps/playground/src/fixtures/${name}/remix.tsx`
      const reference = `apps/playground/src/fixtures/${name}/react.tsx`
      if (files.has("remix.tsx")) {
        buckets[bucket].implemented.push({ id: name, path: target, reference })
      } else {
        buckets[bucket].pending.push({
          id: name,
          expectedPath: target,
          reference,
        })
      }
    }

    if (files.has("react-data.tsx")) {
      const target = `apps/playground/src/fixtures/${name}/remix-data.tsx`
      const reference = `apps/playground/src/fixtures/${name}/react-data.tsx`
      if (files.has("remix-data.tsx")) {
        buckets.data.implemented.push({ id: name, path: target, reference })
      } else {
        buckets.data.pending.push({
          id: name,
          expectedPath: target,
          reference,
        })
      }
    }

    if (files.has("react-ssr.tsx")) {
      const target = `apps/playground/src/fixtures/${name}/remix-ssr.tsx`
      const reference = `apps/playground/src/fixtures/${name}/react-ssr.tsx`
      if (files.has("remix-ssr.tsx")) {
        buckets.ssr.implemented.push({ id: name, path: target, reference })
      } else {
        buckets.ssr.pending.push({
          id: name,
          expectedPath: target,
          reference,
        })
      }
    }
  }

  return buckets
}

function collectExamples() {
  const dir = at("examples/components")
  const names = readdirSync(dir)
    .filter((d) => statSync(path.join(dir, d)).isDirectory())
    .sort()

  const implemented = []
  const pending = []

  for (const name of names) {
    const folder = path.join(dir, name)
    const remixDir = path.join(folder, "remix")
    const reference = `examples/components/${name}/react`
    const target = `examples/components/${name}/remix`
    const variants = readdirSync(at(reference)).filter((file) =>
      file.endsWith(".tsx")
    )
    if (
      variants.length &&
      variants.every((file) => existsSync(path.join(remixDir, file)))
    ) {
      implemented.push({ id: name, path: target, reference })
    } else {
      pending.push({ id: name, expectedPath: target, reference })
    }
  }

  return { implemented, pending }
}

function collectDocs() {
  const reactDir = at("apps/docs/content/docs/react/components")
  const names = readdirSync(reactDir)
    .filter((f) => f.endsWith(".mdx") && f !== "index.mdx")
    .map((f) => f.replace(/\.mdx$/, ""))
    .sort()

  const implemented = []
  const pending = []

  for (const name of names) {
    const target = `apps/docs/content/docs/remix/components/${name}.mdx`
    const reference = `apps/docs/content/docs/react/components/${name}.mdx`
    if (existsSync(at(target))) {
      implemented.push({ id: name, path: target, reference })
    } else {
      pending.push({ id: name, expectedPath: target, reference })
    }
  }

  return { implemented, pending }
}

function collectIntegration() {
  const checks = [
    {
      id: "package-exports",
      path: "packages/remix/package.json",
      description:
        "@ui-sdk/remix package manifest and matching publishConfig.exports",
      ok: () => {
        const pkg = readJson(at("packages/remix/package.json"))
        return (
          Object.keys(pkg.exports ?? {}).length > 0 &&
          Object.keys(pkg.exports ?? {}).every(
            (k) => k in (pkg.publishConfig?.exports ?? {})
          )
        )
      },
    },
    {
      id: "playground-index",
      path: "apps/playground/src/index.ts",
      description: "Remix column on the playground index page",
      ok: () => /"remix"/.test(readText(at("apps/playground/src/index.ts"))),
    },
    {
      id: "playwright-project",
      path: "tests/playwright.config.ts",
      description: "Playwright remix and remix-sheet test projects",
      ok: () => /"remix"/.test(readText(at("tests/playwright.config.ts"))),
    },
    {
      id: "ssr-tests",
      path: "packages/remix/test/ssr.test.tsx",
      description: "Standalone @ui-sdk/remix SSR test suite",
      ok: () => existsSync(at("packages/remix/test/ssr.test.tsx")),
    },
    {
      id: "browser-tests",
      path: "packages/remix/test/run-browser-tests.mjs",
      description: "Standalone @ui-sdk/remix browser runtime test suite",
      ok: () => existsSync(at("packages/remix/test/run-browser-tests.mjs")),
    },
    {
      id: "rows-budget",
      path: "tests/perf/budgets.ts",
      description: "Use the same row element budget as React",
      ok: () => {
        const { react, remix } = budgets["rows.mount"].elements
        return typeof remix === "number" && remix === react
      },
    },
    {
      id: "coverage-check",
      path: "scripts/check-coverage.mjs",
      description: "Include remix in fixtureFrameworks and docsFrameworks",
      ok: () => /"remix"/.test(readText(at("scripts/check-coverage.mjs"))),
    },
    {
      id: "public-exports",
      path: "scripts/public-exports.mjs",
      description: "Include remix in documentedPackages public API check",
      ok: () => /"remix"/.test(readText(at("scripts/public-exports.mjs"))),
    },
    {
      id: "bundle-size",
      path: "scripts/size.mjs",
      description: "Include @ui-sdk/remix in bundle size tracking",
      ok: () => /"remix"/.test(readText(at("scripts/size.mjs"))),
    },
    {
      id: "package-check",
      path: "scripts/check-packages.mjs",
      description: "Include @ui-sdk/remix in package build verification",
      ok: () => /"remix"/.test(readText(at("scripts/check-packages.mjs"))),
    },
    {
      id: "framework-expert",
      path: ".agents/experts/remix/expert.md",
      description: "Remix framework expert profile and decisions",
      ok: () => existsSync(at(".agents/experts/remix/expert.md")),
    },
  ]

  const implemented = []
  const pending = []

  for (const item of checks) {
    const entry = {
      id: item.id,
      path: item.path,
      description: item.description,
    }
    if (item.ok()) {
      implemented.push(entry)
    } else {
      pending.push(entry)
    }
  }

  return { implemented, pending }
}

function summarizeSection(section) {
  const implemented = section.implemented.length
  const pending = section.pending.length
  const total = implemented + pending
  const percent = total ? Math.round((implemented / total) * 1000) / 10 : 100
  return { implemented, pending, total, percent }
}

function collectLive() {
  const subpaths = collectSubpaths()
  const helpers = collectHelpers()
  const fixtures = collectFixtures()
  const examples = collectExamples()
  const docs = collectDocs()
  const integration = collectIntegration()

  const sections = {
    subpaths,
    helpers,
    "fixtures.base": fixtures.base,
    "fixtures.data": fixtures.data,
    "fixtures.ssr": fixtures.ssr,
    "fixtures.perf": fixtures.perf,
    "fixtures.render": fixtures.render,
    "fixtures.kitchenSink": fixtures.kitchenSink,
    examples,
    docs,
    integration,
  }

  const bySection = {}
  let totalImplemented = 0
  let totalPending = 0
  for (const [name, section] of Object.entries(sections)) {
    const stats = summarizeSection(section)
    bySection[name] = stats
    totalImplemented += stats.implemented
    totalPending += stats.pending
  }
  const total = totalImplemented + totalPending

  return {
    summary: {
      implemented: totalImplemented,
      pending: totalPending,
      total,
      percent: total ? Math.round((totalImplemented / total) * 1000) / 10 : 100,
      sections: bySection,
    },
    locations: {
      package: "packages/remix",
      runtime: "packages/remix/src/use-primitive.tsx",
      bindings: "packages/remix/src/",
      tests: "packages/remix/test/",
      perfBudgets: "tests/perf/budgets.ts",
      fixtures: "apps/playground/src/fixtures/<name>/remix.tsx",
      examples: "examples/components/<name>/remix/",
      docs: "apps/docs/content/docs/remix/components/<name>.mdx",
      ratchet: rel(ratchetPath),
      checker: "scripts/check-remix-ratchet.mjs",
    },
    sections,
  }
}

function compareRatchet(recorded, live) {
  const problems = []
  const regressions = []

  const sectionNames = new Set([
    ...Object.keys(recorded.sections ?? {}),
    ...Object.keys(live.sections),
  ])

  for (const name of sectionNames) {
    const rec = recorded.sections?.[name]
    const cur = live.sections[name]
    if (!rec) {
      problems.push(`Section "${name}" is missing from ${rel(ratchetPath)}.`)
      continue
    }
    if (!cur) {
      problems.push(
        `Section "${name}" in ${rel(ratchetPath)} no longer exists.`
      )
      continue
    }

    const recImpl = new Map(rec.implemented.map((e) => [e.id, e]))
    const recPend = new Map(rec.pending.map((e) => [e.id, e]))
    const curImpl = new Map(cur.implemented.map((e) => [e.id, e]))
    const curPend = new Map(cur.pending.map((e) => [e.id, e]))

    for (const [id, recEntry] of recImpl) {
      if (curPend.has(id)) {
        const msg = `REGRESSION [${name}] "${id}" moved from implemented to pending (expected at ${curPend.get(id).expectedPath ?? curPend.get(id).path}).`
        regressions.push(msg)
        problems.push(msg)
      } else if (!curImpl.has(id)) {
        problems.push(
          `REMOVED [${name}] "${id}" was recorded as implemented but no longer exists upstream.`
        )
      } else if (JSON.stringify(recEntry) !== JSON.stringify(curImpl.get(id))) {
        problems.push(
          `DRIFT [${name}] "${id}" metadata changed. Run \`pnpm ratchet:remix:update\`.`
        )
      }
    }

    for (const [id, recEntry] of recPend) {
      if (curImpl.has(id)) {
        problems.push(
          `ADVANCE [${name}] "${id}" is now implemented at ${curImpl.get(id).path}. Run \`pnpm ratchet:remix:update\` to lock in progress.`
        )
      } else if (!curPend.has(id)) {
        problems.push(
          `REMOVED [${name}] "${id}" was recorded as pending but no longer exists upstream.`
        )
      } else if (JSON.stringify(recEntry) !== JSON.stringify(curPend.get(id))) {
        problems.push(
          `DRIFT [${name}] "${id}" pending metadata changed. Run \`pnpm ratchet:remix:update\`.`
        )
      }
    }

    for (const id of curImpl.keys()) {
      if (!recImpl.has(id) && !recPend.has(id)) {
        problems.push(
          `UNTRACKED [${name}] "${id}" is implemented but missing from ${rel(ratchetPath)}. Run \`pnpm ratchet:remix:update\`.`
        )
      }
    }
    for (const id of curPend.keys()) {
      if (!recImpl.has(id) && !recPend.has(id)) {
        problems.push(
          `UNTRACKED [${name}] "${id}" was added upstream (needs ${curPend.get(id).expectedPath ?? curPend.get(id).path}). Run \`pnpm ratchet:remix:update\`.`
        )
      }
    }
  }

  if (JSON.stringify(recorded.summary) !== JSON.stringify(live.summary)) {
    problems.push(
      `Summary counts in ${rel(ratchetPath)} are out of date. Run \`pnpm ratchet:remix:update\`.`
    )
  }

  return { problems, regressions }
}

function printReport(data, showPending) {
  const { summary, sections } = data
  console.log(
    `Remix bindings ratchet: ${summary.implemented}/${summary.total} (${summary.percent}%) implemented, ${summary.pending} pending\n`
  )
  const pad = (s, n) => String(s).padEnd(n)
  console.log(
    `${pad("Section", 22)} ${pad("Done", 6)} ${pad("Todo", 6)} ${pad("Total", 6)} ${pad("%", 7)} Where`
  )
  console.log("-".repeat(86))
  const where = {
    subpaths: "packages/remix/src/<name>.ts",
    helpers:
      "packages/remix/src/{overlays,shortcuts,async-options,preferences}.*",
    "fixtures.base": "apps/playground/src/fixtures/<name>/remix.tsx",
    "fixtures.data": "apps/playground/src/fixtures/<name>/remix-data.tsx",
    "fixtures.ssr": "apps/playground/src/fixtures/<name>/remix-ssr.tsx",
    "fixtures.perf": "apps/playground/src/fixtures/<name>/remix.tsx",
    "fixtures.render": "apps/playground/src/fixtures/<name>/remix.tsx",
    "fixtures.kitchenSink": "apps/playground/src/fixtures/<name>/remix.tsx",
    examples: "examples/components/<name>/remix/",
    docs: "apps/docs/content/docs/remix/components/<name>.mdx",
    integration: "scripts/*, tests/*, .agents/experts/remix/",
  }
  for (const [name, stats] of Object.entries(summary.sections)) {
    console.log(
      `${pad(name, 22)} ${pad(stats.implemented, 6)} ${pad(stats.pending, 6)} ${pad(stats.total, 6)} ${pad(`${stats.percent}%`, 7)} ${where[name] ?? ""}`
    )
  }

  if (showPending) {
    console.log("\nPending items:")
    for (const [name, section] of Object.entries(sections)) {
      if (!section.pending.length) {
        continue
      }
      console.log(`\n[${name}] (${section.pending.length} pending)`)
      for (const item of section.pending) {
        const dest = item.expectedPath ?? item.path
        const ref = item.reference ? ` (ref: ${item.reference})` : ""
        console.log(`  - ${item.id} -> ${dest}${ref}`)
      }
    }
  }
}

const args = new Set(process.argv.slice(2))
const live = collectLive()

if (args.has("--update")) {
  if (existsSync(ratchetPath) && !args.has("--allow-regression")) {
    const previous = readJson(ratchetPath)
    const { regressions } = compareRatchet(previous, live)
    if (regressions.length) {
      for (const msg of regressions) {
        console.error(msg)
      }
      console.error(
        "\nRefusing to lower the ratchet. Fix the regression or pass --allow-regression."
      )
      process.exit(1)
    }
  }
  writeFileSync(ratchetPath, `${JSON.stringify(live, null, 2)}\n`, "utf8")
  console.log(`Updated ${rel(ratchetPath)}.`)
  printReport(live, false)
  process.exit(0)
}

if (args.has("--report") || args.has("--status") || args.has("--pending")) {
  printReport(live, args.has("--pending"))
  process.exit(0)
}

if (!existsSync(ratchetPath)) {
  console.error(
    `Missing ${rel(ratchetPath)}. Run \`pnpm ratchet:remix:update\` to create it.`
  )
  process.exit(1)
}

const recorded = readJson(ratchetPath)
const { problems } = compareRatchet(recorded, live)

if (problems.length) {
  for (const problem of problems) {
    console.error(problem)
  }
  process.exit(1)
}

printReport(live, false)
