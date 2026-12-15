import type { Handle } from "remix/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 750,
    max: 1000,
    getValueLabel: (value, details) =>
      `${value} of ${details.max} requests, ${details.formatted}`,
  })
  return () => (
    <div mix={meter}>
      <span mix={meter.label()}>API requests</span>
      <span mix={meter.value()}>750 / 1,000</span>
      <div mix={meter.track()}>
        <div mix={meter.indicator()} />
      </div>
    </div>
  )
}

export { Example }
