import { Check, ChevronDown } from "lucide"
import { createSelect } from "@ui-sdk/remix/select"
import { Icon } from "../../../shared/remix/icon"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { type Handle } from "@remix-run/component"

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
const modes = [
  { value: "contains", label: "Contains" },
  { value: "startsWith", label: "Starts with" },
  { value: "fuzzy", label: "Fuzzy" },
]
type Mode = keyof typeof filters
function Example(handle: Handle) {
  let mode: Mode = "contains"
  function setMode(next: typeof mode) {
    mode = next
    update()
  }
  const selectOptions = () =>
    ({
      items: modes,
      value: mode,
      onValueChange: (next) => next && setMode(next as Mode),
    }) satisfies NonNullable<Parameters<typeof createSelect>[1]>
  const select = createSelect(handle, {
    ...selectOptions(),
    onChange: () => handle.update(),
  })
  const comboboxOptions = () =>
    ({ filter: filters[mode] }) satisfies NonNullable<
      Parameters<typeof createCombobox>[1]
    >
  const combobox = createCombobox(handle, {
    ...comboboxOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    select.instance.setOptions({ ...selectOptions(), id: select.instance.id })
    combobox.instance.setOptions({
      ...comboboxOptions(),
      id: combobox.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <div mix={select.mix.label()}>Filter</div>
        <button mix={select.mix.trigger()}>
          <span mix={select.mix.value()}>
            {select.value.placeholder
              ? select.state.placeholder
              : select.value.label}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content().present ? (
          <div mix={select.mix.content()}>
            {modes.map((option) => (
              <div
                key={option.value}
                mix={select.mix.item({ value: option.value })}
              >
                {option.label}
                {select.itemIndicator({
                  item: select.api.internal.keyOf(option.value),
                }).present ? (
                  <span
                    mix={select.mix.itemIndicator({
                      item: select.api.internal.keyOf(option.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Country</label>
        <div data-slot="row">
          <input
            placeholder="Try “an”, “swd” or “deutschland”"
            mix={combobox.mix.input()}
          />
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
                {country.label}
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
    </div>
  )
}

export { Example }
