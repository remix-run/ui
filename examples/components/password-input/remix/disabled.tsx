import type { Handle } from "remix/component"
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
  })
  return () => {
    const toggle = password.toggle()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Password</label>
          <div mix={password}>
            <input mix={password.control()} />
            <button aria-label="Show password" mix={toggle}>
              <Icon icon={toggle.state.visible ? EyeOff : Eye} />
            </button>
          </div>
          <p mix={field.description()}>
            Your administrator manages this password.
          </p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
