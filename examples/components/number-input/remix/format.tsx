import type { Handle } from "@remix-run/component"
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
  const { label, ...options } = handle.props
  const field = createField(handle)
  const amount = createNumberInput(handle, { ...options, min: 0 })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
      <div mix={amount.mix.root()}>
        <div mix={amount.mix.group()}>
          <button aria-label="Decrease" mix={amount.mix.decrement()}>
            <Icon icon={Minus} />
          </button>
          <input mix={[field.mix.control(), amount.mix.control()]} />
          <button aria-label="Increase" mix={amount.mix.increment()}>
            <Icon icon={Plus} />
          </button>
        </div>
      </div>
    </div>
  )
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
