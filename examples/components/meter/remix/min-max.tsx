import type { Handle } from "@remix-run/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 720,
    min: 300,
    max: 850,
    format: { style: "decimal" },
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={meter.mix.root()}>
      <span mix={meter.mix.label()}>Credit score</span>
      <span mix={meter.mix.value()}>{meter.value.text}</span>
      <div mix={meter.mix.track()}>
        <div mix={meter.mix.indicator()} />
      </div>
    </div>
  )
}

export { Example }
