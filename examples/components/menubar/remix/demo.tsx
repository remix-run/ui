import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { createMenubar } from "@ui-sdk/remix/menubar"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { Check, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const recent = ["Q3 roadmap", "Launch checklist", "Offsite notes"]
const formats = ["PDF", "Markdown", "HTML"]
const appearances = ["Light", "Dark", "System"]

function actionItem(
  menu: ReturnType<typeof createMenu>,
  value: string,
  shortcut: string,
  label = value,
  disabled = false
) {
  return (
    <div mix={menu.item(value, { shortcut, disabled })}>
      {label}
      <span mix={menu.shortcut()}>
        {formatShortcut(shortcut, menu.state.apple)}
      </span>
    </div>
  )
}

function Submenu(
  handle: Handle<{ label: string; choices: string[]; prefix?: string }>
) {
  const menu = createMenu(handle)
  return () => {
    const prefix = handle.props.prefix ?? ""
    return (
      <>
        <div mix={menu.trigger()}>
          {handle.props.label}
          <Icon icon={ChevronRight} />
        </div>
        <div mix={menu.content()}>
          {handle.props.choices.map((choice) => (
            <div key={choice} mix={menu.item(prefix + choice)}>
              {choice}
            </div>
          ))}
        </div>
      </>
    )
  }
}

function FileMenu(handle: Handle<{ onAction: (value: string) => void }>) {
  const file = createMenu(handle, { onAction: handle.props.onAction })
  return () => (
    <>
      <button mix={file.trigger()}>File</button>
      <div mix={file.content()}>
        <file.Context>
          {actionItem(file, "New document", "mod+n", "New Document")}
          {actionItem(file, "Open", "mod+o", "Open…")}
          <Submenu label="Open Recent" choices={recent} />
          <div mix={file.separator()} />
          <Submenu label="Export" choices={formats} prefix="Export as " />
          {actionItem(file, "Print", "mod+p", "Print…")}
        </file.Context>
      </div>
    </>
  )
}

function EditMenu(handle: Handle<{ onAction: (value: string) => void }>) {
  const edit = createMenu(handle, { onAction: handle.props.onAction })
  return () => (
    <>
      <button mix={edit.trigger()}>Edit</button>
      <div mix={edit.content()}>
        {actionItem(edit, "Undo", "mod+z", "Undo", true)}
        {actionItem(edit, "Redo", "mod+shift+z")}
        <div mix={edit.separator()} />
        {actionItem(edit, "Cut", "mod+x")}
        {actionItem(edit, "Copy", "mod+c")}
        {actionItem(edit, "Paste", "mod+v")}
        <div mix={edit.separator()} />
        {actionItem(edit, "Find", "mod+f", "Find…")}
      </div>
    </>
  )
}

function ViewMenu(handle: Handle<{ log: (message: string) => void }>) {
  const view = createMenu(handle, {
    onAction: (value) => handle.props.log(`Chose ${value}`),
    onCheckedChange: (checked, details) =>
      handle.props.log(`${details.value} ${checked ? "on" : "off"}`),
    onValueChange: (value) => handle.props.log(`${value} appearance`),
  })
  return () => {
    const styles = view.radioGroup({
      name: "appearance",
      defaultValue: "System",
    })
    return (
      <>
        <button mix={view.trigger()}>View</button>
        <div mix={view.content()}>
          {[
            ["Ruler", "Show Ruler"],
            ["Word count", "Show Word Count"],
          ].map(([value, label]) => {
            const setting = view.checkboxItem(value, {
              defaultChecked: value === "Word count",
            })
            return (
              <div key={value} mix={setting}>
                <span mix={setting.indicator()}>
                  <Icon icon={Check} />
                </span>
                {label}
              </div>
            )
          })}
          <div mix={view.separator()} />
          <div mix={styles}>
            <div mix={styles.label()}>Appearance</div>
            {appearances.map((appearance) => {
              const choice = styles.radioItem({ value: appearance })
              return (
                <div key={appearance} mix={choice}>
                  <span mix={choice.indicator()} />
                  {appearance}
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const bar = createMenubar(handle)
  const onAction = (value: string) => log(`Chose ${value}`)

  return () => (
    <div mix={bar}>
      <bar.Context>
        <FileMenu onAction={onAction} />
        <EditMenu onAction={onAction} />
        <ViewMenu log={log} />
      </bar.Context>
    </div>
  )
}

export { Example }
