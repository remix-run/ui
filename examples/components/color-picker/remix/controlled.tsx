import {
  createColorPickerController,
  createColorPicker,
} from "@ui-sdk/remix/color-picker"
import { useLog } from "../../../shared/remix/log"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const picker = createColorPickerController()
  let value = "#0ea5e9"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const colorPickerOptions = () =>
    ({
      value,
      onValueChange: (next) => setValue(next),
      onValueCommit: (next, details) =>
        log(`committed: ${next} (${details.reason})`),
      controller: picker,
    }) satisfies NonNullable<Parameters<typeof createColorPicker>[1]>
  const colorPicker = createColorPicker(handle, {
    ...colorPickerOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    colorPicker.instance.setOptions({
      ...colorPickerOptions(),
      id: colorPicker.instance.id,
    })
    handle.update()
  }
  return () => (
    <div>
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", () => {
            picker.setValue("#663399")
          })}
        >
          Use Purple
        </button>
      </div>
      <div aria-label="Theme color" mix={colorPicker.mix.root()}>
        <div mix={colorPicker.mix.area()}>
          <div mix={colorPicker.mix.areaThumb()} />
        </div>
        <div mix={colorPicker.mix.slider({ channel: "hue" })}>
          <div mix={colorPicker.mix.sliderThumb({ channel: "hue" })} />
        </div>
        <input aria-label="Hex" mix={colorPicker.mix.input()} />
      </div>
    </div>
  )
}

export { Example }
