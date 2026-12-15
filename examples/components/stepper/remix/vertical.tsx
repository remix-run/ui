import { on, type Handle } from "remix/component"
import { createStepper, createStepperController } from "@ui-sdk/remix/stepper"
import { getLog } from "../../../shared/remix/log"

const steps = [
  { value: "account", title: "Account", description: "Your name and email" },
  {
    value: "workspace",
    title: "Workspace",
    description: "Name it and pick a region",
    completed: true,
  },
  { value: "invite", title: "Invite", description: "Bring your team" },
  {
    value: "billing",
    title: "Billing",
    description: "Not on the free plan",
    disabled: true,
  },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createStepperController()
  let value: string | null = "account"
  const stepper = createStepper(handle, {
    orientation: "vertical",
    loop: false,
    value,
    onValueChange(next, details) {
      value = next
      log(`value: ${next} (${details.reason})`)
      handle.update()
    },
    controller,
  })

  return () => {
    stepper.setOptions({ value })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue("invite")
            })}
          >
            Skip to Invite
          </button>
        </div>
        <div aria-label="Setup" mix={stepper}>
          <ol mix={stepper.list()}>
            {steps.map((step, index) => {
              const item = stepper.item(step.value, {
                completed: step.completed,
                disabled: step.disabled,
              })
              return (
                <li key={step.value} mix={item}>
                  <button mix={item.trigger()}>
                    <span mix={item.indicator()}>{index + 1}</span>
                  </button>
                  <div mix={item.title()}>{step.title}</div>
                  <div mix={item.description()}>{step.description}</div>
                  {index < steps.length - 1 ? (
                    <div mix={item.separator()} />
                  ) : null}
                </li>
              )
            })}
          </ol>
          {steps.map((step) => (
            <div key={step.value} mix={stepper.panel(step.value)}>
              {step.title} settings.
            </div>
          ))}
          <div data-slot="row">
            <button mix={stepper.previous()}>Back</button>
            <button data-variant="solid" mix={stepper.next()}>
              Next
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
