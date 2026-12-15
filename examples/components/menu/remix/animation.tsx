import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function ToolsMenu(handle: Handle) {
  const tools = createMenu(handle)
  return () => (
    <>
      <div mix={tools.trigger()}>
        More tools
        <Icon icon={ChevronRight} />
      </div>
      <div mix={tools.content()}>
        <div mix={tools.item("save")}>Save page as…</div>
        <div mix={tools.item("devtools")}>Developer tools</div>
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const menu = createMenu(handle, {
    onOpenChange: (open) => log(open ? "Opening" : "Closing"),
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
  })

  return () => (
    <>
      <button mix={menu.trigger()}>Animated</button>
      <div mix={menu.content({ keepMounted: true })}>
        <menu.Context>
          <div mix={menu.item("back")}>Back</div>
          <div mix={menu.item("forward")}>Forward</div>
          <div mix={menu.item("reload")}>Reload</div>
          <div mix={menu.separator()} />
          <ToolsMenu />
        </menu.Context>
      </div>
    </>
  )
}

export { Example }
