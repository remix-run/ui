import { Check, ChevronDown, X } from "lucide"
import { useLog } from "../../../shared/remix/log"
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
  const log = useLog(handle)
  let value: string | null = "sveltekit"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  const comboboxOptions = () =>
    ({
      value,
      itemToLabel: frameworkLabel,
      onValueChange: (next, details) => {
        setValue(next)
        log(`${next ? frameworkLabel(next) : "Cleared"} (${details.reason})`)
      },
    }) satisfies NonNullable<Parameters<typeof createCombobox>[1]>
  const combobox = createCombobox(handle, {
    ...comboboxOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    combobox.instance.setOptions({
      ...comboboxOptions(),
      id: combobox.instance.id,
    })
    handle.update()
  }
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Framework</label>
        <div data-slot="row">
          <input placeholder="Select a framework" mix={combobox.mix.input()} />
          {combobox.clear().present ? (
            <button aria-label="Clear framework" mix={combobox.mix.clear()}>
              <Icon icon={X} />
            </button>
          ) : null}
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
