import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, {
    presentation: "sheet",
  })
  const nameField = createField(handle)
  const nameInput = createInput(handle, {
    defaultValue: "Hollis Grant",
  })
  const usernameField = createField(handle)
  const usernameInput = createInput(handle, {
    defaultValue: "@hollis",
  })
  return () => (
    <>
      <button mix={dialog.trigger()}>Edit Profile</button>
      <div mix={dialog.viewport()}>
        <div mix={dialog.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.title()}>Edit profile</h2>
            <p mix={dialog.description()}>
              Make changes to your profile here. Save when you're done.
            </p>
          </div>
          <div mix={nameField}>
            <nameField.Context>
              <label mix={nameField.label()}>Name</label>
              <input mix={nameInput} />
            </nameField.Context>
          </div>
          <div mix={usernameField}>
            <usernameField.Context>
              <label mix={usernameField.label()}>Username</label>
              <input mix={usernameInput} />
            </usernameField.Context>
          </div>
          <div data-slot="row">
            <button mix={dialog.close()}>Cancel</button>
            <button data-variant="solid" mix={dialog.close({ value: "save" })}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export { Example }
