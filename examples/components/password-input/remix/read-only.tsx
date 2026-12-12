import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Recovery key</label>
      <div mix={password.mix.root()}>
        <input mix={[field.mix.control(), password.mix.control()]} />
        <button aria-label="Show recovery key" mix={password.mix.toggle()}>
          <Icon icon={password.toggle.visible ? EyeOff : Eye} />
        </button>
      </div>
      <p mix={field.mix.description()}>
        Keep it somewhere safe. You can show it, but not change it.
      </p>
    </div>
  )
}

export { Example }
