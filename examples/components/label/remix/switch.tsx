import { createSwitch } from "@ui-sdk/remix/switch"
import { label } from "@ui-sdk/remix/label"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const switcher = createSwitch(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="row">
      <button id="updates" mix={switcher.mix.root()}>
        <span mix={switcher.mix.thumb()} />
      </button>
      <label for="updates" mix={label()}>
        Email me product updates
      </label>
    </div>
  )
}

export { Example }
