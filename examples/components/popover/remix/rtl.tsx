import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle)
  const placement = { align: "start", sideOffset: 8 } as const

  return () => (
    <div dir="rtl">
      <button mix={popover.trigger()}>الأبعاد</button>
      <div mix={popover.content(placement)}>
        <div mix={popover.arrow()} />
        <h2 mix={popover.title()}>الأبعاد</h2>
        <p mix={popover.description()}>اضبط أبعاد الطبقة.</p>
      </div>
    </div>
  )
}

export { Example }
