import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { ChevronRight, Download, Link, Share, Trash } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function MoveMenu(handle: Handle) {
  const move = createMenu(handle)
  return () => (
    <>
      <div mix={move.trigger()}>
        <Icon icon={Download} />
        Move to
        <Icon icon={ChevronRight} />
      </div>
      <div mix={move.content()}>
        <div mix={move.item("inbox")}>Inbox</div>
        <div mix={move.item("archive")}>Archive</div>
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const menu = createMenu(handle, {
    presentation: "sheet",
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => (
    <>
      <button mix={menu.trigger()}>Options</button>
      <div mix={menu.viewport()}>
        <div mix={menu.content()}>
          <menu.Context>
            <div mix={menu.item("share")}>
              <Icon icon={Share} />
              Share
            </div>
            <div mix={menu.item("copy-link")}>
              <Icon icon={Link} />
              Copy link
            </div>
            <MoveMenu />
            <div mix={menu.separator()} />
            <div mix={menu.item("delete", { destructive: true })}>
              <Icon icon={Trash} />
              Delete
            </div>
          </menu.Context>
        </div>
      </div>
    </>
  )
}

export { Example }
