import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff, Lock } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle, { name: "password" })
  const password = createPasswordInput(handle, {
    name: "password",
  })
  return () => {
    const toggle = password.toggle()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Password</label>
          <div mix={password}>
            <input mix={password.control()} />
            <span>{password.state.capsLock && <Icon icon={Lock} />}</span>
            <button aria-label="Show password" mix={toggle}>
              <Icon icon={toggle.state.visible ? EyeOff : Eye} />
            </button>
          </div>
          <p data-slot="caps-lock">Caps Lock is on.</p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
