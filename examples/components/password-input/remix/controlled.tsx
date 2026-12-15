import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle, { name: "password" })
  let visible = false

  const password = createPasswordInput(handle, {
    name: "password",
    visible,
    onVisibleChange(next, details) {
      visible = next
      log(`${next ? "Shown" : "Hidden"} (${details.reason})`)
      handle.update()
    },
  })

  return () => {
    password.setOptions({ visible })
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
        </field.Context>
      </div>
    )
  }
}

export { Example }
