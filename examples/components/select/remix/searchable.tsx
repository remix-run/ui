import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const countries = [
  { value: "ar", label: "Argentina", code: "+54" },
  { value: "au", label: "Australia", code: "+61" },
  { value: "at", label: "Austria", code: "+43" },
  { value: "be", label: "Belgium", code: "+32" },
  { value: "br", label: "Brazil", code: "+55" },
  { value: "ca", label: "Canada", code: "+1" },
  { value: "cl", label: "Chile", code: "+56" },
  { value: "cn", label: "China", code: "+86" },
  { value: "dk", label: "Denmark", code: "+45" },
  { value: "fi", label: "Finland", code: "+358" },
  { value: "fr", label: "France", code: "+33" },
  { value: "de", label: "Germany", code: "+49" },
  { value: "gr", label: "Greece", code: "+30" },
  { value: "in", label: "India", code: "+91" },
  { value: "ie", label: "Ireland", code: "+353" },
  { value: "it", label: "Italy", code: "+39" },
  { value: "jp", label: "Japan", code: "+81" },
  { value: "mx", label: "Mexico", code: "+52" },
  { value: "nl", label: "Netherlands", code: "+31" },
  { value: "no", label: "Norway", code: "+47" },
  { value: "pt", label: "Portugal", code: "+351" },
  { value: "es", label: "Spain", code: "+34" },
  { value: "se", label: "Sweden", code: "+46" },
  { value: "ch", label: "Switzerland", code: "+41" },
]

const popularCountries = [
  {
    type: "group" as const,
    label: "Popular",
    items: [countries[5], countries[11], countries[16]],
  },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: countries,
    emptyItems: popularCountries,
    placeholder: "Select a country",
    filter: "contains",
    announcement: (change) =>
      change.type === "results"
        ? `${change.count} ${change.count === 1 ? "country" : "countries"} found`
        : null,
  })

  return () => {
    const value = select.value()
    const list = select.list()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Country</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || "Select a country"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            <input
              aria-label="Search countries"
              placeholder="Search countries…"
              mix={select.input()}
            />
            <div mix={select.empty()}>No countries found.</div>
            <div mix={list}>
              {list.state.items.map((entry) => {
                if ("items" in entry) {
                  const group = select.group({ id: entry.label })
                  return (
                    <div key={entry.label} mix={group}>
                      <div mix={group.label()}>{entry.label}</div>
                      {entry.items.map((item) => {
                        const option = group.item({
                          value: item.value,
                          label: item.label,
                        })
                        return (
                          <div key={item.value} mix={option}>
                            <span
                              mix={option.text({
                                text: item.label,
                              })}
                            >
                              {item.label}
                            </span>
                            <span mix={option.indicator()}>
                              <Icon icon={Check} />
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )
                }
                const option = select.item({
                  value: entry.value,
                  label: entry.label,
                })
                return (
                  <div key={entry.value} mix={option}>
                    <span mix={option.text({ text: entry.label })}>
                      {entry.label}
                    </span>
                    <span mix={option.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
