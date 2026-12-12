import { ExternalLink } from "lucide"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Framework docs" mix={listbox.mix.root()}>
      {frameworks.map((framework) => (
        <a
          href={`#${framework.value}`}
          key={framework.value}
          mix={listbox.mix.item({
            value: framework.value,
            label: framework.label,
          })}
        >
          {
            <>
              <span>{framework.label}</span>
              {listbox.item({ value: framework.value, label: framework.label })
                .state.selected && <Icon icon={ExternalLink} />}
            </>
          }
        </a>
      ))}
    </div>
  )
}

export { Example }
