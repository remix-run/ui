import type { Handle } from "remix/component"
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
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Hours</label>
        <div mix={amount}>
          <div mix={amount.group()}>
            <button aria-label="Decrease" mix={amount.decrement()}>
              <Icon icon={Minus} />
            </button>
            <input mix={amount.control()} />
            <button aria-label="Increase" mix={amount.increment()}>
              <Icon icon={Plus} />
            </button>
          </div>
        </div>
        <p mix={field.description()}>Logged in quarter hours.</p>
      </field.Context>
    </div>
  )
}

export { Example }
