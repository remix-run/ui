import { createRoot, on, type Handle } from "@remix-run/component"
import { createProgress, type ProgressOptions } from "@ui-sdk/remix/progress"
import { progressFixture } from "tests/fixtures/progress.ts"

const { upload, loading, files, disk } = progressFixture

function Bar(handle: Handle<ProgressOptions & { label: string }>) {
  const { label: _l, ...initial } = handle.props
  const progress = createProgress(handle, initial)

  return () => {
    const { label, ...options } = handle.props
    progress.instance.setOptions({ ...options, id: progress.instance.id })
    return (
      <div class="gauge" mix={progress.mix.root()}>
        <span mix={progress.mix.label()}>{label}</span>
        <span class="gauge-value" mix={progress.mix.value()}>
          {progress.value.text}
        </span>
        <div class="gauge-track" mix={progress.mix.track()}>
          <div class="gauge-indicator" mix={progress.mix.indicator()} />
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
