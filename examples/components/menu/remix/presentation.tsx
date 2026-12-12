import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { ChevronRight, Download, Link, Share, Trash } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    presentation: "sheet",
    onAction: (value) => log(`Chose ${value}`),
    onPresent: () => handle.update(),
  })
  const move = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>Options</button>
      {menu.content().present && (
        <div mix={menu.mix.viewport()}>
          <div mix={menu.mix.content()}>
            <div mix={menu.mix.item("share")}>
              <Icon icon={Share} />
              Share
            </div>
            <div mix={menu.mix.item("copy-link")}>
              <Icon icon={Link} />
              Copy link
            </div>
            <div mix={move.mix.trigger()}>
              <Icon icon={Download} />
              Move to
              <Icon icon={ChevronRight} />
            </div>
            {move.content.present && (
              <div mix={move.mix.content()}>
                <div mix={move.mix.item("inbox")}>Inbox</div>
                <div mix={move.mix.item("archive")}>Archive</div>
              </div>
            )}
            <div mix={menu.mix.separator()} />
            <div mix={menu.mix.item("delete", { destructive: true })}>
              <Icon icon={Trash} />
              Delete
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
