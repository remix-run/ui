import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider, createSliderController } from "@ui-sdk/remix/slider"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createSliderController<number>()
  const field = createField(handle)
  const volume = createSlider(handle, {
    defaultValue: 40,
    controller,
    onValueChange: (value, details) =>
      log(`Volume ${value} (${details.reason})`),
  })
  return () => {
    const thumb = volume.thumb({ index: 0 })
    const value = volume.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue(0)
            })}
          >
            Mute
          </button>
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue(controller.getValue() + 10)
            })}
          >
            Louder
          </button>
          <button
            type="button"
            mix={on("click", () => log(`Volume is ${controller.getValue()}`))}
          >
            Read
          </button>
          <button
            type="button"
            mix={on("click", () => {
              controller.focus()
            })}
          >
            Focus
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <div mix={volume}>
              <div data-slot="row">
                <label mix={field.label()}>Volume</label>
                <output mix={value}>{value.state.text}</output>
              </div>
              <div mix={volume.control()}>
                <div mix={volume.track()}>
                  <div mix={volume.indicator()} />
                  <div mix={thumb}>
                    <input mix={thumb.input()} />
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
