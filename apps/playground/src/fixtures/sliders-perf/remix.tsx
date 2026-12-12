import { createRoot, type Handle } from "@remix-run/component"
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
  return () => (
    <div class="slider-row" mix={slider.mix.root()}>
      <div class="slider-control" mix={slider.mix.control()}>
        <div class="slider-track" mix={slider.mix.track()}>
          <div class="slider-indicator" mix={slider.mix.indicator()} />
          <div class="slider-thumb" mix={slider.mix.thumb(thumb)}>
            <input
              aria-label={`Slider ${index + 1}`}
              mix={slider.mix.thumbInput(thumb)}
            />
          </div>
        </div>
      </div>
      {slider.input.present && <input mix={slider.mix.input()} />}
    </div>
  )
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
