import { type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  const menu = createMenu(handle, { onChange: () => handle.update() })
  const field = createField(handle)
  const input = createInput(handle, { defaultValue: "report.pdf" })

  return () => (
    <>
      <button aria-label="File actions" mix={menu.mix.trigger()}>
        <Icon icon={Ellipsis} />
      </button>
      {menu.content.present && (
        <div mix={menu.mix.content()}>
          <div
            mix={menu.mix.item({
              id: "rename",
              onSelect() {
                void rename.open()
              },
            })}
          >
            <Icon icon={Pencil} />
            Rename…
          </div>
          <div mix={menu.mix.item({ id: "duplicate" })}>
            <Icon icon={Copy} />
            Duplicate
          </div>
        </div>
      )}

      {dialog.backdrop.present && <div mix={dialog.mix.backdrop()} />}
      {dialog.content.present && (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Rename file</h2>
            <p mix={dialog.mix.description()}>
              Names must be unique in a folder.
            </p>
          </div>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Name</label>
            <input mix={[field.mix.control(), input.mix.root()]} />
          </div>
          <div data-slot="row">
            <button mix={dialog.mix.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={dialog.mix.close({ value: "rename" })}
            >
              Rename
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
