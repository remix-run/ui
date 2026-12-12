import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const checkbox = createCheckbox(handle, {
    name: "two-factor",
    defaultChecked: true,
    readOnly: true,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <button mix={[field.mix.control(), checkbox.mix.root()]}>
        {checkbox.indicator().present ? (
          <span mix={checkbox.mix.indicator()}>
            <Icon icon={Check} />
          </span>
        ) : null}
      </button>
      <div data-slot="stack">
        <label mix={field.mix.label()}>Require two-factor authentication</label>
        <p mix={field.mix.description()}>
          Your organization requires this setting.
        </p>
      </div>
    </div>
  )
}

export { Example }
