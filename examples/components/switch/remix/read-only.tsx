import type { Handle } from "@remix-run/component"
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
    <div mix={field.mix.root()}>
      <div data-slot="stack">
        <label mix={field.mix.label()}>Encrypt backups</label>
        <p mix={field.mix.description()}>
          Your organization manages this setting.
        </p>
      </div>
      <button mix={[field.mix.control(), setting.mix.root()]}>
        <span mix={setting.mix.thumb()} />
      </button>
      {setting.input.present && <input mix={setting.mix.input()} />}
    </div>
  )
}

export { Example }
