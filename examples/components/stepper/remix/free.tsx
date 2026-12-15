import type { Handle } from "remix/component"
import { createStepper } from "@ui-sdk/remix/stepper"

const steps = [
  { value: "basics", title: "Basics" },
  { value: "details", title: "Details" },
  { value: "media", title: "Media" },
  { value: "publish", title: "Publish" },
]

function Example(handle: Handle) {
  const stepper = createStepper(handle, {
    linear: false,
    defaultValue: "details",
  })

  return () => (
    <div aria-label="New listing" mix={stepper}>
      <ol mix={stepper.list()}>
        {steps.map((step, index) => {
          const item = stepper.item(step.value)
          return (
            <li key={step.value} mix={item}>
              <button mix={item.trigger()}>
                <span mix={item.indicator()}>{index + 1}</span>
              </button>
              <div mix={item.title()}>{step.title}</div>
              {index < steps.length - 1 ? <div mix={item.separator()} /> : null}
            </li>
          )
        })}
      </ol>
      {steps.map((step) => (
        <div key={step.value} mix={stepper.panel(step.value)}>
          {step.title} of the listing.
        </div>
      ))}
    </div>
  )
}

export { Example }
