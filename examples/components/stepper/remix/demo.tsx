import type { Handle } from "remix/component"
import { createStepper } from "@ui-sdk/remix/stepper"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const steps = [
  {
    value: "address",
    title: "Address",
    description: "Where it ships",
    content: "Enter the shipping address.",
  },
  {
    value: "shipping",
    title: "Shipping",
    description: "How fast it comes",
    content: "Choose standard or express delivery.",
  },
  {
    value: "payment",
    title: "Payment",
    description: "How you pay",
    content: "Add a card or pay on delivery.",
  },
  {
    value: "review",
    title: "Review",
    description: "Check and place it",
    content: "Check the order, then place it.",
  },
]

function Example(handle: Handle) {
  const stepper = createStepper(handle)

  return () => (
    <div aria-label="Checkout" mix={stepper}>
      <ol mix={stepper.list()}>
        {steps.map((step, index) => {
          const item = stepper.item(step.value)
          return (
            <li key={step.value} mix={item}>
              <button mix={item.trigger()}>
                <span mix={item.indicator()}>
                  <span>{index + 1}</span>
                  <Icon icon={Check} />
                </span>
              </button>
              <div mix={item.title()}>{step.title}</div>
              <div mix={item.description()}>{step.description}</div>
              {index < steps.length - 1 ? <div mix={item.separator()} /> : null}
            </li>
          )
        })}
      </ol>
      {steps.map((step) => (
        <div
          key={step.value}
          mix={stepper.panel(step.value, { keepMounted: true })}
        >
          {step.content}
        </div>
      ))}
      <div data-slot="row">
        <button mix={stepper.previous()}>Back</button>
        <button data-variant="solid" mix={stepper.next()}>
          Next
        </button>
      </div>
    </div>
  )
}

export { Example }
