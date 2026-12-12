import type { Handle } from "@remix-run/component"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const small = createSwitch(handle)
  const standard = createSwitch(handle)
  return () => (
    <div data-slot="stack">
      <label data-slot="label">
        Small
        <button data-size="sm" mix={small.mix.root()}>
          <span mix={small.mix.thumb()} />
        </button>
      </label>
      <label data-slot="label">
        Default
        <button mix={standard.mix.root()}>
          <span mix={standard.mix.thumb()} />
        </button>
      </label>
    </div>
  )
}

export { Example }
