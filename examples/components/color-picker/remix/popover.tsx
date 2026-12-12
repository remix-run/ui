import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { createPopover } from "@ui-sdk/remix/popover"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const colorPicker = createColorPicker(handle, {
    defaultValue: "#22c55e",
    onChange: () => handle.update(),
  })
  const popover = createPopover(handle, { onChange: () => handle.update() })
  return () => (
    <div aria-label="Background" mix={colorPicker.mix.root()}>
      <button aria-label="Background" mix={popover.mix.trigger()}>
        <div mix={colorPicker.mix.swatch()} />
      </button>
      {popover.content().present ? (
        <div mix={popover.mix.content()}>
          <div mix={colorPicker.mix.area()}>
            <div mix={colorPicker.mix.areaThumb()} />
          </div>
          <div mix={colorPicker.mix.slider({ channel: "hue" })}>
            <div mix={colorPicker.mix.sliderThumb({ channel: "hue" })} />
          </div>
          <input aria-label="Hex" mix={colorPicker.mix.input()} />
        </div>
      ) : null}
    </div>
  )
}

export { Example }
