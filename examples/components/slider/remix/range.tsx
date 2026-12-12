import type { Handle } from "@remix-run/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  const field = createField(handle)
  const slider = createSlider(handle, {
    defaultValue: [25, 50],
    step: 5,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <div mix={[field.mix.control(), slider.mix.root()]}>
        <div data-slot="row">
          <label mix={field.mix.label()}>Price</label>
          <output mix={slider.mix.value()}>{slider.value.text}</output>
        </div>
        <div mix={slider.mix.control()}>
          <div mix={slider.mix.track()}>
            <div mix={slider.mix.indicator()} />
            {["Minimum price", "Maximum price"].map((label, index) => {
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
