import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: 100,
    min: 25,
    max: 400,
    largeStep: 25,
    format: { style: "unit", unit: "percent" },
  })

  return () => {
    const thumb = slider.thumb({ index: 0 })
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Zoom</label>
              <output mix={value}>{value.state.text}</output>
            </div>
            <div mix={slider.control()}>
              <div mix={slider.track()}>
                <div mix={slider.indicator()} />
                <div mix={thumb}>
                  <input mix={thumb.input()} />
                </div>
              </div>
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
