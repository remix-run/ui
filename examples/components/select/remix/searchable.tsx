import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Country</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Select a country"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          <input
            aria-label="Search countries"
            placeholder="Search countries…"
            mix={select.mix.input()}
          />
          {select.empty.present && (
            <div mix={select.mix.empty()}>No countries found.</div>
          )}
          <div mix={select.mix.list()}>
            {(
              select.list.items as (
                (typeof countries)[number] | (typeof popularCountries)[number]
              )[]
            ).map((entry) =>
              "items" in entry ? (
                <div
                  key={entry.label}
                  mix={select.mix.group({ id: entry.label })}
                >
                  <div
                    mix={select.mix.groupLabel({
                      id: entry.label,
                      group: entry.label,
                    })}
                  >
                    {entry.label}
                  </div>
                  {entry.items.map((item) => (
                    <div
                      key={item.value}
                      mix={select.mix.item({
                        value: item.value,
                        label: item.label,
                        group: entry.label,
                      })}
                    >
                      <span
                        mix={select.mix.itemText({
                          id: item.value,
                          text: item.label,
                        })}
                      >
                        {item.label}
                      </span>
                      {select.itemIndicator({
                        id: item.value,
                        item: item.value,
                      }).present && (
                        <span
                          mix={select.mix.itemIndicator({
                            id: item.value,
                            item: item.value,
                          })}
                        >
                          <Icon icon={Check} />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  key={entry.value}
                  mix={select.mix.item({
                    value: entry.value,
                    label: entry.label,
                  })}
                >
                  <span
                    mix={select.mix.itemText({
                      id: entry.value,
                      text: entry.label,
                    })}
                  >
                    {entry.label}
                  </span>
                  {select.itemIndicator({
                    id: entry.value,
                    item: entry.value,
                  }).present && (
                    <span
                      mix={select.mix.itemIndicator({
                        id: entry.value,
                        item: entry.value,
                      })}
                    >
                      <Icon icon={Check} />
                    </span>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
