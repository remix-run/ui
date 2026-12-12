import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"

import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>File</button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.item("new-tab", { shortcut: "mod+t" })}>
            New tab
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+t", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.item("new-window", { shortcut: "mod+n" })}>
            New window
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+n", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.item("open", { shortcut: "mod+o" })}>
            Open…
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+o", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={menu.mix.item("save", { shortcut: "mod+s" })}>
            Save
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+s", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.item("save-as", { shortcut: "mod+shift+s" })}>
            Save as…
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+shift+s", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={menu.mix.item("print", { shortcut: "mod+p" })}>
            Print…
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+p", menu.state.apple)}
            </span>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
