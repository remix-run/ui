import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const colorPicker = createColorPicker(handle, {
    defaultValue: "#0ea5e9",
    disabled: true,
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Brand color" mix={colorPicker.mix.root()}>
      <div mix={colorPicker.mix.area()}>
        <div mix={colorPicker.mix.areaThumb()} />
      </div>
      <div mix={colorPicker.mix.slider({ channel: "hue" })}>
        <div mix={colorPicker.mix.sliderThumb({ channel: "hue" })} />
      </div>
      <input aria-label="Hex" mix={colorPicker.mix.input()} />
    </div>
  )
}

export { Example }
