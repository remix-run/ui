import http from "node:http"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"

const remixDir = path.resolve(import.meta.dirname, "..")
const uiSdkRoot = path.resolve(remixDir, "../..")
const nodePaths = [
  path.join(remixDir, "node_modules"),
  path.join(uiSdkRoot, "node_modules"),
]

const requireFromPkg = createRequire(path.join(remixDir, "package.json"))
const { build } = requireFromPkg("esbuild")
const { chromium } = requireFromPkg("playwright")

// Load budgets.ts from ui-sdk directly
const budgetsBundle = await build({
  entryPoints: [path.join(uiSdkRoot, "tests/perf/budgets.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
})
const { budgets } = await import(
  `data:text/javascript;base64,${Buffer.from(budgetsBundle.outputFiles[0].text).toString("base64")}`
)

const layerCss = readFileSync(
  path.join(uiSdkRoot, "packages/core/src/layer.css"),
  "utf8"
)
const webCss = readFileSync(
  path.join(uiSdkRoot, "packages/core/src/web.css"),
  "utf8"
)

const fixtures = {
  "tabs-perf": {
    remix: path.join(remixDir, "perf/tabs-perf.tsx"),
    react: path.join(
      uiSdkRoot,
      "apps/playground/src/fixtures/tabs-perf/react.tsx"
    ),
    web: path.join(uiSdkRoot, "apps/playground/src/fixtures/tabs-perf/web.ts"),
  },
  "menu-perf": {
    remix: path.join(remixDir, "perf/menu-perf.tsx"),
    react: path.join(
      uiSdkRoot,
      "apps/playground/src/fixtures/menu-perf/react.tsx"
    ),
    web: path.join(uiSdkRoot, "apps/playground/src/fixtures/menu-perf/web.ts"),
  },
  "accordions-perf": {
    remix: path.join(remixDir, "perf/accordions-perf.tsx"),
    react: path.join(
      uiSdkRoot,
      "apps/playground/src/fixtures/accordions-perf/react.tsx"
    ),
    web: path.join(
      uiSdkRoot,
      "apps/playground/src/fixtures/accordions-perf/web.ts"
    ),
  },
  "dialog-perf": {
    remix: path.join(remixDir, "perf/dialog-perf.tsx"),
    react: path.join(
      uiSdkRoot,
      "apps/playground/src/fixtures/dialog-perf/react.tsx"
    ),
    web: path.join(
      uiSdkRoot,
      "apps/playground/src/fixtures/dialog-perf/web.ts"
    ),
  },
  "leaks-perf": {
    remix: path.join(remixDir, "perf/leaks-perf.tsx"),
  },
}

// Pre-bundle every fixture once in production mode
const bundleCache = new Map()
async function getBundle(fixtureName, framework) {
  const key = `${fixtureName}:${framework}`
  if (bundleCache.has(key)) return bundleCache.get(key)
  const entry = fixtures[fixtureName][framework]
  const jsxImportSource =
    framework === "remix" ? "@remix-run/component" : "react"
  const wrapper = `
    import { mount } from ${JSON.stringify(entry)};
    const root = document.getElementById("root");
    const t0 = performance.now();
    Promise.resolve(mount(root)).then(() => {
      const done = () => {
        if (root.children.length === 0) {
          requestAnimationFrame(done);
          return;
        }
        window.__mountMs = performance.now() - t0;
        window.__mounted = true;
      };
      requestAnimationFrame(done);
    });
  `
  const res = await build({
    stdin: {
      contents: wrapper,
      resolveDir: remixDir,
      loader: "tsx",
    },
    bundle: true,
    minify: true,
    format: "esm",
    platform: "browser",
    target: "es2022",
    jsx: "automatic",
    jsxImportSource,
    nodePaths,
    define: { "process.env.NODE_ENV": '"production"' },
    write: false,
    logLevel: "error",
  })
  const code = res.outputFiles[0].text
  bundleCache.set(key, code)
  return code
}

// Start local HTTP server
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1")
  const match = url.pathname.match(/^\/(remix|react|web)\/([a-z-]+)(\.js)?$/)
  if (!match) {
    res.writeHead(404)
    res.end("Not found")
    return
  }
  const [, fw, fixture, isJs] = match
  if (isJs) {
    try {
      const code = await getBundle(fixture, fw)
      res.writeHead(200, { "content-type": "text/javascript; charset=utf-8" })
      res.end(code)
    } catch (err) {
      res.writeHead(500)
      res.end(String(err))
    }
    return
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" })
  res.end(`<!doctype html>
<html>
<head>
<style>
${layerCss}
${fw === "web" ? webCss : ""}
.fixture { display: flex; gap: 8px; padding: 16px; }
.popup { background: white; border: 1px solid #ccc; padding: 4px; }
.item { padding: 4px 8px; cursor: pointer; }
.dialog { background: white; border: 1px solid #ccc; padding: 16px; }
.dialog-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.3); }
</style>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/${fw}/${fixture}.js${url.search}"></script>
</body>
</html>`)
})

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve))
const port = server.address().port
const baseUrl = `http://127.0.0.1:${port}`

// Exact countDomCalls from ui-sdk/tests/perf/init.ts
function countDomCalls() {
  const perf = {
    counts: {},
    renders: {},
    subscriptions: 0,
    reset() {
      perf.counts = {}
      perf.renders = {}
      perf.subscriptions = 0
    },
  }
  Object.assign(window, { __perf: perf })
  const count = (target, name) => {
    const original = target[name]
    Object.defineProperty(target, name, {
      configurable: true,
      writable: true,
      value(...args) {
        perf.counts[name] = (perf.counts[name] ?? 0) + 1
        return original.apply(this, args)
      },
    })
  }
  count(Node.prototype, "compareDocumentPosition")
  count(TreeWalker.prototype, "nextNode")
  count(Element.prototype, "getAttribute")
  count(Element.prototype, "getBoundingClientRect")
  count(window, "getComputedStyle")
  count(window, "requestAnimationFrame")
  const countGetter = (target, name) => {
    const descriptor = Object.getOwnPropertyDescriptor(target, name)
    Object.defineProperty(target, name, {
      configurable: true,
      get() {
        perf.counts[name] = (perf.counts[name] ?? 0) + 1
        return descriptor.get.call(this)
      },
    })
  }
  countGetter(HTMLElement.prototype, "offsetWidth")
  countGetter(HTMLElement.prototype, "offsetHeight")
  for (const target of [
    ElementInternals.prototype,
    HTMLInputElement.prototype,
    HTMLButtonElement.prototype,
    HTMLSelectElement.prototype,
    HTMLTextAreaElement.prototype,
  ]) {
    countGetter(target, "labels")
  }
}

function trackFrames() {
  const pending = new Set()
  const request = window.requestAnimationFrame.bind(window)
  const cancel = window.cancelAnimationFrame.bind(window)
  window.requestAnimationFrame = (cb) => {
    const id = request((t) => {
      pending.delete(id)
      cb(t)
    })
    pending.add(id)
    return id
  }
  window.cancelAnimationFrame = (id) => {
    pending.delete(id)
    cancel(id)
  }
  Object.assign(window, { __pendingFrames: pending })
}

async function waitFrames(page, frames) {
  await page.evaluate(
    (n) =>
      new Promise((resolve) => {
        let left = n
        const step = () => (--left ? requestAnimationFrame(step) : resolve())
        requestAnimationFrame(step)
      }),
    frames
  )
}

async function resetCounts(page) {
  await page.evaluate(() => window.__perf.reset())
}

async function readCounts(page) {
  return page.evaluate(() => ({
    counts: { ...window.__perf.counts },
    renders: { ...window.__perf.renders },
    subscriptions: window.__perf.subscriptions,
  }))
}

async function countRestyles(browser, page, run) {
  await browser.startTracing(page, { categories: ["devtools.timeline"] })
  await run()
  const trace = JSON.parse((await browser.stopTracing()).toString())
  const recalcs = trace.traceEvents.filter(
    ({ name, ph }) => name === "UpdateLayoutTree" && ph === "X"
  )
  return {
    recalcs: recalcs.length,
    each: recalcs.map(({ args }) => args?.elementCount ?? 0),
  }
}

async function openFixture(
  browser,
  fw,
  fixture,
  query = "",
  { frames = false } = {}
) {
  const context = await browser.newContext()
  const page = await context.newPage()
  const errors = []
  page.on("pageerror", (e) => errors.push(e))
  if (frames) {
    await page.addInitScript(trackFrames)
  } else {
    await page.addInitScript(countDomCalls)
  }
  await page.goto(`${baseUrl}/${fw}/${fixture}${query ? `?${query}` : ""}`)
  await page.waitForFunction(() => window.__mounted === true)
  const mountMs = await page.evaluate(() => window.__mountMs)
  return { context, page, mountMs, errors }
}

const browser = await chromium.launch()
const results = []
const frameworks = ["remix", "react", "web"]

function record(gate, fw, n, passed, summary) {
  results.push({ gate, fw, n, passed, summary })
  console.log(
    `[${passed ? "PASS" : "FAIL"}] ${gate.padEnd(24)} | ${fw.padEnd(5)} | n=${String(n).padEnd(4)} | ${summary}`
  )
}

// =========================================================================
// 1. tabs.arrow-key (n=500, n=2000) — exact tests/specs/tabs.counts.spec.ts
// =========================================================================
console.log(
  "\n=== 1. tabs.arrow-key (budget: compareDocumentPosition<=0, getAttribute<=750, rAF<=15) ==="
)
for (const n of [500, 2000]) {
  for (const fw of frameworks) {
    const { context, page, mountMs } = await openFixture(
      browser,
      fw,
      "tabs-perf",
      `n=${n}`
    )
    const tabs = page.getByRole("tab")
    await tabs.first().focus()
    await page.keyboard.press("ArrowRight")
    await page.waitForFunction(
      (idx) =>
        document
          .querySelectorAll('[role="tab"]')
          [idx]?.getAttribute("aria-selected") === "true",
      1 % n
    )
    await resetCounts(page)
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("ArrowRight")
      await page.waitForTimeout(50)
    }
    const r = await readCounts(page)
    const b = budgets["tabs.arrow-key"]
    const cdp = r.counts.compareDocumentPosition ?? 0
    const ga = r.counts.getAttribute ?? 0
    const raf = r.counts.requestAnimationFrame ?? 0
    const pass =
      cdp <= b.counts.compareDocumentPosition &&
      ga <= b.counts.getAttribute &&
      raf <= b.counts.requestAnimationFrame
    record(
      "tabs.arrow-key",
      fw,
      n,
      pass,
      `mount=${mountMs.toFixed(1)}ms | cDP=${cdp} | getAttr=${ga} | rAF=${raf}`
    )
    await context.close()
  }
}

// =========================================================================
// 2. menu.open + menu.arrow-key + menu.hover + menu.checkbox (n=500)
// =========================================================================
console.log(
  "\n=== 2. menu.* (n=500) — exact tests/specs/menu.counts.spec.ts ==="
)
for (const fw of frameworks) {
  const n = 500
  // 2a. menu.open
  {
    const { context, page, mountMs } = await openFixture(
      browser,
      fw,
      "menu-perf",
      `n=${n}`
    )
    await resetCounts(page)
    const t0 = performance.now()
    await page.getByRole("button", { name: "File" }).press("Enter")
    await page.getByRole("menuitem").first().waitFor({ state: "visible" })
    await waitFrames(page, 2)
    const openMs = performance.now() - t0
    const r = await readCounts(page)
    const b = budgets["menu.open"]
    const items = (r.renders.plain ?? 0) + (r.renders.watched ?? 0)
    const cb = r.renders.checkbox ?? 0
    const pass = items <= n * b.renders.perItem && cb <= b.renders.perItem
    record(
      "menu.open",
      fw,
      n,
      pass,
      `mount=${mountMs.toFixed(1)}ms | open=${openMs.toFixed(1)}ms | itemRenders=${items}/${n} | cb=${cb}`
    )

    // 2b. menu.arrow-key
    await resetCounts(page)
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("ArrowDown")
      await page.waitForTimeout(50)
    }
    const rArrow = await readCounts(page)
    const bArrow = budgets["menu.arrow-key"]
    const plain = rArrow.renders.plain ?? 0
    const watched = rArrow.renders.watched ?? 0
    const cdp = rArrow.counts.compareDocumentPosition ?? 0
    const raf = rArrow.counts.requestAnimationFrame ?? 0
    const passArrow =
      plain === bArrow.renders.plain &&
      watched <= bArrow.renders.watched &&
      cdp <= bArrow.counts.compareDocumentPosition &&
      raf <= bArrow.counts.requestAnimationFrame
    record(
      "menu.arrow-key",
      fw,
      n,
      passArrow,
      `plain=${plain} | watched=${watched}/${bArrow.renders.watched} | cDP=${cdp} | rAF=${raf}/${bArrow.counts.requestAnimationFrame}`
    )

    // 2c. menu.hover
    const menuItems = page.getByRole("menuitem")
    const centers = await Promise.all(
      Array.from({ length: 10 }, async (_, idx) => {
        const box = await menuItems.nth(idx).boundingBox()
        return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
      })
    )
    await resetCounts(page)
    for (const { x, y } of centers) {
      await page.mouse.move(x, y, { steps: 2 })
    }
    const rHover = await readCounts(page)
    const bHover = budgets["menu.hover"]
    const hPlain = rHover.renders.plain ?? 0
    const hWatched = rHover.renders.watched ?? 0
    const hCdp = rHover.counts.compareDocumentPosition ?? 0
    const passHover =
      hPlain === bHover.renders.plain &&
      hWatched <= bHover.renders.watched &&
      hCdp <= bHover.counts.compareDocumentPosition
    record(
      "menu.hover",
      fw,
      n,
      passHover,
      `plain=${hPlain} | watched=${hWatched}/${bHover.renders.watched} | cDP=${hCdp}`
    )

    // 2d. menu.checkbox
    const checkbox = page.getByRole("menuitemcheckbox", { name: "Wrap lines" })
    await page.keyboard.press("End")
    await page.waitForTimeout(30)
    await resetCounts(page)
    await page.keyboard.press("Space")
    await page.waitForFunction(
      () =>
        document
          .querySelector('[role="menuitemcheckbox"]')
          ?.getAttribute("aria-checked") === "true"
    )
    const rCb = await readCounts(page)
    const bCb = budgets["menu.checkbox"]
    const cbPlain = rCb.renders.plain ?? 0
    const cbWatched = rCb.renders.watched ?? 0
    const cbSelf = rCb.renders.checkbox ?? 0
    const cbGa = rCb.counts.getAttribute ?? 0
    const passCb =
      cbPlain === bCb.renders.plain &&
      cbWatched === bCb.renders.watched &&
      cbSelf <= bCb.renders.checkbox &&
      cbGa <= bCb.counts.getAttribute
    record(
      "menu.checkbox",
      fw,
      n,
      passCb,
      `plain=${cbPlain} | watched=${cbWatched} | checkbox=${cbSelf}/${bCb.renders.checkbox} | getAttr=${cbGa}/${bCb.counts.getAttribute}`
    )

    await context.close()
  }
}

// =========================================================================
// 3. accordion.mount + accordion.toggle (n=500)
// =========================================================================
console.log(
  "\n=== 3. accordion.* (n=500) — exact tests/specs/accordion.counts.spec.ts ==="
)
for (const fw of frameworks) {
  const n = 500
  const { context, page, mountMs } = await openFixture(
    browser,
    fw,
    "accordions-perf",
    `n=${n}`
  )
  const trigger = page.getByRole("button", {
    name: `Question ${n}`,
    exact: true,
  })
  await trigger.waitFor({ state: "visible" })
  await waitFrames(page, 2)
  const rMount = await readCounts(page)
  const bMount = budgets["accordion.mount"]
  const maxCdp = bMount.sorts * Math.ceil(n * Math.log2(n))
  const mountCdp = rMount.counts.compareDocumentPosition ?? 0
  record(
    "accordion.mount",
    fw,
    n,
    mountCdp <= maxCdp,
    `mount=${mountMs.toFixed(1)}ms | cDP=${mountCdp}/${maxCdp}`
  )

  await resetCounts(page)
  await trigger.click()
  await page
    .getByText(`Answer ${n}`, { exact: true })
    .waitFor({ state: "visible" })
  await waitFrames(page, 2)
  const rToggle = await readCounts(page)
  const bToggle = budgets["accordion.toggle"]
  const tCdp = rToggle.counts.compareDocumentPosition ?? 0
  const tGa = rToggle.counts.getAttribute ?? 0
  record(
    "accordion.toggle",
    fw,
    n,
    tCdp === bToggle.counts.compareDocumentPosition &&
      tGa <= bToggle.counts.getAttribute,
    `cDP=${tCdp} | getAttr=${tGa}/${bToggle.counts.getAttribute}`
  )
  await context.close()
}

// =========================================================================
// 4. popup.open-modal (dialog-perf, n=500) — Chromium trace restyles!
// =========================================================================
console.log(
  "\n=== 4. popup.open-modal (dialog-perf, n=500) — exact tests/specs/popup-open.counts.spec.ts ==="
)
for (const fw of frameworks) {
  const n = 500
  const { context, page, mountMs } = await openFixture(
    browser,
    fw,
    "dialog-perf",
    `n=${n}`
  )
  await page.evaluate(() => new Promise((r) => requestIdleCallback(r)))
  await waitFrames(page, 2)
  const trigger = page.getByRole("button", {
    name: "Delete Item 1",
    exact: true,
  })
  const popup = page.getByRole("dialog")
  const restyled = await countRestyles(browser, page, async () => {
    await trigger.press("Enter")
    await popup.waitFor({ state: "visible" })
    await waitFrames(page, 2)
  })
  const whole = restyled.each.filter((c) => c > n).length
  const bModal = budgets["popup.open-modal"]
  record(
    "popup.open-modal",
    fw,
    n,
    whole <= bModal.pageRestyles,
    `mount=${mountMs.toFixed(1)}ms | wholePageRestyles=${whole}/${bModal.pageRestyles} (each=${JSON.stringify(restyled.each)})`
  )
  await context.close()
}

// =========================================================================
// 5. leaks.cycles (Remix menu 50x open/close + 50x mount/unmount via CDP!)
// =========================================================================
console.log(
  "\n=== 5. leaks.cycles (Remix menu: 50x open/close + 50x mount/unmount via CDP) ==="
)
{
  const { context, page } = await openFixture(
    browser,
    "remix",
    "leaks-perf",
    "",
    { frames: true }
  )
  const cdp = await context.newCDPSession(page)

  async function listenersOn(expr, group) {
    const { result } = await cdp.send("Runtime.evaluate", {
      expression: expr,
      objectGroup: group,
    })
    const { listeners } = await cdp.send("DOMDebugger.getEventListeners", {
      objectId: result.objectId,
    })
    const byType = {}
    for (const { type } of listeners) byType[type] = (byType[type] ?? 0) + 1
    return byType
  }

  async function leakSnap() {
    await page.waitForTimeout(300)
    await waitFrames(page, 2)
    await cdp.send("HeapProfiler.collectGarbage")
    const group = "leaks"
    const winL = await listenersOn("window", group)
    const docL = await listenersOn("document", group)
    const { result: proto } = await cdp.send("Runtime.evaluate", {
      expression: "HTMLElement.prototype",
      objectGroup: group,
    })
    const { objects } = await cdp.send("Runtime.queryObjects", {
      prototypeObjectId: proto.objectId,
      objectGroup: group,
    })
    const { result: slots } = await cdp.send("Runtime.callFunctionOn", {
      objectId: objects.objectId,
      functionDeclaration: `function () {
        return this.filter((el) => { try { return !el.isConnected && el.hasAttribute("data-slot"); } catch { return false; } }).map((el) => el.dataset.slot);
      }`,
      returnByValue: true,
    })
    await cdp.send("Runtime.releaseObjectGroup", { objectGroup: group })
    const inPage = await page.evaluate(() => ({
      frames: window.__pendingFrames.size,
      layers: window.__layers(),
    }))
    await cdp.send("HeapProfiler.collectGarbage")
    const { usedSize } = await cdp.send("Runtime.getHeapUsage")
    return { winL, docL, detached: slots.value, ...inPage, heap: usedSize }
  }

  // Exact warmup protocol from tests/specs/leaks.spec.ts
  for (let i = 0; i < 10; i++) {
    await page.getByRole("button", { name: "File" }).click()
    await page.keyboard.press("Escape")
  }
  for (let i = 0; i < 10; i++) {
    await page.locator("#toggle-mount").click()
    await page.locator("#toggle-mount").click()
  }
  await page.getByRole("button", { name: "File" }).click()
  await page.keyboard.press("Escape")
  const before = await leakSnap()

  // 50 open/close cycles
  for (let i = 0; i < 50; i++) {
    await page.getByRole("button", { name: "File" }).click()
    await page.keyboard.press("Escape")
  }
  // 50 mount/unmount cycles + 1 open/close (matching leaks.spec.ts line 297)
  for (let i = 0; i < 50; i++) {
    await page.locator("#toggle-mount").click()
    await page.locator("#toggle-mount").click()
  }
  await page.getByRole("button", { name: "File" }).click()
  await page.keyboard.press("Escape")
  const after = await leakSnap()

  const addedListeners = {}
  for (const [label, bMap, aMap] of [
    ["window", before.winL, after.winL],
    ["document", before.docL, after.docL],
  ]) {
    for (const k of new Set([...Object.keys(bMap), ...Object.keys(aMap)])) {
      const d = (aMap[k] ?? 0) - (bMap[k] ?? 0)
      if (d) addedListeners[`${label}.${k}`] = d
    }
  }
  const heapDeltaKB = Math.round((after.heap - before.heap) / 1024)
  const detachedDelta = after.detached.length - before.detached.length
  const bLeak = budgets["leaks.cycles"]
  const passLeak =
    Object.keys(addedListeners).length === bLeak.listeners &&
    after.frames - before.frames <= bLeak.frames &&
    after.layers.open <= bLeak.layers &&
    detachedDelta <= bLeak.detached &&
    heapDeltaKB <= bLeak.heapKB
  record(
    "leaks.cycles",
    "remix",
    50,
    passLeak,
    `addedListeners=${JSON.stringify(addedListeners)} | frames=${after.frames} | layers=${after.layers.open} | detached=${before.detached.length}->${after.detached.length} | heapDelta=${heapDeltaKB}kB`
  )
  await context.close()
}

await browser.close()
server.close()

const failed = results.filter((r) => !r.passed)
console.log(
  `\nSummary: ${results.length - failed.length}/${results.length} gates passed.`
)
if (failed.length) {
  process.exitCode = 1
}
