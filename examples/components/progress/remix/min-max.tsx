import type { Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 3,
    min: 1,
    max: 5,
  })
  return () => {
    const value = progress.value()
    return (
      <div mix={progress}>
        <span mix={progress.label()}>Account setup, step 3 of 5</span>
        <span mix={value}>{value.state.text}</span>
        <div mix={progress.track()}>
          <div mix={progress.indicator()} />
        </div>
      </div>
    )
  }
}

export { Example }
