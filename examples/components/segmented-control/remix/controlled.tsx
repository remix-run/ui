import { on, type Handle } from "@remix-run/component"
import {
  createSegmentedControl,
  createSegmentedControlController,
} from "@ui-sdk/remix/segmented-control"
import { useLog } from "../../../shared/remix/log"

const ranges = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createSegmentedControlController()
  let value: string | null = "week"
  const options = () => ({
    value,
    controller,
    onValueChange(next: string | null, details: { reason: string }) {
      value = next
      range.instance.setOptions({ ...options(), id: range.instance.id })
      log(`value: ${next} (${details.reason})`)
    },
  })
  const range = createSegmentedControl(handle, options())
  return () => (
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
      <div aria-label="Range" mix={range.mix.root()}>
        <span mix={range.mix.indicator()} />
        {ranges.map(({ value, label }) => (
          <button key={value} mix={range.mix.item(value)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export { Example }
