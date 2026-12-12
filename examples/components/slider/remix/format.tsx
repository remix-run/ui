import type { Handle } from "@remix-run/component"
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
    const slider = createSlider(handle, {
      ...options,
      onChange: () => handle.update(),
    })
    return { label, field, slider }
  })
  return () => (
    <div data-slot="stack">
      {controls.map(({ label, field, slider }) => (
        <div key={label} mix={field.mix.root()}>
          <div mix={slider.mix.root()}>
            <div data-slot="row">
              <label mix={field.mix.label()}>{label}</label>
              <output mix={slider.mix.value()}>{slider.value.text}</output>
            </div>
            <div mix={slider.mix.control()}>
              <div mix={slider.mix.track()}>
                <div mix={slider.mix.indicator()} />
                <div mix={slider.mix.thumb({ index: 0, id: "0" })}>
                  <input
                    mix={[
                      field.mix.control(),
                      slider.mix.thumbInput({ index: 0, id: "0" }),
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
export { Example }
