import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect, type SelectOptions } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"
const countries = [
  { value: "au", label: "Australia" },
  { value: "br", label: "Brazil" },
  { value: "ca", label: "Canada" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "jp", label: "Japan" },
  { value: "es", label: "Spain" },
  { value: "se", label: "Sweden" },
]

const topics = ["Design", "Engineering", "Marketing", "Research", "Sales"]

const frequencies = ["Daily", "Weekly", "Monthly"]

function Picker(
  handle: Handle<{
    label: string
    choices: { value: string; label: string }[]
    options: SelectOptions
  }>
) {
  const { label, choices, options } = handle.props
  const field = createField(handle)
  const select = createSelect(handle, {
    ...options,
    items: choices,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || options.placeholder}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {choices.map((item) => (
            <div
              key={item.value}
              mix={select.mix.item({ value: item.value, label: item.label })}
            >
              {item.label}
              {select.itemIndicator({
                id: item.value,
                item: item.value,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: item.value,
                    item: item.value,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {select.formInput.present && (
        <>
          <textarea mix={select.mix.formInput()} />
          {select.state.multiple &&
            (select.api.internal.serialized() as string[]).map((key) => (
              <input key={key} mix={select.mix.valueInput(key, { id: key })} />
            ))}
        </>
      )}
    </div>
  )
}

function Example(handle: Handle) {
  const log = useLog(handle)
  return () => (
    <div data-slot="stack">
      <form
        id="select-newsletter"
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          const entries = [...new FormData(event.currentTarget)].map(
            ([name, value]) => `${name}=${value}`
          )
          log(`Submitted ${entries.join("&")}`)
        })}
      >
        <Picker
          label="Country"
          choices={countries}
          options={{
            name: "country",
            autoComplete: "country",
            required: true,
            placeholder: "Select a country",
          }}
        />
        <Picker
          label="Topics"
          choices={topics.map((value) => ({ value, label: value }))}
          options={{ name: "topics", multiple: true, defaultValue: ["Design"] }}
        />
      </form>
      <Picker
        label="Frequency"
        choices={frequencies.map((value) => ({ value, label: value }))}
        options={{
          name: "frequency",
          form: "select-newsletter",
          defaultValue: "Weekly",
        }}
      />
      <div data-slot="row">
        <button type="submit" form="select-newsletter" data-variant="solid">
          Save
        </button>
        <button type="reset" form="select-newsletter">
          Reset
        </button>
      </div>
    </div>
  )
}
export { Example }
