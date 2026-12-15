import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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

const recentCountries = [
  {
    type: "group" as const,
    label: "Recent",
    items: [countries[9], countries[12], countries[15]],
  },
]

function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    items: countries,
    emptyItems: recentCountries,
    announcement: (change) =>
      change.type === "results" ? `${change.count} countries match` : null,
  })
  return () => {
    const list = combobox.list()
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Country</label>
          <div data-slot="row">
            <input placeholder="Search countries…" mix={combobox.input()} />
            <button aria-label="Show countries" mix={combobox.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No countries found.</div>
          <div mix={list}>
            {list.state.items.map((entry) => {
              if ("items" in entry) {
                const group = combobox.group({ id: String(entry.label) })
                return (
                  <div key={entry.label} mix={group}>
                    <div mix={group.label()}>{entry.label}</div>
                    {entry.items.map((country) => {
                      const option = group.item({
                        value: country.value,
                        label: country.label,
                      })
                      return (
                        <div key={country.value} mix={option}>
                          <span
                            mix={option.text({
                              text: country.label,
                            })}
                          />
                          <span mix={option.indicator()}>
                            <Icon icon={Check} />
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )
              }
              const option = combobox.item({
                value: entry.value,
                label: entry.label,
              })
              return (
                <div key={entry.value} mix={option}>
                  <span mix={option.text({ text: entry.label })} />
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
