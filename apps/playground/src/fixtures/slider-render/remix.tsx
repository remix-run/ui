import { createRoot, type Handle } from "remix/component"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { createSlider } from "@ui-sdk/remix/slider"

function Fixture(handle: Handle) {
  let action = ""
  const volume = createSlider(handle, {
    defaultValue: 40,
    onValueChange(value) {
      action = `brightness:${value}`
    },
  })
  const count = createNumberInput(handle, {
    defaultValue: 8,
    max: 9,
  })
  const thumb = { index: 0, id: "0" }
  return () => {
    const volumeThumb = volume.thumb(thumb)
    const volumeValue = volume.value()
    const volumeIndicator = volume.indicator()
    const countIncrement = count.increment()
    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={volume.root()}>
          <output class="slider-value" mix={volumeValue}>
            Brightness {volumeValue.state.text}
          </output>
          <div class="slider-control" mix={volume.control()}>
            <div class="slider-track" mix={volume.track()}>
              <div
                class={`slider-indicator ${volumeIndicator.state.dragging ? "is-dragging" : "is-idle"}`}
                style={{ opacity: volumeIndicator.state.dragging ? 0.5 : 1 }}
                mix={volumeIndicator}
              />
              <span class="slider-thumb" mix={volumeThumb}>
                <input aria-label="Brightness" mix={volumeThumb.input()} />
                <span class="thumb-label">{volumeThumb.state.thumbValue}</span>
              </span>
            </div>
          </div>
        </div>
        <div aria-label="Count" mix={count.root()}>
          <input aria-label="Count" mix={count.control()} />
          <button aria-label="Increase count" mix={countIncrement}>
            {countIncrement.state.disabled ? "At most" : "More"}
          </button>
        </div>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
