import { on, type Handle } from "remix/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import {
  MousePointer2,
  Pencil,
  Square,
  Trash2,
  Type,
  type IconNode,
} from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

type Tool = { value: string; label: string; icon: IconNode }

const tools: Tool[] = [
  { value: "select", label: "Select", icon: MousePointer2 },
  { value: "draw", label: "Draw", icon: Pencil },
  { value: "shape", label: "Shape", icon: Square },
  { value: "text", label: "Text", icon: Type },
]

function ToolButton(handle: Handle<{ tool: Tool }>) {
  const toggle = createToggle(handle, { value: handle.props.tool.value })
  return () => (
    <button aria-label={handle.props.tool.label} mix={toggle}>
      <span mix={toggle.icon()}>
        <Icon icon={handle.props.tool.icon} />
      </span>
    </button>
  )
}

function ToolGroup(handle: Handle<{ onChange: (value: string[]) => void }>) {
  const group = createToggleGroup(handle, {
    defaultValue: ["select"],
    deselectable: false,
    orientation: "vertical",
    onValueChange: handle.props.onChange,
  })
  return () => (
    <div aria-label="Tool" mix={group.group()}>
      <group.Context>
        {tools.map((tool) => (
          <ToolButton key={tool.value} tool={tool} />
        ))}
      </group.Context>
    </div>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const toolbar = createToolbar(handle, { orientation: "vertical" })

  return () => (
    <div aria-label="Canvas" mix={toolbar}>
      <toolbar.Context>
        <ToolGroup
          onChange={([value]) =>
            log(`${tools.find((tool) => tool.value === value)?.label} tool`)
          }
        />
        <div mix={toolbar.separator()} />
        <button
          aria-label="Delete"
          mix={[toolbar.button(), on("click", () => log("Deleted selection"))]}
        >
          <Icon icon={Trash2} />
        </button>
      </toolbar.Context>
    </div>
  )
}

export { Example }
