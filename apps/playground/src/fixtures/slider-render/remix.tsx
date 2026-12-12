import { createRoot, type Handle } from "@remix-run/component"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { createSlider } from "@ui-sdk/remix/slider"

function Fixture(handle: Handle) {
  let action = ""
  const volume = createSlider(handle, {
    defaultValue: 40,
    onChange: () => handle.update(),
    onValueChange(value) {
      action = `brightness:${value}`
    },
  })
  const count = createNumberInput(handle, {
    defaultValue: 8,
    max: 9,
    onChange: () => handle.update(),
  })
  const thumb = { index: 0, id: "0" }
  return () => (
    <div class="fixture">
      <button>Before</button>
      <div mix={volume.mix.root()}>
        <output class="slider-value" mix={volume.mix.value()}>
          Brightness {volume.value.text}
        </output>
        <div class="slider-control" mix={volume.mix.control()}>
          <div class="slider-track" mix={volume.mix.track()}>
            <div
              class={`slider-indicator ${volume.indicator.dragging ? "is-dragging" : "is-idle"}`}
              style={{ opacity: volume.indicator.dragging ? 0.5 : 1 }}
              mix={volume.mix.indicator()}
            />
            <span class="slider-thumb" mix={volume.mix.thumb(thumb)}>
              <input
                aria-label="Brightness"
                mix={volume.mix.thumbInput(thumb)}
              />
              <span class="thumb-label">{volume.thumb(thumb).thumbValue}</span>
            </span>
          </div>
        </div>
      </div>
      <div aria-label="Count" mix={count.mix.root()}>
        <input aria-label="Count" mix={count.mix.control()} />
        <button aria-label="Increase count" mix={count.mix.increment()}>
          {count.increment.disabled ? "At most" : "More"}
        </button>
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
