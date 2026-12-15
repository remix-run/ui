import type { Handle } from "remix/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 68,
    locale: "ar-EG",
  })
  return () => {
    const value = meter.value()
    return (
      <div dir="rtl">
        <div mix={meter}>
          <span mix={meter.label()}>مساحة التخزين</span>
          <span mix={value}>{value.state.text}</span>
          <div mix={meter.track()}>
            <div mix={meter.indicator()} />
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
