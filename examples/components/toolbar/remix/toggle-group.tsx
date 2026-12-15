import { type Handle } from "remix/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  List,
  ListOrdered,
  type IconNode,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

type Item = { value: string; label: string; icon: IconNode }

const alignments: Item[] = [
  { value: "left", label: "Align left", icon: AlignLeft },
  { value: "center", label: "Align center", icon: AlignCenter },
  { value: "right", label: "Align right", icon: AlignRight },
]

const lists: Item[] = [
  { value: "bulleted", label: "Bulleted list", icon: List },
  { value: "numbered", label: "Numbered list", icon: ListOrdered },
]

function ToolbarToggle(handle: Handle<{ item: Item }>) {
  const toggle = createToggle(handle, { value: handle.props.item.value })
  return () => (
    <button aria-label={handle.props.item.label} mix={toggle}>
      <span mix={toggle.icon()}>
        <Icon icon={handle.props.item.icon} />
      </span>
    </button>
  )
}

function AlignmentGroup(
  handle: Handle<{ onChange: (value: string[]) => void }>
) {
  const alignment = createToggleGroup(handle, {
    defaultValue: ["left"],
    deselectable: false,
    onValueChange: handle.props.onChange,
  })
  return () => (
    <div aria-label="Alignment" mix={alignment.group()}>
      <alignment.Context>
        {alignments.map((item) => (
          <ToolbarToggle key={item.value} item={item} />
        ))}
      </alignment.Context>
    </div>
  )
}

function ListGroup(handle: Handle<{ onChange: (value: string[]) => void }>) {
  const list = createToggleGroup(handle, {
    onValueChange: handle.props.onChange,
  })
  return () => (
    <div aria-label="List" mix={list.group()}>
      <list.Context>
        {lists.map((item) => (
          <ToolbarToggle key={item.value} item={item} />
        ))}
      </list.Context>
    </div>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle)

  return () => (
    <div aria-label="Paragraph" mix={toolbar}>
      <toolbar.Context>
        <AlignmentGroup onChange={([value]) => log(`Align ${value}`)} />
        <div mix={toolbar.separator()} />
        <ListGroup
          onChange={([value]) =>
            log(lists.find((item) => item.value === value)?.label ?? "No list")
          }
        />
      </toolbar.Context>
    </div>
  )
}

export { Example }
