import type { Handle } from "@remix-run/component"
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
  const { label, ...options } = handle.props
  const meter = createMeter(handle, {
    ...options,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={meter.mix.root()}>
      <span mix={meter.mix.label()}>{label}</span>
      <span mix={meter.mix.value()}>{meter.value.text}</span>
      <div mix={meter.mix.track()}>
        <div mix={meter.mix.indicator()} />
      </div>
    </div>
  )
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
