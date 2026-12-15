import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let value = [0.3, 0.7]

  const slider = createSlider(handle, {
    value,
    min: 0,
    max: 1,
    step: 0.1,
    onValueChange(next, details) {
      const range = next as number[]
      reset(range)
      log(`${range.join(" – ")} (${details.reason})`)
    },
  })
  function reset(next: number[]) {
    value = next
    handle.update()
  }
  return () => {
    slider.setOptions({ value })
    const minimumThumb = slider.thumb({ index: 0 })
    const maximumThumb = slider.thumb({ index: 1 })
    const readout = slider.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button type="button" mix={on("click", () => reset([0.3, 0.7]))}>
            Reset
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <div mix={slider}>
              <div data-slot="row">
                <label mix={field.label()}>Temperature</label>
                <output mix={readout}>{readout.state.text}</output>
              </div>
              <div mix={slider.control()}>
                <div mix={slider.track()}>
                  <div mix={slider.indicator()} />
                  <div mix={minimumThumb}>
                    <input
                      aria-label="Minimum temperature"
                      mix={minimumThumb.input()}
                    />
                  </div>
                  <div mix={maximumThumb}>
                    <input
                      aria-label="Maximum temperature"
                      mix={maximumThumb.input()}
                    />
                  </div>
                </div>
              </div>
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}
export { Example }
