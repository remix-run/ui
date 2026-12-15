import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const field = createField(handle)
  const amount = createNumberInput(handle, { defaultValue: 1, min: 0 })

  return () => (
    <div dir="rtl" mix={field}>
      <field.Context>
        <label mix={field.label()}>الكمية</label>
        <div mix={amount}>
          <div mix={amount.group()}>
            <button aria-label="إنقاص" mix={amount.decrement()}>
              <Icon icon={Minus} />
            </button>
            <input mix={amount.control()} />
            <button aria-label="زيادة" mix={amount.increment()}>
              <Icon icon={Plus} />
            </button>
          </div>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
