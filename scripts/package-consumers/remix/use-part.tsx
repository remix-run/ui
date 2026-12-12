import type { Handle } from "@remix-run/component"
import { usePart } from "@ui-sdk/remix/primitive"
import { createToggle } from "@ui-sdk/remix/toggle"

function BoldToggle(handle: Handle) {
  const toggle = createToggle(handle, { defaultPressed: true })
  const root = usePart(handle, toggle, "root", {}, (state) => state.pressed)

  return () => (
    <button mix={root.mix} aria-label="Bold">
      {root.value ? "On" : "Off"}
    </button>
  )
}

export { BoldToggle }
