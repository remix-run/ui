import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { Fragment, type Handle } from "@remix-run/component"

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
  const combobox = createCombobox(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.mix.label()}>Timezone</label>
        <div data-slot="row">
          <input placeholder="Search cities…" mix={combobox.mix.input()} />
          <button aria-label="Show timezones" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No cities found.</div>
          <div mix={combobox.mix.list()}>
            {timezones.map((group, index) => (
              <Fragment key={group.label}>
                {index > 0 && <div mix={combobox.mix.separator()} />}
                <div mix={combobox.mix.group({ id: group.label })}>
                  <div
                    mix={combobox.mix.groupLabel({
                      id: group.label,
                      group: group.label,
                    })}
                  >
                    {group.label}
                  </div>
                  {group.items.map((item) => (
                    <div
                      key={item.value}
                      mix={combobox.mix.item({
                        group: group.label,
                        value: item.value,
                        label: item.label,
                      })}
                    >
                      {item.label}
                      {combobox.itemIndicator({
                        item: combobox.api.internal.keyOf(item.value),
                      }).present ? (
                        <span
                          mix={combobox.mix.itemIndicator({
                            item: combobox.api.internal.keyOf(item.value),
                          })}
                        >
                          <Icon icon={Check} />
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
