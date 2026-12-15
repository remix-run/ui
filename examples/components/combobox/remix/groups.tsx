import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { Fragment, type Handle } from "remix/component"

const timezones = [
  {
    label: "Americas",
    items: [
      { value: "America/New_York", label: "New York" },
      { value: "America/Chicago", label: "Chicago" },
      { value: "America/Denver", label: "Denver" },
      { value: "America/Los_Angeles", label: "Los Angeles" },
      { value: "America/Sao_Paulo", label: "São Paulo" },
    ],
  },
  {
    label: "Europe",
    items: [
      { value: "Europe/London", label: "London" },
      { value: "Europe/Paris", label: "Paris" },
      { value: "Europe/Berlin", label: "Berlin" },
      { value: "Europe/Madrid", label: "Madrid" },
    ],
  },
  {
    label: "Asia & Pacific",
    items: [
      { value: "Asia/Tokyo", label: "Tokyo" },
      { value: "Asia/Singapore", label: "Singapore" },
      { value: "Asia/Kolkata", label: "Kolkata" },
      { value: "Australia/Sydney", label: "Sydney" },
    ],
  },
]
function Example(handle: Handle) {
  const combobox = createCombobox(handle)
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.label()}>Timezone</label>
        <div data-slot="row">
          <input placeholder="Search cities…" mix={combobox.input()} />
          <button aria-label="Show timezones" mix={combobox.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      <div mix={combobox.content()}>
        <div mix={combobox.empty()}>No cities found.</div>
        <div mix={combobox.list()}>
          {timezones.map((group, index) => {
            const listGroup = combobox.group({ id: group.label })
            return (
              <Fragment key={group.label}>
                {index > 0 && <div mix={combobox.separator()} />}
                <div mix={listGroup}>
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
              </Fragment>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
