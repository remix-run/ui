import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let value: number | null = 4

  const servings = createNumberInput(handle, {
    value,
    min: 1,
    max: 12,
    onValueChange(next, details) {
      setValue(next)
      log(`Value ${next ?? "empty"} (${details.reason})`)
    },
    onValueCommit(next, details) {
      log(`Committed ${next ?? "empty"} (${details.reason})`)
    },
  })
  function setValue(next: number | null) {
    value = next
    handle.update()
  }

  return () => {
    servings.setOptions({ value })
    return (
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
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Servings</label>{" "}
            <div mix={servings}>
              <div mix={servings.group()}>
                <button aria-label="Decrease" mix={servings.decrement()}>
                  <Icon icon={Minus} />
                </button>
                <input mix={servings.control()} />
                <button aria-label="Increase" mix={servings.increment()}>
                  <Icon icon={Plus} />
                </button>
              </div>
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
