import { ExternalLink } from "lucide"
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
  const listbox = createListbox(handle, {
    defaultValue: "next",
    activation: "manual",
  })
  return () => (
    <div aria-label="Framework docs" mix={listbox}>
      {frameworks.map(({ value, label }) => {
        const item = listbox.item({ value, label })
        return (
          <a href={`#${value}`} key={value} mix={item}>
            <span>{label}</span>
            {item.state.selected && <Icon icon={ExternalLink} />}
          </a>
        )
      })}
    </div>
  )
}

export { Example }
