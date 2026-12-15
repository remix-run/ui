import type { Handle } from "remix/component"
import { createMeter, type MeterOptions } from "@ui-sdk/remix/meter"

const meters = [
  {
    label: "Storage",
    value: 120,
    max: 250,
    format: { style: "unit", unit: "gigabyte" },
  },
  {
    label: "Budget",
    value: 1840,
    max: 2500,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
  },
  {
    label: "Seats",
    value: 18,
    max: 25,
    format: (seats: number) => `${seats} of 25 seats`,
  },
  { label: "Auslastung", value: 40, locale: "de-DE" },
] satisfies {
  label: string
  value: number
  max?: number
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  locale?: string
}[]

function Meter(handle: Handle<MeterOptions & { label: string }>) {
  const { label: _label, ...initial } = handle.props
  const meter = createMeter(handle, initial)
  return () => {
    const { label, ...options } = handle.props
    meter.setOptions(options)
    const value = meter.value()
    return (
      <div mix={meter}>
        <span mix={meter.label()}>{label}</span>
        <span mix={value}>{value.state.text}</span>
        <div mix={meter.track()}>
          <div mix={meter.indicator()} />
        </div>
      </div>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="stack">
      {meters.map((options) => (
        <Meter key={options.label} {...options} />
      ))}
    </div>
  )
}

export { Example }
