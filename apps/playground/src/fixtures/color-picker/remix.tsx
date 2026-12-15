import { createRoot, on, type Handle } from "remix/component"
import {
  createColorPicker,
  createColorPickerController,
} from "@ui-sdk/remix/color-picker"
import { colorPickerOptions } from "tests/fixtures/page.ts"
import { colorPickerFixture } from "tests/fixtures/color-picker.ts"

const entries = (form: HTMLFormElement) =>
  Array.from(new FormData(form), ([key, value]) => `${key}=${value}`).join("&")

function Fixture(handle: Handle) {
  const controller = createColorPickerController()
  let action = ""
  let committed = ""
  let submitted = ""
  const { cancel, ...options } = colorPickerOptions()

  const picker = createColorPicker(handle, {
    name: colorPickerFixture.name,
    controller,
    ...options,
    onValueChange: (value, details) => {
      if (cancel) {
        return details.cancel()
      }
      action = `${value}:${details.reason}`
      handle.update()
    },
    onValueCommit: (value, details) => {
      committed = `${value}:${details.reason}`
      handle.update()
    },
  })

  return () => (
    <form
      class="fixture"
      mix={on("submit", (event) => {
        event.preventDefault()
        submitted = entries(event.currentTarget)
        handle.update()
      })}
    >
      <button type="button">Before</button>
      <div aria-label={colorPickerFixture.label} mix={picker.root()}>
        <div mix={picker.area()}>
          {options.space === "oklch" ? (
            <canvas mix={picker.areaCanvas()} />
          ) : null}
          <div mix={picker.areaThumb()} />
        </div>
        <div mix={picker.slider({ channel: "hue" })}>
          <div mix={picker.sliderThumb({ channel: "hue" })} />
        </div>
        <div mix={picker.slider({ channel: "alpha" })}>
          <div mix={picker.sliderThumb({ channel: "alpha" })} />
        </div>
        <input
          aria-label={colorPickerFixture.inputLabel}
          mix={picker.input({ id: "color-input" })}
        />
        <input
          mix={picker.channelInput({
            id: "alpha-input",
            channel: "alpha",
          })}
        />
        <div mix={picker.swatch()} />
        <button mix={picker.eyeDropper()}>Pick from screen</button>
        <div aria-label="Presets" mix={picker.swatches()}>
          {colorPickerFixture.swatches.map((swatch) => (
            <button key={swatch} mix={picker.swatchItem(swatch)} />
          ))}
        </div>
        <input mix={picker.hiddenInput()} />
      </div>
      <button type="button">After</button>
      <button type="submit">Save</button>
      <button type="reset">Reset</button>
      <button
        type="button"
        mix={on("click", () => {
          controller.setValue("rebeccapurple")
        })}
      >
        Use purple
      </button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output aria-label="Committed">{committed}</output>
      <output aria-label="Submitted">{submitted}</output>
    </form>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
