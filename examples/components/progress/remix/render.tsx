import type { Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 18,
  })
  return () => {
    const value = progress.value()
    const indicator = progress.indicator()
    return (
      <div mix={progress}>
        <span mix={progress.label()}>Battery</span>
        <span mix={value}>
          {value.state.status === "complete"
            ? "Charged"
            : `${value.state.text} charged`}
        </span>
        <span mix={progress.track()}>
          <div
            mix={indicator}
            data-variant={
              (indicator.state.percent ?? 0) < 20 ? "destructive" : undefined
            }
          />
        </span>
      </div>
    )
  }
}

export { Example }
