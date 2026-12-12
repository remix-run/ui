import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, ChevronUp } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const timezones = [
  {
    label: "North America",
    items: [
      { value: "est", label: "Eastern Standard Time" },
      { value: "cst", label: "Central Standard Time" },
      { value: "mst", label: "Mountain Standard Time" },
      { value: "pst", label: "Pacific Standard Time" },
      { value: "akst", label: "Alaska Standard Time" },
      { value: "hst", label: "Hawaii Standard Time" },
    ],
  },
  {
    label: "Europe & Africa",
    items: [
      { value: "gmt", label: "Greenwich Mean Time" },
      { value: "cet", label: "Central European Time" },
      { value: "eet", label: "Eastern European Time" },
      { value: "west", label: "Western European Summer Time" },
      { value: "cat", label: "Central Africa Time" },
      { value: "eat", label: "East Africa Time" },
    ],
  },
  {
    label: "Asia",
    items: [
      { value: "msk", label: "Moscow Time" },
      { value: "ist", label: "India Standard Time" },
      { value: "cst-china", label: "China Standard Time" },
      { value: "jst", label: "Japan Standard Time" },
      { value: "kst", label: "Korea Standard Time" },
      { value: "ist-indonesia", label: "Indonesia Central Standard Time" },
    ],
  },
  {
    label: "Australia & Pacific",
    items: [
      { value: "awst", label: "Australian Western Standard Time" },
      { value: "acst", label: "Australian Central Standard Time" },
      { value: "aest", label: "Australian Eastern Standard Time" },
      { value: "nzst", label: "New Zealand Standard Time" },
      { value: "fjt", label: "Fiji Time" },
    ],
  },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: timezones,
    placeholder: "Select a time zone",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Time zone</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Select a time zone"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {select.scrollUpArrow.present && (
            <div mix={select.mix.scrollUpArrow()}>
              <Icon icon={ChevronUp} />
            </div>
          )}
          <div mix={select.mix.list()}>
            {timezones.map((group) => (
              <div
                key={group.label}
                mix={select.mix.group({ id: group.label })}
              >
                <div
                  mix={select.mix.groupLabel({
                    id: group.label,
                    group: group.label,
                  })}
                >
                  {group.label}
                </div>
                {group.items.map((item) => (
                  <div
                    key={item.value}
                    mix={select.mix.item({
                      value: item.value,
                      label: item.label,
                      group: group.label,
                    })}
                  >
                    {item.label}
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
            ))}
          </div>
          {select.scrollDownArrow.present && (
            <div mix={select.mix.scrollDownArrow()}>
              <Icon icon={ChevronDown} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export { Example }
