import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const email = createField(handle, { name: "email" })
  const emailInput = createInput(handle)
  const field = createField(handle)
  const password = createPasswordInput(handle, {
    name: "password",
    form: "sign-in",
    required: true,
  })

  return () => {
    const toggle = password.toggle()
    return (
      <div data-slot="stack">
        <form
          data-slot="stack"
          id="sign-in"
          mix={on("submit", (event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const length = String(data.get("password")).length
            log(
              `Signed in as ${data.get("email")}, with a password of ${length} characters`
            )
          })}
        >
          <div mix={email}>
            <email.Context>
              <label mix={email.label()}>Email</label>
              <input
                type="email"
                name="email"
                required
                autocomplete="username"
                mix={emailInput}
              />
            </email.Context>
          </div>
        </form>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Password</label>
            <div mix={password}>
              <input mix={password.control()} />
              <button aria-label="Show password" mix={toggle}>
                <Icon icon={toggle.state.visible ? EyeOff : Eye} />
              </button>
            </div>
          </field.Context>
        </div>
        <div data-slot="row">
          <button type="submit" form="sign-in" data-variant="solid">
            Sign In
          </button>
          <button type="reset" form="sign-in">
            Reset
          </button>
        </div>
      </div>
    )
  }
}

export { Example }
