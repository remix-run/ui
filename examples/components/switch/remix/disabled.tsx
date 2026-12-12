import type { Handle } from "@remix-run/component"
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
        <button mix={updates.mix.root()}>
          <span mix={updates.mix.thumb()} />
        </button>
      </label>
      <label data-slot="label">
        Security alerts
        <button mix={security.mix.root()}>
          <span mix={security.mix.thumb()} />
        </button>
      </label>
    </div>
  )
}

export { Example }
