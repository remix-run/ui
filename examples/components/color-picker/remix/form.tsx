import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const colorPicker = createColorPicker(handle, {
    name: "brand",
    defaultValue: "#f97316",
    onChange: () => handle.update(),
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Submitted brand=${new FormData(event.currentTarget).get("brand")}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Brand color</label>
        <div mix={colorPicker.mix.root()}>
          <div mix={colorPicker.mix.area()}>
            <div mix={colorPicker.mix.areaThumb()} />
          </div>
          <div data-slot="row">
            <div mix={colorPicker.mix.swatch()} />
            <div mix={colorPicker.mix.slider({ channel: "hue" })}>
              <div mix={colorPicker.mix.sliderThumb({ channel: "hue" })} />
            </div>
          </div>
          <input mix={colorPicker.mix.hiddenInput()} />
        </div>
      </div>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Save
        </button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
