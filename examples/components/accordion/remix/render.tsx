import type { Handle } from "remix/component"
import { createAccordion } from "@ui-sdk/remix/accordion"

const steps = [
  {
    value: "install",
    label: "Install the package",
    content: "Add it with your package manager. It has no dependencies.",
  },
  {
    value: "import",
    label: "Import the parts",
    content: "Import the accordion parts you need from the package.",
  },
  {
    value: "style",
    label: "Style it",
    content: "Every part renders its state as data attributes you can style.",
  },
]

function Example(handle: Handle) {
  const accordion = createAccordion(handle, {
    multiple: true,
    defaultValue: ["install"],
  })

  return () => (
    <div mix={accordion}>
      {steps.map((step) => {
        const section = accordion.item({ value: step.value })
        const trigger = section.trigger()
        return (
          <div key={step.value} mix={section}>
            <h4 mix={section.header()}>
              <button mix={trigger}>
                {trigger.state.index >= 0 && (
                  <span data-slot="hint" aria-hidden="true">
                    {String(trigger.state.index + 1).padStart(2, "0")}
                  </span>
                )}
                <span>{step.label}</span>
                <span data-slot="hint" aria-hidden="true">
                  {trigger.state.open ? "Hide" : "Show"}
                </span>
              </button>
            </h4>
            <div mix={section.panel()}>{step.content}</div>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
