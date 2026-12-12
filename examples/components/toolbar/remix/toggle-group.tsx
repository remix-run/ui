import { type Handle } from "@remix-run/component"
import { createToggle, createToggleGroup } from "@ui-sdk/remix/toggle"
import { createToolbar } from "@ui-sdk/remix/toolbar"
import { AlignCenter, AlignLeft, AlignRight, List, ListOrdered } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const alignments = [
  { value: "left", label: "Align left", icon: AlignLeft },
  { value: "center", label: "Align center", icon: AlignCenter },
  { value: "right", label: "Align right", icon: AlignRight },
]

const lists = [
  { value: "bulleted", label: "Bulleted list", icon: List },
  { value: "numbered", label: "Numbered list", icon: ListOrdered },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const toolbar = createToolbar(handle)
  const alignment = createToggleGroup(handle, {
    toolbar: () => toolbar.api.internal.scope,
    defaultValue: ["left"],
    deselectable: false,
    onValueChange: ([value]) => log(`Align ${value}`),
  })
  const alignmentButtons = alignments.map((item) => ({
    ...item,
    toggle: createToggle(handle, {
      value: item.value,
      group: () => alignment.api,
      toolbar: () => toolbar.api.internal.scope,
    }),
  }))
  const list = createToggleGroup(handle, {
    toolbar: () => toolbar.api.internal.scope,
    onValueChange: ([value]) =>
      log(lists.find((list) => list.value === value)?.label ?? "No list"),
  })
  const listButtons = lists.map((item) => ({
    ...item,
    toggle: createToggle(handle, {
      value: item.value,
      group: () => list.api,
      toolbar: () => toolbar.api.internal.scope,
    }),
  }))

  return () => (
    <div aria-label="Paragraph" mix={toolbar.mix.root()}>
      <div aria-label="Alignment" mix={alignment.mix.group()}>
        {alignmentButtons.map(({ value, label, icon, toggle }) => (
          <button key={value} aria-label={label} mix={toggle.mix.root()}>
            <span mix={toggle.mix.icon()}>
              <Icon icon={icon} />
            </span>
          </button>
        ))}
      </div>
      <div mix={toolbar.mix.separator()} />
      <div aria-label="List" mix={list.mix.group()}>
        {listButtons.map(({ value, label, icon, toggle }) => (
          <button key={value} aria-label={label} mix={toggle.mix.root()}>
            <span mix={toggle.mix.icon()}>
              <Icon icon={icon} />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export { Example }
