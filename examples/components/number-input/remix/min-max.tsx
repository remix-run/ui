import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const amount = createNumberInput(handle, { defaultValue: 2, min: 1, max: 8 })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Guests</label>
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
      <p mix={field.mix.description()}>Tables seat between 1 and 8 guests.</p>
    </div>
  )
}

export { Example }
