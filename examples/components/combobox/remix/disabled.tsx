import type { Handle } from "@remix-run/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const countries = [
  { value: "ar", label: "Argentina" },
  { value: "au", label: "Australia" },
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "br", label: "Brazil" },
  { value: "ca", label: "Canada" },
  { value: "cl", label: "Chile" },
  { value: "dk", label: "Denmark" },
  { value: "fi", label: "Finland" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece" },
  { value: "jp", label: "Japan" },
  { value: "nl", label: "Netherlands" },
  { value: "es", label: "Spain" },
  { value: "se", label: "Sweden" },
  { value: "ch", label: "Switzerland" },
]

const countryLabel = (value: string) =>
  countries.find((country) => country.value === value)?.label ?? value

function Country(
  handle: Handle<{ variant: "disabled" | "readOnly" | "item" }>
) {
  const { variant } = handle.props
  const field = createCombobox(handle, {
    defaultValue: variant === "item" ? null : "fr",
    itemToLabel: countryLabel,
    disabled: variant === "disabled",
    readOnly: variant === "readOnly",
    onChange: () => handle.update(),
  })

  return () => (
    <>
      <div data-slot="stack">
        <label mix={field.mix.label()}>
          {variant === "disabled"
            ? "Billing country"
            : variant === "readOnly"
              ? "Shipping from"
              : "Shipping to"}
        </label>
        <div data-slot="row">
          <input placeholder="Search countries…" mix={field.mix.input()} />
          <button aria-label="Show countries" mix={field.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {field.content.present && (
        <div mix={field.mix.content()}>
          <div mix={field.mix.empty()}>No countries found.</div>
          <div mix={field.mix.list()}>
            {countries.map(({ value, label }) => (
              <div
                key={value}
                mix={field.mix.item(value, { label, disabled: value === "dk" })}
              >
                {label}
                {field.itemIndicator({ item: value }).present && (
                  <span mix={field.mix.itemIndicator({ item: value })}>
                    <Icon icon={Check} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

function Example() {
  return () => (
    <div data-slot="stack">
      <Country variant="disabled" />
      <Country variant="readOnly" />
      <Country variant="item" />
    </div>
  )
}

export { Example }
