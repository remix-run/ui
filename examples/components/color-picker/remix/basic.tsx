import { formatColor, parseColor, type ColorFormat } from "@ui-sdk/remix/color"
import { Pipette } from "lucide"
import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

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
  let value = "#0ea5e9"

  const picker = createColorPicker(handle, {
    format,
    value,
    onValueChange: (next) => {
      value = next
      handle.update()
    },
  })
  const area = picker.area()
  const hue = picker.slider({ channel: "hue" })
  const alpha = picker.slider({ channel: "alpha" })
  return () => {
    picker.setOptions({ format, value })
    return (
      <div aria-label="Brand color" mix={picker}>
        <div mix={area}>
          <div mix={area.thumb()} />
        </div>
        <div data-slot="row">
          <button aria-label="Pick from screen" mix={picker.eyeDropper()}>
            <Icon icon={Pipette} />
          </button>
          <div data-slot="color-picker-sliders">
            <div mix={hue}>
              <div mix={hue.thumb()} />
            </div>
            <div mix={alpha}>
              <div mix={alpha.thumb()} />
            </div>
          </div>
          <div mix={picker.swatch()} />
        </div>
        <div data-slot="row">
          <select
            aria-label="Format"
            value={format}
            mix={on("change", (event) => {
              format = event.currentTarget.value as ColorFormat
              value = formatColor(parseColor(value)!, format)
              handle.update()
            })}
          >
            {formats.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <input aria-label="Color" mix={picker.input()} />
        </div>
        <div aria-label="Presets" mix={picker.swatches()}>
          {presets.map((preset) => (
            <button key={preset} mix={picker.swatchItem({ value: preset })} />
          ))}
        </div>
      </div>
    )
  }
}

export { Example }
