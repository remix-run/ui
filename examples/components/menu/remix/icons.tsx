import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { Code, Download, Link, Mail, Reply, Share } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>
        <Icon icon={Share} />
        Share
      </button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.item("copy-link")}>
            <span mix={menu.mix.itemIcon({ id: "copy-link" })}>
              <Icon icon={Link} />
            </span>
            Copy link
          </div>
          <div mix={menu.mix.item("email")}>
            <span mix={menu.mix.itemIcon({ id: "email" })}>
              <Icon icon={Mail} />
            </span>
            Email
          </div>
          <div mix={menu.mix.item("reply")}>
            <span mix={menu.mix.itemIcon({ id: "reply", mirror: true })}>
              <Icon icon={Reply} />
            </span>
            Reply
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={menu.mix.item("download")}>
            <span mix={menu.mix.itemIcon({ id: "download" })}>
              <Icon icon={Download} />
            </span>
            Download
          </div>
          <div mix={menu.mix.item("embed")}>
            <span mix={menu.mix.itemIcon({ id: "embed" })}>
              <Icon icon={Code} />
            </span>
            Embed
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
