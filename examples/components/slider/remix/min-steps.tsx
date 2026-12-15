import type { Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

const time = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: [540, 1020],
    min: 0,
    max: 1440,
    step: 15,
    minStepsBetweenThumbs: 16,
    format: time,
  })

  return () => {
    const value = slider.value()
    return (
      <div mix={field}>
        <field.Context>
          <div mix={slider}>
            <div data-slot="row">
              <label mix={field.label()}>Opening hours</label>
              <output mix={value}>{value.state.text}</output>
            </div>
            <div mix={slider.control()}>
              <div mix={slider.track()}>
                <div mix={slider.indicator()} />
                {["Opens", "Closes"].map((label, index) => {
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
