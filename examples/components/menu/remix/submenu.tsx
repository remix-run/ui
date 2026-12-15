import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function FindMenu(handle: Handle) {
  const find = createMenu(handle)
  return () => (
    <>
      <div mix={find.trigger()}>
        Find
        <Icon icon={ChevronRight} />
      </div>
      <div mix={find.content()}>
        <div mix={find.item("find", { shortcut: "mod+f" })}>
          Find…
          <span mix={find.shortcut()}>
            {formatShortcut("mod+f", find.state.apple)}
          </span>
        </div>
        <div mix={find.item("find-next", { shortcut: "mod+g" })}>
          Find next
          <span mix={find.shortcut()}>
            {formatShortcut("mod+g", find.state.apple)}
          </span>
        </div>
        <div
          mix={find.item("find-previous", {
            shortcut: "mod+shift+g",
          })}
        >
          Find previous
          <span mix={find.shortcut()}>
            {formatShortcut("mod+shift+g", find.state.apple)}
          </span>
        </div>
      </div>
    </>
  )
}

function CaseMenu(handle: Handle) {
  const letterCase = createMenu(handle)
  return () => (
    <>
      <div mix={letterCase.trigger()}>
        Case
        <Icon icon={ChevronRight} />
      </div>
      <div mix={letterCase.content()}>
        <div mix={letterCase.item("uppercase")}>Uppercase</div>
        <div mix={letterCase.item("lowercase")}>Lowercase</div>
      </div>
    </>
  )
}

function TransformMenu(handle: Handle) {
  const transform = createMenu(handle)
  return () => (
    <>
      <div mix={transform.trigger()}>
        Transform
        <Icon icon={ChevronRight} />
      </div>
      <div mix={transform.content()}>
        <transform.Context>
          <CaseMenu />
          <div mix={transform.item("trim")}>Trim whitespace</div>
        </transform.Context>
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
  })

  return () => (
    <>
      <button mix={menu.trigger()}>Edit</button>
      <div mix={menu.content()}>
        <menu.Context>
          <div mix={menu.item("undo", { shortcut: "mod+z" })}>
            Undo
            <span mix={menu.shortcut()}>
              {formatShortcut("mod+z", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.item("redo", { shortcut: "mod+shift+z" })}>
            Redo
            <span mix={menu.shortcut()}>
              {formatShortcut("mod+shift+z", menu.state.apple)}
            </span>
          </div>
          <div mix={menu.separator()} />
          <FindMenu />
          <TransformMenu />
        </menu.Context>
      </div>
    </>
  )
}

export { Example }
