import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSwitch } from "@ui-sdk/remix/switch"

function Example(handle: Handle) {
  const field = createField(handle)
  const setting = createSwitch(handle, {
    name: "encrypt",
    defaultChecked: true,
    readOnly: true,
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <div data-slot="stack">
          <label mix={field.label()}>Encrypt backups</label>
          <p mix={field.description()}>
            Your organization manages this setting.
          </p>
        </div>
        <button mix={setting}>
          <span mix={setting.thumb()} />
        </button>
        <setting.FormInput />
      </field.Context>
    </div>
  )
}

export { Example }
