import type { Handle } from "remix/component"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const airplane = createSwitch(handle)
  return () => (
    <label data-slot="label">
      Airplane mode
      <button mix={airplane}>
        <span mix={airplane.thumb()} />
      </button>
    </label>
  )
}

export { Example }
