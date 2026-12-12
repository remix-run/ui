import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"

const aligns = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
] as const

function Delivery(handle: Handle<(typeof aligns)[number]>) {
  const { value: align, label } = handle.props
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  const placement = { align, sideOffset: 8 }
  return () => (
    <>
      <button mix={popover.mix.trigger()}>{label}</button>
      {popover.content(placement).present && (
        <div mix={popover.mix.content(placement)}>
          <h2 mix={popover.mix.title()}>Delivery window</h2>
          <p mix={popover.mix.description()}>
            Arrives Tuesday between 9 AM and noon.
          </p>
        </div>
      )}
    </>
  )
}

function Example() {
  return () => (
    <div data-slot="row">
      {aligns.map((align) => (
        <Delivery key={align.value} {...align} />
      ))}
    </div>
  )
}

export { Example }
