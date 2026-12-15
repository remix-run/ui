import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function strength(password: string) {
  return [
    password.length >= 8,
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password) && /[^a-zA-Z\d]/.test(password),
  ].filter(Boolean).length
}

function Example(handle: Handle) {
  const field = createField(handle, { name: "new-password" })
  let value = ""

  const password = createPasswordInput(handle, {
    name: "new-password",
    autoComplete: "new-password",
    value,
    onValueChange(next) {
      value = next
      handle.update()
    },
  })
  return () => {
    password.setOptions({ value })
    const score = strength(value)
    const toggle = password.toggle()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>New password</label>
          <div mix={password}>
            <input mix={password.control()} />
            <button aria-label="Show password" mix={toggle}>
              <Icon icon={toggle.state.visible ? EyeOff : Eye} />
            </button>
          </div>
          <div data-slot="strength" aria-hidden="true">
            {[1, 2, 3, 4].map((level) => (
              <div key={level} data-on={score >= level || undefined} />
            ))}
          </div>
          <output data-slot="output">
            {value
              ? `Strength: ${["Weak", "Weak", "Fair", "Good", "Strong"][score]} (${value.length} characters)`
              : "Type a password to rate it."}
          </output>
        </field.Context>
      </div>
    )
  }
}

export { Example }
