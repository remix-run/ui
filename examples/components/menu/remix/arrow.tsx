import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>Share</button>
      {menu.content({ sideOffset: 10 }).present && (
        <div mix={menu.mix.content({ sideOffset: 10 })}>
          <div mix={menu.mix.arrow()} />
          <div mix={menu.mix.item("copy")}>Copy link</div>
          <div mix={menu.mix.item("email")}>Send by email</div>
          <div mix={menu.mix.item("embed")}>Embed</div>
        </div>
      )}
    </>
  )
}

export { Example }
