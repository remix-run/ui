import type { Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 56,
  })
  return () => {
    const value = progress.value()
    return (
      <div mix={progress}>
        <span mix={progress.label()}>Upload progress</span>
        <span mix={value}>{value.state.text}</span>
        <div mix={progress.track()}>
          <div mix={progress.indicator()} />
        </div>
      </div>
    )
  }
}

export { Example }
