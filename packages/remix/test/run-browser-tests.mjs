import assert from "node:assert/strict"
import path from "node:path"
import { build } from "esbuild"
import { chromium } from "playwright"
import { checkLifecycleHelpers } from "./check-lifecycle-helpers.mjs"

const bundle = await build({
  entryPoints: [path.join(import.meta.dirname, "browser-app.tsx")],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  jsx: "automatic",
  jsxImportSource: "remix/component",
  define: { "process.env.NODE_ENV": '"production"' },
  write: false,
})

const browser = await chromium.launch()
const page = await browser.newPage()

const pageErrors = []
page.on("pageerror", (err) => pageErrors.push(err))

await page.setContent(
  `<!doctype html><html><body><div id="app"></div></body></html>`
)

await page.evaluate(() => {
  const counts = {
    getBoundingClientRect: 0,
    getComputedStyle: 0,
    offsetWidth: 0,
    offsetHeight: 0,
    compareDocumentPosition: 0,
  }
  const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect = function () {
    counts.getBoundingClientRect++
    return originalGetBoundingClientRect.call(this)
  }
  const originalGetComputedStyle = window.getComputedStyle
  window.getComputedStyle = function (el, pseudo) {
    counts.getComputedStyle++
    return originalGetComputedStyle.call(window, el, pseudo)
  }
  const originalCompareDocumentPosition = Node.prototype.compareDocumentPosition
  Node.prototype.compareDocumentPosition = function (other) {
    counts.compareDocumentPosition++
    return originalCompareDocumentPosition.call(this, other)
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
    for (const k in counts) {
      counts[k] = 0
    }
  }
})

await page.addScriptTag({ type: "module", content: bundle.outputFiles[0].text })
await page.waitForSelector("#search-input")
assert.deepEqual(
  await page.evaluate(() => window.__REMIX_UI_SDK__.abortOwner()),
  {
    active: 0,
    remaining: 0,
    ownerUpdates: 1,
    childUpdates: 1,
    changes: 3,
    late: 3,
    cleaned: true,
  },
  "Hostless parts reuse the owner listener, batch updates and ignore teardown writes"
)
assert.deepEqual(
  await page.evaluate(() => window.__REMIX_UI_SDK__.abortDuringNotification()),
  { aborted: true, changes: 0 }
)
assert.equal(await page.locator("#sibling-write output").textContent(), "1")
assert.equal(await page.locator("#live span").textContent(), "1/1/true")

assert.equal(await page.locator("#search-clear").count(), 0)
await page.locator("#search-input").fill("hello")
await page.waitForSelector("#search-clear")
await page.locator("#search-clear").focus()
await page.locator("#search-clear").click()
assert.equal(await page.locator("#search-clear").count(), 0)
assert.equal(await page.locator("#search-input").inputValue(), "")
const activeIdAfterClear = await page.evaluate(() => document.activeElement?.id)
assert.equal(
  activeIdAfterClear,
  "search-input",
  "createFocusRecovery should restore focus to input"
)
assert.equal(await page.locator("#inline-search-clear").isHidden(), true)
await page.locator("#inline-search-input").fill("hello")
await page.locator("#inline-search-clear").waitFor({ state: "visible" })
await page.locator("#inline-search-clear").focus()
await page.locator("#inline-search-clear").click()
await page.locator("#inline-search-clear").waitFor({ state: "hidden" })
assert.equal(await page.locator("#inline-search-input").inputValue(), "")
assert.equal(
  await page.evaluate(() => document.activeElement?.id),
  "inline-search-input",
  "Auto-hidden host should unbind and restore focus via createFocusRecovery"
)
await page.locator("#inline-search-input").fill("again")
await page.locator("#inline-search-clear").waitFor({ state: "visible" })
console.log(
  "PASS 1: custom definePrimitive (searchField) + Present + auto-hidden + createFocusRecovery"
)

const records = page.locator("#records")
const rows = records.locator("div")
const identities = () =>
  rows.evaluateAll((elements) =>
    elements.map((el) => [el.dataset.token, el.dataset.name])
  )
const initialRenders = Number(await records.locator("button").textContent())
const beforeIds = await identities()
assert.equal(new Set(beforeIds.flat()).size, 6)
assert.ok(beforeIds.flat().every(Boolean))
assert.equal(
  await records.locator("span").getAttribute("data-code"),
  beforeIds[0][0]
)
await records.locator("button").click()
assert.equal(
  Number(await records.locator("button").textContent()),
  initialRenders + 1
)
assert.deepEqual(await identities(), beforeIds)

const selection = page.locator("#selection")
assert.equal(await selection.textContent(), "FirstSecond")
await selection.locator("button").click()
await selection.locator("div").waitFor({ state: "detached" })
assert.equal(await selection.textContent(), "Second")

const form = page.locator("#bound-form")
assert.equal(await form.locator("output").textContent(), "custom")
const topics = () => form.evaluate((el) => new FormData(el).getAll("topic"))
assert.deepEqual(await topics(), ["a"])
await form.getByRole("button").click()
assert.deepEqual(await topics(), ["b", "c"])

const rating = page.locator("#bound-rating")
const stars = rating.locator("span")
assert.deepEqual(await stars.allTextContents(), ["0", "0"])
await rating.getByRole("button").click()
assert.deepEqual(await stars.allTextContents(), ["1", "0"])

const search = page.locator("#bound-search")
await search.locator("input").fill("a")
await search.getByRole("button").waitFor()
const clearRenders = await search.locator("span").getAttribute("data-renders")
await search.locator("input").fill("ab")
await search.locator("output", { hasText: "ab" }).waitFor({ timeout: 3000 })
assert.equal(
  await search.locator("span").getAttribute("data-renders"),
  clearRenders
)
await search.getByRole("button").click()
await search.getByRole("button").waitFor({ state: "detached" })
assert.equal(await search.locator("output").textContent(), "")

const highlight = page.locator("#highlight")
await highlight.locator("button").click()
await page.keyboard.press("ArrowDown")
await highlight.locator('[data-highlighted][data-current="true"]').waitFor()
const menuRenders = () =>
  highlight.evaluate((owner) =>
    [owner, ...owner.querySelectorAll('[role="menuitem"]')].map((el) =>
      Number(el.dataset.renders)
    )
  )
const [parent, file, edit, view] = await menuRenders()
await page.keyboard.press("ArrowDown")
await highlight
  .locator('[data-current="false"]')
  .filter({ hasText: "File" })
  .waitFor()
assert.deepEqual(await menuRenders(), [parent, file + 1, edit + 1, view])
await page.keyboard.press("Escape")
console.log(
  "PASS: only the two highlighted rows update, even with no field reads"
)

const dynamic = page.locator("#dynamic-row")
const visible = dynamic.locator("output")
assert.equal(await dynamic.getAttribute("data-renders"), "1")
assert.equal(await visible.textContent(), "false")
await dynamic.getByText("Flip").click()
assert.equal(await visible.textContent(), "true")
await dynamic.getByText("Watch").click()
assert.equal(await visible.textContent(), "false")
const unchanged = await dynamic.getAttribute("data-renders")
assert.equal(unchanged, "3")
await dynamic.getByText("Flip").click()
assert.equal(await dynamic.getAttribute("data-renders"), unchanged)
await dynamic.getByText("Watch").click()
await dynamic.getByText("Flip").click()
assert.equal(await visible.textContent(), "true")

const conditional = page.locator("#dynamic-presence")
const shown = conditional.locator("output")
assert.equal(await shown.count(), 0)
for (const expected of [1, 0, 1]) {
  await conditional.getByText("Flip").click()
  assert.equal(await shown.count(), expected)
}

const reverse = page.locator("#dynamic-reverse")
await reverse.getByText("Watch").click()
await reverse.getByText("Flip").click()
assert.equal(await reverse.locator("output").textContent(), "true")

const bindings = page.locator("#bindings")
const status = bindings.locator("#status")
const flip = bindings.getByText("Flip")
const watch = bindings.getByText("Watch")
const ownerRenders = await bindings.getAttribute("data-renders")
assert.equal(await status.textContent(), "Inactive")
await flip.click()
await status.getByText("Active").click()
await status.getByText("Inactive").waitFor()
await flip.click()
await status.getByText("Active").waitFor()
assert.equal(await bindings.getAttribute("data-renders"), ownerRenders)
const watching = await status.elementHandle()
await watch.click()
assert.equal(await watching.evaluate((node) => node.isConnected), false)
const paused = await status.getAttribute("data-renders")
await flip.click()
await flip.click()
assert.equal(await status.getAttribute("data-renders"), paused)
await watch.click()
await status.getByText("Active").waitFor()

await bindings.getByText("Choose").click()
await page.keyboard.press("ArrowDown")
const choice = bindings.getByRole("menuitem")
await choice.filter({ hasText: "Alpha" }).waitFor()
assert.equal(await choice.getAttribute("data-current"), "true")
const original = await choice.elementHandle()
const beforeDisable = Number(await choice.getAttribute("data-renders"))
await page.keyboard.press("F4")
await choice
  .and(page.locator('[aria-disabled="true"][data-disabled]'))
  .waitFor()
assert.equal(
  Number(await choice.getAttribute("data-renders")),
  beforeDisable + 1
)
await page.keyboard.press("Enter")
assert.equal(await bindings.locator("output").textContent(), "")
assert.equal(
  await original.evaluate((node) => node === document.activeElement),
  true
)
await page.keyboard.press("F4")
assert.equal(await original.getAttribute("aria-disabled"), null)
assert.equal(await original.getAttribute("data-disabled"), null)
await page.keyboard.press("F2")
await choice.filter({ hasText: "Renamed" }).waitFor()
assert.equal(await original.evaluate((node) => node.isConnected), true)
assert.equal(await original.getAttribute("data-current"), "true")
await page.keyboard.press("F3")
await choice.filter({ hasText: "Beta" }).waitFor()
assert.equal(await original.evaluate((node) => node.isConnected), false)
await choice.click()
assert.equal(await bindings.locator("output").textContent(), "Beta")
console.log(
  "PASS: changing a label keeps the item and changing its key replaces it"
)

const reader = bindings.locator("#reader")
await reader.getByText("1", { exact: true }).waitFor()
await reader.getByText("Host").click()
await reader.getByText("0", { exact: true }).waitFor()
await bindings.getByText("Change").click()
await reader.getByText("2", { exact: true }).waitFor()
await reader.getByText("Host").click()
await reader.getByText("1", { exact: true }).waitFor()
const swap = page.locator("#swap")
for (let i = 0; i < 2; i++) {
  const host = await swap.locator("span").elementHandle()
  assert.equal(await host.textContent(), "1")
  await swap.locator("button").click()
  assert.equal(await host.evaluate((node) => node.isConnected), false)
  assert.equal(await swap.locator("span").textContent(), "1")
}
const related = page.locator("#related")
const count = related.locator("output")
await related.getByText("Add").click()
assert.equal(await count.textContent(), "0")
await related.getByText("Watch").click()
assert.equal(await count.textContent(), "1")
await related.getByText("Add").click()
assert.equal(await count.textContent(), "2")
await related.getByText("Add").click()
assert.equal(await count.textContent(), "3")
await related.getByText("Watch").click()
await related.getByText("Add").click()
assert.equal(await count.textContent(), "3")

for (const id of ["owner-counter", "bound-counter"]) {
  const counter = page.locator("#" + id)
  assert.equal(await counter.textContent(), "Add 0")
  await counter.click()
  assert.equal(await counter.textContent(), "Add 1")
}

const repeated = page.locator("#repeated-rows")
await repeated.locator("button").click()
assert.equal(await repeated.locator("button").getAttribute("data-count"), "1")
assert.equal(await repeated.locator("span").getAttribute("data-count"), null)

const passive = page.locator("#passive")
const passiveRenders = await passive.getAttribute("data-renders")
const hostToggle = passive.locator("button").first()
const read = passive.locator("button").last()
for (const pressed of [false, true, false]) {
  await read.click()
  assert.equal(
    await read.textContent(),
    `0/0/${pressed}/${pressed}/${pressed}/true`
  )
  assert.equal(await hostToggle.getAttribute("aria-pressed"), String(!pressed))
  assert.equal(await passive.getAttribute("data-renders"), passiveRenders)
}
console.log(
  "PASS: snapshot reads leave subscriptions, tasks and renders unchanged"
)
const readStyle = ({ style }) => [
  style.getPropertyValue("--progress-value").trim(),
  style.getPropertyValue("--example").trim(),
  style.backgroundImage,
  style.color,
]
const styles = await page.locator("#styled").evaluate(readStyle)
assert.deepEqual(styles, [
  "25%",
  '"a;b"',
  'url("data:image/gif;base64,R0lGODlhAQABAAAAACw=")',
  "red",
])
assert.deepEqual(await page.locator("#primitive-style").evaluate(readStyle), [
  "",
  ...styles.slice(1),
])
assert.equal(
  await page
    .locator("#primitive-style")
    .evaluate(({ style }) => style.getPropertyValue("--tokens").trim()),
  "{dark: blue; light: yellow}"
)
const callback = page.locator("#callback-read")
await callback.click()
assert.equal(await callback.textContent(), "true/true")
await callback.click()
assert.equal(await callback.textContent(), "false/false")
const mixed = page.locator("#mixed")
const mixedRenders = Number(await mixed.getAttribute("data-renders"))
await mixed.locator("button").click()
assert.equal(await mixed.locator("button").textContent(), "2/2/2/true")
assert.equal(Number(await mixed.getAttribute("data-renders")), mixedRenders + 1)
const controlledRead = page.locator("#controlled-read")
const initialControlled = Number(
  await controlledRead.getAttribute("data-renders")
)
for (const [index, value] of ["true", "false"].entries()) {
  await controlledRead.click()
  assert.equal(await controlledRead.textContent(), value)
  assert.equal(
    Number(await controlledRead.getAttribute("data-renders")),
    initialControlled + index + 1
  )
}
console.log("PASS: forwarded hosts and live writes during commit")

const dialog = page.locator("#controlled-dialog")
const content = dialog.locator('[role="dialog"]')
assert.equal(await content.count(), 0)
await dialog.getByText("Open").click()
await content.getByText("Close").click({ timeout: 3000 })
await content.waitFor({ state: "detached", timeout: 3000 })

for (const id of ["mounted-write", "hostless-write"]) {
  const counter = page.locator(`#${id}`)
  assert.equal(await counter.locator("output").textContent(), "0")
  for (const count of ["1", "2"]) {
    await counter.locator("button").click()
    await counter
      .locator("output", { hasText: count })
      .waitFor({ timeout: 3000 })
  }
}
console.log("PASS: bindings pick up state written while applying options")

const controlled = page.locator("#controlled")
const initialReads = Number(await controlled.getAttribute("data-reads"))
assert.equal(await controlled.getAttribute("data-notified"), "false")
assert.equal(await controlled.textContent(), "false")
await page.locator("#external").click()
assert.equal(await controlled.textContent(), "true")
assert.equal(await controlled.getAttribute("aria-checked"), "true")
assert.equal(
  Number(await controlled.getAttribute("data-reads")),
  initialReads + 1
)
assert.equal(await controlled.getAttribute("data-notified"), "true")
await controlled.click()
assert.equal(await controlled.textContent(), "false")
assert.equal(await controlled.getAttribute("aria-checked"), "false")

const owned = page.locator("#owned-state")
const output = owned.locator("output")
const renders = () => owned.getAttribute("data-renders").then(Number)
const subscriptions = () =>
  page.evaluate(() => window.__REMIX_UI_SDK__.perfState.searchSubscriptions)
const before = await renders()
const first = Number(await output.getAttribute("data-renders"))
for (let i = 1; i <= 2; i++) {
  assert.equal(await subscriptions(), 1)
  await page.locator("#set-search").click()
  assert.equal(await output.textContent(), `ab (${i * 2})`)
  assert.equal(Number(await output.getAttribute("data-renders")), first + i)
  assert.equal(await renders(), before)
}
await page.locator("#toggle-search").click()
assert.equal(await output.count(), 0)
assert.equal(await subscriptions(), 0)
await page.locator("#set-search").click()
assert.equal(await renders(), before + 1)
await page.locator("#toggle-search").click()
assert.equal(await subscriptions(), 1)
assert.equal(await output.textContent(), "ab (6)")
assert.equal(await renders(), before + 2)
console.log("PASS: setup bindings batch updates and stop on unmount")

const btnClass = await page.locator("#async-button").getAttribute("class")
assert.match(btnClass ?? "", /rmxc-/, "Remix css() class preserved")
await page.locator("#async-button").click()
await page.waitForFunction(
  () =>
    document.getElementById("async-button")?.getAttribute("data-pending") === ""
)
assert.equal(
  await page.locator("#async-button").getAttribute("aria-busy"),
  "true"
)
await page.locator("#async-button").click({ force: true })
assert.equal(
  await page.evaluate(() => window.__REMIX_UI_SDK__.perfState.buttonClicks),
  1
)
await page.evaluate(() => window.__REMIX_UI_SDK__.perfState.resolvePending?.())
await page.waitForFunction(
  () =>
    document.getElementById("async-button")?.getAttribute("data-pending") ===
    null
)
console.log(
  "PASS 2: createButton(handle, { action }) + async pending + css() preservation"
)

assert.equal(
  await page.locator("#demo-switch").getAttribute("aria-checked"),
  "false"
)
await page.locator("#demo-switch").click()
assert.equal(
  await page.locator("#demo-switch").getAttribute("aria-checked"),
  "true"
)
await page.locator("#demo-switch").focus()
await page.keyboard.press("Space")
assert.equal(
  await page.locator("#demo-switch").getAttribute("aria-checked"),
  "false"
)
console.log("PASS 3: switch click + keyboard Space toggle")

assert.equal(
  await page.locator("#tab-overview").getAttribute("aria-selected"),
  "true"
)
assert.equal(await page.locator("#panel-members").isHidden(), true)
assert.equal(await page.locator("#tab-members").innerText(), "Members")
await page
  .getByText("Slide 1", { exact: true })
  .waitFor({ state: "attached", timeout: 3000 })
await page.locator("#tab-overview").focus()
await page.keyboard.press("ArrowRight")
await page.waitForFunction(
  () =>
    document.getElementById("tab-members")?.getAttribute("aria-selected") ===
    "true"
)
await page.getByRole("tab", { name: "Members (current)" }).waitFor()
assert.equal(await page.locator("#panel-overview").isHidden(), true)
assert.equal(await page.locator("#panel-members").isVisible(), true)
console.log(
  "PASS 4: tabs keyboard roving focus + aria-selected + panel visibility"
)

assert.equal(await page.locator("#dialog-content").count(), 0)
const opener = page.locator("#dialog-demo button").first()
const triggerId = await opener.getAttribute("id")
assert.ok(triggerId)
await opener.click()
await page.waitForSelector("#dialog-content")
assert.equal(await opener.getAttribute("id"), triggerId)
assert.equal(await opener.getAttribute("aria-controls"), "dialog-content")
assert.equal(await opener.getAttribute("data-open"), "")
const labelledBy = await page
  .locator("#dialog-content")
  .getAttribute("aria-labelledby")
const describedBy = await page
  .locator("#dialog-content")
  .getAttribute("aria-describedby")
assert.equal(labelledBy, "dialog-title")
assert.equal(describedBy, "dialog-desc")
assert.equal(await page.locator("#dialog-input").inputValue(), "report.pdf")
await page.locator("#dialog-input").fill("summary.pdf")
assert.equal(await page.locator("#dialog-input").inputValue(), "summary.pdf")
await page.locator("#dialog-input").focus()
await page.keyboard.type("!")
assert.equal(
  await page.locator("#dialog-input").inputValue(),
  "summary.pdf",
  "Controlled input should revert rejected keystrokes"
)
await page.locator("#dialog-reset-input").click()
await page.waitForFunction(
  () => document.getElementById("dialog-input").value === "reset.pdf"
)
await page.locator("#dialog-prevent").click()
assert.equal(await page.locator("#dialog-content").count(), 1)
await page.locator("#dialog-save").click()
await page.waitForFunction(
  () => document.getElementById("dialog-content") === null
)
assert.equal(await page.locator("#dialog-saved").textContent(), "1")
await opener.click()
await page.waitForSelector("#dialog-content")
await page.locator("#dialog-close").click()
await page.waitForFunction(
  () => document.getElementById("dialog-content") === null
)
console.log("PASS 5: dialog open + ARIA title/description + close")

const agentResult = await page.evaluate(async () => {
  const { agent } = window.__REMIX_UI_SDK__
  const snap = agent.snapshot()
  const switchEntry = snap.find((c) => c.component === "switch")
  const tabsEntry = snap.find(
    (c) => c.component === "tabs" && c.label === "Settings sections"
  )
  if (!switchEntry || !tabsEntry) {
    throw new Error(
      "Expected switch and tabs in snapshot: " + JSON.stringify(snap)
    )
  }
  const actResult = await agent.act({
    steps: [
      { ref: switchEntry.ref, action: "setChecked", args: [true] },
      { ref: tabsEntry.ref, action: "setValue", args: ["billing"] },
    ],
  })
  // Let Remix's scheduled mixin update commit to DOM.
  await new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  )
  return {
    snapshotCount: snap.length,
    actOk: actResult.ok,
    switchChecked: document
      .getElementById("demo-switch")
      ?.getAttribute("aria-checked"),
    billingSelected: document
      .getElementById("tab-billing")
      ?.getAttribute("aria-selected"),
    billingPanelVisible: !document.getElementById("panel-billing")?.hidden,
  }
})
assert.equal(agentResult.actOk, true)
assert.equal(agentResult.switchChecked, "true")
assert.equal(agentResult.billingSelected, "true")
assert.equal(agentResult.billingPanelVisible, true)
console.log(
  `PASS 6: Agent Bridge snapshot (${agentResult.snapshotCount} components) + batched act()`
)

const tabsPerf = await page.evaluate(async () => {
  const { perfState } = window.__REMIX_UI_SDK__
  const rootEl = document.getElementById("perf-tabs")
  const allTabs = rootEl.querySelectorAll('[role="tab"]')
  // Warmup once (first activation sets data-activation-direction from "none" -> "right").
  allTabs[250].click()
  await new Promise((resolve) => setTimeout(resolve, 20))

  const beforeRenders = perfState.tabsOwnerRenders
  window.__RESET_PERF_COUNTS__()

  let attrWrites = 0
  const observer = new MutationObserver((records) => {
    attrWrites += records.length
  })
  observer.observe(rootEl, { attributes: true, subtree: true })

  const target = allTabs[251]
  target.click()
  await new Promise((resolve) => setTimeout(resolve, 20))
  observer.disconnect()

  return {
    ownerRenders: perfState.tabsOwnerRenders - beforeRenders,
    selected: target.getAttribute("aria-selected"),
    attrWrites,
    domReads: { ...window.__PERF_COUNTS__ },
  }
})
assert.equal(tabsPerf.selected, "true")
assert.equal(
  tabsPerf.ownerRenders,
  0,
  "500-item Tabs switch should cause 0 owner component renders"
)
assert.ok(
  tabsPerf.attrWrites <= 20,
  `Expected <=20 attr writes across 1,000 elements, got ${tabsPerf.attrWrites}`
)
console.log(
  "PERF 500-item Tabs click (steady-state):",
  JSON.stringify(tabsPerf)
)

await page.locator("#perf-menu-trigger").click()
await page.waitForSelector("#perf-menu-content")
await page.evaluate(() => {
  window.__MENU_BEFORE_RENDERS__ =
    window.__REMIX_UI_SDK__.perfState.menuOwnerRenders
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
  const highlighted = document.querySelector(
    "#perf-menu-content [data-highlighted]"
  )?.textContent
  return {
    ownerRenders:
      window.__REMIX_UI_SDK__.perfState.menuOwnerRenders -
      window.__MENU_BEFORE_RENDERS__,
    highlighted,
    attrWrites: window.__MENU_ATTR_WRITES__,
    domReads: { ...window.__PERF_COUNTS__ },
  }
})
assert.equal(
  menuPerf.ownerRenders,
  0,
  "500-item Menu ArrowDown should cause 0 owner component renders"
)
assert.ok(menuPerf.highlighted, "An item should be highlighted")
console.log("PERF 500-item Menu 10x ArrowDown:", JSON.stringify(menuPerf))

await page.keyboard.press("Enter")
await page.waitForFunction(
  () => document.getElementById("perf-menu-content") === null
)
const selectedMenuItem = await page.evaluate(
  () => window.__REMIX_UI_SDK__.perfState.lastMenuItem
)
assert.equal(selectedMenuItem, menuPerf.highlighted)
console.log(
  `PASS 7: Menu Enter selected "${selectedMenuItem}" and closed cleanly`
)

await page.locator("#toggle-perf-menu").click()
await page.waitForFunction(() => document.getElementById("perf-menu") === null)

const prefsDemo = page.locator("#prefs-demo")
const prefsRoot = prefsDemo.locator('[data-slot="preferences"]')
const prefsChild = page.locator("#prefs-child")
assert.equal(await prefsDemo.locator("script").count(), 0)
assert.equal(
  await page.evaluate(() =>
    document.documentElement.getAttribute("data-test-theme")
  ),
  "light"
)
assert.equal(await prefsRoot.getAttribute("data-test-density"), "comfortable")
const prefsChildRenders = await prefsChild.getAttribute("data-renders")
await page.evaluate(() => {
  window.__REMIX_UI_SDK__.globalPref.set("dark")
  window.__REMIX_UI_SDK__.localPref.set("compact")
})
assert.equal(
  await page.evaluate(() =>
    document.documentElement.getAttribute("data-test-theme")
  ),
  "dark"
)
assert.equal(await prefsRoot.getAttribute("data-test-density"), "compact")
assert.equal(
  await prefsChild.getAttribute("data-renders"),
  prefsChildRenders,
  "Local preference updates should not re-render children"
)
console.log(
  "PASS: Preferences removes inline script after mount and syncs attributes without re-rendering children"
)

const overlayDemo = page.locator("#overlay-demo")
const toastId = await page.evaluate(() =>
  window.__REMIX_UI_SDK__.hostToast({ title: "Saved draft" })
)
await overlayDemo.getByText("Saved draft").waitFor()
assert.match(
  (await overlayDemo.locator("section").getAttribute("class")) ?? "",
  /rmxc-/,
  "OverlayHost preserves toast.mix on hosted toast region"
)
await page.evaluate((id) => {
  window.__REMIX_UI_SDK__.hostToast.dismiss(id)
}, toastId)
await overlayDemo.getByText("Saved draft").waitFor({ state: "detached" })

await page.evaluate(() => {
  window.__CONFIRM_RESULT__ = window.__REMIX_UI_SDK__.hostConfirm({
    title: "Delete item?",
    description: "This is permanent.",
    confirmLabel: "Delete",
    cancelLabel: "Keep",
  })
})
const alertDialog = overlayDemo.getByRole("alertdialog")
await alertDialog.waitFor()
await alertDialog.getByText("Delete item?").waitFor()
await alertDialog.getByRole("button", { name: "Delete" }).click()
assert.equal(await page.evaluate(() => window.__CONFIRM_RESULT__), true)
await alertDialog.waitFor({ state: "detached" })
console.log("PASS: OverlayHost mounts hosted toast and confirm cleanly")

assert.equal(
  await page.locator("#auto-hide-bind").getAttribute("data-ids-distinct"),
  "true",
  "Inline { id, signal } scopes in one component get distinct instance IDs"
)
await page.evaluate(() => document.getElementById("auto-hide-box")?.click())
assert.equal(
  await page.locator("#auto-hide-presses").textContent(),
  "0",
  "Auto-hidden host does not run core press handlers while present is false"
)
await page.locator("#auto-hide-toggle").click()
await page.locator("#auto-hide-box").waitFor({ state: "visible" })
await page.waitForFunction(
  () =>
    document.getElementById("auto-hide-box")?.dataset.boundHidden === "false"
)
assert.equal(
  await page.locator("#auto-hide-box").getAttribute("data-bound-display"),
  "inline-flex",
  "Auto-hidden host binds post-commit after hidden is removed"
)
await page.locator("#auto-hide-box").click()
assert.equal(
  await page.locator("#auto-hide-presses").textContent(),
  "1",
  "Auto-hidden host runs press handlers once visible"
)
await page.locator("#auto-hide-toggle").click()
await page.locator("#auto-hide-box").waitFor({ state: "hidden" })
await page.evaluate(() => document.getElementById("auto-hide-box")?.click())
assert.equal(
  await page.locator("#auto-hide-presses").textContent(),
  "1",
  "Auto-hidden host unbinds handlers after hiding again"
)
await page.locator("#shared-toggle-second").click()
await page.locator("#shared-close-2").waitFor({ state: "detached" })
assert.equal(
  await page.locator("#shared-part-mount").getAttribute("data-updates"),
  "0",
  "Unmounting one shared part host does not drop mounted watchers"
)
await page.locator("#shared-open").click()
assert.equal(
  await page.locator("#shared-part-mount").getAttribute("data-open"),
  "true"
)
await page.locator("#shared-close-1").click()
assert.equal(
  await page.locator("#shared-part-mount").getAttribute("data-open"),
  "false",
  "Remaining shared part host still closes the dialog"
)
console.log(
  "PASS: post-commit auto-hide bind, inline scope IDs, and shared part mount ref-count"
)

await page.locator("#ctx-open-outer").click()
await page.locator("#ctx-outer-dialog").waitFor({ state: "visible" })
await page.locator("#ctx-open-inner").click()
await page.locator("#ctx-inner-dialog").waitFor({ state: "visible" })
await page.keyboard.press("Escape")
await page.locator("#ctx-inner-dialog").waitFor({ state: "detached" })
assert.equal(
  await page.locator("#ctx-outer-dialog").isVisible(),
  true,
  "<dialog.Context> links triggerless portaled nested dialog so Escape closes inner first"
)
await page.keyboard.press("Escape")
await page.locator("#ctx-outer-dialog").waitFor({ state: "detached" })

const ctxFieldFor = await page.locator("#ctx-field-label").getAttribute("for")
assert.equal(
  await page.locator("#ctx-field-input").getAttribute("id"),
  ctxFieldFor,
  "<field.Context> wires control id to label without explicit field.control()"
)
assert.equal(
  await page.locator("#ctx-field-input").getAttribute("name"),
  "handle",
  "<field.Context> inherits field name onto native input"
)
await page.locator("#ctx-toggle-field").click()
await page.waitForFunction(
  () =>
    document.getElementById("ctx-field-input")?.getAttribute("aria-invalid") ===
      "true" &&
    document.getElementById("ctx-field-input")?.hasAttribute("disabled")
)

assert.equal(
  await page.locator("#ctx-cb-group").getAttribute("aria-labelledby"),
  "ctx-group-label",
  "<field.Context> wires checkbox group root as the field control"
)
assert.equal(
  await page.locator("#ctx-cb-email").getAttribute("aria-labelledby"),
  null,
  "<checkboxGroup.Context> prevents child checkboxes from stealing group field control"
)
await page.locator("#ctx-cb-email").click()
assert.equal(
  await page.locator("#ctx-cb-value").textContent(),
  "email",
  "<checkboxGroup.Context> connects child checkboxes without passing group option"
)

assert.equal(
  await page.locator("#ctx-tb-left").isDisabled(),
  true,
  "<toolbar.Context disabled> disables nested toggles"
)
await page.locator("#ctx-unlock-toolbar").click()
await page.waitForFunction(
  () => !document.getElementById("ctx-tb-left")?.hasAttribute("disabled")
)
await page.locator("#ctx-tb-left").focus()
await page.keyboard.press("ArrowRight")
assert.equal(
  await page.evaluate(() => document.activeElement?.id),
  "ctx-tb-right",
  "<toolbar.Context> + <toggleGroup.Context> share arrow navigation after unlocking"
)

await page.locator("#ctx-mb-file").click()
await page.locator("#ctx-mb-content-file").waitFor({ state: "visible" })
await page.locator("#ctx-sub-trigger").hover()
await page.locator("#ctx-sub-content").waitFor({ state: "visible" })
await page.keyboard.press("Escape")
await page.keyboard.press("Escape")

await page.locator("#ctx-token-editor").click()
await page.keyboard.type("@s")
await page.locator("#ctx-mention-menu").waitFor({ state: "visible" })
console.log(
  "PASS: all 7 <*.Context> providers work across components and portals"
)

assert.equal(await page.locator("#uncond-select-content").isVisible(), false)
await page.locator("#uncond-select-trigger").click()
await page.locator("#uncond-select-content").waitFor({ state: "visible" })
await page.locator("#uncond-select-editor").click()
await page.locator("#uncond-select-content").waitFor({ state: "hidden" })
assert.equal(
  await page.locator("#uncond-select-value").textContent(),
  "Editor",
  "Unconditional select.content() selects item and hides cleanly"
)
await page.locator("#uncond-select-trigger").click()
await page.locator("#uncond-select-content").waitFor({ state: "visible" })
await page.keyboard.press("Escape")
await page.locator("#uncond-select-content").waitFor({ state: "hidden" })

assert.equal(await page.locator("#uncond-dialog-content").isVisible(), false)
await page.locator("#uncond-dialog-trigger").click()
await page.locator("#uncond-dialog-content").waitFor({ state: "visible" })
assert.equal(await page.locator("#uncond-dialog-backdrop").isVisible(), true)
await page.keyboard.press("Escape")
await page.locator("#uncond-dialog-content").waitFor({ state: "hidden" })
assert.equal(await page.locator("#uncond-dialog-backdrop").isVisible(), false)
await page.locator("#uncond-dialog-trigger").click()
await page.locator("#uncond-dialog-content").waitFor({ state: "visible" })
await page.locator("#uncond-dialog-close").click()
await page.locator("#uncond-dialog-content").waitFor({ state: "hidden" })

await page.locator("#uncond-popover-trigger").click()
await page.locator("#uncond-popover-content").waitFor({ state: "visible" })
await page.locator("#uncond-popover-close").click()
await page.locator("#uncond-popover-content").waitFor({ state: "hidden" })

await page.locator("#uncond-menu-trigger").click()
await page.locator("#uncond-menu-content").waitFor({ state: "visible" })
await page.locator("#uncond-menu-rename").click()
await page.locator("#uncond-menu-content").waitFor({ state: "hidden" })
assert.equal(await page.locator("#uncond-menu-picked").textContent(), "rename")
console.log(
  "PASS: unconditional popup content/backdrop open, interact, hide, and reopen cleanly"
)

await page.locator("#fi-submit").click()
assert.equal(
  await page.locator("#fi-submitted").textContent(),
  "tags=a&live=on",
  "<FormInput /> submits initial select + switch values and omits unchecked checkbox"
)
await page.locator("#fi-select-trigger").click()
await page.locator("#fi-opt-b").click()
await page.keyboard.press("Escape")
await page.locator("#fi-checkbox").click()
await page.locator("#fi-switch").click()
await page.locator("#fi-submit").click()
assert.equal(
  await page.locator("#fi-submitted").textContent(),
  "tags=a&tags=b&ok=on",
  "<FormInput /> updates FormData dynamically as multi-select, checkbox, and switch change"
)

await page.locator("#tb-auto-menu").focus()
await page.keyboard.press("ArrowRight")
assert.equal(
  await page.evaluate(() => document.activeElement?.id),
  "tb-auto-size",
  "<toolbar.Context> auto-wires menu.trigger() and numberInput.control() into roving focus"
)
await page.keyboard.press("ArrowRight")
assert.equal(
  await page.evaluate(() => document.activeElement?.id),
  "tb-auto-pop",
  "<toolbar.Context> moves from input edge to popover.trigger()"
)
await page.locator("#tb-auto-pop").click()
await page.locator("#tb-auto-pop-content").waitFor({ state: "visible" })
await page.locator("#tb-auto-pop-input").focus()
await page.keyboard.press("ArrowRight")
assert.equal(
  await page.evaluate(() => document.activeElement?.id),
  "tb-auto-pop-input",
  "Input inside a popup inside <toolbar.Context> does not join the outer toolbar"
)
await page.keyboard.press("Escape")
console.log(
  "PASS: <FormInput /> FormData submission and <toolbar.Context> auto-wiring for triggers and inputs"
)

await page.locator("#ergo-anchor-trigger").click()
await page.locator("#ergo-anchor-content").waitFor({ state: "visible" })
const anchorRects = await page.evaluate(() => ({
  box: document.getElementById("ergo-anchor-box").getBoundingClientRect().left,
  trigger: document
    .getElementById("ergo-anchor-trigger")
    .getBoundingClientRect().left,
  content: document
    .getElementById("ergo-anchor-content")
    .getBoundingClientRect().left,
}))
assert.ok(
  Math.abs(anchorRects.content - anchorRects.box) <
    Math.abs(anchorRects.content - anchorRects.trigger),
  "popup.anchor() positions content against anchor element instead of trigger"
)
await page.keyboard.press("Escape")
await page.locator("#ergo-anchor-content").waitFor({ state: "hidden" })

await page.locator("#ergo-vp-pop-trigger").click()
await page.locator("#ergo-vp-pop-content").waitFor({ state: "visible" })
assert.equal(
  await page.evaluate(
    () => getComputedStyle(document.getElementById("ergo-vp-pop-vp")).display
  ),
  "contents",
  "non-sheet viewport uses display: contents so unconditional content remains visible"
)
await page.keyboard.press("Escape")
await page.locator("#ergo-vp-pop-content").waitFor({ state: "hidden" })

await page.locator("#ergo-vp-sheet-trigger").click()
await page.locator("#ergo-vp-sheet-content").waitFor({ state: "visible" })
assert.notEqual(
  await page.evaluate(
    () => getComputedStyle(document.getElementById("ergo-vp-sheet-vp")).display
  ),
  "contents",
  "sheet viewport renders as a real box when presenting as a sheet"
)
await page.locator("#ergo-vp-sheet-close").click()
await page.locator("#ergo-vp-sheet-content").waitFor({ state: "hidden" })

assert.equal(await page.locator("#ergo-vp-dlg-vp").isVisible(), false)
await page.locator("#ergo-vp-dlg-trigger").click()
await page.locator("#ergo-vp-dlg-content").waitFor({ state: "visible" })
assert.equal(
  await page.locator("#ergo-vp-dlg-vp").getAttribute("data-presentation"),
  "dialog",
  "dialog.viewport() defaults placed: true and shows unconditionally"
)
await page.locator("#ergo-vp-dlg-close").click()
await page.locator("#ergo-vp-dlg-vp").waitFor({ state: "hidden" })

await page.locator("#ergo-radio-submit").click()
assert.equal(
  await page.locator("#ergo-radio-output").textContent(),
  "speed=standard&density=compact&score=2"
)
await page.locator("#ergo-radio-express").click()
await page.locator("#ergo-seg-cozy").click()
await page.locator("#ergo-rate-3").click()
await page.locator("#ergo-radio-submit").click()
assert.equal(
  await page.locator("#ergo-radio-output").textContent(),
  "speed=express&density=cozy&score=3",
  "<FormInput /> on radioGroup, segmentedControl, and rating submits updated values"
)
await page.locator("#ergo-radio-reset").click()
await page.locator("#ergo-radio-submit").click()
assert.equal(
  await page.locator("#ergo-radio-output").textContent(),
  "speed=standard&density=compact&score=2",
  "<FormInput /> resets radioGroup, segmentedControl, and rating cleanly"
)

await page.locator("#ergo-nav-trigger").click()
await page.locator("#ergo-nav-content").waitFor({ state: "visible" })
assert.equal(
  await page.locator("#ergo-nav-sub").getAttribute("data-nested"),
  "",
  "<navigationMenu.Context item> marks nested navigation menu as nested"
)
await page.locator("#ergo-nav-sub-trigger").click()
await page.locator("#ergo-nav-sub-content").waitFor({ state: "visible" })
await page.keyboard.press("Escape")
await page.locator("#ergo-nav-sub-content").waitFor({ state: "hidden" })
await page.keyboard.press("Escape")
await page.locator("#ergo-nav-content").waitFor({ state: "hidden" })

const ergoTmFor = await page.locator("#ergo-tm-label").getAttribute("for")
assert.equal(
  await page.locator("#ergo-tm-textarea").getAttribute("id"),
  ergoTmFor,
  "triggerMenu.editor() joins surrounding <field.Context>"
)
await page.locator("#ergo-tm-textarea").click()
await page.keyboard.type("@a")
await page.locator("#ergo-tm-content").waitFor({ state: "visible" })
await page.locator("#ergo-tm-item-ada").click()
await page.locator("#ergo-tm-content").waitFor({ state: "hidden" })
assert.equal(
  await page.locator("#ergo-tm-textarea").inputValue(),
  "@Ada ",
  "triggerMenu.editor(textFieldAdapter) connects custom editor without manual ref/setOptions"
)
console.log(
  "PASS: popup.anchor(), responsive viewport, radio/segmented/rating FormInput, navigationMenu.Context, and triggerMenu.editor()"
)

await checkLifecycleHelpers(page)
const token = page.locator("#custom-token")
assert.equal(await token.textContent(), "Sam editable")
const originalToken = await token.elementHandle()
await page.locator("#rename-token").click()
assert.equal(await token.textContent(), "@Sam editable")
assert.equal(await originalToken.evaluate((node) => node.isConnected), true)
const label = page.locator("#other-editor [data-token-id] > span:first-child")
assert.equal(await label.textContent(), "@Sam")
await page.locator("#lock-editor").click()
await page.waitForFunction(
  () =>
    document.getElementById("custom-token")?.textContent === "@Samuel locked"
)
assert.equal(await label.textContent(), "Sam")
assert.equal(
  pageErrors.length,
  0,
  "Zero uncaught page errors: " + pageErrors.map(String).join("; ")
)
console.log("PASS 8: Clean unmount + 0 page errors")

const cdp = await page.context().newCDPSession(page)
await cdp.send("HeapProfiler.collectGarbage")
assert.equal(
  await page.evaluate(
    () => window.__REMIX_UI_SDK__.retained.owner.deref() === undefined
  ),
  true,
  "Keeping a destroyed instance should not keep its owner alive"
)
assert.equal(
  await page.evaluate(
    () => window.__REMIX_UI_SDK__.controlled.owner.deref() === undefined
  ),
  true,
  "Keeping a destroyed instance after setOptions should not keep its owner alive"
)
assert.deepEqual(
  await page.evaluate(() => {
    const { active, afterRender, remaining, child } =
      window.__REMIX_UI_SDK__.part
    return [active, afterRender, remaining, child.deref() === undefined]
  }),
  [1, 1, 0, true],
  "A retained part should release its child and its shared listener"
)
assert.deepEqual(
  await page.evaluate(() => {
    const { active, remaining } = window.__REMIX_UI_SDK__.ownerFirst
    return [active, remaining]
  }),
  [1, 0],
  "Destroying a behavior should release its listener before the child unmounts"
)
await browser.close()
