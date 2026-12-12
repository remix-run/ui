import type { Handle } from "@remix-run/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 750,
    max: 1000,
    getValueLabel: (value, details) =>
      `${value} of ${details.max} requests, ${details.formatted}`,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={meter.mix.root()}>
      <span mix={meter.mix.label()}>API requests</span>
      <span mix={meter.mix.value()}>750 / 1,000</span>
      <div mix={meter.mix.track()}>
        <div mix={meter.mix.indicator()} />
      </div>
    </div>
  )
}

export { Example }
