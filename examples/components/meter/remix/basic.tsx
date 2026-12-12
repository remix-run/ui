import type { Handle } from "@remix-run/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 68,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={meter.mix.root()}>
      <span mix={meter.mix.label()}>Storage used</span>
      <span mix={meter.mix.value()}>{meter.value.text}</span>
      <div mix={meter.mix.track()}>
        <div mix={meter.mix.indicator()} />
      </div>
    </div>
  )
}

export { Example }
