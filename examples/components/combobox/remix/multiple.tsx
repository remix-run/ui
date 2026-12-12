import { Check, ChevronDown, X } from "lucide"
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
const frameworkLabel = (value: string) =>
  frameworks.find((framework) => framework.value === value)?.label ?? value
function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    multiple: true,
    defaultValue: ["next", "astro"],
    itemToLabel: frameworkLabel,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Frameworks</label>
        <div data-slot="row">
          <div mix={combobox.mix.chips()}>
            {(combobox.value.value as string[]).map((value, index) => (
              <div key={value} mix={combobox.mix.chip({ id: value, value })}>
                {combobox.value.labels[index]}
                <button
                  aria-label={`Remove ${combobox.value.labels[index]}`}
                  mix={combobox.mix.chipRemove({
                    id: combobox.api.internal.keyOf(value),
                    value,
                  })}
                >
                  <Icon icon={X} />
                </button>
              </div>
            ))}

            <input placeholder="Add a framework…" mix={combobox.mix.input()} />
          </div>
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
