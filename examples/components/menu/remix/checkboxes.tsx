import { type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)

  const menu = createMenu(handle, {
    onCheckedChange: (checked, details) =>
      log(`${details.value} ${checked ? "on" : "off"}`),
  })

  return () => {
    const appearanceGroup = menu.group({ id: "appearance" })
    const statusBar = menu.checkboxItem("status-bar", {
      defaultChecked: true,
    })
    const minimap = menu.checkboxItem("minimap")
    const lineNumbers = menu.checkboxItem("line-numbers", {
      defaultChecked: true,
    })
    const wordWrap = menu.checkboxItem("word-wrap")
    return (
      <>
        <button mix={menu.trigger()}>View</button>
        <div mix={menu.content()}>
          <div mix={appearanceGroup}>
            <div mix={appearanceGroup.label()}>Appearance</div>
            <div mix={statusBar}>
              <span mix={statusBar.indicator({ keepMounted: true })}>
                <Icon icon={Check} />
              </span>
              Status bar
            </div>
            <div mix={minimap}>
              <span mix={minimap.indicator({ keepMounted: true })}>
                <Icon icon={Check} />
              </span>
              Minimap
            </div>
          </div>
          <div mix={menu.separator()} />
          <div mix={lineNumbers}>
            <span mix={lineNumbers.indicator({ keepMounted: true })}>
              <Icon icon={Check} />
            </span>
            Line numbers
          </div>
          <div mix={wordWrap}>
            <span mix={wordWrap.indicator({ keepMounted: true })}>
              <Icon icon={Check} />
            </span>
            Word wrap
          </div>
        </div>
      </>
    )
  }
}

export { Example }
