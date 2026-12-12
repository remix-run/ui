import type { Handle } from "@remix-run/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 3,
    max: 12,
    getValueLabel: (value, details) =>
      `${value} of ${details.max} files, ${details.formatted}`,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={progress.mix.root()}>
      <span mix={progress.mix.label()}>Copying files</span>
      <span mix={progress.mix.value()}>3 of 12</span>
      <div mix={progress.mix.track()}>
        <div mix={progress.mix.indicator()} />
      </div>
    </div>
  )
}

export { Example }
