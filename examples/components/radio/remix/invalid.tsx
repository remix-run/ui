import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

import { getLog } from "../../../shared/remix/log"

const channels = [
  { value: "email", label: "Email only" },
  { value: "sms", label: "SMS only" },
  { value: "both", label: "Email and SMS" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    name: "updates",
    required: true,
  })
  const error = { match: "valueMissing" as const }

  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Saved updates=${new FormData(event.currentTarget).get("updates")}`)
      })}
    >
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Order updates</label>
          <p mix={field.description()}>
            Choose how we tell you about your orders.
          </p>
          <div mix={group.group()}>
            <group.Context>
              {channels.map(({ value, label }) => {
                return (
                  <label data-slot="label" key={value}>
                    <button mix={group.root(value)}>
                      <span mix={group.indicator(value)} />
                    </button>
                    {label}
                  </label>
                )
              })}
              <group.FormInput values={channels} />
            </group.Context>
          </div>
          <p mix={field.error(error)}>Choose how to get order updates.</p>
        </field.Context>
      </div>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Save
        </button>
      </div>
    </form>
  )
}

export { Example }
