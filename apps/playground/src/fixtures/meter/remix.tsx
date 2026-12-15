import { createRoot, on, type Handle } from "remix/component"
import { createMeter, type MeterOptions } from "@ui-sdk/remix/meter"
import { meterFixture } from "tests/fixtures/meter.ts"

const { storage, requests, disk, score } = meterFixture

function Gauge(handle: Handle<MeterOptions & { label: string }>) {
  const { label: _label, ...initial } = handle.props
  const meter = createMeter(handle, initial)

  return () => {
    const { label, ...options } = handle.props
    meter.setOptions(options)
    const meterValue = meter.value()
    return (
      <div class="gauge" mix={meter.root()}>
        <span mix={meter.label()}>{label}</span>
        <span class="gauge-value" mix={meterValue}>
          {meterValue.state.text}
        </span>
        <div class="gauge-track" mix={meter.track()}>
          <div class="gauge-indicator" mix={meter.indicator()} />
        </div>
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  let value = storage.value

  return () => (
    <div class="fixture">
      <button>Before</button>
      <Gauge label={storage.label} value={value} />
      <Gauge
        label={requests.label}
        value={requests.value}
        max={requests.max}
        getValueLabel={requests.valueLabel}
      />
      <Gauge
        label={disk.label}
        value={disk.value}
        max={disk.max}
        format={disk.format}
      />
      <Gauge
        label={score.label}
        value={score.value}
        min={score.min}
        max={score.max}
      />
      <button
        mix={on("click", () => {
          value += storage.step
          handle.update()
        })}
      >
        Fill
      </button>
      <button
        mix={on("click", () => {
          value = storage.value
          handle.update()
        })}
      >
        Reset
      </button>
      <button>After</button>
      <output role="status" aria-label="Last action" />
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
