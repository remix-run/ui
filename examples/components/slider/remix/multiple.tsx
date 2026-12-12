import type { Handle } from "@remix-run/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: [10, 20, 70],
    step: 10,
    format: { style: "unit", unit: "percent" },
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <div mix={[field.mix.control(), slider.mix.root()]}>
        <div data-slot="row">
          <label mix={field.mix.label()}>Alert thresholds</label>
          <output mix={slider.mix.value()}>{slider.value.text}</output>
        </div>
        <div mix={slider.mix.control()}>
          <div mix={slider.mix.track()}>
            <div mix={slider.mix.indicator()} />
            {["Low", "Medium", "High"].map((label, index) => {
              const thumb = { index, id: String(index) }
              return (
                <div key={label} mix={slider.mix.thumb(thumb)}>
                  <input
                    aria-label={label}
                    mix={slider.mix.thumbInput(thumb)}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
