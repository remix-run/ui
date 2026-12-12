import { Check } from "lucide"
import { label } from "@ui-sdk/remix/label"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const checkbox = createCheckbox(handle, { onChange: () => handle.update() })
  return () => (
    <label mix={label()}>
      <button mix={checkbox.mix.root()}>
        {checkbox.indicator().present ? (
          <span mix={checkbox.mix.indicator()}>
            <Icon icon={Check} />
          </span>
        ) : null}
      </button>
      Accept terms and conditions
    </label>
  )
}

export { Example }
