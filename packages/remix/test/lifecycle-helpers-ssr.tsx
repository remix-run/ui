import assert from "node:assert/strict"
import type { Handle } from "remix/component"
import { renderToString } from "remix/component/server"
import { bindPreference } from "../src/preferences"
import { createAsyncOptions } from "../src/async-options"
import { shortcuts, createShortcut, createShortcutHint } from "../src/shortcuts"

async function checkLifecycleHelpersSSR() {
  let loads = 0

  for (const action of ["cancel", "abort"]) {
    const controller = new AbortController()
    const { signal } = controller
    let mount: ((signal: AbortSignal) => void) | undefined
    const options = createAsyncOptions(
      {
        signal,
        queueTask: (task) => {
          mount = task
        },
        update: () => assert.fail("Updated before mount"),
      },
      () => assert.fail("Started a canceled load"),
      { immediate: true }
    )
    assert.equal(options.state.status, "loading")
    if (action === "abort") {
      controller.abort()
    } else {
      options.cancel()
    }
    assert.ok(mount)
    mount(signal)
    assert.equal(options.state.status, "idle")
    controller.abort()
  }

  function Fixture(handle: Handle) {
    const preference = bindPreference(handle, {
      initialState: "server",
      get: () => "client",
      subscribe: () => assert.fail("Subscribed on the server"),
    })
    const options = createAsyncOptions(
      handle,
      async () => {
        loads++
        return ["Result"]
      },
      { immediate: true }
    )
    createShortcut(handle, "mod+y", () => {})
    const hint = createShortcutHint(handle, "mod+y")
    return () => (
      <kbd aria-keyshortcuts={hint.state.ariaKeyshortcuts}>
        {preference.state}:{options.state.status}
      </kbd>
    )
  }

  const html = await renderToString(<Fixture />)
  assert.match(
    html,
    /<kbd aria-keyshortcuts="Control\+Y">server:loading<\/kbd>/
  )
  assert.equal(loads, 0)
  assert.deepEqual(shortcuts.list(), [])
  console.log(
    "PASS: Lifecycle helpers render without client effects on the server"
  )
}

export { checkLifecycleHelpersSSR }
