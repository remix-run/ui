import type { Handle } from "remix/component"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const amount = createNumberInput(handle, { defaultValue: 1, min: 0 })

  return () => (
    <div mix={amount}>
      <div mix={amount.group()}>
        <button aria-label="Decrease" mix={amount.decrement()}>
          <Icon icon={Minus} />
        </button>
        <input aria-label="Quantity" mix={amount.control()} />
        <button aria-label="Increase" mix={amount.increment()}>
          <Icon icon={Plus} />
        </button>
      </div>
    </div>
  )
}

export { Example }
