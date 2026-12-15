import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const picker = createColorPicker(handle, {
    space: "oklch",
    defaultValue: "oklch(0.62 0.19 259)",
  })
  const area = picker.area()
  const hue = picker.slider({ channel: "hue" })
  const alpha = picker.slider({ channel: "alpha" })
  return () => (
    <div aria-label="Accent" mix={picker}>
      <div mix={area}>
        <canvas mix={area.canvas()} />
        <div mix={area.thumb()} />
      </div>
      <div mix={hue}>
        <div mix={hue.thumb()} />
      </div>
      <div mix={alpha}>
        <div mix={alpha.thumb()} />
      </div>
      <div data-slot="row">
        <div mix={picker.swatch()} />
        <input aria-label="OKLCH" mix={picker.input()} />
      </div>
    </div>
  )
}

export { Example }
