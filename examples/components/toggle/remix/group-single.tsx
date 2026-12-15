import type { Handle } from "remix/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import {
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
  type IconNode,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"

type Choice = {
  value: string
  label: string
  icon: IconNode
  mirror: boolean
}

const choices: Choice[] = [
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

function ToggleItem(handle: Handle<{ item: Choice }>) {
  const toggle = createToggle(handle, { value: handle.props.item.value })
  return () => (
    <button aria-label={handle.props.item.label} mix={toggle}>
      <span mix={toggle.icon({ mirror: handle.props.item.mirror })}>
        <Icon icon={handle.props.item.icon} />
      </span>
    </button>
  )
}

function Example(handle: Handle) {
  const group = createToggleGroup(handle, {
    defaultValue: ["start"],
    deselectable: false,
  })
  return () => (
    <div aria-label="Text alignment" mix={group.group()}>
      <group.Context>
        {choices.map((item) => (
          <ToggleItem key={item.value} item={item} />
        ))}
      </group.Context>
    </div>
  )
}

export { Example }
