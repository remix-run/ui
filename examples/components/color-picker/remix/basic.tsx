import { formatColor, parseColor, type ColorFormat } from "@ui-sdk/remix/color"
import { Pipette } from "lucide"
import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

const formats: {
  label: string
  value: ColorFormat
}[] = [
  { label: "Hex", value: "hex" },
  { label: "RGB", value: "srgb" },
  { label: "HSL", value: "hsl" },
  { label: "OKLCH", value: "oklch" },
]
const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#0ea5e9",
  "#6366f1",
  "#a855f7",
  "#ec4899",
]
function Example(handle: Handle) {
  let format: ColorFormat = "hex"
  function setFormat(next: typeof format) {
    format = next
    update()
  }
  let value = "#0ea5e9"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  function changeFormat(next: ColorFormat) {
    setFormat(next)
    setValue(formatColor(parseColor(value)!, next))
  }
  const colorPickerOptions = () =>
    ({
      format,
      value,
      onValueChange: setValue,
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
    <div aria-label="Brand color" mix={colorPicker.mix.root()}>
      <div mix={colorPicker.mix.area()}>
        <div mix={colorPicker.mix.areaThumb()} />
      </div>
      <div data-slot="row">
        <button
          aria-label="Pick from screen"
          mix={colorPicker.mix.eyeDropper()}
        >
          <Icon icon={Pipette} />
        </button>
        <div data-slot="color-picker-sliders">
          <div mix={colorPicker.mix.slider({ channel: "hue" })}>
            <div mix={colorPicker.mix.sliderThumb({ channel: "hue" })} />
          </div>
          <div mix={colorPicker.mix.slider({ channel: "alpha" })}>
            <div mix={colorPicker.mix.sliderThumb({ channel: "alpha" })} />
          </div>
        </div>
        <div mix={colorPicker.mix.swatch()} />
      </div>
      <div data-slot="row">
        <select
          aria-label="Format"
          value={format}
          mix={on("change", (event) =>
            changeFormat(event.currentTarget.value as ColorFormat)
          )}
        >
          {formats.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <input aria-label="Color" mix={colorPicker.mix.input()} />
      </div>
      <div aria-label="Presets" mix={colorPicker.mix.swatches()}>
        {presets.map((preset) => (
          <button
            key={preset}
            mix={colorPicker.mix.swatchItem({ value: preset })}
          />
        ))}
      </div>
    </div>
  )
}

export { Example }
