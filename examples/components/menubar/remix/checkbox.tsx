import type { Handle } from "remix/component"
import { createMenu, type MenuCheckboxItemProps } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function checkbox(
  menu: ReturnType<typeof createMenu>,
  value: string,
  label: string,
  props?: Omit<MenuCheckboxItemProps, "value">
) {
  const setting = menu.checkboxItem(value, props)
  return (
    <div mix={setting}>
      <span mix={setting.indicator()}>
        <Icon icon={Check} />
      </span>
      {label}
    </div>
  )
}

function ViewMenu(
  handle: Handle<{
    statusBar: boolean
    onStatusBarChange: (next: boolean) => void
  }>
) {
  const view = createMenu(handle)
  return () => (
    <>
      <button mix={view.trigger()}>View</button>
      <div mix={view.content()}>
        {checkbox(view, "status-bar", "Status Bar", {
          checked: handle.props.statusBar,
          onCheckedChange: handle.props.onStatusBarChange,
        })}
        {checkbox(view, "activity-bar", "Activity Bar", {
          defaultChecked: true,
        })}
      </div>
    </>
  )
}

function FormatMenu(handle: Handle) {
  const format = createMenu(handle)
  return () => (
    <>
      <button mix={format.trigger()}>Format</button>
      <div mix={format.content()}>
        {checkbox(format, "strikethrough", "Strikethrough")}
        {checkbox(format, "code", "Code")}
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  let statusBar = true

  return () => (
    <div data-slot="stack">
      <div mix={bar}>
        <bar.Context>
          <ViewMenu
            statusBar={statusBar}
            onStatusBarChange={(next) => {
              statusBar = next
              handle.update()
            }}
          />
          <FormatMenu />
        </bar.Context>
      </div>
      <output data-slot="output">
        Status bar {statusBar ? "shown" : "hidden"}
      </output>
    </div>
  )
}

export { Example }
