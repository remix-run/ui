import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, MoveHorizontal, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const quantity = createNumberInput(handle, {
    defaultValue: 1,
    min: 1,
    onValueCommit: (value) => log(`Quantity ${value ?? "empty"}`),
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <div mix={quantity}>
          <div mix={quantity.scrubArea({ pixelsPerStep: 4 })}>
            <label mix={field.label()}>Quantity</label>
            <span mix={quantity.scrubAreaCursor()}>
              <Icon icon={MoveHorizontal} />
            </span>
          </div>
          <div mix={quantity.group()}>
            <button aria-label="Decrease" mix={quantity.decrement()}>
              <Icon icon={Minus} />
            </button>
            <input mix={quantity.control()} />
            <button aria-label="Increase" mix={quantity.increment()}>
              <Icon icon={Plus} />
            </button>
          </div>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
