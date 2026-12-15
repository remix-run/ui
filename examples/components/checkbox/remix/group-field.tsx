import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, on, type Handle } from "remix/component"

const channels = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push notifications" },
]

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
  const field = createField(handle, { name: "notifications" })
  const group = createCheckboxGroup(handle, {
    name: "notifications",
    required: true,
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        log(`Saved ${entries.join("&")}`)
      })}
    >
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Notifications</label>
          <p mix={field.description()}>
            Choose how we tell you about your orders.
          </p>
          <div mix={group.group()}>
            <group.Context>
              {channels.map((channel) => (
                <label data-slot="label" key={channel.value}>
                  <CheckboxOption value={channel.value}>
                    <Icon icon={Check} />
                  </CheckboxOption>
                  {channel.label}
                </label>
              ))}
            </group.Context>
            <group.FormInput />
          </div>
          <div>
            <div mix={field.error()}>
              Choose at least one way to be notified.
            </div>
          </div>
        </field.Context>
      </div>
      <button type="submit">Save</button>
    </form>
  )
}

export { Example }
