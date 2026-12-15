import {
  createColorPickerController,
  createColorPicker,
} from "@ui-sdk/remix/color-picker"
import { getLog } from "../../../shared/remix/log"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const picker = createColorPickerController()
  let value = "#0ea5e9"
  function setValue(next: typeof value) {
    value = next
    handle.update()
  }

  const colorPicker = createColorPicker(handle, {
    value,
    onValueChange: setValue,
    onValueCommit: (next, details) =>
      log(`committed: ${next} (${details.reason})`),
    controller: picker,
  })
  const area = colorPicker.area()
  const hue = colorPicker.slider({ channel: "hue" })
  return () => {
    colorPicker.setOptions({ value })
    return (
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
        <div aria-label="Theme color" mix={colorPicker}>
          <div mix={area}>
            <div mix={area.thumb()} />
          </div>
          <div mix={hue}>
            <div mix={hue.thumb()} />
          </div>
          <input aria-label="Hex" mix={colorPicker.input()} />
        </div>
      </div>
    )
  }
}

export { Example }
