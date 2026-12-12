import type { Handle } from "@remix-run/component"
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
      onChange: () => handle.update(),
    })
    return { label, field, slider }
  })
  return () => (
    <div data-slot="row">
      {controls.map(({ label, field, slider }) => (
        <div key={label} mix={field.mix.root()}>
          <div mix={slider.mix.root()}>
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
          <label mix={field.mix.label()}>{label}</label>
        </div>
      ))}
    </div>
  )
}
export { Example }
