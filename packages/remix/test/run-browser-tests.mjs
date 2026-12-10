import assert from "node:assert/strict"
import { createRequire } from "node:module"
import path from "node:path"

const remixDir = path.resolve(import.meta.dirname, "..")
const repoRoot = path.resolve(remixDir, "../..")
const nodePaths = [
  path.join(remixDir, "node_modules"),
  path.join(repoRoot, "node_modules"),
]

const requireFromPkg = createRequire(path.join(remixDir, "package.json"))
const { build } = requireFromPkg("esbuild")
const { chromium } = requireFromPkg("playwright")

// Bundle the browser app with production NODE_ENV
const bundle = await build({
  entryPoints: [path.join(remixDir, "test/browser-app.tsx")],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  jsx: "automatic",
  jsxImportSource: "@remix-run/component",
  nodePaths,
  define: { "process.env.NODE_ENV": '"production"' },
  write: false,
})

const browser = await chromium.launch()
const page = await browser.newPage()

const pageErrors = []
page.on("pageerror", (err) => pageErrors.push(err))

await page.setContent(`<!doctype html><html><body><div id="app"></div></body></html>`)

// Instrument DOM layout/style reads like ui-sdk's tests/perf/init.ts
await page.evaluate(() => {
  const counts = {
    getBoundingClientRect: 0,
    getComputedStyle: 0,
    offsetWidth: 0,
    offsetHeight: 0,
    compareDocumentPosition: 0,
  }
  const origBCR = Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect = function () {
    counts.getBoundingClientRect++
    return origBCR.call(this)
  }
  const origGCS = window.getComputedStyle
  window.getComputedStyle = function (el, pseudo) {
    counts.getComputedStyle++
    return origGCS.call(window, el, pseudo)
  }
  const origCDP = Node.prototype.compareDocumentPosition
  Node.prototype.compareDocumentPosition = function (other) {
    counts.compareDocumentPosition++
    return origCDP.call(this, other)
  }
  for (const prop of ["offsetWidth", "offsetHeight"]) {
    const desc = Object.getOwnPropertyDescriptor(HTMLElement.prototype, prop)
    Object.defineProperty(HTMLElement.prototype, prop, {
      configurable: true,
      get() {
        counts[prop]++
        return desc.get.call(this)
      },
    })
  }
  window.__PERF_COUNTS__ = counts
  window.__RESET_PERF_COUNTS__ = () => {
    for (const k in counts) counts[k] = 0
  }
})

await page.addScriptTag({ type: "module", content: bundle.outputFiles[0].text })
await page.waitForSelector("#search-input")

// 1. Custom definePrimitive (searchField) + Present + FocusRecovery
assert.equal(await page.locator("#search-clear").count(), 0)
await page.locator("#search-input").fill("hello")
await page.waitForSelector("#search-clear")
await page.locator("#search-clear").focus()
await page.locator("#search-clear").click()
assert.equal(await page.locator("#search-clear").count(), 0)
assert.equal(await page.locator("#search-input").inputValue(), "")
const activeIdAfterClear = await page.evaluate(() => document.activeElement?.id)
assert.equal(activeIdAfterClear, "search-input", "createFocusRecovery should restore focus to input")
console.log("PASS 1: custom definePrimitive (searchField) + Present + createFocusRecovery")

// 2. Standalone button.root mixin + async pending state + Remix css() class
const btnClass = await page.locator("#async-button").getAttribute("class")
assert.match(btnClass ?? "", /rmxc-/, "Remix css() class preserved")
await page.locator("#async-button").click()
await page.waitForFunction(
  () => document.getElementById("async-button")?.getAttribute("data-pending") === ""
)
assert.equal(await page.locator("#async-button").getAttribute("aria-busy"), "true")
// Second click while pending is ignored!
await page.locator("#async-button").click({ force: true })
assert.equal(await page.evaluate(() => window.__REMIX_UI_SDK__.perfState.buttonClicks), 1)
await page.evaluate(() => window.__REMIX_UI_SDK__.perfState.resolvePending?.())
await page.waitForFunction(
  () => document.getElementById("async-button")?.getAttribute("data-pending") === null
)
console.log("PASS 2: standalone button.root({ action }) + async pending + css() preservation")

// 3. Switch click + keyboard Space toggle
assert.equal(await page.locator("#demo-switch").getAttribute("aria-checked"), "false")
await page.locator("#demo-switch").click()
assert.equal(await page.locator("#demo-switch").getAttribute("aria-checked"), "true")
await page.locator("#demo-switch").focus()
await page.keyboard.press("Space")
assert.equal(await page.locator("#demo-switch").getAttribute("aria-checked"), "false")
console.log("PASS 3: switch click + keyboard Space toggle")

// 4. Tabs click + ArrowRight roving focus + hidden panel switching
assert.equal(await page.locator("#tab-overview").getAttribute("aria-selected"), "true")
assert.equal(await page.locator("#panel-members").isHidden(), true)
await page.locator("#tab-overview").focus()
await page.keyboard.press("ArrowRight")
await page.waitForFunction(
  () => document.getElementById("tab-members")?.getAttribute("aria-selected") === "true"
)
assert.equal(await page.locator("#panel-overview").isHidden(), true)
assert.equal(await page.locator("#panel-members").isVisible(), true)
console.log("PASS 4: tabs keyboard roving focus + aria-selected + panel visibility")

// 5. Dialog open + ARIA title/description + Escape close
assert.equal(await page.locator("#dialog-content").count(), 0)
await page.locator("#dialog-open").click()
await page.waitForSelector("#dialog-content")
const labelledBy = await page.locator("#dialog-content").getAttribute("aria-labelledby")
const describedBy = await page.locator("#dialog-content").getAttribute("aria-describedby")
assert.equal(labelledBy, "dialog-title")
assert.equal(describedBy, "dialog-desc")
await page.locator("#dialog-close").click()
await page.waitForFunction(() => document.getElementById("dialog-content") === null)
console.log("PASS 5: dialog open + ARIA title/description + close")

// 6. Agent Bridge (createAgent): snapshot() + act() driving Remix mixin components!
const agentResult = await page.evaluate(async () => {
  const { agent } = window.__REMIX_UI_SDK__
  const snap = agent.snapshot()
  const sw = snap.find((c) => c.component === "switch")
  const tb = snap.find((c) => c.component === "tabs" && c.label === "Settings sections")
  if (!sw || !tb) {
    throw new Error("Expected switch and tabs in snapshot: " + JSON.stringify(snap))
  }
  const actResult = await agent.act({
    steps: [
      { ref: sw.ref, action: "setChecked", args: [true] },
      { ref: tb.ref, action: "setValue", args: ["billing"] },
    ],
  })
  // Let Remix's scheduled mixin update commit to DOM
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  return {
    snapshotCount: snap.length,
    actOk: actResult.ok,
    switchChecked: document.getElementById("demo-switch")?.getAttribute("aria-checked"),
    billingSelected: document.getElementById("tab-billing")?.getAttribute("aria-selected"),
    billingPanelVisible: !document.getElementById("panel-billing")?.hidden,
  }
})
assert.equal(agentResult.actOk, true)
assert.equal(agentResult.switchChecked, "true")
assert.equal(agentResult.billingSelected, "true")
assert.equal(agentResult.billingPanelVisible, true)
console.log(`PASS 6: Agent Bridge snapshot (${agentResult.snapshotCount} components) + batched act()`)

// 7. PERF GATE A: 500-item Tabs — steady-state tab switch counts owner renders, attr writes, & DOM reads
const tabsPerf = await page.evaluate(async () => {
  const { perfState } = window.__REMIX_UI_SDK__
  const rootEl = document.getElementById("perf-tabs")
  const allTabs = rootEl.querySelectorAll('[role="tab"]')
  // Warmup once (first activation sets data-activation-direction from "none" -> "right")
  allTabs[250].click()
  await new Promise((r) => setTimeout(r, 20))

  const beforeRenders = perfState.tabsOwnerRenders
  window.__RESET_PERF_COUNTS__()

  let attrWrites = 0
  const mo = new MutationObserver((records) => {
    attrWrites += records.length
  })
  mo.observe(rootEl, { attributes: true, subtree: true })

  const target = allTabs[251]
  target.click()
  await new Promise((r) => setTimeout(r, 20))
  mo.disconnect()

  return {
    ownerRenders: perfState.tabsOwnerRenders - beforeRenders,
    selected: target.getAttribute("aria-selected"),
    attrWrites,
    domReads: { ...window.__PERF_COUNTS__ },
  }
})
assert.equal(tabsPerf.selected, "true")
assert.equal(tabsPerf.ownerRenders, 0, "500-item Tabs switch should cause 0 owner component renders")
assert.ok(tabsPerf.attrWrites <= 20, `Expected <=20 attr writes across 1,000 elements, got ${tabsPerf.attrWrites}`)
console.log("PERF 500-item Tabs click (steady-state):", JSON.stringify(tabsPerf))

// 8. PERF GATE B: 500-item Menu — open and press ArrowDown 10 times!
await page.locator("#perf-menu-trigger").click()
await page.waitForSelector("#perf-menu-content")
await page.evaluate(() => {
  window.__MENU_BEFORE_RENDERS__ = window.__REMIX_UI_SDK__.perfState.menuOwnerRenders
  window.__RESET_PERF_COUNTS__()
  window.__MENU_ATTR_WRITES__ = 0
  const el = document.getElementById("perf-menu-content")
  window.__MENU_MO__ = new MutationObserver((records) => {
    window.__MENU_ATTR_WRITES__ += records.length
  })
  window.__MENU_MO__.observe(el, { attributes: true, subtree: true })
})
for (let i = 0; i < 10; i++) {
  await page.keyboard.press("ArrowDown")
}
const menuPerf = await page.evaluate(() => {
  window.__MENU_MO__.disconnect()
  const highlighted = document.querySelector('#perf-menu-content [data-highlighted]')?.textContent
  return {
    ownerRenders: window.__REMIX_UI_SDK__.perfState.menuOwnerRenders - window.__MENU_BEFORE_RENDERS__,
    highlighted,
    attrWrites: window.__MENU_ATTR_WRITES__,
    domReads: { ...window.__PERF_COUNTS__ },
  }
})
assert.equal(menuPerf.ownerRenders, 0, "500-item Menu ArrowDown should cause 0 owner component renders")
assert.ok(menuPerf.highlighted, "An item should be highlighted")
console.log("PERF 500-item Menu 10x ArrowDown:", JSON.stringify(menuPerf))

// Select highlighted item with Enter
await page.keyboard.press("Enter")
await page.waitForFunction(() => document.getElementById("perf-menu-content") === null)
const selectedMenuItem = await page.evaluate(() => window.__REMIX_UI_SDK__.perfState.lastMenuItem)
assert.equal(selectedMenuItem, menuPerf.highlighted)
console.log(`PASS 7: Menu Enter selected "${selectedMenuItem}" and closed cleanly`)

// Unmount check
await page.locator("#toggle-perf-menu").click()
await page.waitForFunction(() => document.getElementById("perf-menu") === null)
assert.equal(pageErrors.length, 0, "Zero uncaught page errors: " + pageErrors.map(String).join("; "))
console.log("PASS 8: Clean unmount + 0 page errors")

await browser.close()
