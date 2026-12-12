import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
    onPresent: () => handle.update(),
  })
  const find = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })
  const transform = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })
  const letterCase = createMenu(handle, {
    parent: transform.api,
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={menu.mix.trigger()}>Edit</button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.item("undo", { shortcut: "mod+z" })}>
            Undo
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+z", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.item("redo", { shortcut: "mod+shift+z" })}>
            Redo
            <span mix={menu.mix.shortcut()}>
              {formatShortcut("mod+shift+z", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={find.mix.trigger()}>
            Find
            <Icon icon={ChevronRight} />
          </div>
          {find.content.present && (
            <div mix={find.mix.content()}>
              <div mix={find.mix.item("find", { shortcut: "mod+f" })}>
                Find…
                <span mix={find.mix.shortcut()}>
                  {formatShortcut("mod+f", find.state.apple)}
                </span>
              </div>
              <div mix={find.mix.item("find-next", { shortcut: "mod+g" })}>
                Find next
                <span mix={find.mix.shortcut()}>
                  {formatShortcut("mod+g", find.state.apple)}
                </span>
              </div>
              <div
                mix={find.mix.item("find-previous", {
                  shortcut: "mod+shift+g",
                })}
              >
                Find previous
                <span mix={find.mix.shortcut()}>
                  {formatShortcut("mod+shift+g", find.state.apple)}
                </span>
              </div>
            </div>
          )}
          <div mix={transform.mix.trigger()}>
            Transform
            <Icon icon={ChevronRight} />
          </div>
          {transform.content.present && (
            <div mix={transform.mix.content()}>
              <div mix={letterCase.mix.trigger()}>
                Case
                <Icon icon={ChevronRight} />
              </div>
              {letterCase.content.present && (
                <div mix={letterCase.mix.content()}>
                  <div mix={letterCase.mix.item("uppercase")}>Uppercase</div>
                  <div mix={letterCase.mix.item("lowercase")}>Lowercase</div>
                </div>
              )}
              <div mix={transform.mix.item("trim")}>Trim whitespace</div>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export { Example }
