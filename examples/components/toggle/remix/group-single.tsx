import type { Handle } from "@remix-run/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { TextAlignCenter, TextAlignEnd, TextAlignStart } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const choices = [
  {
    value: "start",
    label: "Align start",
    icon: TextAlignStart,
    mirror: true,
  },
  {
    value: "center",
    label: "Align center",
    icon: TextAlignCenter,
    mirror: false,
  },
  { value: "end", label: "Align end", icon: TextAlignEnd, mirror: true },
]

function Example(handle: Handle) {
  const group = createToggleGroup(handle, {
    defaultValue: ["start"],
    deselectable: false,
  })
  const toggles = choices.map((item) => ({
    ...item,
    toggle: createToggle(handle, { group: () => group.api, value: item.value }),
  }))
  return () => (
    <div aria-label="Text alignment" mix={group.mix.group()}>
      {toggles.map((item) => (
        <button
          key={item.value}
          aria-label={item.label}
          mix={item.toggle.mix.root()}
        >
          <span mix={item.toggle.mix.icon({ mirror: item.mirror })}>
            <Icon icon={item.icon} />
          </span>
        </button>
      ))}
    </div>
  )
}

export { Example }
