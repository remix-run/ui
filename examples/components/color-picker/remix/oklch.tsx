import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const colorPicker = createColorPicker(handle, {
    space: "oklch",
    defaultValue: "oklch(0.62 0.19 259)",
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Accent" mix={colorPicker.mix.root()}>
      <div mix={colorPicker.mix.area()}>
        <canvas mix={colorPicker.mix.areaCanvas()} />
        <div mix={colorPicker.mix.areaThumb()} />
      </div>
      <div mix={colorPicker.mix.slider({ channel: "hue" })}>
        <div mix={colorPicker.mix.sliderThumb({ channel: "hue" })} />
      </div>
      <div mix={colorPicker.mix.slider({ channel: "alpha" })}>
        <div mix={colorPicker.mix.sliderThumb({ channel: "alpha" })} />
      </div>
      <div data-slot="row">
        <div mix={colorPicker.mix.swatch()} />
        <input aria-label="OKLCH" mix={colorPicker.mix.input()} />
      </div>
    </div>
  )
}

export { Example }
