import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle, { disabled: true, name: "password" })
  const password = createPasswordInput(handle, {
    name: "password",
    disabled: true,
    defaultValue: "hunter22",
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Password</label>
      <div mix={password.mix.root()}>
        <input mix={[field.mix.control(), password.mix.control()]} />
        <button aria-label="Show password" mix={password.mix.toggle()}>
          <Icon icon={password.toggle.visible ? EyeOff : Eye} />
        </button>
      </div>
      <p mix={field.mix.description()}>
        Your administrator manages this password.
      </p>
    </div>
  )
}

export { Example }
