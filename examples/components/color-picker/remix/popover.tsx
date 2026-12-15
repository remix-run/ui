import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { createPopover } from "@ui-sdk/remix/popover"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const picker = createColorPicker(handle, {
    defaultValue: "#22c55e",
  })
  const popover = createPopover(handle)
  const area = picker.area()
  const hue = picker.slider({ channel: "hue" })
  return () => (
    <div aria-label="Background" mix={picker}>
      <button aria-label="Background" mix={popover.trigger()}>
        <div mix={picker.swatch()} />
      </button>
      <div mix={popover.content()}>
        <div mix={area}>
          <div mix={area.thumb()} />
        </div>
        <div mix={hue}>
          <div mix={hue.thumb()} />
        </div>
        <input aria-label="Hex" mix={picker.input()} />
      </div>
    </div>
  )
}

export { Example }
