import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"

function Example(handle: Handle) {
  const yearField = createField(handle)
  const year = createSlider(handle, {
    defaultValue: 2010,
    min: 1990,
    max: 2030,
    step: 5,
    format: { useGrouping: false },
    onChange: () => handle.update(),
  })
  const opacityField = createField(handle)
  const opacity = createSlider(handle, {
    defaultValue: 0.5,
    min: 0,
    max: 1,
    step: 0.05,
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div mix={yearField.mix.root()}>
        <div mix={year.mix.root()}>
          <div data-slot="row">
            <label mix={yearField.mix.label()}>Year</label>
            <output mix={year.mix.value()}>{year.value.text}</output>
          </div>
          <div mix={year.mix.control()}>
            <div mix={year.mix.track()}>
              <div mix={year.mix.indicator()} />
              <div mix={year.mix.thumb({ index: 0, id: "0" })}>
                <input
                  mix={[
                    yearField.mix.control(),
                    year.mix.thumbInput({ index: 0, id: "0" }),
                  ]}
                />
              </div>
            </div>
          </div>
          <div data-slot="ticks" aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
        </div>
      </div>
      <div mix={opacityField.mix.root()}>
        <div mix={opacity.mix.root()}>
          <div data-slot="row">
            <label mix={opacityField.mix.label()}>Opacity</label>
            <output mix={opacity.mix.value()}>{opacity.value.text}</output>
          </div>
          <div mix={opacity.mix.control()}>
            <div mix={opacity.mix.track()}>
              <div mix={opacity.mix.indicator()} />
              <div mix={opacity.mix.thumb({ index: 0, id: "0" })}>
                <input
                  mix={[
                    opacityField.mix.control(),
                    opacity.mix.thumbInput({ index: 0, id: "0" }),
                  ]}
                />
              </div>
            </div>
          </div>
          <div data-slot="ticks" aria-hidden="true">
            {Array.from({ length: 21 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export { Example }
