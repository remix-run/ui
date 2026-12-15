import type { Handle } from "remix/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 68,
  })
  return () => {
    const value = meter.value()
    return (
      <div mix={meter}>
        <span mix={meter.label()}>Storage used</span>
        <span mix={value}>{value.state.text}</span>
        <div mix={meter.track()}>
          <div mix={meter.indicator()} />
        </div>
      </div>
    )
  }
}

export { Example }
