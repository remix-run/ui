import { selectAllKey } from "@ui-sdk/core/renderer"
import { Check, Minus, X } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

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
    onChange: () => handle.update(),
  })
  const all = { id: selectAllKey() }
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Timezones</label>
        <div mix={combobox.mix.chips()}>
          {(combobox.value.value as string[]).map((value, index) => (
            <div key={value} mix={combobox.mix.chip({ id: value, value })}>
              {combobox.value.labels[index]}
              <button
                aria-label={`Remove ${combobox.value.labels[index]}`}
                mix={combobox.mix.chipRemove({
                  id: combobox.api.internal.keyOf(value),
                  value,
                })}
              >
                <Icon icon={X} />
              </button>
            </div>
          ))}

          <input placeholder="Add timezones…" mix={combobox.mix.input()} />
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No timezones found.</div>
          <div mix={combobox.mix.list()}>
            {combobox.selectAll(all).present ? (
              <div mix={combobox.mix.selectAll(all)}>
                <span>
                  <Icon icon={Check} />
                  <Icon icon={Minus} />
                </span>
                Select all
              </div>
            ) : null}
            {timezones.map((group) => {
              const groupAll = { id: selectAllKey(group.label) }
              const selectAll = combobox.selectAll(groupAll)
              return (
                <div
                  key={group.label}
                  mix={combobox.mix.group({ id: group.label })}
                >
                  <div mix={combobox.mix.groupLabel({ group: group.label })}>
                    {group.label}
                  </div>
                  {selectAll.present ? (
                    <div mix={combobox.mix.selectAll(groupAll)}>
                      {selectAll.checked
                        ? `Clear ${group.label}`
                        : `Select all in ${group.label}`}
                    </div>
                  ) : null}
                  {group.items.map((zone) => (
                    <div
                      key={zone.value}
                      mix={combobox.mix.item({
                        group: group.label,
                        value: zone.value,
                        label: zone.label,
                      })}
                    >
                      <span>
                        {combobox.itemIndicator({
                          item: combobox.api.internal.keyOf(zone.value),
                        }).present ? (
                          <span
                            mix={combobox.mix.itemIndicator({
                              item: combobox.api.internal.keyOf(zone.value),
                            })}
                          >
                            <Icon icon={Check} />
                          </span>
                        ) : null}
                      </span>
                      {zone.label}
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
