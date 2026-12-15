import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle, { name: "wifi-password" })
  const password = createPasswordInput(handle, {
    name: "wifi-password",
    defaultVisible: true,
    defaultValue: "maple-orbit-42",
    autoComplete: "new-password",
  })
  return () => {
    const toggle = password.toggle()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Wi-Fi password</label>
          <div mix={password}>
            <input mix={password.control()} />
            <button aria-label="Show password" mix={toggle}>
              <Icon icon={toggle.state.visible ? EyeOff : Eye} />
            </button>
          </div>
          <p mix={field.description()}>
            Guests read it from here, so it starts shown.
          </p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
