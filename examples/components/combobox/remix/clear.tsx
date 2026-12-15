import { Check, ChevronDown, X } from "lucide"
import { getLog } from "../../../shared/remix/log"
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
  const log = getLog(handle)
  let value: string | null = "sveltekit"

  const combobox = createCombobox(handle, {
    value,
    itemToLabel: frameworkLabel,
    onValueChange: (next, details) => {
      value = next
      handle.update()
      log(`${next ? frameworkLabel(next) : "Cleared"} (${details.reason})`)
    },
  })
  return () => {
    combobox.setOptions({ value })
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Framework</label>
          <div data-slot="row">
            <input placeholder="Select a framework" mix={combobox.input()} />
            <button aria-label="Clear framework" mix={combobox.clear()}>
              <Icon icon={X} />
            </button>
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
