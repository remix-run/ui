import { createRoot, type Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { perfSize, mountWhenAsked } from "tests/fixtures/perf.ts"

const items = Array.from({ length: perfSize(200) }, (_, index) => index)
const thumb = { index: 0, id: "0" }
function Row(handle: Handle<{ index: number }>) {
  const { index } = handle.props
  const slider = createSlider(handle, {
    name: `slider-${index}`,
    defaultValue: index % 101,
  })
  return () => {
    const sliderInput = slider.input()
    const part = slider.thumb(thumb)
    return (
      <div class="slider-row" mix={slider.root()}>
        <div class="slider-control" mix={slider.control()}>
          <div class="slider-track" mix={slider.track()}>
            <div class="slider-indicator" mix={slider.indicator()} />
            <div class="slider-thumb" mix={part}>
              <input aria-label={`Slider ${index + 1}`} mix={part.input()} />
            </div>
          </div>
        </div>
        {sliderInput.present && <input mix={sliderInput} />}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  return () => (
    <div
      class="fixture"
      style={{ flexDirection: "column", alignItems: "start" }}
    >
      <button>Before</button>
      {items.map((index) => (
        <Row key={index} index={index} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  mountWhenAsked(root, (target) => createRoot(target).render(<Fixture />))
}

export { mount }
