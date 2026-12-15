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
    label: "Price",
    defaultValue: 19.99,
    step: 0.01,
    format: { style: "currency", currency: "USD" },
  },
  {
    label: "Discount",
    defaultValue: 0.15,
    step: 0.01,
    format: { style: "percent" },
  },
  {
    label: "Weight",
    defaultValue: 2.5,
    step: 0.1,
    format: { style: "unit", unit: "kilogram" },
  },
] satisfies {
  label: string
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
