import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const amount = createNumberInput(handle, {
    defaultValue: -2,
    min: -20,
    max: 40,
    format: { style: "unit", unit: "celsius" },
  })

  return () => {
    const decrement = amount.decrement()
    const increment = amount.increment()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Temperature</label>
          <div mix={amount}>
            <div mix={amount.group()}>
              <button
                aria-label="Colder"
                title={
                  decrement.state.atBound ? "As cold as it goes" : "Colder"
                }
                mix={decrement}
              >
                <Icon icon={Minus} />
              </button>
              <input mix={amount.control()} />
              <button aria-label="Warmer" mix={increment}>
                {increment.state.atBound ? (
                  <span>Max</span>
                ) : (
                  <Icon icon={Plus} />
                )}
              </button>
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
