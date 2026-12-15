import { type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"

import { Code, Download, Link, Mail, Reply, Share } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => {
    const option = menu.item("copy-link")
    const email = menu.item("email")
    const reply = menu.item("reply")
    const download = menu.item("download")
    const embed = menu.item("embed")
    return (
      <>
        <button mix={menu.trigger()}>
          <Icon icon={Share} />
          Share
        </button>
        <div mix={menu.content()}>
          <div mix={option}>
            <span mix={option.icon()}>
              <Icon icon={Link} />
            </span>
            Copy link
          </div>
          <div mix={email}>
            <span mix={email.icon()}>
              <Icon icon={Mail} />
            </span>
            Email
          </div>
          <div mix={reply}>
            <span mix={reply.icon({ mirror: true })}>
              <Icon icon={Reply} />
            </span>
            Reply
          </div>
          <div mix={menu.separator()} />
          <div mix={download}>
            <span mix={download.icon()}>
              <Icon icon={Download} />
            </span>
            Download
          </div>
          <div mix={embed}>
            <span mix={embed.icon()}>
              <Icon icon={Code} />
            </span>
            Embed
          </div>
        </div>
      </>
    )
  }
}

export { Example }
