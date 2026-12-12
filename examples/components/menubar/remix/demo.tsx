import type { Handle } from "@remix-run/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { Check, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const recent = ["Q3 roadmap", "Launch checklist", "Offsite notes"]
const formats = ["PDF", "Markdown", "HTML"]
const appearances = ["Light", "Dark", "System"]

function Example(handle: Handle) {
  const log = useLog(handle)
  const bar = createMenubar(handle)
  const chose = (value: string) => log(`Chose ${value}`)
  const onPresent = () => handle.update()
  const options = { menubar: () => bar.api, onAction: chose, onPresent }
  const file = createMenu(handle, options)
  const edit = createMenu(handle, options)
  const view = createMenu(handle, {
    ...options,
    onPresent: undefined,
    onChange: onPresent,
    onCheckedChange: (checked, details) =>
      log(`${details.value} ${checked ? "on" : "off"}`),
    onValueChange: (value) => log(`${value} appearance`),
  })
  const opened = createMenu(handle, { parent: file.api, onPresent })
  const exported = createMenu(handle, { parent: file.api, onPresent })

  function action(
    menu: ReturnType<typeof createMenu>,
    value: string,
    shortcut: string,
    label = value,
    disabled = false
  ) {
    return (
      <div mix={menu.mix.item(value, { shortcut, disabled })}>
        {label}
        <span mix={menu.mix.shortcut()}>
          {formatShortcut(shortcut, menu.state.apple)}
        </span>
      </div>
    )
  }

  function submenu(
    menu: ReturnType<typeof createMenu>,
    label: string,
    choices: string[],
    prefix = ""
  ) {
    return (
      <>
        <div mix={menu.mix.trigger()}>
          {label}
          <Icon icon={ChevronRight} />
        </div>
        {menu.content.present && (
          <div mix={menu.mix.content()}>
            {choices.map((choice) => (
              <div key={choice} mix={menu.mix.item(prefix + choice)}>
                {choice}
              </div>
            ))}
          </div>
        )}
      </>
    )
  }

  return () => (
    <div mix={bar.mix.root()}>
      <button mix={file.mix.trigger()}>File</button>
      {file.content.present && (
        <div mix={file.mix.content()}>
          {action(file, "New document", "mod+n", "New Document")}
          {action(file, "Open", "mod+o", "Open…")}
          {submenu(opened, "Open Recent", recent)}
          <div mix={file.mix.separator()} />
          {submenu(exported, "Export", formats, "Export as ")}
          {action(file, "Print", "mod+p", "Print…")}
        </div>
      )}
      <button mix={edit.mix.trigger()}>Edit</button>
      {edit.content.present && (
        <div mix={edit.mix.content()}>
          {action(edit, "Undo", "mod+z", "Undo", true)}
          {action(edit, "Redo", "mod+shift+z")}
          <div mix={edit.mix.separator()} />
          {action(edit, "Cut", "mod+x")}
          {action(edit, "Copy", "mod+c")}
          {action(edit, "Paste", "mod+v")}
          <div mix={edit.mix.separator()} />
          {action(edit, "Find", "mod+f", "Find…")}
        </div>
      )}
      <button mix={view.mix.trigger()}>View</button>
      {view.content.present && (
        <div mix={view.mix.content()}>
          {[
            ["Ruler", "Show Ruler"],
            ["Word count", "Show Word Count"],
          ].map(([value, label]) => {
            const indicator = { item: "checkbox-item" as const, itemKey: value }
            return (
              <div
                key={value}
                mix={view.mix.checkboxItem(value, {
                  defaultChecked: value === "Word count",
                })}
              >
                {view.itemIndicator(indicator).present && (
                  <span mix={view.mix.itemIndicator(indicator)}>
                    <Icon icon={Check} />
                  </span>
                )}
                {label}
              </div>
            )
          })}
          <div mix={view.mix.separator()} />
          <div
            mix={view.mix.radioGroup({
              name: "appearance",
              defaultValue: "System",
            })}
          >
            <div mix={view.mix.groupLabel({ group: "appearance" })}>
              Appearance
            </div>
            {appearances.map((appearance) => {
              const indicator = {
                item: "radio-item" as const,
                itemKey: appearance,
                group: "appearance",
              }
              return (
                <div
                  key={appearance}
                  mix={view.mix.radioItem(appearance, { group: "appearance" })}
                >
                  {view.itemIndicator(indicator).present && (
                    <span mix={view.mix.itemIndicator(indicator)} />
                  )}
                  {appearance}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
