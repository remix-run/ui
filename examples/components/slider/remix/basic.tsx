import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: 75,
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
        </field.Context>
      </div>
    )
  }
}

export { Example }
