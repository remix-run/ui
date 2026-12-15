import type { Handle } from "remix/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { Bold, Italic, Underline, type IconNode } from "lucide"
import { Icon } from "../../../shared/remix/icon"

type Choice = {
  icon: IconNode
  label: string
  value: string
}

const choices: Choice[] = [
  { icon: Bold, label: "Bold", value: "bold" },
  { icon: Italic, label: "Italic", value: "italic" },
  { icon: Underline, label: "Underline", value: "underline" },
]

function ToggleItem(handle: Handle<{ item: Choice }>) {
  const toggle = createToggle(handle, { value: handle.props.item.value })
  return () => (
    <button aria-label={handle.props.item.label} mix={toggle}>
      <span mix={toggle.icon()}>
        <Icon icon={handle.props.item.icon} />
      </span>
    </button>
  )
}

function Example(handle: Handle) {
  const group = createToggleGroup(handle, { multiple: true })
  return () => (
    <div aria-label="Text formatting" mix={group.group()}>
      <group.Context>
        {choices.map((item) => (
          <ToggleItem key={item.value} item={item} />
        ))}
      </group.Context>
    </div>
  )
}

export { Example }
