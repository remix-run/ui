import { Check, ChevronDown, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "solidstart", label: "SolidStart" },
  { value: "qwik", label: "Qwik City" },
]
const frameworkLabel = (value: string) =>
  frameworks.find((framework) => framework.value === value)?.label ?? value
function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    multiple: true,
    defaultValue: ["next", "astro"],
    itemToLabel: frameworkLabel,
  })
  return () => {
    const selection = combobox.value()
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Frameworks</label>
          <div data-slot="row">
            <div mix={combobox.chips()}>
              {selection.state.value.map((value, index) => {
                const chip = combobox.chip({ value })
                return (
                  <div key={value} mix={chip}>
                    {selection.state.labels[index]}
                    <button
                      aria-label={`Remove ${selection.state.labels[index]}`}
                      mix={chip.remove()}
                    >
                      <Icon icon={X} />
                    </button>
                  </div>
                )
              })}

              <input placeholder="Add a framework…" mix={combobox.input()} />
            </div>
            <button aria-label="Show frameworks" mix={combobox.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No frameworks found.</div>
          <div mix={combobox.list()}>
            {frameworks.map((framework) => {
              const option = combobox.item({
                value: framework.value,
                label: framework.label,
              })
              return (
                <div key={framework.value} mix={option}>
                  {framework.label}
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
