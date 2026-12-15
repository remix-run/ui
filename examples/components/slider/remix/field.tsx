import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: 0.3,
    format: { style: "percent" },
    min: 0,
    max: 1,
    step: 0.01,
  })

  return () => {
    const thumb = slider.thumb({ index: 0 })
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Volume</label>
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
          <p mix={field.description()}>How loud notifications play.</p>
        </field.Context>
      </div>
    )
  }
}

export { Example }
