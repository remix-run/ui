import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"

const aligns = [
  { value: "start", label: "Start" },
  { value: "center", label: "Center" },
  { value: "end", label: "End" },
] as const

function Delivery(handle: Handle<(typeof aligns)[number]>) {
  const popover = createPopover(handle)
  return () => {
    const { value: align, label } = handle.props
    return (
      <>
        <button mix={popover.trigger()}>{label}</button>
        <div mix={popover.content({ align, sideOffset: 8 })}>
          <h2 mix={popover.title()}>Delivery window</h2>
          <p mix={popover.description()}>
            Arrives Tuesday between 9 AM and noon.
          </p>
        </div>
      </>
    )
  }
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
