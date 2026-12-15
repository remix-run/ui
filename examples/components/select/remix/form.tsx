import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect, type SelectSharedOptions } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"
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
    options: SelectSharedOptions<string> & {
      multiple?: boolean
      defaultValue?: string | string[] | null
    }
  }>
) {
  const field = createField(handle)
  const select = createSelect(handle, {
    ...handle.props.options,
    items: handle.props.choices,
  })
  return () => {
    const { label, choices, options } = handle.props
    select.setOptions({
      ...options,
      items: choices,
    })
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || options.placeholder}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {choices.map((item) => {
              const option = select.item({
                value: item.value,
                label: item.label,
              })
              return (
                <div key={item.value} mix={option}>
                  {item.label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
          <select.FormInput />
        </field.Context>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const log = getLog(handle)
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
