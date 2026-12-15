import type { Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

const sides = [
  { side: "top", label: "Top" },
  { side: "left", label: "Left" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
] as const

function Side(handle: Handle<(typeof sides)[number]>) {
  const tip = createTooltip(handle)
  return () => {
    const { side, label } = handle.props
    return (
      <>
        <button mix={tip.trigger()}>{label}</button>
        <div mix={tip.content({ side })}>Add to library</div>
      </>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="grid">
      {sides.map((side) => (
        <Side key={side.side} {...side} />
      ))}
    </div>
  )
}

export { Example }
