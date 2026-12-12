import type { Handle } from "@remix-run/component"
import { createMeter } from "@ui-sdk/remix/meter"

function Example(handle: Handle) {
  const meter = createMeter(handle, {
    value: 91,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={meter.mix.root()}>
      <span mix={meter.mix.label()}>Disk</span>
      <span mix={meter.mix.value()}>{`${meter.value.text} used`}</span>
      <span mix={meter.mix.track()}>
        <div
          mix={meter.mix.indicator()}
          data-variant={
            meter.indicator.percent >= 90 ? "destructive" : undefined
          }
        />
      </span>
    </div>
  )
}

export { Example }
