import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const regions = [
  {
    type: "group" as const,
    label: "Americas",
    items: [
      { value: "br", label: "Brazil" },
      { value: "ca", label: "Canada" },
      { value: "mx", label: "Mexico" },
    ],
  },
  {
    type: "group" as const,
    label: "Europe",
    items: [
      { value: "fr", label: "France" },
      { value: "de", label: "Germany" },
      { value: "es", label: "Spain" },
    ],
  },
  {
    type: "group" as const,
    label: "Asia Pacific",
    items: [
      { value: "au", label: "Australia" },
      { value: "jp", label: "Japan" },
      { value: "sg", label: "Singapore" },
    ],
  },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: regions,
    placeholder: "Select a country",
  })

  return () => {
    const value = select.value()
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
            <div mix={select.list()}>
              {regions.map((group) => {
                const listGroup = select.group({ id: group.label })
                return (
                  <div key={group.label} mix={listGroup}>
                    <div mix={listGroup.label()}>{group.label}</div>
                    {group.items.map((item) => {
                      const option = listGroup.item({
                        value: item.value,
                        label: item.label,
                      })
                      const text = option.text({
                        text: item.label,
                      })
                      return (
                        <div key={item.value} mix={option}>
                          <span mix={text}>
                            {text.state.segments.map((segment, index) =>
                              segment.match ? (
                                <b key={index}>{segment.text}</b>
                              ) : (
                                segment.text
                              )
                            )}
                          </span>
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
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
