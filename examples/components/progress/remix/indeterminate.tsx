import type { Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: null,
  })
  return () => (
    <div mix={progress}>
      <span mix={progress.label()}>Connecting to server</span>
      <div mix={progress.track()}>
        <div mix={progress.indicator()} />
      </div>
    </div>
  )
}

export { Example }
