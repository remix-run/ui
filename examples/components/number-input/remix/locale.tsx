import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createNumberInput,
  type NumberInputOptions,
} from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const fields = [
  {
    label: "Preis",
    locale: "de-DE",
    defaultValue: 1234.5,
    step: 0.01,
    format: { style: "currency", currency: "EUR" },
  },
  {
    label: "Budget",
    locale: "en-IN",
    defaultValue: 1234567,
    step: 1000,
    format: { style: "currency", currency: "INR", maximumFractionDigits: 0 },
  },
] satisfies {
  label: string
  locale: string
  defaultValue: number
  step: number
  format: Intl.NumberFormatOptions
}[]

function NumberField(handle: Handle<NumberInputOptions & { label: string }>) {
  const { label: _label, ...initial } = handle.props
  const field = createField(handle)
  const amount = createNumberInput(handle, { ...initial, min: 0 })

  return () => {
    const { label, ...options } = handle.props
    amount.setOptions({ ...options, min: 0 })
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <div mix={amount}>
            <div mix={amount.group()}>
              <button aria-label="Decrease" mix={amount.decrement()}>
                <Icon icon={Minus} />
              </button>
              <input mix={amount.control()} />
              <button aria-label="Increase" mix={amount.increment()}>
                <Icon icon={Plus} />
              </button>
            </div>
          </div>
          <p mix={field.description()}>Formatted for {options.locale}.</p>
        </field.Context>
      </div>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="stack">
      {fields.map((field) => (
        <NumberField key={field.label} {...field} />
      ))}
    </div>
  )
}

export { Example }
