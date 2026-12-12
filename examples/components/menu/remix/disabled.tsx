import { type Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { Check, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)

  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
    onPresent: () => handle.update(),
  })
  const move = createMenu(handle, {
    parent: menu.api,
    onPresent: () => handle.update(),
  })
  const locked = createMenu(handle, { onPresent: () => handle.update() })

  return () => (
    <div data-slot="row">
      <button mix={menu.mix.trigger()}>Document</button>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div
            mix={menu.mix.item("undo", { shortcut: "mod+z", disabled: true })}
          >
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
          <div
            mix={menu.mix.checkboxItem("autosave", {
              defaultChecked: true,
              disabled: true,
            })}
          >
            {menu.itemIndicator({
              id: "autosave",
              item: "checkbox-item",
              itemKey: "autosave",
            }).present && (
              <span
                mix={menu.mix.itemIndicator({
                  id: "autosave",
                  item: "checkbox-item",
                  itemKey: "autosave",
                })}
              >
                <Icon icon={Check} />
              </span>
            )}
            Autosave
          </div>
          <div mix={menu.mix.separator()} />
          <div
            mix={menu.mix.radioGroup({
              id: "export",
              name: "export",
              defaultValue: "pdf",
            })}
          >
            <div mix={menu.mix.groupLabel({ id: "export", group: "export" })}>
              Export as
            </div>
            <div mix={menu.mix.radioItem("pdf", { group: "export" })}>
              {menu.itemIndicator({
                id: "pdf",
                item: "radio-item",
                itemKey: "pdf",
                group: "export",
              }).present && (
                <span
                  mix={menu.mix.itemIndicator({
                    id: "pdf",
                    item: "radio-item",
                    itemKey: "pdf",
                    group: "export",
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
              PDF
            </div>
            <div
              mix={menu.mix.radioItem("docx", {
                group: "export",
                disabled: true,
              })}
            >
              {menu.itemIndicator({
                id: "docx",
                item: "radio-item",
                itemKey: "docx",
                group: "export",
              }).present && (
                <span
                  mix={menu.mix.itemIndicator({
                    id: "docx",
                    item: "radio-item",
                    itemKey: "docx",
                    group: "export",
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
              Word
            </div>
            <div mix={menu.mix.radioItem("markdown", { group: "export" })}>
              {menu.itemIndicator({
                id: "markdown",
                item: "radio-item",
                itemKey: "markdown",
                group: "export",
              }).present && (
                <span
                  mix={menu.mix.itemIndicator({
                    id: "markdown",
                    item: "radio-item",
                    itemKey: "markdown",
                    group: "export",
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
              Markdown
            </div>
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={move.mix.trigger({ disabled: true })}>
            Move to
            <Icon icon={ChevronRight} />
          </div>
          {move.content.present && (
            <div mix={move.mix.content()}>
              <div mix={move.mix.item("archive")}>Archive</div>
            </div>
          )}
        </div>
      )}
      <button mix={locked.mix.trigger({ disabled: true })}>Locked</button>
      {locked.content.present && (
        <div mix={locked.mix.content()}>
          <div mix={locked.mix.item("unlock")}>Unlock</div>
        </div>
      )}
    </div>
  )
}

export { Example }
