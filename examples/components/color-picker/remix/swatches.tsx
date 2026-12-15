import { Pipette } from "lucide"
import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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
  const picker = createColorPicker(handle, {
    space: "srgb",
    format: "hex",
    defaultValue: "#0ea5e9",
  })
  return () => (
    <div aria-label="Label color" mix={picker}>
      <div aria-label="Presets" mix={picker.swatches()}>
        {presets.map((preset) => (
          <button key={preset} mix={picker.swatchItem({ value: preset })} />
        ))}
      </div>
      <div data-slot="row">
        <input mix={picker.channelInput({ channel: "red" })} />
        <input mix={picker.channelInput({ channel: "green" })} />
        <input mix={picker.channelInput({ channel: "blue" })} />
        <button aria-label="Pick from screen" mix={picker.eyeDropper()}>
          <Icon icon={Pipette} />
        </button>
      </div>
    </div>
  )
}

export { Example }
