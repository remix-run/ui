import { Plus } from "lucide"
import { createDialog } from "@ui-sdk/remix/dialog"
import { Icon } from "../../../shared/remix/icon"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, { onChange: () => handle.update() })
  const field = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  const field1 = createField(handle)
  const input2 = createInput(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <button mix={dialog.mix.trigger({ shortcut: "mod+j" })}>
        <Icon icon={Plus} />
        New Contact
        <kbd mix={dialog.mix.shortcut()} />
      </button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>New contact</h2>
            <p mix={dialog.mix.description()}>
              Add someone to your address book.
            </p>
          </div>
          <form data-slot="stack" method="dialog">
            <div mix={field.mix.root()}>
              <label mix={field.mix.label()}>Name</label>
              <input
                name="name"
                required={true}
                placeholder="Kofi Mensah"
                mix={[field.mix.control(), input.mix.root()]}
              />
            </div>
            <div mix={field1.mix.root()}>
              <label mix={field1.mix.label()}>Email</label>
              <input
                name="email"
                type="email"
                required={true}
                placeholder="kofi@example.com"
                mix={[field1.mix.control(), input2.mix.root()]}
              />
            </div>
            <div data-slot="row">
              <button mix={dialog.mix.close()}>Cancel</button>
              <button data-variant="solid" type="submit" value="save">
                Save Contact
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  )
}

export { Example }
