import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const picker = createColorPicker(handle, {
    defaultValue: "#0ea5e9",
    disabled: true,
  })
  const area = picker.area()
  const hue = picker.slider({ channel: "hue" })
  return () => (
    <div aria-label="Brand color" mix={picker}>
      <div mix={area}>
        <div mix={area.thumb()} />
      </div>
      <div mix={hue}>
        <div mix={hue.thumb()} />
      </div>
      <input aria-label="Hex" mix={picker.input()} />
    </div>
  )
}

export { Example }
