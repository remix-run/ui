import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"

const channels = [
  { label: "Bass", value: 50 },
  { label: "Treble", value: 25 },
]

function Example(handle: Handle) {
  const controls = channels.map(({ label, value }) => {
    const field = createField(handle)
    const slider = createSlider(handle, {
      orientation: "vertical",
      defaultValue: value,
    })
    return { label, field, slider }
  })
  return () => (
    <div data-slot="row">
      {controls.map(({ label, field, slider }) => {
        const thumb = slider.thumb({ index: 0 })
        return (
          <div key={label} mix={field}>
            <field.Context>
              <div mix={slider}>
                <div mix={slider.control()}>
                  <div mix={slider.track()}>
                    <div mix={slider.indicator()} />
                    <div mix={thumb}>
                      <input mix={thumb.input()} />
                    </div>
                  </div>
                </div>
              </div>
              <label mix={field.label()}>{label}</label>
            </field.Context>
          </div>
        )
      })}
    </div>
  )
}
export { Example }
