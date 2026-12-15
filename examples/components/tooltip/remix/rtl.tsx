import type { Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

const sides = [
  { side: "right", label: "يمين" },
  { side: "top", label: "أعلى" },
  { side: "bottom", label: "أسفل" },
  { side: "left", label: "يسار" },
] as const

function Side(handle: Handle<(typeof sides)[number]>) {
  const tip = createTooltip(handle)
  return () => {
    const { side, label } = handle.props
    return (
      <>
        <button mix={tip.trigger()}>{label}</button>
        <div mix={tip.content({ side, align: "start", sideOffset: 8 })}>
          <div mix={tip.arrow()} />
          أضف إلى المكتبة
        </div>
      </>
    )
  }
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
