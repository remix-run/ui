import type { Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

const sides = [
  { side: "top", label: "Top" },
  { side: "left", label: "Left" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
] as const

function Side(handle: Handle<(typeof sides)[number]>) {
  const { side, label } = handle.props
  const tip = createTooltip(handle, { onPresent: () => handle.update() })
  const placement = { side } as const
  return () => (
    <>
      <button mix={tip.mix.trigger()}>{label}</button>
      {tip.content(placement).present && (
        <div mix={tip.mix.content(placement)}>Add to library</div>
      )}
    </>
  )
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
