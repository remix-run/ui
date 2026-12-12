import type { Handle } from "@remix-run/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 68,
    locale: "ar-EG",
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <div mix={meter.mix.root()}>
        <span mix={meter.mix.label()}>مساحة التخزين</span>
        <span mix={meter.mix.value()}>{meter.value.text}</span>
        <div mix={meter.mix.track()}>
          <div mix={meter.mix.indicator()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
