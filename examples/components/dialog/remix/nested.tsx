import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, { onChange: () => handle.update() })
  const dialog1 = createDialog(handle, { onChange: () => handle.update() })
  const field = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Account</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Account</h2>
            <p mix={dialog.mix.description()}>Manage how you sign in.</p>
          </div>
          <div data-slot="card">
            <div data-slot="stack">
              <span>Password</span>
              <span data-slot="hint">Last changed 3 months ago</span>
            </div>

            <button mix={dialog1.mix.trigger()}>Change Password</button>
            {dialog1.backdrop().present ? (
              <div mix={dialog1.mix.backdrop()} />
            ) : null}
            {dialog1.content().present ? (
              <div mix={dialog1.mix.content()}>
                <div data-slot="stack">
                  <h2 mix={dialog1.mix.title()}>Change password</h2>
                  <p mix={dialog1.mix.description()}>
                    Use at least 12 characters.
                  </p>
                </div>
                <div mix={field.mix.root()}>
                  <label mix={field.mix.label()}>New password</label>
                  <input
                    type="password"
                    mix={[field.mix.control(), input.mix.root()]}
                  />
                </div>
                <div data-slot="row">
                  <button mix={dialog1.mix.close()}>Cancel</button>
                  <button data-variant="solid" mix={dialog1.mix.close()}>
                    Update
                  </button>
                </div>
              </div>
            ) : null}
          </div>
          <div data-slot="row">
            <button data-variant="solid" mix={dialog.mix.close()}>
              Done
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
