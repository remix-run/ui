import type { Handle } from "@remix-run/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 56,
    locale: "ar-EG",
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <div mix={progress.mix.root()}>
        <span mix={progress.mix.label()}>تقدم الرفع</span>
        <span mix={progress.mix.value()}>{progress.value.text}</span>
        <div mix={progress.mix.track()}>
          <div mix={progress.mix.indicator()} />
        </div>
      </div>
    </div>
  )
}

export { Example }
