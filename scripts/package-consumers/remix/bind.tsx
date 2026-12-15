import type { Handle } from "remix/component"
import { toggle } from "@ui-sdk/core/toggle"
import { createMenu } from "@ui-sdk/remix/menu"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

const createToggle = bindPrimitive(toggle)

function BoldButton(
  handle: Handle<{ toggle: ReturnType<typeof createToggle> }>
) {
  const { toggle } = handle.props
  const root = toggle.part("root")
  root.subscribe(handle, "pressed")

  return () => (
    <button mix={root} aria-label="Bold">
      {root.state.pressed ? "On" : "Off"}
    </button>
  )
}

function BoldToggle(handle: Handle) {
  const toggle = createToggle(
    { id: handle.id, signal: handle.signal },
    { defaultPressed: true }
  )
  return () => <BoldButton toggle={toggle} />
}

function MenuItem(
  handle: Handle<{
    menu: ReturnType<typeof createMenu>
    value: string
    label: string
    disabled?: boolean
  }>
) {
  const { menu, value } = handle.props
  menu.item(value).subscribe(handle)

  return () => {
    const { disabled, label } = handle.props
    const item = menu.item(value, { disabled })
    return (
      <div mix={item}>
        {item.state.highlighted ? "→ " : ""}
        {label}
      </div>
    )
  }
}

export { BoldToggle, MenuItem }
