import type { Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const bar = createMenubar(handle)
  const menuOptions = {
    menubar: () => bar.api,
    onChange: () => handle.update(),
  }
  const view = createMenu(handle, menuOptions)
  const format = createMenu(handle, menuOptions)
  let statusBar = true

  function checkbox(
    menu: ReturnType<typeof createMenu>,
    value: string,
    label: string
  ) {
    const indicator = { item: "checkbox-item" as const, itemKey: value }
    return (
      <div
        mix={menu.mix.checkboxItem(value, {
          ...(value === "status-bar" && {
            checked: statusBar,
            onCheckedChange(next: boolean) {
              statusBar = next
              handle.update()
            },
          }),
          defaultChecked: value === "activity-bar",
        })}
      >
        {menu.itemIndicator(indicator).present && (
          <span mix={menu.mix.itemIndicator(indicator)}>
            <Icon icon={Check} />
          </span>
        )}
        {label}
      </div>
    )
  }

  return () => (
    <div data-slot="stack">
      <div mix={bar.mix.root()}>
        <button mix={view.mix.trigger()}>View</button>
        {view.content.present && (
          <div mix={view.mix.content()}>
            {checkbox(view, "status-bar", "Status Bar")}
            {checkbox(view, "activity-bar", "Activity Bar")}
          </div>
        )}
        <button mix={format.mix.trigger()}>Format</button>
        {format.content.present && (
          <div mix={format.mix.content()}>
            {checkbox(format, "strikethrough", "Strikethrough")}
            {checkbox(format, "code", "Code")}
          </div>
        )}
      </div>
      <output data-slot="output">
        Status bar {statusBar ? "shown" : "hidden"}
      </output>
    </div>
  )
}

export { Example }
