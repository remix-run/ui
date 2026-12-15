import { type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => (
    <>
      <div tabIndex={0} mix={menu.contextTrigger()}>
        Right-click or long-press here
      </div>
      <div mix={menu.content()}>
        <div mix={menu.item("back")}>Back</div>
        <div mix={menu.item("forward", { disabled: true })}>Forward</div>
        <div mix={menu.item("reload")}>Reload</div>
        <div mix={menu.separator()} />
        <div mix={menu.item("save")}>Save page as…</div>
        <div mix={menu.item("print")}>Print…</div>
      </div>
    </>
  )
}

export { Example }
