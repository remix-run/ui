import type { Handle } from "remix/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 720,
    min: 300,
    max: 850,
    format: { style: "decimal" },
  })
  return () => {
    const value = meter.value()
    return (
      <div mix={meter}>
        <span mix={meter.label()}>Credit score</span>
        <span mix={value}>{value.state.text}</span>
        <div mix={meter.track()}>
          <div mix={meter.indicator()} />
        </div>
      </div>
    )
  }
}

export { Example }
