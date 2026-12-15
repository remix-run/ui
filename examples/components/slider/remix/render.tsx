import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: 60,
  })

  return () => {
    const thumb = slider.thumb({ index: 0 })
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Brightness</label>
              <output mix={value}>{`${value.state.text}%`}</output>
            </div>
            <div mix={slider.control()}>
              <div mix={slider.track()}>
                <div mix={slider.indicator()} />
                <span mix={thumb}>
                  <span data-slot="output">{thumb.state.thumbValue}</span>
                  <input mix={thumb.input()} />
                </span>
              </div>
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
