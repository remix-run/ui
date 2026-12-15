import { Plus } from "lucide"
import { createDialog } from "@ui-sdk/remix/dialog"
import { Icon } from "../../../shared/remix/icon"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle)
  const nameField = createField(handle)
  const nameInput = createInput(handle)
  const emailField = createField(handle)
  const emailInput = createInput(handle)
  const keys = "mod+j"
  return () => {
    const shortcut = dialog.shortcut({ shortcut: keys })
    return (
      <>
        <button mix={dialog.trigger({ shortcut: keys })}>
          <Icon icon={Plus} />
          New Contact
          <kbd mix={shortcut}>{shortcut.state.text}</kbd>
        </button>
        <div mix={dialog.backdrop()} />
        <div mix={dialog.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>New contact</h2>
            <p mix={dialog.description()}>Add someone to your address book.</p>
          </div>
          <form data-slot="stack" method="dialog">
            <div mix={nameField}>
              <nameField.Context>
                <label mix={nameField.label()}>Name</label>
                <input
                  name="name"
                  required={true}
                  placeholder="Kofi Mensah"
                  mix={nameInput}
                />
              </nameField.Context>
            </div>
            <div mix={emailField}>
              <emailField.Context>
                <label mix={emailField.label()}>Email</label>
                <input
                  name="email"
                  type="email"
                  required={true}
                  placeholder="kofi@example.com"
                  mix={emailInput}
                />
              </emailField.Context>
            </div>
            <div data-slot="row">
              <button mix={dialog.close()}>Cancel</button>
              <button data-variant="solid" type="submit" value="save">
                Save Contact
              </button>
            </div>
          </form>
        </div>
      </>
    )
  }
}

export { Example }
