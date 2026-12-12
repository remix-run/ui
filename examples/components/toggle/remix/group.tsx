import type { Handle } from "@remix-run/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { Bold, Italic, Underline } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const choices = [
  { icon: Bold, label: "Bold", value: "bold" },
  { icon: Italic, label: "Italic", value: "italic" },
  { icon: Underline, label: "Underline", value: "underline" },
]

function Example(handle: Handle) {
  const group = createToggleGroup(handle, { multiple: true })
  const toggles = choices.map((item) => ({
    ...item,
    toggle: createToggle(handle, { group: () => group.api, value: item.value }),
  }))
  return () => (
    <div aria-label="Text formatting" mix={group.mix.group()}>
      {toggles.map((item) => (
        <button
          key={item.value}
          aria-label={item.label}
          mix={item.toggle.mix.root()}
        >
          <span mix={item.toggle.mix.icon()}>
            <Icon icon={item.icon} />
          </span>
        </button>
      ))}
    </div>
  )
}

export { Example }
