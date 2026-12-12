import { Check, LoaderCircle, Plus, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const initialLabels = [
  "Bug",
  "Feature",
  "Documentation",
  "Design",
  "Performance",
  "Security",
  "Testing",
]
function saveLabel(name: string) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(
      () =>
        name.length > 20
          ? reject(new Error("Labels are 20 characters at most."))
          : resolve(),
      800
    )
  )
}

function Example(handle: Handle) {
  let labels = initialLabels
  let value = ["Bug"]
  const options = () => ({
    multiple: true as const,
    value,
    onValueChange(next: string[]) {
      value = next
      update()
    },
  })
  const combobox = createCombobox(handle, {
    ...options(),
    onChange: () => handle.update(),
  })
  function update() {
    combobox.instance.setOptions({ ...options(), id: combobox.instance.id })
    handle.update()
  }
  const create = {
    minLength: 2,
    onCreate: async (query: string) => {
      await saveLabel(query)
      labels = [...labels, query]
      value = [...value, query]
      update()
    },
  }
  return () => {
    const state = combobox.create(create)
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.mix.label()}>Labels</label>
          <div mix={combobox.mix.chips()}>
            {(combobox.value.value as string[]).map((label) => (
              <div
                key={label}
                mix={combobox.mix.chip({
                  id: label,
                  value: label,
                })}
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

            <input
              placeholder="Add or create a label…"
              mix={combobox.mix.input()}
            />
          </div>
        </div>
        {combobox.content().present ? (
          <div mix={combobox.mix.content()}>
            <div mix={combobox.mix.list()}>
              {labels.map((label) => (
                <div key={label} mix={combobox.mix.item({ value: label })}>
                  {label}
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
                </div>
              ))}
              {state.present && (
                <div mix={combobox.mix.create(create)}>
                  {state.pending ? (
                    <>
                      <Icon icon={LoaderCircle} data-slot="spinner" />
                      Creating “{state.query}”…
                    </>
                  ) : (
                    <>
                      <Icon icon={Plus} />
                      <span data-slot="stack">
                        Create “{state.query}”
                        {state.error instanceof Error && (
                          <span data-slot="hint">{state.error.message}</span>
                        )}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </>
    )
  }
}

export { Example }
