import type { Handle } from "remix/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 91,
  })
  return () => {
    const value = meter.value()
    const indicator = meter.indicator()
    return (
      <div mix={meter}>
        <span mix={meter.label()}>Disk</span>
        <span mix={value}>{`${value.state.text} used`}</span>
        <span mix={meter.track()}>
          <div
            mix={indicator}
            data-variant={
              indicator.state.percent >= 90 ? "destructive" : undefined
            }
          />
        </span>
      </div>
    )
  }
}

export { Example }
