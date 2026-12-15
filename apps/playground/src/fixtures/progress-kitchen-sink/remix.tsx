import { createRoot, type Handle } from "remix/component"
import { createProgress } from "@ui-sdk/remix/progress"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { formats, progressSteps, valueLabels, type Variant } from "./variants"

function Progress(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const options = {
    ...variant.options,
    format: variant.format && formats[variant.format],
    getValueLabel: variant.valueLabel && valueLabels[variant.valueLabel],
  }
  let value = options.value
  const progress = createProgress(handle, { ...options, value })

  if (variant.steps) {
    env.controls(
      progressSteps.map(([label, step]) => [
        label,
        () => {
          value = step(value)
          env.log(`value ${value}`)
          handle.update()
        },
      ])
    )
  }

  return () => {
    progress.setOptions({ ...options, value })
    const progressValue = progress.value()
    return (
      <div class={classes.root} mix={progress.root()}>
        <span class={classes.label} mix={progress.label()}>
          {variant.label}
        </span>
        <span class={classes.value} mix={progressValue}>
          {variant.render
            ? `${progressValue.state.text || "…"} · ${progressValue.state.status}`
            : progressValue.state.text}
        </span>
        <div class={classes.track} mix={progress.track()}>
          <div class={classes.progressIndicator} mix={progress.indicator()} />
        </div>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Progress variant={variant} env={env} />)
  )
}

export { mount }
