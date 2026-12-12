import { createDrawer } from "@ui-sdk/remix/drawer"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const drawer = createDrawer(handle, { onChange: () => handle.update() })
  const drawer1 = createDrawer(handle, { onChange: () => handle.update() })
  const field = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <button mix={drawer.mix.trigger()}>Account</button>
      {drawer.backdrop().present ? <div mix={drawer.mix.backdrop()} /> : null}
      {drawer.content().present ? (
        <div mix={drawer.mix.content()}>
          <div data-slot="grip" aria-hidden={true} />
          <div data-slot="stack">
            <h2 mix={drawer.mix.title()}>Account</h2>
            <p mix={drawer.mix.description()}>Manage how you sign in.</p>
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
            <button mix={drawer1.mix.trigger()}>Change Password</button>
            {drawer1.backdrop().present ? (
              <div mix={drawer1.mix.backdrop()} />
            ) : null}
            {drawer1.content().present ? (
              <div mix={drawer1.mix.content()}>
                <div data-slot="grip" aria-hidden={true} />
                <div data-slot="stack">
                  <h2 mix={drawer1.mix.title()}>Change password</h2>
                  <p mix={drawer1.mix.description()}>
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
                <div data-slot="stack">
                  <button data-variant="solid" mix={drawer1.mix.close()}>
                    Update
                  </button>
                </div>
              </div>
            ) : null}

            <button data-variant="solid" mix={drawer.mix.close()}>
              Done
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
