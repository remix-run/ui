import { createRoot, on, type Handle } from "remix/component"
import { createStepper, createStepperController } from "@ui-sdk/remix/stepper"
import { stepperFixture as f, stepperOptions } from "tests/fixtures/stepper.ts"

const controller = createStepperController()

function Fixture(handle: Handle) {
  const { options, completed, disabled } = stepperOptions()
  let changes: string[] = []
  const stepper = createStepper(handle, {
    controller,
    ...options,
    onValueChange(value, details) {
      changes = [...changes, `${value}:${details.reason}`]
      handle.update()
    },
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="stepper" aria-label={f.label} mix={stepper}>
        <ol mix={stepper.list()}>
          {f.steps.map((step, index) => {
            const item = stepper.item(step.value, {
              completed: completed.includes(step.value),
              disabled: disabled.includes(step.value),
            })
            return (
              <li key={step.value} mix={item}>
                <button mix={item.trigger()}>
                  <span mix={item.indicator()}>{index + 1}</span>
                </button>
                <div mix={item.title()}>{step.title}</div>
                <div mix={item.description()}>{step.description}</div>
                {index < f.steps.length - 1 ? (
                  <div mix={item.separator()} />
                ) : null}
              </li>
            )
          })}
        </ol>
        {f.steps.map((step) => {
          const panel = stepper.panel(step.value)
          return panel.present ? (
            <div key={step.value} mix={panel}>
              {step.title} form
            </div>
          ) : null
        })}
        <button mix={stepper.previous()}>Back</button>
        <button mix={stepper.next()}>Next</button>
      </div>
      <button>After</button>
      <button
        mix={on("click", () => {
          controller.setValue("review")
        })}
      >
        Go to Review
      </button>
      <output data-testid="changes">{changes.join(" ")}</output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
