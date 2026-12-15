import { on, type Handle } from "remix/component"
import {
  createSegmentedControl,
  createSegmentedControlController,
} from "@ui-sdk/remix/segmented-control"
import { getLog } from "../../../shared/remix/log"

const ranges = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createSegmentedControlController()
  let value: string | null = "week"

  const range = createSegmentedControl(handle, {
    value,
    controller,
    onValueChange(next, details) {
      value = next
      handle.update()
      log(`value: ${next} (${details.reason})`)
    },
  })
  return () => {
    range.setOptions({ value })
    return (
      <div>
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue("month")
            })}
          >
            Show Month
          </button>
        </div>
        <div aria-label="Range" mix={range}>
          <span mix={range.indicator()} />
          {ranges.map(({ value, label }) => (
            <button key={value} mix={range.item(value)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    )
  }
}

export { Example }
