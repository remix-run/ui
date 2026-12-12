import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const options = {
    value: 4 as number | null,
    min: 1,
    max: 12,
    onValueChange(next: number | null, details: { reason: string }) {
      setValue(next)
      log(`Value ${next ?? "empty"} (${details.reason})`)
    },
    onValueCommit(next: number | null, details: { reason: string }) {
      log(`Committed ${next ?? "empty"} (${details.reason})`)
    },
  }
  const servings = createNumberInput(handle, options)
  function setValue(value: number | null) {
    servings.instance.setOptions({
      ...options,
      id: servings.instance.id,
      value,
    })
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            setValue(4)
          })}
        >
          Reset to 4
        </button>
        <button
          type="button"
          mix={on("click", () => {
            setValue(null)
          })}
        >
          Clear
        </button>
      </div>{" "}
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Servings</label>{" "}
        <div mix={servings.mix.root()}>
          <div mix={servings.mix.group()}>
            <button aria-label="Decrease" mix={servings.mix.decrement()}>
              <Icon icon={Minus} />
            </button>
            <input mix={[field.mix.control(), servings.mix.control()]} />
            <button aria-label="Increase" mix={servings.mix.increment()}>
              <Icon icon={Plus} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
