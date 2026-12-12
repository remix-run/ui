import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onOpenChange: (open) => log(open ? "Opening" : "Closing"),
    onOpenChangeComplete: (open) =>
      log(open ? "Finished opening" : "Finished closing"),
    onPresent: () => handle.update(),
  })
  const tools = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>Animated</button>
      {menu.content({ keepMounted: true }).present && (
        <div mix={menu.mix.content({ keepMounted: true })}>
          <div mix={menu.mix.item("back")}>Back</div>
          <div mix={menu.mix.item("forward")}>Forward</div>
          <div mix={menu.mix.item("reload")}>Reload</div>
          <div mix={menu.mix.separator()} />
          <div mix={tools.mix.trigger()}>
            More tools
            <Icon icon={ChevronRight} />
          </div>
          {tools.content.present && (
            <div mix={tools.mix.content()}>
              <div mix={tools.mix.item("save")}>Save page as…</div>
              <div mix={tools.mix.item("devtools")}>Developer tools</div>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export { Example }
