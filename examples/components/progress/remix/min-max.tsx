import type { Handle } from "@remix-run/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 3,
    min: 1,
    max: 5,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={progress.mix.root()}>
      <span mix={progress.mix.label()}>Account setup, step 3 of 5</span>
      <span mix={progress.mix.value()}>{progress.value.text}</span>
      <div mix={progress.mix.track()}>
        <div mix={progress.mix.indicator()} />
      </div>
    </div>
  )
}

export { Example }
