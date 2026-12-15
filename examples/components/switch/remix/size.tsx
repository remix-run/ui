import type { Handle } from "remix/component"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const small = createSwitch(handle)
  const standard = createSwitch(handle)
  return () => (
    <div data-slot="stack">
      <label data-slot="label">
        Small
        <button data-size="sm" mix={small}>
          <span mix={small.thumb()} />
        </button>
      </label>
      <label data-slot="label">
        Default
        <button mix={standard}>
          <span mix={standard.thumb()} />
        </button>
      </label>
    </div>
  )
}

export { Example }
