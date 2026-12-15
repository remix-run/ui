import type { Handle } from "remix/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"

const choices = [
  { value: "list", label: "قائمة" },
  { value: "grid", label: "شبكة" },
  { value: "cards", label: "بطاقات" },
]

function ToggleItem(handle: Handle<{ value: string; label: string }>) {
  const toggle = createToggle(handle, { value: handle.props.value })
  return () => <button mix={toggle}>{handle.props.label}</button>
}

function Example(handle: Handle) {
  const group = createToggleGroup(handle, { defaultValue: ["list"] })
  return () => (
    <div dir="rtl">
      <div aria-label="العرض" mix={group.group()}>
        <group.Context>
          {choices.map((item) => (
            <ToggleItem
              key={item.value}
              value={item.value}
              label={item.label}
            />
          ))}
        </group.Context>
      </div>
    </div>
  )
}

export { Example }
