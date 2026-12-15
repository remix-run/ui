import { createDrawer } from "@ui-sdk/remix/drawer"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const account = createDrawer(handle)
  const password = createDrawer(handle)
  const field = createField(handle)
  const input = createInput(handle)
  return () => (
    <>
      <button mix={account.trigger()}>Account</button>
      <div mix={account.backdrop()} />
      <div mix={account.content()}>
        <div data-slot="grip" aria-hidden={true} />
        <div data-slot="stack">
          <h2 mix={account.title()}>Account</h2>
          <p mix={account.description()}>Manage how you sign in.</p>
        </div>
        <dl>
          <div data-slot="row">
            <dt>Email</dt>
            <dd>hollis@example.com</dd>
          </div>
          <div data-slot="row">
            <dt>Password</dt>
            <dd>Changed 3 months ago</dd>
          </div>
          <div data-slot="row">
            <dt>Two-factor</dt>
            <dd>On</dd>
          </div>
        </dl>
        <div data-slot="stack">
          <button mix={password.trigger()}>Change Password</button>
          <div mix={password.backdrop()} />
          <div mix={password.content()}>
            <div data-slot="grip" aria-hidden={true} />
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
            <div data-slot="stack">
              <button data-variant="solid" mix={password.close()}>
                Update
              </button>
            </div>
          </div>

          <button data-variant="solid" mix={account.close()}>
            Done
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
