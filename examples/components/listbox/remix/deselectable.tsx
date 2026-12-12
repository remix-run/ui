import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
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
  const log = useLog(handle)
  const listbox = createListbox(handle, {
    deselectable: true,
    defaultValue: "astro",
    onValueChange: (value, details) =>
      log(`${value ?? "Nothing"} (${details.reason})`),
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Framework" mix={listbox.mix.root()}>
      {frameworks.map((framework) => (
        <div
          key={framework.value}
          mix={listbox.mix.item({ value: framework.value })}
        >
          {framework.label}
          {listbox.itemIndicator({
            item: listbox.api.internal.keyOf(framework.value),
          }).present ? (
            <span
              mix={listbox.mix.itemIndicator({
                item: listbox.api.internal.keyOf(framework.value),
              })}
            >
              <Icon icon={Check} />
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export { Example }
