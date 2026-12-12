import assert from "node:assert/strict"

async function checkLifecycleHelpers(page) {
  await page.waitForFunction(
    () => window.__REMIX_UI_SDK__.helperState.requests.length === 1
  )
  assert.equal(await page.locator("#helper-options").textContent(), "loading:")
  const apple = await page.evaluate(() =>
    /Mac|iPhone|iPad|iPod/.test(navigator.platform)
  )
  assert.equal(
    await page.locator("#helper-hits").getAttribute("aria-keyshortcuts"),
    apple ? "Meta+Y" : "Control+Y"
  )
  assert.equal(
    (await page.locator("#helper-hint").textContent()).replace(/[⁦-⁩]/g, ""),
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

  await page.locator("#helper-query").fill("new")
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
  assert.ok(
    await page.evaluate(
      () => window.__REMIX_UI_SDK__.helperState.requests[2].signal.aborted
    )
  )
  console.log("PASS: Shortcut and async options follow their handle's lifetime")
}

export { checkLifecycleHelpers }
