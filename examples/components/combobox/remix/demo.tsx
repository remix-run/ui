import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
  const combobox = createCombobox(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Framework</label>
        <div data-slot="row">
          <input placeholder="Select a framework" mix={combobox.mix.input()} />
          <button aria-label="Show frameworks" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No frameworks found.</div>
          <div mix={combobox.mix.list()}>
            {frameworks.map((framework) => (
              <div
                key={framework.value}
                mix={combobox.mix.item({
                  value: framework.value,
                  label: framework.label,
                })}
              >
                {framework.label}
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(framework.value),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(framework.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
