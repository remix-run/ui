import { on, type Handle } from "@remix-run/component"

import { partAttrs, partPresent, partState } from "@ui-sdk/core/testing"
import { readMore } from "./read-more"

function read(open: boolean) {
  const instance = readMore({ id: "more" })
  try {
    if (open) {
      instance.api.toggle()
    }
    const trigger = instance.part("trigger", {})
    const panel = instance.part("panel", {})
    return {
      trigger: JSON.stringify(partAttrs(trigger)),
      state: JSON.stringify(partState(trigger)),
      panel: String(partPresent(panel)),
    }
  } finally {
    instance.destroy()
  }
}

function Example(handle: Handle) {
  let open = false
  return () => {
    const parts = read(open)
    return (
      <div data-slot="stack">
        <label data-slot="label">
          <input
            type="checkbox"
            checked={open}
            mix={on("change", (event) => {
              open = event.currentTarget.checked
              handle.update()
            })}
          />
          Open it
        </label>
        <dl data-slot="read-parts-list">
          <dt>partAttrs(trigger)</dt>
          <dd data-attrs>{parts.trigger}</dd>
          <dt>partState(trigger)</dt>
          <dd data-state>{parts.state}</dd>
          <dt>partPresent(panel)</dt>
          <dd data-present>{parts.panel}</dd>
        </dl>
      </div>
    )
  }
}

export { Example }
