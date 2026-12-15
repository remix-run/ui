import type { Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 3,
    max: 12,
    getValueLabel: (value, details) =>
      `${value} of ${details.max} files, ${details.formatted}`,
  })
  return () => (
    <div mix={progress}>
      <span mix={progress.label()}>Copying files</span>
      <span mix={progress.value()}>3 of 12</span>
      <div mix={progress.track()}>
        <div mix={progress.indicator()} />
      </div>
    </div>
  )
}

export { Example }
