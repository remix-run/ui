import type { Handle } from "@remix-run/component"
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
  const { label, disabled, readOnly } = handle.props
  const field = createField(handle)
  const select = createSelect(handle, {
    items: countries,
    defaultValue: disabled || readOnly ? "fr" : null,
    placeholder: "Select a country",
    disabled,
    readOnly,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Select a country"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {countries.map((item) => (
            <div
              key={item.value}
              mix={select.mix.item({
                value: item.value,
                label: item.label,
                disabled: item.value === "dk",
              })}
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
    </div>
  )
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
