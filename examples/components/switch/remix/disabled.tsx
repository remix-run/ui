import type { Handle } from "remix/component"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const updates = createSwitch(handle)
  const security = createSwitch(handle, {
    defaultChecked: true,
    disabled: true,
  })
  return () => (
    <div data-slot="stack">
      <label data-slot="label">
        Product updates
        <button mix={updates}>
          <span mix={updates.thumb()} />
        </button>
      </label>
      <label data-slot="label">
        Security alerts
        <button mix={security}>
          <span mix={security.thumb()} />
        </button>
      </label>
    </div>
  )
}

export { Example }
