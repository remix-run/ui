import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const checkbox = createCheckbox(handle, {
    name: "two-factor",
    defaultChecked: true,
    readOnly: true,
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <button mix={checkbox}>
          <span mix={checkbox.indicator()}>
            <Icon icon={Check} />
          </span>
        </button>
        <div data-slot="stack">
          <label mix={field.label()}>Require two-factor authentication</label>
          <p mix={field.description()}>
            Your organization requires this setting.
          </p>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
