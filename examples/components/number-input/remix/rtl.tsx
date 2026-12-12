import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const amount = createNumberInput(handle, { defaultValue: 1, min: 0 })

  return () => (
    <div dir="rtl" mix={field.mix.root()}>
      <label mix={field.mix.label()}>الكمية</label>
      <div mix={amount.mix.root()}>
        <div mix={amount.mix.group()}>
          <button aria-label="إنقاص" mix={amount.mix.decrement()}>
            <Icon icon={Minus} />
          </button>
          <input mix={[field.mix.control(), amount.mix.control()]} />
          <button aria-label="زيادة" mix={amount.mix.increment()}>
            <Icon icon={Plus} />
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
