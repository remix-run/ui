import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import {
  createCheckboxGroup,
  createCheckbox,
  createCheckboxGroupController,
} from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, on, type Handle } from "remix/component"

type Day = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun"
const days: {
  value: Day
  label: string
}[] = [
  { value: "mon", label: "Monday" },
  { value: "tue", label: "Tuesday" },
  { value: "wed", label: "Wednesday" },
  { value: "thu", label: "Thursday" },
  { value: "fri", label: "Friday" },
  { value: "sat", label: "Saturday" },
  { value: "sun", label: "Sunday" },
]
const weekdays: Day[] = ["mon", "tue", "wed", "thu", "fri"]
function CheckboxOption(
  handle: Handle<{ value: string; children?: RemixNode }>
) {
  const checkbox = createCheckbox(handle, { value: handle.props.value })
  return () => (
    <>
      <button mix={checkbox}>
        <span mix={checkbox.indicator()}>{handle.props.children}</span>
      </button>
      <checkbox.FormInput />
    </>
  )
}
function Example(handle: Handle) {
  const log = getLog(handle)
  const schedule = createCheckboxGroupController()
  let value: string[] = ["mon", "tue"]
  function setValue(next: typeof value) {
    value = next
    handle.update()
  }

  const group = createCheckboxGroup(handle, {
    value,
    onValueChange: (next, details) => {
      setValue(next)
      const names = days
        .filter((day) => next.includes(day.value))
        .map((day) => day.label)
      log(`${names.join(", ") || "No days"} (${details.reason})`)
    },
    controller: schedule,
  })
  return () => {
    group.setOptions({ value })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              schedule.setValue(weekdays)
            })}
          >
            Select Weekdays
          </button>
          <button
            type="button"
            mix={on("click", () => {
              schedule.setValue([])
            })}
          >
            Clear
          </button>
        </div>
        <h3 id="controlled-days">Working days</h3>
        <div aria-labelledby="controlled-days" mix={group.group()}>
          <group.Context>
            {days.map((day) => (
              <label data-slot="label" key={day.value}>
                <CheckboxOption value={day.value}>
                  <Icon icon={Check} />
                </CheckboxOption>
                {day.label}
              </label>
            ))}
          </group.Context>
        </div>
      </div>
    )
  }
}

export { Example }
