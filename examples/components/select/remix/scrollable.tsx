import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, ChevronUp } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const timezones = [
  {
    type: "group" as const,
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
    type: "group" as const,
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
    type: "group" as const,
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
    type: "group" as const,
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
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Time zone</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || "Select a time zone"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            <div mix={select.scrollUpArrow()}>
              <Icon icon={ChevronUp} />
            </div>
            <div mix={select.list()}>
              {timezones.map((group) => {
                const listGroup = select.group({ id: group.label })
                return (
                  <div key={group.label} mix={listGroup}>
                    <div mix={listGroup.label()}>{group.label}</div>
                    {group.items.map((item) => {
                      const option = listGroup.item({
                        value: item.value,
                        label: item.label,
                      })
                      return (
                        <div key={item.value} mix={option}>
                          {item.label}
                          <span mix={option.indicator()}>
                            <Icon icon={Check} />
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
            <div mix={select.scrollDownArrow()}>
              <Icon icon={ChevronDown} />
            </div>
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
