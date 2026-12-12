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
      <div tabIndex={0} mix={menu.mix.contextTrigger()}>
        Right-click or long-press here
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.item("back")}>Back</div>
          <div mix={menu.mix.item("forward", { disabled: true })}>Forward</div>
          <div mix={menu.mix.item("reload")}>Reload</div>
          <div mix={menu.mix.separator()} />
          <div mix={menu.mix.item("save")}>Save page as…</div>
          <div mix={menu.mix.item("print")}>Print…</div>
        </div>
      )}
    </>
  )
}

export { Example }
