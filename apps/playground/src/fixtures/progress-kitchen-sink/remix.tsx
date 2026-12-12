import { createRoot, type Handle } from "@remix-run/component"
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
  const progress = createProgress(handle, {
    ...options,
    onChange: () => handle.update(),
  })
  let value = options.value

  if (variant.steps) {
    env.controls(
      progressSteps.map(([label, step]) => [
        label,
        () => {
          value = step(value)
          progress.instance.setOptions({
            ...options,
            value,
            id: progress.instance.id,
          })
          env.log(`value ${value}`)
          handle.update()
        },
      ])
    )
  }

  return () => (
    <div class={classes.root} mix={progress.mix.root()}>
      <span class={classes.label} mix={progress.mix.label()}>
        {variant.label}
      </span>
      <span class={classes.value} mix={progress.mix.value()}>
        {variant.render
          ? `${progress.value.text || "…"} · ${progress.value.status}`
          : progress.value.text}
      </span>
      <div class={classes.track} mix={progress.mix.track()}>
        <div class={classes.progressIndicator} mix={progress.mix.indicator()} />
      </div>
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Progress variant={variant} env={env} />)
  )
}

export { mount }
