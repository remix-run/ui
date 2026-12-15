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
      <button mix={menu.trigger()}>Share</button>
      <div mix={menu.content({ sideOffset: 10 })}>
        <div mix={menu.arrow()} />
        <div mix={menu.item("copy")}>Copy link</div>
        <div mix={menu.item("email")}>Send by email</div>
        <div mix={menu.item("embed")}>Embed</div>
      </div>
    </>
  )
}

export { Example }
