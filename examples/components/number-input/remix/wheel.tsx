import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const amount = createNumberInput(handle, {
    defaultValue: 16,
    min: 8,
    max: 72,
    wheel: true,
  })

  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Font size</label>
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
        <p mix={field.description()}>Focus the input, then scroll over it.</p>
      </field.Context>
    </div>
  )
}

export { Example }
