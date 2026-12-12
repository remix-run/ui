import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Check, Eye, EyeOff, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const rules = [
  {
    label: "At least 8 characters",
    test: (password: string) => password.length >= 8,
  },
  { label: "A number", test: (password: string) => /\d/.test(password) },
  {
    label: "An uppercase and a lowercase letter",
    test: (password: string) =>
      /[a-z]/.test(password) && /[A-Z]/.test(password),
  },
]

function Example(handle: Handle) {
  const field = createField(handle, { name: "new-password" })
  let value = ""
  const options = () => ({
    name: "new-password",
    autoComplete: "new-password",
    value,
    onValueChange(next: string) {
      value = next
      password.instance.setOptions({ ...options(), id: password.instance.id })
      handle.update()
    },
  })
  const password = createPasswordInput(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Create a password</label>
      <div mix={password.mix.root()}>
        <input mix={[field.mix.control(), password.mix.control()]} />
        <button aria-label="Show password" mix={password.mix.toggle()}>
          <Icon icon={password.toggle.visible ? EyeOff : Eye} />
        </button>
      </div>
      <ul data-slot="stack" aria-label="Password requirements">
        {rules.map((rule) => {
          const done = rule.test(value)
          return (
            <li data-slot="row" key={rule.label}>
              <Icon icon={done ? Check : X} />
              <span data-slot="visually-hidden">
                {done ? "Done:" : "To do:"}
              </span>
              {rule.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { Example }
