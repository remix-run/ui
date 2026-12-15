import { Check, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const labels = [
  "Bug",
  "Feature",
  "Documentation",
  "Design",
  "Performance",
  "Security",
  "Testing",
]
function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    multiple: true,
    maxSelected: 3,
    defaultValue: ["Bug", "Design"],
  })
  return () => {
    const selection = combobox.value()
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Labels (up to 3)</label>
          <div mix={combobox.chips()}>
            {selection.state.value.map((label) => {
              const chip = combobox.chip({ value: label })
              return (
                <div key={label} mix={chip}>
                  {label}
                  <button aria-label={`Remove ${label}`} mix={chip.remove()}>
                    <Icon icon={X} />
                  </button>
                </div>
              )
            })}

            <input placeholder="Add labels…" mix={combobox.input()} />
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.list()}>
            {labels.map((label) => {
              const option = combobox.item({ value: label })
              return (
                <div key={label} mix={option}>
                  {label}
                  {option.state.maxReached && (
                    <span data-slot="hint">Limit reached</span>
                  )}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
