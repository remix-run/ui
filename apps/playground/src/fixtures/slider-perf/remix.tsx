import { createRoot, type Handle } from "remix/component"
import { createSlider } from "@ui-sdk/remix/slider"
import { countRender, perfSize, perfThumbs } from "tests/fixtures/perf.ts"

const values = perfThumbs(perfSize())

function Thumb(
  handle: Handle<{
    slider: ReturnType<typeof createSlider<number[]>>
    index: number
  }>
) {
  const { slider, index } = handle.props
  const watched = index % 2 !== 0
  const thumb = slider.thumb({ index })
  if (watched) {
    thumb.subscribe(handle, "thumbValue")
  }

  return () => {
    countRender(watched ? "watched" : "plain")
    return (
      <div
        class="slider-thumb"
        data-value={watched ? thumb.state.thumbValue : undefined}
        mix={thumb}
      >
        <input aria-label={`Thumb ${index + 1}`} mix={thumb.input()} />
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const slider = createSlider(
    { id: handle.id, signal: handle.signal },
    {
      defaultValue: values,
      max: 1000,
    }
  )
  return () => {
    countRender("indicator")
    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={slider.root()}>
          <div class="slider-control is-wide" mix={slider.control()}>
            <div class="slider-track" mix={slider.track()}>
              <div class="slider-indicator" mix={slider.indicator()} />
              {values.map((_, index) => (
                <Thumb key={index} slider={slider} index={index} />
              ))}
            </div>
          </div>
        </div>
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
