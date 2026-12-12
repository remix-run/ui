import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createRadioGroup,
  createRadioGroupController,
} from "@ui-sdk/remix/radio"

import { useLog } from "../../../shared/remix/log"

type Plan = "starter" | "pro" | "team"

const plans: { value: Plan; label: string }[] = [
  { value: "starter", label: "Starter" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const controller = createRadioGroupController()
  const options = {
    value: "pro" as string | null,
    controller,
    onValueChange(next: string | null, details: { reason: string }) {
      group.instance.setOptions({
        ...options,
        id: group.instance.id,
        value: next,
      })
      log(
        `${plans.find((plan) => plan.value === next)?.label ?? "None"} (${details.reason})`
      )
    },
  }
  const group = createRadioGroup(handle, {
    ...options,
    onPresent: () => handle.update(),
  })

  return () => (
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
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Plan</label>

        <div mix={[field.mix.control(), group.mix.group()]}>
          {plans.map(({ value, label }) => (
            <label data-slot="label" key={value}>
              <button mix={group.mix.root(value)}>
                {group.indicator(value).present && (
                  <span mix={group.mix.indicator(value)} />
                )}
              </button>
              {label}
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
