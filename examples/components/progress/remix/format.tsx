import type { Handle } from "remix/component"
import { createProgress, type ProgressOptions } from "@ui-sdk/remix/progress"

const bars = [
  {
    label: "Download",
    value: 120,
    max: 250,
    format: { style: "unit", unit: "gigabyte" },
  },
  {
    label: "Video render",
    value: 87.25,
    format: { style: "percent", maximumFractionDigits: 1 },
  },
  {
    label: "Backup",
    value: 45,
    max: 60,
    format: (minutes: number) => `${60 - minutes} min left`,
  },
  { label: "Synchronisierung", value: 40, locale: "de-DE" },
] satisfies {
  label: string
  value: number
  max?: number
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  locale?: string
}[]

function Progress(handle: Handle<ProgressOptions & { label: string }>) {
  const { label: _label, ...initial } = handle.props
  const progress = createProgress(handle, initial)
  return () => {
    const { label, ...options } = handle.props
    progress.setOptions(options)
    const value = progress.value()
    return (
      <div mix={progress}>
        <span mix={progress.label()}>{label}</span>
        <span mix={value}>{value.state.text}</span>
        <div mix={progress.track()}>
          <div mix={progress.indicator()} />
        </div>
      </div>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="stack">
      {bars.map((options) => (
        <Progress key={options.label} {...options} />
      ))}
    </div>
  )
}

export { Example }
