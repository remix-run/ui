import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, MoveHorizontal, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const quantity = createNumberInput(handle, {
    defaultValue: 1,
    min: 1,
    onValueCommit: (value) => log(`Quantity ${value ?? "empty"}`),
  })
  return () => (
    <div mix={field.mix.root()}>
      <div mix={quantity.mix.root()}>
        <div mix={quantity.mix.scrubArea({ pixelsPerStep: 4 })}>
          <label mix={field.mix.label()}>Quantity</label>
          <span mix={quantity.mix.scrubAreaCursor()}>
            <Icon icon={MoveHorizontal} />
          </span>
        </div>
        <div mix={quantity.mix.group()}>
          <button aria-label="Decrease" mix={quantity.mix.decrement()}>
            <Icon icon={Minus} />
          </button>
          <input mix={[field.mix.control(), quantity.mix.control()]} />
          <button aria-label="Increase" mix={quantity.mix.increment()}>
            <Icon icon={Plus} />
          </button>
        </div>
      </div>
    </div>
  )
}

export { Example }
