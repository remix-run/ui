import { createRoot, type Handle } from "@remix-run/component"
import { subscribe } from "@ui-sdk/core/renderer"
import { createSlider } from "@ui-sdk/remix/slider"
import { countRender, perfSize, perfThumbs } from "tests/fixtures/perf.ts"

const values = perfThumbs(perfSize())

function Thumb(
  handle: Handle<{ slider: ReturnType<typeof createSlider>; index: number }>
) {
  const { slider, index } = handle.props
  const props = { index, id: String(index) }
  const watched = index % 2 !== 0
  if (watched) {
    const part = slider.instance.part("thumb", props)
    let value = slider.thumb(props).thumbValue
    handle.queueTask(() => {
      const stop = subscribe(
        part,
        () => {
          const next = slider.thumb(props).thumbValue
          if (next !== value) {
            value = next
            handle.update()
          }
        },
        props
      )
      handle.signal.addEventListener("abort", stop, { once: true })
    })
  }

  return () => {
    countRender(watched ? "watched" : "plain")
    return (
      <div
        class="slider-thumb"
        data-value={watched ? slider.thumb(props).thumbValue : undefined}
        mix={slider.mix.thumb(props)}
      >
        <input
          aria-label={`Thumb ${index + 1}`}
          mix={slider.mix.thumbInput(props)}
        />
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const slider = createSlider(handle, { defaultValue: values, max: 1000 })
  return () => {
    countRender("indicator")
    return (
      <div class="fixture">
        <button>Before</button>
        <div mix={slider.mix.root()}>
          <div class="slider-control is-wide" mix={slider.mix.control()}>
            <div class="slider-track" mix={slider.mix.track()}>
              <div class="slider-indicator" mix={slider.mix.indicator()} />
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
