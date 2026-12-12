import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, on, type Handle } from "@remix-run/component"

const channels = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push notifications" },
]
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
  const field = createField(handle, { onChange: () => handle.update() })
  const checkboxGroup = createCheckboxGroup(handle, {
    name: "notifications",
    required: true,
    onChange: () => handle.update(),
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
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Notifications</label>
        <p mix={field.mix.description()}>
          Choose how we tell you about your orders.
        </p>
        <div mix={[field.mix.control(), checkboxGroup.mix.group()]}>
          {channels.map((channel) => (
            <label data-slot="label" key={channel.value}>
              <CheckboxOption
                options={{
                  group: () => checkboxGroup.api,
                  value: channel.value,
                }}
              >
                <Icon icon={Check} />
              </CheckboxOption>
              {channel.label}
            </label>
          ))}
          {checkboxGroup.groupInput.present && (
            <input mix={checkboxGroup.mix.groupInput()} />
          )}
        </div>
        <div>
          {field.error().present ? (
            <div mix={field.mix.error()}>
              Choose at least one way to be notified.
            </div>
          ) : null}
        </div>
      </div>
      <button type="submit">Save</button>
    </form>
  )
}

export { Example }
