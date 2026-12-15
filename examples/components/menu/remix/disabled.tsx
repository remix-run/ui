import type { Handle } from "remix/component"
import { createMenu } from "@ui-sdk/remix/menu"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import { Check, ChevronRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function MoveMenu(handle: Handle) {
  const move = createMenu(handle)
  return () => (
    <>
      <div mix={move.trigger({ disabled: true })}>
        Move to
        <Icon icon={ChevronRight} />
      </div>
      <div mix={move.content()}>
        <div mix={move.item("archive")}>Archive</div>
      </div>
    </>
  )
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const menu = createMenu(handle, {
    onAction: (value) => log(`Chose ${value}`),
  })
  const locked = createMenu(handle)

  return () => {
    const exportChoices = menu.radioGroup({
      name: "export",
      defaultValue: "pdf",
    })
    const autosave = menu.checkboxItem("autosave", {
      defaultChecked: true,
      disabled: true,
    })
    const pdf = exportChoices.radioItem({ value: "pdf" })
    const docx = exportChoices.radioItem({
      value: "docx",
      disabled: true,
    })
    const markdown = exportChoices.radioItem({ value: "markdown" })
    return (
      <div data-slot="row">
        <button mix={menu.trigger()}>Document</button>
        <div mix={menu.content()}>
          <menu.Context>
            <div mix={menu.item("undo", { shortcut: "mod+z", disabled: true })}>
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
            <div mix={autosave}>
              <span mix={autosave.indicator()}>
                <Icon icon={Check} />
              </span>
              Autosave
            </div>
            <div mix={menu.separator()} />
            <div mix={exportChoices}>
              <div mix={exportChoices.label()}>Export as</div>
              <div mix={pdf}>
                <span mix={pdf.indicator()}>
                  <Icon icon={Check} />
                </span>
                PDF
              </div>
              <div mix={docx}>
                <span mix={docx.indicator()}>
                  <Icon icon={Check} />
                </span>
                Word
              </div>
              <div mix={markdown}>
                <span mix={markdown.indicator()}>
                  <Icon icon={Check} />
                </span>
                Markdown
              </div>
            </div>
            <div mix={menu.separator()} />
            <MoveMenu />
          </menu.Context>
        </div>
        <button mix={locked.trigger({ disabled: true })}>Locked</button>
        <div mix={locked.content()}>
          <div mix={locked.item("unlock")}>Unlock</div>
        </div>
      </div>
    )
  }
}

export { Example }
