import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={accordion.mix.root()}>
      {steps.map((step) => {
        const props = { value: step.value }
        const { index, open } = accordion.trigger(props)
        return (
          <div key={step.value} mix={accordion.mix.item(props)}>
            <h4 mix={accordion.mix.header(props)}>
              <button mix={accordion.mix.trigger(props)}>
                {index >= 0 && (
                  <span data-slot="hint" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <span>{step.label}</span>
                <span data-slot="hint" aria-hidden="true">
                  {open ? "Hide" : "Show"}
                </span>
              </button>
            </h4>
            {accordion.panel(props).present && (
              <div mix={accordion.mix.panel(props)}>{step.content}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export { Example }
