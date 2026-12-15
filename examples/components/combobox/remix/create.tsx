import { Check, LoaderCircle, Plus, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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

  const combobox = createCombobox(handle, {
    multiple: true,
    value,
    onValueChange(next) {
      value = next
      handle.update()
    },
  })
  const create = {
    minLength: 2,
    onCreate: async (query: string) => {
      await saveLabel(query)
      if (handle.signal.aborted) {
        return
      }
      labels = [...labels, query]
      value = [...value, query]
      handle.update()
    },
  }
  return () => {
    combobox.setOptions({ value })
    const selection = combobox.value()
    const creation = combobox.create(create)
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Labels</label>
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

            <input
              placeholder="Add or create a label…"
              mix={combobox.input()}
            />
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.list()}>
            {labels.map((label) => {
              const option = combobox.item({ value: label })
              return (
                <div key={label} mix={option}>
                  {label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
            <div mix={creation}>
              {creation.state.pending ? (
                <>
                  <Icon icon={LoaderCircle} data-slot="spinner" />
                  Creating “{creation.state.query}”…
                </>
              ) : (
                <>
                  <Icon icon={Plus} />
                  <span data-slot="stack">
                    Create “{creation.state.query}”
                    {creation.state.error instanceof Error && (
                      <span data-slot="hint">
                        {creation.state.error.message}
                      </span>
                    )}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export { Example }
