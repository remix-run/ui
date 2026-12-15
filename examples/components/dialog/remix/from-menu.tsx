import { type Handle } from "remix/component"
import { createDialog, createDialogController } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createMenu } from "@ui-sdk/remix/menu"
import { Copy, Ellipsis, Pencil } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const rename = createDialogController()
  const dialog = createDialog(handle, {
    controller: rename,
  })
  const menu = createMenu(handle)
  const field = createField(handle)
  const input = createInput(handle, { defaultValue: "report.pdf" })

  return () => (
    <>
      <button aria-label="File actions" mix={menu.trigger()}>
        <Icon icon={Ellipsis} />
      </button>
      <div mix={menu.content()}>
        <div
          mix={menu.item({
            id: "rename",
            onSelect() {
              void rename.open()
            },
          })}
        >
          <Icon icon={Pencil} />
          Rename…
        </div>
        <div mix={menu.item({ id: "duplicate" })}>
          <Icon icon={Copy} />
          Duplicate
        </div>
      </div>

      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Rename file</h2>
          <p mix={dialog.description()}>Names must be unique in a folder.</p>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Name</label>
            <input mix={input} />
          </field.Context>
        </div>
        <div data-slot="row">
          <button mix={dialog.close()}>Cancel</button>
          <button data-variant="solid" mix={dialog.close({ value: "rename" })}>
            Rename
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
