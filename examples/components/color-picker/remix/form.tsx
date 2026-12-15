import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const picker = createColorPicker(handle, {
    name: "brand",
    defaultValue: "#f97316",
  })
  const area = picker.area()
  const hue = picker.slider({ channel: "hue" })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Submitted brand=${new FormData(event.currentTarget).get("brand")}`)
      })}
    >
      <div mix={field}>
        <label mix={field.label()}>Brand color</label>
        <div mix={picker}>
          <div mix={area}>
            <div mix={area.thumb()} />
          </div>
          <div data-slot="row">
            <div mix={picker.swatch()} />
            <div mix={hue}>
              <div mix={hue.thumb()} />
            </div>
          </div>
          <picker.FormInput />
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
