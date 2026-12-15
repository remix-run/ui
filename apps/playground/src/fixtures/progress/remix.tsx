import { createRoot, on, type Handle } from "remix/component"
import { createProgress, type ProgressOptions } from "@ui-sdk/remix/progress"
import { progressFixture } from "tests/fixtures/progress.ts"

const { upload, loading, files, disk } = progressFixture

function Bar(handle: Handle<ProgressOptions & { label: string }>) {
  const { label: _label, ...initial } = handle.props
  const progress = createProgress(handle, initial)

  return () => {
    const { label, ...options } = handle.props
    progress.setOptions(options)
    const progressValue = progress.value()
    return (
      <div class="gauge" mix={progress.root()}>
        <span mix={progress.label()}>{label}</span>
        <span class="gauge-value" mix={progressValue}>
          {progressValue.state.text}
        </span>
        <div class="gauge-track" mix={progress.track()}>
          <div class="gauge-indicator" mix={progress.indicator()} />
        </div>
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  let value = upload.value

  return () => (
    <div class="fixture">
      <button>Before</button>
      <Bar label={upload.label} value={value} />
      <Bar label={loading.label} value={null} />
      <Bar
        label={files.label}
        value={files.value}
        max={files.max}
        getValueLabel={(v) => files.valueLabel(v!)}
      />
      <Bar
        label={disk.label}
        value={disk.value}
        max={disk.max}
        format={disk.format}
      />
      <button
        mix={on("click", () => {
          value = Math.min(100, value + upload.step)
          handle.update()
        })}
      >
        Advance
      </button>
      <button
        mix={on("click", () => {
          value = upload.value
          handle.update()
        })}
      >
        Restart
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
