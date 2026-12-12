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
  const combobox = createCombobox(handle, {
    presentation: "sheet",
    onChange: () => handle.update(),
  })
  return () => {
    const inHeader = combobox.header.present
    const input = (
      <input placeholder="Select a framework" mix={combobox.mix.input()} />
    )
    const popup = combobox.content.present && (
      <div mix={combobox.mix.content()}>
        {inHeader && <div mix={combobox.mix.header()}>{input}</div>}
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
    )
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.mix.label()}>Framework</label>
          <div data-slot="row">
            {!inHeader && input}
            <button aria-label="Show frameworks" mix={combobox.mix.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        {combobox.viewport.present ? (
          <div mix={combobox.mix.viewport()}>{popup}</div>
        ) : (
          popup
        )}
      </>
    )
  }
}

export { Example }
