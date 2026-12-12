import type { Handle } from "@remix-run/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: null,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={progress.mix.root()}>
      <span mix={progress.mix.label()}>Connecting to server</span>
      <div mix={progress.mix.track()}>
        <div mix={progress.mix.indicator()} />
      </div>
    </div>
  )
}

export { Example }
