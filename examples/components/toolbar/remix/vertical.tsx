import { on, type Handle } from "@remix-run/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { MousePointer2, Pencil, Square, Trash2, Type } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const tools = [
  { value: "select", label: "Select", icon: MousePointer2 },
  { value: "draw", label: "Draw", icon: Pencil },
  { value: "shape", label: "Shape", icon: Square },
  { value: "text", label: "Text", icon: Type },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle, { orientation: "vertical" })
  const toolGroup = createToggleGroup(handle, {
    toolbar: () => toolbar.api.internal.scope,
    defaultValue: ["select"],
    deselectable: false,
    orientation: "vertical",
    onValueChange: ([value]) =>
      log(`${tools.find((tool) => tool.value === value)?.label} tool`),
  })
  const toolGroupButtons = tools.map((item) => ({
    ...item,
    toggle: createToggle(handle, {
      value: item.value,
      group: () => toolGroup.api,
      toolbar: () => toolbar.api.internal.scope,
    }),
  }))

  return () => (
    <div aria-label="Canvas" mix={toolbar.mix.root()}>
      <div aria-label="Tool" mix={toolGroup.mix.group()}>
        {toolGroupButtons.map(({ value, label, icon, toggle }) => (
          <button key={value} aria-label={label} mix={toggle.mix.root()}>
            <span mix={toggle.mix.icon()}>
              <Icon icon={icon} />
            </span>
          </button>
        ))}
      </div>
      <div mix={toolbar.mix.separator()} />
      <button
        aria-label="Delete"
        mix={[
          toolbar.mix.button(),
          on("click", () => log("Deleted selection")),
        ]}
      >
        <Icon icon={Trash2} />
      </button>
    </div>
  )
}

export { Example }
