import type { Handle } from "remix/component"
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
  })
  const opacityField = createField(handle)
  const opacity = createSlider(handle, {
    defaultValue: 0.5,
    min: 0,
    max: 1,
    step: 0.05,
  })
  return () => {
    const yearThumb = year.thumb({ index: 0 })
    const opacityThumb = opacity.thumb({ index: 0 })
    const yearValue = year.value()
    const opacityValue = opacity.value()
    return (
      <div data-slot="stack">
        <div mix={yearField}>
          <yearField.Context>
            <div mix={year}>
              <div data-slot="row">
                <label mix={yearField.label()}>Year</label>
                <output mix={yearValue}>{yearValue.state.text}</output>
              </div>
              <div mix={year.control()}>
                <div mix={year.track()}>
                  <div mix={year.indicator()} />
                  <div mix={yearThumb}>
                    <input mix={yearThumb.input()} />
                  </div>
                </div>
              </div>
              <div data-slot="ticks" aria-hidden="true">
                {Array.from({ length: 9 }, (_, index) => (
                  <span key={index} />
                ))}
              </div>
            </div>
          </yearField.Context>
        </div>
        <div mix={opacityField}>
          <opacityField.Context>
            <div mix={opacity}>
              <div data-slot="row">
                <label mix={opacityField.label()}>Opacity</label>
                <output mix={opacityValue}>{opacityValue.state.text}</output>
              </div>
              <div mix={opacity.control()}>
                <div mix={opacity.track()}>
                  <div mix={opacity.indicator()} />
                  <div mix={opacityThumb}>
                    <input mix={opacityThumb.input()} />
                  </div>
                </div>
              </div>
              <div data-slot="ticks" aria-hidden="true">
                {Array.from({ length: 21 }, (_, index) => (
                  <span key={index} />
                ))}
              </div>
            </div>
          </opacityField.Context>
        </div>
      </div>
    )
  }
}
export { Example }
