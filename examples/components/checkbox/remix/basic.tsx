import { Check } from "lucide"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const checkbox = createCheckbox(handle)
  return () => (
    <label data-slot="label">
      <button mix={checkbox}>
        <span mix={checkbox.indicator()}>
          <Icon icon={Check} />
        </span>
      </button>
      Accept terms and conditions
    </label>
  )
}

export { Example }
