import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  const thumb = { index: 0, id: "0" }

  return () => (
    <div mix={field.mix.root()}>
      <div mix={slider.mix.root()}>
        <div data-slot="row">
          <label mix={field.mix.label()}>Volume</label>
          <output mix={slider.mix.value()}>{slider.value.text}</output>
        </div>
        <div mix={slider.mix.control()}>
          <div mix={slider.mix.track()}>
            <div mix={slider.mix.indicator()} />
            <div mix={slider.mix.thumb(thumb)}>
              <input
                mix={[field.mix.control(), slider.mix.thumbInput(thumb)]}
              />
            </div>
          </div>
        </div>
      </div>
      <p mix={field.mix.description()}>How loud notifications play.</p>
    </div>
  )
}

export { Example }
