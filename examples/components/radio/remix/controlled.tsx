import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createRadioGroup,
  createRadioGroupController,
} from "@ui-sdk/remix/radio"

import { getLog } from "../../../shared/remix/log"

type Plan = "starter" | "pro" | "team"

const plans: { value: Plan; label: string }[] = [
  { value: "starter", label: "Starter" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const controller = createRadioGroupController()
  let value: string | null = "pro"

  const group = createRadioGroup(handle, {
    value,
    controller,
    onValueChange(next, details) {
      value = next
      handle.update()
      log(
        `${plans.find((plan) => plan.value === next)?.label ?? "None"} (${details.reason})`
      )
    },
  })

  return () => {
    group.setOptions({ value })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue("team")
            })}
          >
            Choose Team
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Plan</label>

            <div mix={group.group()}>
              <group.Context>
                {plans.map(({ value, label }) => {
                  return (
                    <label data-slot="label" key={value}>
                      <button mix={group.root(value)}>
                        <span mix={group.indicator(value)} />
                      </button>
                      {label}
                    </label>
                  )
                })}
              </group.Context>
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
