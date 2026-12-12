import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const email = createField(handle, { name: "email" })
  const field = createField(handle)
  const password = createPasswordInput(handle, {
    name: "password",
    form: "sign-in",
    required: true,
    onChange: () => handle.update(),
  })

  return () => (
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
        <div mix={email.mix.root()}>
          <label mix={email.mix.label()}>Email</label>
          <input
            type="email"
            name="email"
            required
            autocomplete="username"
            mix={[email.mix.control(), input()]}
          />
        </div>
      </form>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Password</label>
        <div mix={password.mix.root()}>
          <input mix={[field.mix.control(), password.mix.control()]} />
          <button aria-label="Show password" mix={password.mix.toggle()}>
            <Icon icon={password.toggle.visible ? EyeOff : Eye} />
          </button>
        </div>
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

export { Example }
