import { type Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"

import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => (
    <>
      <button mix={menu.trigger()}>File</button>
      <div mix={menu.content()}>
        <div mix={menu.item("new-tab", { shortcut: "mod+t" })}>
          New tab
          <span mix={menu.shortcut()}>
            {formatShortcut("mod+t", menu.state.apple)}
          </span>
        </div>
        <div mix={menu.item("new-window", { shortcut: "mod+n" })}>
          New window
          <span mix={menu.shortcut()}>
            {formatShortcut("mod+n", menu.state.apple)}
          </span>
        </div>
        <div mix={menu.item("open", { shortcut: "mod+o" })}>
          Open…
          <span mix={menu.shortcut()}>
            {formatShortcut("mod+o", menu.state.apple)}
          </span>
        </div>
        <div mix={menu.separator()} />
        <div mix={menu.item("save", { shortcut: "mod+s" })}>
          Save
          <span mix={menu.shortcut()}>
            {formatShortcut("mod+s", menu.state.apple)}
          </span>
        </div>
        <div mix={menu.item("save-as", { shortcut: "mod+shift+s" })}>
          Save as…
          <span mix={menu.shortcut()}>
            {formatShortcut("mod+shift+s", menu.state.apple)}
          </span>
        </div>
        <div mix={menu.separator()} />
        <div mix={menu.item("print", { shortcut: "mod+p" })}>
          Print…
          <span mix={menu.shortcut()}>
            {formatShortcut("mod+p", menu.state.apple)}
          </span>
        </div>
      </div>
    </>
  )
}

export { Example }
