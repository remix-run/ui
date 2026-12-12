import type { Handle } from "@remix-run/component"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const airplane = createSwitch(handle)
  return () => (
    <label data-slot="label">
      Airplane mode
      <button mix={airplane.mix.root()}>
        <span mix={airplane.mix.thumb()} />
      </button>
    </label>
  )
}

export { Example }
