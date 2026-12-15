import { createSwitch } from "@ui-sdk/remix/switch"
import { createLabel } from "@ui-sdk/remix/label"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const label = createLabel(handle)
  const switcher = createSwitch(handle)
  return () => (
    <div data-slot="row">
      <button id="updates" mix={switcher}>
        <span mix={switcher.thumb()} />
      </button>
      <label for="updates" mix={label}>
        Email me product updates
      </label>
    </div>
  )
}

export { Example }
