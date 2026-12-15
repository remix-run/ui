import assert from "node:assert/strict"

async function checkLifecycleHelpers(page) {
  await page.waitForFunction(
    () => window.__REMIX_UI_SDK__.helperState.requests.length === 1
  )
  assert.equal(await page.locator("#helper-options").textContent(), "loading:")
  assert.equal(await page.locator("#helper-canceled").textContent(), "idle")
  const preference = page.locator("#helper-preference")
  assert.equal(await preference.textContent(), "grid")
  await page.evaluate(() => {
    const state = window.__REMIX_UI_SDK__.helperState
    state.view = "list"
    state.listeners.forEach((notify) => notify())
  })
  assert.equal(await preference.textContent(), "list")
  const apple = await page.evaluate(() =>
    /Mac|iPhone|iPad|iPod/.test(navigator.platform)
  )
  assert.equal(
    await page.locator("#helper-hits").getAttribute("aria-keyshortcuts"),
    apple ? "Meta+Y" : "Control+Y"
  )
  assert.equal(
    (await page.locator("#helper-hint").textContent()).replace(
      /[\u2066-\u2069]/g,
      ""
    ),
    apple ? "⌘Y" : "Ctrl+Y"
  )

  const keys = () =>
    page.evaluate(() => window.__REMIX_UI_SDK__.helperState.shortcuts())
  assert.ok((await keys()).includes("mod+y"))
  assert.ok(!(await keys()).includes("mod+u"))
  await page.keyboard.press("ControlOrMeta+y")
  await page.waitForFunction(
    () => document.querySelector("#helper-hits").textContent === "1"
  )
  await page.locator("#helper-stop").click()
  assert.ok(!(await keys()).includes("mod+y"))

  await page.locator("#helper-query").evaluate((input) => {
    input.value = "partial"
    input.dispatchEvent(
      new InputEvent("input", { bubbles: true, isComposing: true })
    )
  })
  assert.equal(
    await page.evaluate(
      () => window.__REMIX_UI_SDK__.helperState.requests[0].signal.aborted
    ),
    false
  )
  await page.locator("#helper-query").evaluate((input) => {
    input.value = "new"
    input.dispatchEvent(
      new CompositionEvent("compositionend", { bubbles: true })
    )
  })
  await page.waitForFunction(
    () => window.__REMIX_UI_SDK__.helperState.requests.length === 2
  )
  assert.deepEqual(
    await page.evaluate(() =>
      window.__REMIX_UI_SDK__.helperState.requests.map(({ query, signal }) => [
        query,
        signal.aborted,
      ])
    ),
    [
      ["initial", true],
      ["new", false],
    ]
  )
  await page.evaluate(() => {
    const { results } = window.__REMIX_UI_SDK__.helperState
    results[1](["New"])
    results[0](["Stale"])
  })
  await page.waitForFunction(
    () => document.querySelector("#helper-options").textContent === "idle:New"
  )

  await page.locator("#helper-toggle").click()
  await page.locator("#helper-toggle").click()
  await page.waitForFunction(
    () => window.__REMIX_UI_SDK__.helperState.requests.length === 3
  )
  assert.ok((await keys()).includes("mod+y"))
  await page.locator("#helper-toggle").click()
  assert.ok(!(await keys()).includes("mod+y"))
  assert.equal(
    await page.evaluate(
      () => window.__REMIX_UI_SDK__.helperState.listeners.size
    ),
    0
  )
  assert.ok(
    await page.evaluate(
      () => window.__REMIX_UI_SDK__.helperState.requests[2].signal.aborted
    )
  )
  console.log("PASS: Shortcut and async options follow their handle's lifetime")
}

export { checkLifecycleHelpers }
