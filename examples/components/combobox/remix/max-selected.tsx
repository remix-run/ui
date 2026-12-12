import { Check, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Labels (up to 3)</label>
        <div mix={combobox.mix.chips()}>
          {(combobox.value.value as string[]).map((label) => (
            <div
              key={label}
              mix={combobox.mix.chip({ id: label, value: label })}
            >
              {label}
              <button
                aria-label={`Remove ${label}`}
                mix={combobox.mix.chipRemove({
                  id: combobox.api.internal.keyOf(label),
                  value: label,
                })}
              >
                <Icon icon={X} />
              </button>
            </div>
          ))}

          <input placeholder="Add labels…" mix={combobox.mix.input()} />
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.list()}>
            {labels.map((label) => (
              <div key={label} mix={combobox.mix.item({ value: label })}>
                {
                  <>
                    {label}
                    {combobox.item({ value: label }).state.maxReached && (
                      <span data-slot="hint">Limit reached</span>
                    )}
                    {combobox.itemIndicator({
                      item: combobox.api.internal.keyOf(label),
                    }).present ? (
                      <span
                        mix={combobox.mix.itemIndicator({
                          item: combobox.api.internal.keyOf(label),
                        })}
                      >
                        <Icon icon={Check} />
                      </span>
                    ) : null}
                  </>
                }
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
