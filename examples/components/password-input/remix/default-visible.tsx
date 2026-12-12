import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Wi-Fi password</label>
      <div mix={password.mix.root()}>
        <input mix={[field.mix.control(), password.mix.control()]} />
        <button aria-label="Show password" mix={password.mix.toggle()}>
          <Icon icon={password.toggle.visible ? EyeOff : Eye} />
        </button>
      </div>
      <p mix={field.mix.description()}>
        Guests read it from here, so it starts shown.
      </p>
    </div>
  )
}

export { Example }
