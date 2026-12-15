import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createNumberInput,
  createNumberInputController,
} from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const zoom = createNumberInputController()
  const input = createNumberInput(handle, {
    defaultValue: 100,
    min: 10,
    max: 400,
    step: 10,
    format: { style: "unit", unit: "percent" },
    controller: zoom,
    onValueChange: (value, details) =>
      log(`Zoom ${value ?? "empty"}% (${details.reason})`),
  })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            zoom.decrement({ large: true })
          })}
        >
          Zoom Out
        </button>
        <button
          type="button"
          mix={on("click", () => {
            zoom.increment({ large: true })
          })}
        >
          Zoom In
        </button>
        <button
          type="button"
          mix={on("click", () => {
            zoom.setValue(100)
          })}
        >
          Actual Size
        </button>
        <button
          type="button"
          mix={on("click", () => {
            log(`Zoom is ${zoom.getValue()}%`)
          })}
        >
          Read
        </button>
        <button
          type="button"
          mix={on("click", () => {
            zoom.focus()
          })}
        >
          Focus
        </button>
      </div>{" "}
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Zoom</label>{" "}
          <div mix={input}>
            <div mix={input.group()}>
              <button aria-label="Decrease" mix={input.decrement()}>
                <Icon icon={Minus} />
              </button>
              <input mix={input.control()} />
              <button aria-label="Increase" mix={input.increment()}>
                <Icon icon={Plus} />
              </button>
            </div>
          </div>
        </field.Context>
      </div>
    </div>
  )
}

export { Example }
