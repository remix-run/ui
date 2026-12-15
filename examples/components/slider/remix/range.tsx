import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: [25, 50],
    step: 5,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
  })

  return () => {
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Price</label>
              <output mix={value}>{value.state.text}</output>
            </div>
            <div mix={slider.control()}>
              <div mix={slider.track()}>
                <div mix={slider.indicator()} />
                {["Minimum price", "Maximum price"].map((label, index) => {
                  const thumb = slider.thumb({ index })
                  return (
                    <div key={label} mix={thumb}>
                      <input aria-label={label} mix={thumb.input()} />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
