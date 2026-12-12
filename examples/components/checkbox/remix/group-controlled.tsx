import { createCheckboxGroupController } from "@ui-sdk/core/checkbox"
import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, on, type Handle } from "@remix-run/component"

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
  handle: Handle<{
    options: NonNullable<Parameters<typeof createCheckbox>[1]>
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    ...handle.props.options,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={checkbox.mix.root()}>
        {checkbox.indicator.present && (
          <span mix={checkbox.mix.indicator()}>{handle.props.children}</span>
        )}
      </button>
      {checkbox.input.present && <input mix={checkbox.mix.input()} />}
    </>
  )
}
function Example(handle: Handle) {
  const log = useLog(handle)
  const schedule = createCheckboxGroupController()
  let value: string[] = ["mon", "tue"]
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const checkboxGroupOptions = () =>
    ({
      value,
      onValueChange: (next, details) => {
        setValue(next)
        const names = days
          .filter((day) => next.includes(day.value))
          .map((day) => day.label)
        log(`${names.join(", ") || "No days"} (${details.reason})`)
      },
      controller: schedule,
    }) satisfies NonNullable<Parameters<typeof createCheckboxGroup>[1]>
  const checkboxGroup = createCheckboxGroup(handle, {
    ...checkboxGroupOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    checkboxGroup.instance.setOptions({
      ...checkboxGroupOptions(),
      id: checkboxGroup.instance.id,
    })
    handle.update()
  }
  return () => (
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
      <div aria-labelledby="controlled-days" mix={checkboxGroup.mix.group()}>
        {days.map((day) => (
          <label data-slot="label" key={day.value}>
            <CheckboxOption
              options={{ group: () => checkboxGroup.api, value: day.value }}
            >
              <Icon icon={Check} />
            </CheckboxOption>
            {day.label}
          </label>
        ))}
      </div>
    </div>
  )
}

export { Example }
