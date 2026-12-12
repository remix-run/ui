import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider } from "@ui-sdk/remix/slider"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const options = {
    value: [0.3, 0.7],
    min: 0,
    max: 1,
    step: 0.1,
    onValueChange(next: number | number[], details: { reason: string }) {
      reset(next as number[])
      log(`${(next as number[]).join(" – ")} (${details.reason})`)
    },
    onChange: () => handle.update(),
  }
  const slider = createSlider(handle, options)
  function reset(value: number[]) {
    slider.instance.setOptions({ ...options, id: slider.instance.id, value })
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" mix={on("click", () => reset([0.3, 0.7]))}>
          Reset
        </button>
      </div>
      <div mix={field.mix.root()}>
        <div mix={[field.mix.control(), slider.mix.root()]}>
          <div data-slot="row">
            <label mix={field.mix.label()}>Temperature</label>
            <output mix={slider.mix.value()}>{slider.value.text}</output>
          </div>
          <div mix={slider.mix.control()}>
            <div mix={slider.mix.track()}>
              <div mix={slider.mix.indicator()} />
              <div mix={slider.mix.thumb({ index: 0, id: "0" })}>
                <input
                  aria-label="Minimum temperature"
                  mix={slider.mix.thumbInput({ index: 0, id: "0" })}
                />
              </div>
              <div mix={slider.mix.thumb({ index: 1, id: "1" })}>
                <input
                  aria-label="Maximum temperature"
                  mix={slider.mix.thumbInput({ index: 1, id: "1" })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export { Example }
