import type { Handle } from "@remix-run/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"

const choices = [
  { value: "list", label: "قائمة" },
  { value: "grid", label: "شبكة" },
  { value: "cards", label: "بطاقات" },
]

function Example(handle: Handle) {
  const group = createToggleGroup(handle, { defaultValue: ["list"] })
  const toggles = choices.map((item) => ({
    ...item,
    toggle: createToggle(handle, { group: () => group.api, value: item.value }),
  }))
  return () => (
    <div dir="rtl">
      <div aria-label="العرض" mix={group.mix.group()}>
        {toggles.map((item) => (
          <button key={item.value} mix={item.toggle.mix.root()}>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export { Example }
