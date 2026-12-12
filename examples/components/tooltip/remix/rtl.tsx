import type { Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

const sides = [
  { side: "right", label: "يمين" },
  { side: "top", label: "أعلى" },
  { side: "bottom", label: "أسفل" },
  { side: "left", label: "يسار" },
] as const

function Side(handle: Handle<(typeof sides)[number]>) {
  const { side, label } = handle.props
  const tip = createTooltip(handle, { onPresent: () => handle.update() })
  const placement = { side, align: "start", sideOffset: 8 } as const
  return () => (
    <>
      <button mix={tip.mix.trigger()}>{label}</button>
      {tip.content(placement).present && (
        <div mix={tip.mix.content(placement)}>
          <div mix={tip.mix.arrow()} />
          أضف إلى المكتبة
        </div>
      )}
    </>
  )
}

function Example() {
  return () => (
    <div dir="rtl" data-slot="row">
      {sides.map((side) => (
        <Side key={side.side} {...side} />
      ))}
    </div>
  )
}

export { Example }
