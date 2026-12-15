import { Check } from "lucide"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const updates = createCheckbox(handle, {
    defaultChecked: true,
  })
  const alerts = createCheckbox(handle, {
    defaultChecked: true,
    disabled: true,
  })
  return () => (
    <div data-slot="stack">
      <label data-slot="label">
        <button mix={updates}>
          <span mix={updates.indicator()}>
            <Icon icon={Check} />
          </span>
        </button>
        Product updates
      </label>
      <label data-slot="label">
        <button mix={alerts}>
          <span mix={alerts.indicator()}>
            <Icon icon={Check} />
          </span>
        </button>
        Security alerts
      </label>
    </div>
  )
}

export { Example }
