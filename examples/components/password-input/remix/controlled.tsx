import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createPasswordInput } from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { name: "password" })
  let visible = false
  const options = () => ({
    name: "password",
    visible,
    onVisibleChange(next: boolean, details: { reason: string }) {
      visible = next
      password.instance.setOptions({ ...options(), id: password.instance.id })
      log(`${next ? "Shown" : "Hidden"} (${details.reason})`)
      handle.update()
    },
  })
  const password = createPasswordInput(handle, options())

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Password</label>
      <div mix={password.mix.root()}>
        <input mix={[field.mix.control(), password.mix.control()]} />
        <button aria-label="Show password" mix={password.mix.toggle()}>
          <Icon icon={password.toggle.visible ? EyeOff : Eye} />
        </button>
      </div>
    </div>
  )
}

export { Example }
