import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const countries = [
  { value: "ca", label: "Canada" },
  { value: "dk", label: "Denmark" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "jp", label: "Japan" },
  { value: "es", label: "Spain" },
]

const fields = [
  { label: "Billing country", disabled: true },
  { label: "Shipping from", readOnly: true },
  { label: "Shipping to" },
]

function Picker(
  handle: Handle<{ label: string; disabled?: boolean; readOnly?: boolean }>
) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: countries,
    defaultValue: handle.props.disabled || handle.props.readOnly ? "fr" : null,
    placeholder: "Select a country",
    disabled: handle.props.disabled,
    readOnly: handle.props.readOnly,
  })
  return () => {
    const { label, disabled, readOnly } = handle.props
    select.setOptions({ disabled, readOnly })
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || "Select a country"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {countries.map((item) => {
              const option = select.item({
                value: item.value,
                label: item.label,
                disabled: item.value === "dk",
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
        </field.Context>
      </div>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="stack">
      {fields.map((field) => (
        <Picker key={field.label} {...field} />
      ))}
    </div>
  )
}
export { Example }
