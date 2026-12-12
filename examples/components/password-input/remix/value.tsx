import type { Handle } from "@remix-run/component"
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
  return () => {
    const score = strength(value)
    return (
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>New password</label>
        <div mix={password.mix.root()}>
          <input mix={[field.mix.control(), password.mix.control()]} />
          <button aria-label="Show password" mix={password.mix.toggle()}>
            <Icon icon={password.toggle.visible ? EyeOff : Eye} />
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
      </div>
    )
  }
}

export { Example }
