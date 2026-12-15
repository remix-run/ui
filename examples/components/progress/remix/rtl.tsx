import type { Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"

function Example(handle: Handle) {
  const progress = createProgress(handle, {
    value: 56,
    locale: "ar-EG",
  })
  return () => {
    const value = progress.value()
    return (
      <div dir="rtl">
        <div mix={progress}>
          <span mix={progress.label()}>تقدم الرفع</span>
          <span mix={value}>{value.state.text}</span>
          <div mix={progress.track()}>
            <div mix={progress.indicator()} />
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
