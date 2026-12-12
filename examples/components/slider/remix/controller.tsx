import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider, createSliderController } from "@ui-sdk/remix/slider"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createSliderController<number>()
  const field = createField(handle)
  const volume = createSlider(handle, {
    defaultValue: 40,
    controller,
    onValueChange: (value, details) =>
      log(`Volume ${value} (${details.reason})`),
    onChange: () => handle.update(),
  })
  return () => (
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
      <div mix={field.mix.root()}>
        <div mix={volume.mix.root()}>
          <div data-slot="row">
            <label mix={field.mix.label()}>Volume</label>
            <output mix={volume.mix.value()}>{volume.value.text}</output>
          </div>
          <div mix={volume.mix.control()}>
            <div mix={volume.mix.track()}>
              <div mix={volume.mix.indicator()} />
              <div mix={volume.mix.thumb({ index: 0, id: "0" })}>
                <input
                  mix={[
                    field.mix.control(),
                    volume.mix.thumbInput({ index: 0, id: "0" }),
                  ]}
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
