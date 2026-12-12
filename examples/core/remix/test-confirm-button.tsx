import { on, type Handle } from "@remix-run/component"

import { mount } from "@ui-sdk/core/testing"
import { confirmButton } from "./confirm-button"

type Check = { label: string; ok: boolean }

async function test() {
  const checks: Check[] = []
  const expect = (label: string, ok: boolean) => checks.push({ label, ok })
  const button = mount(confirmButton, {}, `<root>Delete</root>`)
  try {
    await button.click(button.root)
    expect("A click arms the button", button.state.armed)
    const change = button.changes.at(-1)
    expect("The change says why: press", change?.reason === "press")
    expect("And how: mouse", change?.source === "mouse")
    await button.keys("Enter")
    expect("Enter confirms, and disarms it", !button.state.armed)
    expect("From the keyboard", button.changes.at(-1)?.source === "keyboard")
    expect(
      "The button is a button",
      button.part("root")!.getAttribute("type") === "button"
    )
  } finally {
    button.unmount()
  }
  return checks
}

function Example(handle: Handle) {
  let checks: Check[] | null = null
  return () => (
    <div data-slot="stack">
      <button
        type="button"
        data-variant="solid"
        mix={on("click", async () => {
          checks = await test()
          handle.update()
        })}
      >
        Run the Test
      </button>
      {checks && (
        <ul aria-label="Results" data-slot="list">
          {checks.map((check) => (
            <li key={check.label} data-slot="test-result" data-ok={check.ok}>
              {check.ok ? "✓" : "✗"} {check.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { Example }
