import { Check, Minus, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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
  const combobox = createCombobox(handle, {
    multiple: true,
    defaultValue: ["Europe/Paris"],
  })
  return () => {
    const selection = combobox.value()
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Timezones</label>
          <div mix={combobox.chips()}>
            {selection.state.value.map((value, index) => {
              const chip = combobox.chip({ value })
              return (
                <div key={value} mix={chip}>
                  {selection.state.labels[index]}
                  <button
                    aria-label={`Remove ${selection.state.labels[index]}`}
                    mix={chip.remove()}
                  >
                    <Icon icon={X} />
                  </button>
                </div>
              )
            })}

            <input placeholder="Add timezones…" mix={combobox.input()} />
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No timezones found.</div>
          <div mix={combobox.list()}>
            <div mix={combobox.selectAll()}>
              <span>
                <Icon icon={Check} />
                <Icon icon={Minus} />
              </span>
              Select all
            </div>
            {timezones.map((group) => {
              const listGroup = combobox.group({ id: group.label })
              const selectAll = listGroup.selectAll()
              return (
                <div key={group.label} mix={listGroup}>
                  <div mix={listGroup.label()}>{group.label}</div>
                  <div mix={selectAll}>
                    {selectAll.state.checked
                      ? `Clear ${group.label}`
                      : `Select all in ${group.label}`}
                  </div>
                  {group.items.map((zone) => {
                    const option = listGroup.item({
                      value: zone.value,
                      label: zone.label,
                    })
                    return (
                      <div key={zone.value} mix={option}>
                        <span>
                          <span mix={option.indicator()}>
                            <Icon icon={Check} />
                          </span>
                        </span>
                        {zone.label}
                      </div>
                    )
                  })}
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
