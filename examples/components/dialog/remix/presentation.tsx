import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, {
    presentation: "sheet",
    onChange: () => handle.update(),
  })
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "Hollis Grant",
    onChange: () => handle.update(),
  })
  const field1 = createField(handle)
  const input2 = createInput(handle, {
    defaultValue: "@hollis",
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Edit Profile</button>
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Edit profile</h2>
            <p mix={dialog.mix.description()}>
              Make changes to your profile here. Save when you're done.
            </p>
          </div>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Name</label>
            <input mix={[field.mix.control(), input.mix.root()]} />
          </div>
          <div mix={field1.mix.root()}>
            <label mix={field1.mix.label()}>Username</label>
            <input mix={[field1.mix.control(), input2.mix.root()]} />
          </div>
          <div data-slot="row">
            <button mix={dialog.mix.close()}>Cancel</button>
            <button
              data-variant="solid"
              mix={dialog.mix.close({ value: "save" })}
            >
              Save Changes
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
