import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const account = createDialog(handle)
  const password = createDialog(handle)
  const field = createField(handle)
  const input = createInput(handle)
  return () => (
    <>
      <button mix={account.trigger()}>Account</button>
      <div mix={account.backdrop()} />
      <div mix={account.content()}>
        <div data-slot="stack">
          <h2 mix={account.title()}>Account</h2>
          <p mix={account.description()}>Manage how you sign in.</p>
        </div>
        <div data-slot="card">
          <div data-slot="stack">
            <span>Password</span>
            <span data-slot="hint">Last changed 3 months ago</span>
          </div>

          <button mix={password.trigger()}>Change Password</button>
          <div mix={password.backdrop()} />
          <div mix={password.content()}>
            <div data-slot="stack">
              <h2 mix={password.title()}>Change password</h2>
              <p mix={password.description()}>Use at least 12 characters.</p>
            </div>
            <div mix={field}>
              <field.Context>
                <label mix={field.label()}>New password</label>
                <input type="password" mix={input} />
              </field.Context>
            </div>
            <div data-slot="row">
              <button mix={password.close()}>Cancel</button>
              <button data-variant="solid" mix={password.close()}>
                Update
              </button>
            </div>
          </div>
        </div>
        <div data-slot="row">
          <button data-variant="solid" mix={account.close()}>
            Done
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
