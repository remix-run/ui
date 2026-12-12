import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <div mix={[field.mix.control(), slider.mix.root()]}>
        <div data-slot="row">
          <label mix={field.mix.label()}>Opening hours</label>
          <output mix={slider.mix.value()}>{slider.value.text}</output>
        </div>
        <div mix={slider.mix.control()}>
          <div mix={slider.mix.track()}>
            <div mix={slider.mix.indicator()} />
            {["Opens", "Closes"].map((label, index) => {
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
