import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt", label: "Nuxt" },
  { value: "sveltekit", label: "SvelteKit" },
]
function Example(handle: Handle) {
  const log = getLog(handle)
  const listbox = createListbox(handle, {
    deselectable: true,
    defaultValue: "astro",
    onValueChange: (value, details) =>
      log(`${value ?? "Nothing"} (${details.reason})`),
  })
  return () => (
    <div aria-label="Framework" mix={listbox}>
      {frameworks.map((framework) => {
        const option = listbox.item({ value: framework.value })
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
  )
}

export { Example }
