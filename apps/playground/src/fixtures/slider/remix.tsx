import { createRoot, on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSlider, type SliderOptions } from "@ui-sdk/remix/slider"
import {
  serialize,
  sliderFixture as f,
  sliderOptions,
} from "tests/fixtures/slider.ts"

function VolumeSlider(
  handle: Handle<{
    options: ReturnType<typeof sliderOptions>
    shared: Partial<SliderOptions<any>>
    volume: number
    onReport: (
      name: string,
      value: number | number[],
      details: { cancel: () => void; canceled: boolean }
    ) => void
    onCommit: (value: number | number[]) => void
  }>
) {
  const field = createField(handle)
  const {
    options: initialOptions,
    shared,
    volume: initialVolume,
  } = handle.props
  const slider = createSlider(handle, {
    ...shared,
    name: f.volume.name,
    format: initialOptions.volumeFormat,
    ...(initialOptions.controlled
      ? { value: initialVolume }
      : { defaultValue: initialOptions.volume }),
    onValueChange(value, details) {
      handle.props.onReport(f.volume.name, value, details)
    },
    onValueCommit(value) {
      handle.props.onCommit(value)
    },
  })

  return () => {
    const { options, volume } = handle.props
    if (options.controlled) {
      slider.setOptions({ value: volume })
    }
    const sliderInput = slider.input()
    const sliderValue = slider.value()
    const thumb = slider.thumb({ index: 0 })
    const thumbInput = thumb.input()
    return (
      <div mix={field.root()}>
        <label mix={field.label()}>{f.volume.label}</label>
        <div mix={slider.root()}>
          <output class="slider-value" mix={sliderValue}>
            {sliderValue.state.text}
          </output>
          <div class="slider-control" mix={slider.control()}>
            <div class="slider-track" mix={slider.track()}>
              <div class="slider-indicator" mix={slider.indicator()} />
              <div class="slider-thumb" mix={thumb}>
                <input
                  aria-label={options.thumbLabel}
                  mix={
                    options.thumbLabel
                      ? thumbInput
                      : [field.control(), thumbInput]
                  }
                />
              </div>
            </div>
          </div>
          {sliderInput.present ? <input mix={sliderInput} /> : null}
        </div>
        <p mix={field.description()}>{f.volume.description}</p>
      </div>
    )
  }
}

function PriceSlider(
  handle: Handle<{
    options: ReturnType<typeof sliderOptions>
    shared: Partial<SliderOptions<any>>
    onReport: (
      name: string,
      value: number | number[],
      details: { cancel: () => void; canceled: boolean }
    ) => void
    onCommit: (value: number | number[]) => void
  }>
) {
  const field = createField(handle)
  const { options, shared } = handle.props
  const slider = createSlider(handle, {
    ...shared,
    name: f.price.name,
    defaultValue: options.price,
    minStepsBetweenThumbs: options.minSteps,
    format: options.format,
    onValueChange(value, details) {
      handle.props.onReport(f.price.name, value, details)
    },
    onValueCommit(value) {
      handle.props.onCommit(value)
    },
  })

  return () => {
    const sliderValue = slider.value()
    const sliderInput = slider.input()
    return (
      <div mix={field.root()}>
        <label mix={field.label()}>{f.price.label}</label>
        <div mix={[field.control(), slider.root()]}>
          <output class="slider-value" mix={sliderValue}>
            {sliderValue.state.text}
          </output>
          <div class="slider-control" mix={slider.control()}>
            <div class="slider-track" mix={slider.track()}>
              <div class="slider-indicator" mix={slider.indicator()} />
              {f.price.thumbs.map((label, index) => {
                const thumb = slider.thumb({ index })
                return (
                  <div key={label} class="slider-thumb" mix={thumb}>
                    <input aria-label={label} mix={thumb.input()} />
                  </div>
                )
              })}
            </div>
          </div>
          {sliderInput.present ? <input mix={sliderInput} /> : null}
        </div>
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const options = sliderOptions()
  let action = ""
  let commits: string[] = []
  let submitted = ""
  let volume = options.volume

  const report = (
    name: string,
    value: number | number[],
    details: { cancel: () => void; canceled: boolean }
  ) => {
    if (options.cancel === name) {
      return details.cancel()
    }
    action = `${name}:${String(value)}`
    if (
      name === f.volume.name &&
      !details.canceled &&
      typeof value === "number"
    ) {
      volume = value
    }
    handle.update()
  }

  const commit = (name: string) => (value: number | number[]) => {
    commits = [...commits, `${name}:${String(value)}`]
    handle.update()
  }

  const shared = {
    orientation: options.orientation,
    disabled: options.disabled,
    largeStep: options.largeStep,
    thumbAlignment: options.thumbAlignment,
    locale: options.locale,
  }

  return () => (
    <div class="fixture">
      <button>Before</button>
      <form
        class="form"
        aria-label={f.formLabel}
        mix={on("submit", (event) => {
          event.preventDefault()
          submitted = serialize(event.currentTarget as HTMLFormElement)
          handle.update()
        })}
      >
        <VolumeSlider
          options={options}
          shared={shared}
          volume={volume}
          onReport={report}
          onCommit={commit(f.volume.name)}
        />
        <PriceSlider
          options={options}
          shared={shared}
          onReport={report}
          onCommit={commit(f.price.name)}
        />
        <div class="row">
          <button type="submit">Save</button>
          <button type="reset">Reset</button>
        </div>
      </form>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output role="status" aria-label="Committed">
        {commits.join(" ")}
      </output>
      <output role="status" aria-label="Submitted">
        {submitted}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
