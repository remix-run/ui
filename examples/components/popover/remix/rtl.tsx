import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  const placement = { align: "start", sideOffset: 8 } as const

  return () => (
    <div dir="rtl">
      <button mix={popover.mix.trigger()}>الأبعاد</button>
      {popover.content(placement).present && (
        <div mix={popover.mix.content(placement)}>
          <div mix={popover.mix.arrow()} />
          <h2 mix={popover.mix.title()}>الأبعاد</h2>
          <p mix={popover.mix.description()}>اضبط أبعاد الطبقة.</p>
        </div>
      )}
    </div>
  )
}

export { Example }
