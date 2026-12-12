import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Temperature</label>
      <div mix={amount.mix.root()}>
        <div mix={amount.mix.group()}>
          <button
            aria-label="Colder"
            title={amount.decrement.atBound ? "As cold as it goes" : "Colder"}
            mix={amount.mix.decrement()}
          >
            <Icon icon={Minus} />
          </button>
          <input mix={[field.mix.control(), amount.mix.control()]} />
          <button aria-label="Warmer" mix={amount.mix.increment()}>
            {amount.increment.atBound ? <span>Max</span> : <Icon icon={Plus} />}
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
