import { createRoot, on, type Handle } from "@remix-run/component"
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
  const buildOptions = () => {
    const { options, shared, volume } = handle.props
    return {
      ...shared,
      name: f.volume.name,
      format: options.volumeFormat,
      ...(options.controlled
        ? { value: volume }
        : { defaultValue: options.volume }),
      onValueChange(
        value: number | number[],
        details: { cancel: () => void; canceled: boolean }
      ) {
        handle.props.onReport(f.volume.name, value, details)
      },
      onValueCommit(value: number | number[]) {
        handle.props.onCommit(value)
      },
    }
  }
  let syncing = false
  const slider = createSlider(handle, {
    ...buildOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  return () => {
    const { options } = handle.props
    if (options.controlled) {
      syncing = true
      try {
        slider.instance.setOptions({
          ...buildOptions(),
          id: slider.instance.id,
        })
      } finally {
        syncing = false
      }
    }
    return (
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>{f.volume.label}</label>
        <div mix={slider.mix.root()}>
          <output class="slider-value" mix={slider.mix.value()}>
            {slider.value.text}
          </output>
          <div class="slider-control" mix={slider.mix.control()}>
            <div class="slider-track" mix={slider.mix.track()}>
              <div class="slider-indicator" mix={slider.mix.indicator()} />
              <div
                class="slider-thumb"
                mix={slider.mix.thumb({ index: 0, id: "0" })}
              >
                <input
                  aria-label={options.thumbLabel}
                  mix={
                    options.thumbLabel
                      ? slider.mix.thumbInput({ index: 0, id: "0" })
                      : [
                          field.mix.control(),
                          slider.mix.thumbInput({ index: 0, id: "0" }),
                        ]
                  }
                />
              </div>
            </div>
          </div>
          {slider.input.present ? <input mix={slider.mix.input()} /> : null}
        </div>
        <p mix={field.mix.description()}>{f.volume.description}</p>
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
    onChange: () => handle.update(),
    onValueChange(value, details) {
      handle.props.onReport(f.price.name, value, details)
    },
    onValueCommit(value) {
      handle.props.onCommit(value)
    },
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{f.price.label}</label>
      <div mix={[field.mix.control(), slider.mix.root()]}>
        <output class="slider-value" mix={slider.mix.value()}>
          {slider.value.text}
        </output>
        <div class="slider-control" mix={slider.mix.control()}>
          <div class="slider-track" mix={slider.mix.track()}>
            <div class="slider-indicator" mix={slider.mix.indicator()} />
            {f.price.thumbs.map((label, index) => (
              <div
                key={label}
                class="slider-thumb"
                mix={slider.mix.thumb({ index, id: String(index) })}
              >
                <input
                  aria-label={label}
                  mix={slider.mix.thumbInput({ index, id: String(index) })}
                />
              </div>
            ))}
          </div>
        </div>
        {slider.input.present ? <input mix={slider.mix.input()} /> : null}
      </div>
    </div>
  )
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
