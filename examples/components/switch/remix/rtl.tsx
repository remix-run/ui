import type { Handle } from "@remix-run/component"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const airplane = createSwitch(handle)
  return () => (
    <div dir="rtl">
      <label data-slot="label">
        وضع الطيران
        <button mix={airplane.mix.root()}>
          <span mix={airplane.mix.thumb()} />
        </button>
      </label>
    </div>
  )
}

export { Example }
