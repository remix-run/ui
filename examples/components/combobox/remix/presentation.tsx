import { Check, ChevronDown } from "lucide"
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
function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    presentation: "sheet",
  })
  return () => {
    const header = combobox.header()
    const inHeader = header.present
    const input = (
      <input placeholder="Select a framework" mix={combobox.input()} />
    )
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Framework</label>
          <div data-slot="row">
            {!inHeader && input}
            <button aria-label="Show frameworks" mix={combobox.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        <div mix={combobox.viewport()}>
          <div mix={combobox.content()}>
            {inHeader && <div mix={header}>{input}</div>}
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
        </div>
      </>
    )
  }
}

export { Example }
