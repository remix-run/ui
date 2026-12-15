import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: [10, 20, 70],
    step: 10,
    format: { style: "unit", unit: "percent" },
  })

  return () => {
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Alert thresholds</label>
              <output mix={value}>{value.state.text}</output>
            </div>
            <div mix={slider.control()}>
              <div mix={slider.track()}>
                <div mix={slider.indicator()} />
                {["Low", "Medium", "High"].map((label, index) => {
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
