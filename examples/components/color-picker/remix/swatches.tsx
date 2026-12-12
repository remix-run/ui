import { Pipette } from "lucide"
import { createColorPicker } from "@ui-sdk/remix/color-picker"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
  const colorPicker = createColorPicker(handle, {
    space: "srgb",
    format: "hex",
    defaultValue: "#0ea5e9",
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Label color" mix={colorPicker.mix.root()}>
      <div aria-label="Presets" mix={colorPicker.mix.swatches()}>
        {presets.map((preset) => (
          <button
            key={preset}
            mix={colorPicker.mix.swatchItem({ value: preset })}
          />
        ))}
      </div>
      <div data-slot="row">
        <input mix={colorPicker.mix.channelInput({ channel: "red" })} />
        <input mix={colorPicker.mix.channelInput({ channel: "green" })} />
        <input mix={colorPicker.mix.channelInput({ channel: "blue" })} />
        <button
          aria-label="Pick from screen"
          mix={colorPicker.mix.eyeDropper()}
        >
          <Icon icon={Pipette} />
        </button>
      </div>
    </div>
  )
}

export { Example }
