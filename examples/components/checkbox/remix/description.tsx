import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const checkbox = createCheckbox(handle)
  return () => (
    <div mix={field}>
      <field.Context>
        <button mix={checkbox}>
          <span mix={checkbox.indicator()}>
            <Icon icon={Check} />
          </span>
        </button>
        <div data-slot="stack">
          <label mix={field.label()}>Accept terms and conditions</label>
          <p mix={field.description()}>
            By clicking this checkbox, you agree to the terms and conditions.
          </p>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
