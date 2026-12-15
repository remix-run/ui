import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle, { name: "recovery-key" })
  const password = createPasswordInput(handle, {
    name: "recovery-key",
    readOnly: true,
    defaultValue: "7Hq2-vX9p-Lm4c",
    autoComplete: "off",
  })
  return () => {
    const toggle = password.toggle()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Recovery key</label>
          <div mix={password}>
            <input mix={password.control()} />
            <button aria-label="Show recovery key" mix={toggle}>
              <Icon icon={toggle.state.visible ? EyeOff : Eye} />
            </button>
          </div>
          <p mix={field.description()}>
            Keep it somewhere safe. You can show it, but not change it.
          </p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
