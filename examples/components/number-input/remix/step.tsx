import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const amount = createNumberInput(handle, {
    defaultValue: 1.5,
    min: 0,
    max: 24,
    step: 0.25,
    largeStep: 1,
    smallStep: 0.05,
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Hours</label>
      <div mix={amount.mix.root()}>
        <div mix={amount.mix.group()}>
          <button aria-label="Decrease" mix={amount.mix.decrement()}>
            <Icon icon={Minus} />
          </button>
          <input mix={[field.mix.control(), amount.mix.control()]} />
          <button aria-label="Increase" mix={amount.mix.increment()}>
            <Icon icon={Plus} />
          </button>
        </div>
      </div>
      <p mix={field.mix.description()}>Logged in quarter hours.</p>
    </div>
  )
}

export { Example }
