import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const countries = [
  { value: "ar", label: "Argentina", keywords: ["república argentina"] },
  { value: "au", label: "Australia", keywords: ["oz"] },
  { value: "at", label: "Austria", keywords: ["österreich"] },
  { value: "be", label: "Belgium", keywords: ["belgië", "belgique"] },
  { value: "br", label: "Brazil", keywords: ["brasil"] },
  { value: "ca", label: "Canada" },
  { value: "cl", label: "Chile" },
  { value: "dk", label: "Denmark", keywords: ["danmark"] },
  { value: "fi", label: "Finland", keywords: ["suomi"] },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany", keywords: ["deutschland"] },
  {
    value: "gr",
    label: "Greece",
    keywords: ["hellas", "ελλάδα"],
  },
  { value: "jp", label: "Japan", keywords: ["nippon", "日本"] },
  { value: "nl", label: "Netherlands", keywords: ["holland", "nederland"] },
  { value: "es", label: "Spain", keywords: ["españa"] },
  { value: "se", label: "Sweden", keywords: ["sverige"] },
  {
    value: "ch",
    label: "Switzerland",
    keywords: ["schweiz", "suisse", "svizzera"],
  },
]
function Example(handle: Handle) {
  const combobox = createCombobox(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Country</label>
        <div data-slot="row">
          <input placeholder="Search countries…" mix={combobox.mix.input()} />
          <button aria-label="Show countries" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No countries found.</div>
          <div mix={combobox.mix.list()}>
            {countries.map((country) => (
              <div
                key={country.value}
                mix={combobox.mix.item({
                  value: country.value,
                  label: country.label,
                  keywords: country.keywords,
                })}
              >
                <span
                  mix={combobox.mix.itemText({
                    text: country.label,
                    id: String(country.value),
                  })}
                >
                  {combobox
                    .itemText({
                      text: country.label,
                      id: String(country.value),
                    })
                    .state.segments.map((segment, index) =>
                      segment.match ? (
                        <mark key={index}>{segment.text}</mark>
                      ) : (
                        segment.text
                      )
                    )}
                </span>
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(country.value),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(country.value),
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
