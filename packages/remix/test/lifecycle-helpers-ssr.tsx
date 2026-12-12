import assert from "node:assert/strict"
import type { Handle } from "@remix-run/component"
import { renderToString } from "@remix-run/component/server"
import { useAsyncOptions } from "../src/async-options"
import { shortcuts, useShortcut, useShortcutHint } from "../src/shortcuts"

async function checkLifecycleHelpersSSR() {
  let loads = 0

  function Fixture(handle: Handle) {
    const options = useAsyncOptions(
      handle,
      async () => {
        loads++
        return ["Result"]
      },
      { immediate: true }
    )
    useShortcut(handle, "mod+y", () => {})
    const hint = useShortcutHint(handle, "mod+y")
    return () => (
      <kbd aria-keyshortcuts={hint().ariaKeyshortcuts}>
        {options.getState().status}
      </kbd>
    )
  }

  const html = await renderToString(<Fixture />)
  assert.match(html, /<kbd aria-keyshortcuts="Control\+Y">loading<\/kbd>/)
  assert.equal(loads, 0)
  assert.deepEqual(shortcuts.list(), [])
  console.log(
    "PASS: Lifecycle helpers render without client effects on the server"
  )
}

export { checkLifecycleHelpersSSR }
