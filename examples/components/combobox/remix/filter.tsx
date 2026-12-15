import { Check, ChevronDown } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { type Handle } from "remix/component"

const countries = [
  { value: "ar", label: "Argentina", keywords: ["república argentina"] },
  { value: "au", label: "Australia" },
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
function fuzzy(
  item: {
    label: string
  },
  query: string
) {
  let at = 0
  for (const char of item.label.toLowerCase()) {
    if (char === query[at]?.toLowerCase()) {
      at++
    }
  }
  return at === query.length
}
const filters = {
  contains: "contains",
  startsWith: "startsWith",
  fuzzy,
} as const
const modes: { value: Mode; label: string }[] = [
  { value: "contains", label: "Contains" },
  { value: "startsWith", label: "Starts with" },
  { value: "fuzzy", label: "Fuzzy" },
]
type Mode = keyof typeof filters
function Example(handle: Handle) {
  let mode: Mode = "contains"

  const select = createSelect(handle, {
    items: modes,
    value: mode,
    onValueChange: (next) => {
      if (next !== null) {
        mode = next
        handle.update()
      }
    },
  })

  const combobox = createCombobox(handle, { filter: filters[mode] })
  return () => {
    select.setOptions({ value: mode })
    combobox.setOptions({ filter: filters[mode] })
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <div mix={select.label()}>Filter</div>
          <button mix={select.trigger()}>
            <span mix={value}>
              {value.state.placeholder
                ? select.state.placeholder
                : value.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {modes.map((option) => {
              const item = select.item({ value: option.value })
              return (
                <div key={option.value} mix={item}>
                  {option.label}
                  <span mix={item.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div data-slot="stack">
          <label mix={combobox.label()}>Country</label>
          <div data-slot="row">
            <input
              placeholder="Try “an”, “swd” or “deutschland”"
              mix={combobox.input()}
            />
            <button aria-label="Show countries" mix={combobox.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No countries found.</div>
          <div mix={combobox.list()}>
            {countries.map((country) => {
              const option = combobox.item({
                value: country.value,
                label: country.label,
                keywords: country.keywords,
              })
              return (
                <div key={country.value} mix={option}>
                  {country.label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
