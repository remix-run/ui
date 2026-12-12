import type { Handle } from "@remix-run/component"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const amount = createNumberInput(handle, { defaultValue: 1, min: 0 })

  return () => (
    <div mix={amount.mix.root()}>
      <div mix={amount.mix.group()}>
        <button aria-label="Decrease" mix={amount.mix.decrement()}>
          <Icon icon={Minus} />
        </button>
        <input aria-label="Quantity" mix={amount.mix.control()} />
        <button aria-label="Increase" mix={amount.mix.increment()}>
          <Icon icon={Plus} />
        </button>
      </div>
    </div>
  )
}

export { Example }
