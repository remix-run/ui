import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"

const sliders = [
  {
    label: "Budget",
    defaultValue: 40,
    max: 100,
    step: 1,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
  },
  {
    label: "Opacity",
    defaultValue: 0.6,
    max: 1,
    step: 0.01,
    format: { style: "percent" },
  },
  {
    label: "Weight",
    defaultValue: 20,
    max: 50,
    step: 0.5,
    format: { style: "unit", unit: "kilogram" },
  },
  {
    label: "Duration",
    defaultValue: 90,
    max: 600,
    step: 15,
    format: (seconds: number) =>
      `${Math.floor(seconds / 60)} min ${seconds % 60} s`,
  },
  {
    label: "Preis",
    defaultValue: 40,
    max: 100,
    step: 1,
    format: { style: "currency", currency: "EUR" },
    locale: "de-DE",
  },
] satisfies {
  label: string
  defaultValue: number
  max: number
  step: number
  format: Intl.NumberFormatOptions | ((value: number) => string)
  locale?: string
}[]

function Example(handle: Handle) {
  const controls = sliders.map(({ label, ...options }) => {
    const field = createField(handle)
    const slider = createSlider(handle, options)
    return { label, field, slider }
  })
  return () => (
    <div data-slot="stack">
      {controls.map(({ label, field, slider }) => {
        const minimumThumb = slider.thumb({ index: 0 })
        const value = slider.value()
        return (
          <div key={label} mix={field}>
            <field.Context>
              <div mix={slider}>
                <div data-slot="row">
                  <label mix={field.label()}>{label}</label>
                  <output mix={value}>{value.state.text}</output>
                </div>
                <div mix={slider.control()}>
                  <div mix={slider.track()}>
                    <div mix={slider.indicator()} />
                    <div mix={minimumThumb}>
                      <input mix={minimumThumb.input()} />
                    </div>
                  </div>
                </div>
              </div>
            </field.Context>
          </div>
        )
      })}
    </div>
  )
}
export { Example }
