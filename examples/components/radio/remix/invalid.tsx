import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

import { useLog } from "../../../shared/remix/log"

const channels = [
  { value: "email", label: "Email only" },
  { value: "sms", label: "SMS only" },
  { value: "both", label: "Email and SMS" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { onPresent: () => handle.update() })
  const group = createRadioGroup(handle, {
    name: "updates",
    required: true,
    onPresent: () => handle.update(),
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
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Order updates</label>
        <p mix={field.mix.description()}>
          Choose how we tell you about your orders.
        </p>
        <div mix={[field.mix.control(), group.mix.group()]}>
          {channels.map(({ value, label }) => (
            <label data-slot="label" key={value}>
              <button mix={group.mix.root(value)}>
                {group.indicator(value).present && (
                  <span mix={group.mix.indicator(value)} />
                )}
              </button>
              {label}
            </label>
          ))}
          {channels.map(({ value }) => (
            <input key={value} mix={group.mix.input(value)} />
          ))}
        </div>
        {field.error(error).present && (
          <p mix={field.mix.error(error)}>Choose how to get order updates.</p>
        )}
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
