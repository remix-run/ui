import type { Handle } from "@remix-run/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 18,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={progress.mix.root()}>
      <span mix={progress.mix.label()}>Battery</span>
      <span mix={progress.mix.value()}>
        {progress.value.status === "complete"
          ? "Charged"
          : `${progress.value.text} charged`}
      </span>
      <span mix={progress.mix.track()}>
        <div
          mix={progress.mix.indicator()}
          data-variant={
            (progress.indicator.percent ?? 0) < 20 ? "destructive" : undefined
          }
        />
      </span>
    </div>
  )
}

export { Example }
